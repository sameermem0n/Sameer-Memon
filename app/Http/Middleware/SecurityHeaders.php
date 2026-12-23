<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Foundation\Vite;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $nonce = app(Vite::class)->useCspNonce();
        $isLocal = app()->isLocal();
        $viteAssets = $isLocal ? ' http://localhost:5173 http://127.0.0.1:5173' : '';
        $viteWebSockets = $isLocal ? ' ws://localhost:5173 ws://127.0.0.1:5173' : '';
        $inlineStyles = $isLocal ? " 'unsafe-inline'" : '';

        $response = $next($request);

        $policy = [
            "default-src 'self'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'none'",
            "object-src 'none'",
            "script-src 'self' 'nonce-{$nonce}'{$viteAssets}",
            "style-src 'self'{$inlineStyles} https://fonts.googleapis.com{$viteAssets}",
            "font-src 'self' data: https://fonts.gstatic.com",
            "img-src 'self' data:",
            "connect-src 'self'{$viteWebSockets}",
        ];

        if (app()->isProduction()) {
            $policy[] = 'upgrade-insecure-requests';
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000');
        }

        $response->headers->set('Content-Security-Policy', implode('; ', $policy));
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('X-Frame-Options', 'DENY');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');

        return $response;
    }
}
