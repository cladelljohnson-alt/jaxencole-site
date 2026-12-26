# jaxencole-site

Author website for Jaxen Cole at [https://jaxencole.com/](https://jaxencole.com/).

This is a static site. Netlify publishes the repository root with no build command.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Deploy

1. Connect this repository to Netlify.
2. Leave the build command empty.
3. Set the publish directory to `.` (already set in `netlify.toml`).
4. Enable form notifications for `reader-club` and `contact` in the Netlify dashboard.
