<div align="center">

<a href="https://synergy-tweaks.github.io/Website/"><img src="docs/readme/banner.webp" width="100%" alt="The Synergy Project"></a>

**The website for SynergyOS and SynToolkit.**<br>
Plain HTML, CSS and a little JavaScript. No framework, no build step, nothing to install.

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fsynergy-tweaks.github.io%2FWebsite%2F&style=flat-square&label=website&up_message=online&down_message=offline&up_color=1A91FF)](https://synergy-tweaks.github.io/Website/)
[![Check site](https://img.shields.io/github/actions/workflow/status/Synergy-Tweaks/Website/check.yml?branch=main&style=flat-square&label=check)](https://github.com/Synergy-Tweaks/Website/actions/workflows/check.yml)
[![Last commit](https://img.shields.io/github/last-commit/Synergy-Tweaks/Website?style=flat-square&label=updated&color=1A91FF)](https://github.com/Synergy-Tweaks/Website/commits/main)
[![Discord](https://img.shields.io/discord/1395215998646489211?style=flat-square&logo=discord&logoColor=white&label=discord&color=1A91FF)](https://dsc.gg/kwanteks)

[**Visit the site**](https://synergy-tweaks.github.io/Website/) · [What's on it](#whats-on-it) · [Run it locally](#run-it-locally) · [Release data](#release-data) · [Deploying](#deploying) · [Contributing](#contributing)

</div>

<a href="https://synergy-tweaks.github.io/Website/"><img src="docs/readme/home.webp" width="100%" alt="The home page: the headline Windows, trimmed for performance, above a slider comparing stock Windows with SynergyOS"></a>

<br>

This is the home of [SynergyOS](https://github.com/Synergy-Tweaks/SynergyOS), the Windows playbook, and [SynToolkit](https://github.com/Synergy-Tweaks/SynToolkit), its companion app. Both are made by [Kwanteks](https://github.com/kwanteks) and [Bry1k](https://github.com/bry1k).

## What's on it

<table>
<tr>
<td width="50%" valign="top"><img src="docs/readme/slider.svg" width="100%" alt="A divider sliding between Task Manager on stock Windows and on SynergyOS"><br><b>A comparison you can drag</b><br>Two real Task Manager screenshots, lined up window for window. The numbers below the slider are read from them.</td>
<td width="50%" valign="top"><img src="docs/readme/release.webp" width="100%" alt="The SynergyOS download card with version, filename, size, download count and SHA-256"><br><b>Downloads that update themselves</b><br>Version, size, download count and SHA-256 come from the latest GitHub release. Publishing one needs no site edit.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/readme/wallpapers.svg" width="100%" alt="The wallpaper changing through silver, blue, violet, pink, red, gold, green and fall"><br><b>Every wallpaper color</b><br>Pick a swatch to preview eight of the wallpapers that ship with SynergyOS. Each one loads only when you choose it.</td>
<td width="50%" valign="top"><img src="docs/readme/mobile.webp" width="100%" alt="The SynergyOS, home and SynToolkit pages on three phones"><br><b>Works on any screen</b><br>Usable down to 360 px, by keyboard, with reduced motion, and with JavaScript turned off.</td>
</tr>
</table>

<sub>The two moving pictures are simplified animations built from the site's own images. The download card shows release 1.9.1.</sub>

| Page | What it is |
| --- | --- |
| [`index.html`](https://synergy-tweaks.github.io/Website/) | Home: comparison, features, setup, wallpapers, team |
| [`synergyos.html`](https://synergy-tweaks.github.io/Website/synergyos.html) | The playbook: requirements, install guide, download, risks, FAQ, changelog |
| [`syntoolkit.html`](https://synergy-tweaks.github.io/Website/syntoolkit.html) | The companion app |
| [`docs.html`](https://synergy-tweaks.github.io/Website/docs.html) | Where to find every guide |
| [`about.html`](https://synergy-tweaks.github.io/Website/about.html) | The team and contributors |
| [`privacy.html`](https://synergy-tweaks.github.io/Website/privacy.html) | Privacy policy |
| [`credits.html`](https://synergy-tweaks.github.io/Website/credits.html) | Credits and third-party projects |

## Run it locally

```powershell
git clone https://github.com/Synergy-Tweaks/Website.git
cd Website
python -m http.server 8080
```

Open <http://localhost:8080/>. Python is only here to serve files, so any static server works.

Before you open a pull request, run the page check with Node.js 20 or later:

```powershell
node tools/check.mjs
```

It catches dead links, missing images, broken tags and version-pinned download URLs. CI runs it on every pull request and every push to `main`.

> [!IMPORTANT]
> After editing `styles.css` or `js/main.js`, raise its `?v=` number in **all seven** HTML files. Otherwise returning visitors keep the old file.

<details>
<summary><b>Project structure</b></summary>
<br>

```
*.html                    the seven pages
styles.css                design tokens and components
js/config.js              links, socials, download fallbacks
js/loader.js              logo loading overlay
js/main.js                release data, downloads, slider, wallpaper picker
data/releases.json        generated release snapshot, do not edit
data/known-issues.json    known issues on the SynergyOS page
images/                   hero, wallpapers, screenshots, feature animations
fonts/                    Manrope, self-hosted
tools/check.mjs           page check
tools/fetch-releases.mjs  rebuilds data/releases.json
docs/                     guides for working on the site
.github/workflows/        page check and release refresh
```

</details>

| Guide | Read it when you want to |
| --- | --- |
| [Getting started](docs/GETTING-STARTED.md) | Set up the project and find your way around |
| [Development](docs/DEVELOPMENT.md) | Edit pages, styles or scripts |
| [Architecture](docs/ARCHITECTURE.md) | Understand how the parts fit together |
| [Configuration](docs/CONFIGURATION.md) | Change links, the site address or cache versions |
| [Testing](docs/TESTING.md) | Check a change before it ships |

## Release data

When a page opens, `js/main.js` asks the GitHub API for the latest releases and keeps the answer for an hour.

If GitHub is offline or rate-limits the visitor, the page uses `data/releases.json` instead. A [scheduled workflow](.github/workflows/releases.yml) refreshes that file every six hours and commits only when a release has changed. It holds no download counts, so the home page hides the count rather than show a wrong one.

Without JavaScript, the download buttons still open the latest release on GitHub.

## Deploying

Every push to `main` goes live on GitHub Pages at <https://synergy-tweaks.github.io/Website/>.

To host a copy elsewhere, upload the repository root to any static host. For GitHub Pages, open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. If the address changes, update the URLs listed under [Site address](docs/CONFIGURATION.md#site-address).

## Contributing

Found something wrong, or have an idea? Open an [issue](https://github.com/Synergy-Tweaks/Website/issues) or send a pull request.

> [!TIP]
> Bugs in the playbook or the app belong in the [SynergyOS](https://github.com/Synergy-Tweaks/SynergyOS/issues) and [SynToolkit](https://github.com/Synergy-Tweaks/SynToolkit/issues) repositories.

<a href="https://github.com/Synergy-Tweaks/Website/graphs/contributors"><img src="https://contrib.rocks/image?repo=Synergy-Tweaks/Website&columns=18" alt="Avatars of all contributors"></a>

## Credits

The wallpapers and feature animations come from [SynergyOS](https://github.com/Synergy-Tweaks/SynergyOS) and [SynToolkit](https://github.com/Synergy-Tweaks/SynToolkit), and the font is [Manrope](https://fonts.google.com/specimen/Manrope). The [credits page](https://synergy-tweaks.github.io/Website/credits.html) lists everything else.

Website code © The Synergy Project. SynergyOS and SynToolkit keep their own licenses. Not affiliated with Microsoft.

## Contact

**Community:** [Discord](https://dsc.gg/kwanteks) · [YouTube](https://www.youtube.com/@kwanteks) · [X](https://x.com/synergyos48)
