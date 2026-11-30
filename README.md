# GitHub Repository API Demo

Open `index.html` through a local HTTP server (for example `python -m http.server 8000`). Enter the owner and public repository name, then click **Senden**. **Kopieren** copies the returned repository metadata.

This demo uses GitHub’s public REST repository endpoint. It requires no token and does not call GitHub Copilot. Do not put personal access tokens into browser source code. GitHub rate limits and network availability apply; private repositories are outside this demo’s scope.

Regression checks: `node --test tests/*.test.cjs`.
