<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

/**
 * In demo mode (APP_DEMO=true) refuse the actions listed in config('demo.blocked_routes'):
 * creating staff, changing passwords, 2FA and passkeys. With demo mode off this does nothing at all.
 */
class BlockInDemoMode
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! config('demo.enabled')) {
            return $next($request);
        }

        $name = $request->route()?->getName();

        if ($name === null || ! in_array($name, config('demo.blocked_routes'), true)) {
            return $next($request);
        }

        $message = config('demo.message');

        if ($request->expectsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['message' => $message], 403);
        }

        Inertia::flash('toast', ['type' => 'info', 'message' => $message]);

        return $request->isMethodSafe() ? to_route('dashboard') : back();
    }
}
