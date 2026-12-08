# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.1.0] - 2026-12-08
### Added
- New hero: Hudson

## [3.0.0] - 2026-12-08
### Changed
- **Breaking:** Migrated project architecture from plain HTML/CDN to **Astro 5 + Tailwind CSS v4 + TypeScript**
- **Breaking:** Clean routes (`/stream`, `/dock`, `/help`) replacing `.html` URLs
- Updated `Dockerfile` to multi-stage build (`node:22-alpine` → `nginx:alpine`) and `vercel.json` for Astro
- Updated `/help` to reference the new clean routes

## [2.7.0] - 2026-12-08
### Added
- New OBS Custom Browser Dock view (`dock.html`) to spin by role and toggle overlay visibility in real time
- `?dock=true` parameter in `stream.html` to start hidden and listen for OBS Dock commands

### Changed
- Updated `help.html` with OBS Dock setup instructions, `dock` parameter reference, and URL builder support

## [2.6.0] - 2026-12-08
### Added
- New stream view for OBS
- New help view

### Changed
- Sombra updated DPS -> support

## [2.5.0] - 2026-10-15
### Added
- New hero: Doctrine

## [2.4.0] - 2026-08-15
### Added
- New hero: D.MON

### Changed
- Fix 'Carlos Durán' link

## [2.3.0] - 2026-06-19
### Added
- New hero: Shion

## [2.2.0] - 2026-04-27
### Added
- Select heroes to exclude from the roulette
- Automatic ZIP file generation and upload on release

### Changed
- Vercel deploy on release

## [2.1.0] - 2026-04-26
### Added
- New hero: Sierra
- CI/CD configuration for Docker deployment
- CHANGELOG.md file
- Spanish translated README file

## [2.0.2] - 2026-04-26
### Fixed
- Doomfist role changed from DPS to Tank

## [2.0.1] - 2026-02-15
### Changed
- Translated to English
- Reordered the heroes list

## [2.0.0] - 2026-02-15
### Added
- Overwatch 2 character roulette
- New heroes: Anran, Domina, Emre, Freja, Hazard, Illari, Jetpack Cat, Junker Queen, Juno, Kiriko, Lifeweaver, Mauga, Mizuki, Sojourn, Vendetta, Venture, Wuyang
### Changed
- Roulette structure adapted to the new Overwatch interface
- Improved animations

## [1.0.0] - 2026-02-14
### Added
- First version of Overwatch character roulette
