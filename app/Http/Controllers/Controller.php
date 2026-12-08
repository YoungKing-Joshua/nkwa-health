<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Inertia\Inertia;

abstract class Controller
{
    // Adds $this->authorize('update', $model), which checks the model's Policy.
    use AuthorizesRequests;

    /**
     * Show a one-off pop-up message (toast) on the next page the user lands on.
     */
    protected function toast(string $message, string $type = 'success'): void
    {
        Inertia::flash('toast', ['type' => $type, 'message' => $message]);
    }
}
