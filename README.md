# SportsLeague

SportsLeague is an Angular application for browsing sports leagues, exploring league seasons, and viewing season badges fetched from TheSportsDB. The app includes search and sport-based filtering, a dedicated seasons view, local caching for selected season data, and a fallback badge image for missing assets.

## Features

- Browse leagues in a responsive card layout
- Search leagues by name
- Filter leagues by sport
- View season badges on a dedicated seasons page
- Cache the selected season data locally for faster repeat visits
- Show a local fallback badge when an image is unavailable

## Getting Started

### Prerequisites

- Node.js and npm
- Angular CLI

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
ng serve
```

Then open your browser at http://localhost:4200/.

## Build

To create a production build, run:

```bash
ng build
```

## Design Notes

Project decisions, implementation notes, and UI/architecture rationale are documented in [DESIGN_NOTES.md](DESIGN_NOTES.md).

## Additional Resources

For more information on Angular CLI usage, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).

## Screenshots

![alt text](image.png)

![alt text](image-2.png)

![alt text](image-1.png)

