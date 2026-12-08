<?php

use Illuminate\Support\Facades\Route;

// Public website routes (no login). Temporary: the real homepage arrives in the next step.
Route::redirect('/', '/dashboard')->name('home');
