<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#f6f7f8">
    <meta name="description" content="Sameer Memon is a full-stack developer building thoughtful web applications with React, Laravel, PHP and MySQL.">
    <meta property="og:type" content="website">
    <meta property="og:title" content="Sameer Memon | Full-Stack Developer">
    <meta property="og:description" content="Full-stack developer building thoughtful web applications with React, Laravel, PHP and MySQL.">
    <title>Sameer Memon | Full-Stack Developer</title>

    <script nonce="{{ Vite::cspNonce() }}">
        try {
            const theme = localStorage.getItem('theme');
            if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
            }
        } catch {}
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body>
    <div id="root"></div>
</body>
</html>
