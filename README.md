# Sameer Memon Portfolio

A Laravel and React portfolio for showcasing Sameer's experience, skills, projects and resume.

For a Roman Urdu explanation of the stack, file structure, features, contact flow and run commands, see [PROJECT_GUIDE_Roman_Urdu.pdf](./PROJECT_GUIDE_Roman_Urdu.pdf).

## Run locally

Requirements: PHP 8.3+, Composer, and Node.js/npm.

```powershell
composer install
npm install
if (!(Test-Path .env)) { Copy-Item .env.example .env }
php artisan key:generate
```

Start Laravel and Vite in separate terminals from this folder:

```powershell
php artisan serve
```

```powershell
npm run dev
```

Open `http://127.0.0.1:8000`.

Build production assets with `npm run build`; run the backend tests with `php artisan test`.

## Contact form email

The form sends validated messages to `PORTFOLIO_CONTACT_EMAIL`. For local development, Laravel's default `MAIL_MAILER=log` writes messages to `storage/logs/laravel.log`. Configure a mail transport in `.env` before expecting messages to arrive in an inbox.
