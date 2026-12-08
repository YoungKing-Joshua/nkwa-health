<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

/**
 * One-click sign-in for the public demo. It answers 404 unless APP_DEMO=true,
 * and it only ever signs in the sample accounts listed in config/demo.php.
 */
class DemoLoginController extends Controller
{
    public function __invoke(Request $request, string $role): RedirectResponse
    {
        abort_unless(config('demo.enabled'), 404);

        $account = config("demo.accounts.$role");

        abort_unless($account, 404);

        $user = User::where('email', $account['email'])->where('role', $role)->first();

        if (! $user) {
            return to_route('login')->withErrors(['email' => 'The demo accounts have not been seeded yet.']);
        }

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->intended(route('dashboard'));
    }
}
