# Auto Raja

Auto rickshaw driving game (HTML5, Three.js).

- `site/` - the game. Everything in this folder goes live.
- `tests/` - opens the game in a browser and checks that it starts.
- `.github/workflows/deploy.yml` - runs the test on every push to `main`, then deploys to GitHub Pages.

## Run on your computer

    npm ci
    npm start

Open http://localhost:8080/auto-raja/

## Release an update

    git add .
    git commit -m "What changed"
    git push
