<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Middleware\TrustProxies;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureRateLimiting();
        $this->configureTrustedProxies();
    }

    /**
     * Behind a hosting proxy (such as Vercel) the real scheme and host arrive in X-Forwarded-* headers.
     * Off unless TRUSTED_PROXIES is set (comma-separated addresses, or * for any), so normal setups are unchanged.
     */
    protected function configureTrustedProxies(): void
    {
        $proxies = config('demo.trusted_proxies');

        if (is_string($proxies) && $proxies !== '') {
            TrustProxies::at($proxies === '*' ? '*' : array_map('trim', explode(',', $proxies)));
        }
    }

    /**
     * Limits for the public appointment-request form: at most 3 a minute and 8 an hour per IP address.
     * Over the limit, the visitor goes back to the form with a friendly message (not a bare 429 page).
     */
    protected function configureRateLimiting(): void
    {
        RateLimiter::for('appointment-requests', function (Request $request) {
            $tooMany = fn (Request $request, array $headers) => back()
                ->withHeaders($headers)
                ->withErrors(['form' => 'Too many requests from your connection. Please wait a little and try again, or call us.']);

            return [
                Limit::perMinute(3)->by($request->ip())->response($tooMany),
                Limit::perHour(8)->by($request->ip())->response($tooMany),
            ];
        });
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
