# CommitCity

Turn a GitHub profile into an interactive city skyline. Explore your public repositories as towers, watch the streets come alive, and share your city.

**[Open App →](https://commitcity-tau.vercel.app/)** · [Download ZIP](https://github.com/hey-itsaugust/CommitCity/archive/refs/heads/main.zip)

![CommitCity skyline using fictional demo data](docs/screenshots/skyline.jpg)

## Explore your city

1. Enter any public GitHub username, or search for `demo` to try the fictional sample.
2. Rotate, tilt and zoom the city; switch between day and night.
3. Select a building for its repository details, or share your current view.

| Skyline feature | Represents |
| --- | --- |
| Tower height | Default-branch commits |
| Building color | Primary programming language |
| Lit windows | Stars |
| Pedestrians | Illustrative contributor counts |
| Gray towers | Archived or inactive repositories |

CommitCity shows up to 25 recently pushed public repositories. GitHub's unauthenticated API can rate-limit requests, so displayed counts may be incomplete. No sign-in or access token is required. This is a creative visualization, not a measure of developer skill.

## Support this project

CommitCity is free and open source. If it helps you, buying me a flower is an optional way to support more free tools.

<a href="https://www.buymeacoffee.com/itsaugust"><img src="support-flower.svg" alt="Buy me a flower — support August" width="160"></a>

<details>
<summary>Run locally and explore the source</summary>

## Run locally

Download the ZIP and extract it, or clone this repository:

```bash
git clone https://github.com/hey-itsaugust/CommitCity.git
cd CommitCity
python -m http.server 8000
```

Open http://localhost:8000. No installation, build tools, server-side runtime or API key is required.

## How it works

Vanilla JavaScript, HTML, CSS and Canvas 2D render the procedural isometric city, building textures, lighting, streets and pedestrian overlay. The browser reads public repository metadata and aggregate activity directly from the GitHub REST API.

```text
index.html   # Interface and styles
city.js      # Rendering, layout, interaction and GitHub API
dm.woff2     # Bundled DM Sans font
LICENSE.txt  # Original font license notice
docs/        # Screenshots
LICENSE      # MIT license for the original source
```

- Tower heights scale relative to the busiest repository's default-branch commits.
- The pedestrian overlay is limited to 140 visible characters; it doesn't represent unique people.
- Archived repos or those not pushed to for a year display as gray towers.
- Share links include the username, camera angle, zoom, tilt and lighting; recipients need access to the hosted app.
- GitHub rate limits may produce partial counts or prevent larger cities from loading. Unknown counts are marked incomplete rather than presented as exact.
- Complete results are cached in session storage for ten minutes. Private repository access, authentication and access tokens are not requested.
- The demo is fictional. Contributor counts may overlap, and commits and stars do not measure skill or provide comprehensive GitHub analytics.

Ideas, [issues](https://github.com/hey-itsaugust/CommitCity/issues) and pull requests are welcome. For bug reports include browser and reproduction steps; do not share access tokens or private repository details.

</details>

## License

[MIT License](LICENSE). The bundled DM Sans font retains its [SIL Open Font License notice](LICENSE.txt).

Made with AI assistance by [August](https://github.com/hey-itsaugust).
