# CommitCity

**Turn a GitHub profile into an interactive, isometric city skyline.**

CommitCity visualizes public repositories as buildings in a procedural city. Enter a GitHub username, explore the towers, and see how repository activity shapes the skyline. A fictional demo is available without GitHub access.

## Screenshots

![CommitCity isometric skyline using fictional demo data](docs/screenshots/skyline.jpg)

Local preview showing the fictional demo city.

## Explore the city

- **Building height:** default-branch commit count, scaled relative to the busiest repository.
- **Colors:** the repository's primary programming language.
- **Lit windows:** star count.
- **Pedestrians:** contributor counts per repository, capped at 140 visible pedestrians. They are illustrative, not unique people.
- **Gray towers:** archived repositories or repositories not pushed to for a year.
- **Interactive controls:** drag to orbit and tilt, scroll or pinch to zoom, toggle day/night lighting, and select a tower to see repository stats and a GitHub link.
- **Share:** copy a URL containing the username, camera angle, zoom, tilt and lighting. The recipient needs access to the hosted app.

## Run locally

```bash
git clone https://github.com/hey-itsaugust/CommitCity.git
cd CommitCity
python -m http.server 8000
```

Open http://localhost:8000 in your browser. No installation, build tools, server-side runtime or API key is required. Search for `demo` to view the sample skyline; use a real GitHub username to query public repositories.

## How it works

CommitCity uses vanilla JavaScript, HTML, CSS and Canvas 2D to draw an isometric city with procedural building textures, lighting, streets and an animated pedestrian overlay. The app reads publicly available repository and aggregate activity data directly from the GitHub REST API.

```text
index.html    # Interface and styles
city.js       # Rendering, layout, interaction and GitHub API access
dm.woff2      # Locally bundled DM Sans font
LICENSE.txt   # Font's original SIL Open Font License notice
LICENSE       # MIT license for CommitCity's original source
README.md     # Project documentation
```

## Data, privacy and limitations

- The app fetches up to **25 recently pushed public repositories** per username, and obtains available commit and contributor counts from GitHub.
- GitHub's unauthenticated API has rate limits; a larger city may show partial counts or fail to load when the limit is reached. Unknown counts are shown as incomplete rather than represented as exact numbers.
- No private repositories, account authentication or personal access tokens are requested. Successful complete results are cached in session storage for ten minutes.
- Repository contributor counts can overlap, and commit counts and stars are not a measure of a person's skill. The city is a creative visualization, not a comprehensive GitHub analytics report.
- The demo uses fictional repository data and does not represent a real GitHub account.

## Contributing

Ideas, issues and pull requests are welcome. If reporting an issue, include your browser and reproduction steps; do not share access tokens or private repository information.

## License

The original application source is available under the [MIT License](LICENSE). DM Sans retains its [SIL Open Font License notice](LICENSE.txt).

Built with AI assistance by [August](https://github.com/hey-itsaugust).
