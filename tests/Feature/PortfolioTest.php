<?php

namespace Tests\Feature;

use App\Mail\ContactMessage;
use Illuminate\Foundation\Vite;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class PortfolioTest extends TestCase
{
    public function test_the_portfolio_page_is_available(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('Sameer Memon');
    }

    public function test_the_portfolio_page_includes_security_headers(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        $response = $this->get('/');

        $response
            ->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeader('Content-Security-Policy')
            ->assertHeader('Strict-Transport-Security', 'max-age=31536000');

        $policy = $response->headers->get('Content-Security-Policy');
        $nonce = app(Vite::class)->cspNonce();

        $this->assertStringContainsString("frame-ancestors 'none'", $policy);
        $this->assertStringContainsString("nonce-{$nonce}", $policy);
        $this->assertStringNotContainsString("'unsafe-inline'", $policy);
        $this->assertStringContainsString('<script nonce="'.$nonce.'">', $response->getContent());
    }

    public function test_a_valid_contact_message_is_emailed(): void
    {
        Mail::fake();

        $this->postJson('/contact', [
            'name' => 'Alex Visitor',
            'email' => 'alex@example.com',
            'message' => 'I would like to discuss a role.',
        ])
            ->assertOk()
            ->assertJson([
                'message' => 'Thanks for reaching out. Your message has been sent.',
            ]);

        Mail::assertSent(ContactMessage::class, function (ContactMessage $mail): bool {
            return $mail->senderName === 'Alex Visitor'
                && $mail->senderEmail === 'alex@example.com'
                && $mail->hasTo(config('portfolio.contact_email'));
        });
    }

    public function test_production_does_not_report_log_mail_as_delivered(): void
    {
        Mail::fake();
        $this->app->detectEnvironment(fn (): string => 'production');
        config(['mail.default' => 'log']);
        $token = str_repeat('a', 40);

        $this->withSession(['_token' => $token])
            ->withHeader('X-CSRF-TOKEN', $token)
            ->postJson('/contact', [
                'name' => 'Alex Visitor',
                'email' => 'alex@example.com',
                'message' => 'I would like to discuss a role.',
            ])
            ->assertServiceUnavailable();

        Mail::assertNothingSent();
    }

    public function test_contact_email_escapes_untrusted_content(): void
    {
        $content = (new ContactMessage(
            senderName: '<script>alert(1)</script>',
            senderEmail: 'alex@example.com',
            messageBody: '<img src=x onerror=alert(1)>',
        ))->render();

        $this->assertStringContainsString('&lt;script&gt;', $content);
        $this->assertStringNotContainsString('<script>alert(1)</script>', $content);
        $this->assertStringContainsString('&lt;img', $content);
    }

    public function test_invalid_contact_messages_are_rejected(): void
    {
        Mail::fake();

        $this->postJson('/contact', [
            'name' => '',
            'email' => 'not-an-email',
            'message' => 'short',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'message']);

        Mail::assertNothingSent();
    }
}
