# 3D Facility Explorer

An interactive 3D view of an office campus (Corporate Office-T): three blocks, two floors each, with cabins, seats, staff, meeting rooms, racks and stock, stairs, and walking routes between any two places.

Latest version: 24 December 2026.

## What is in this repository

| Path | What it is |
|---|---|
| `index.html` | The app exactly as it runs on claude.ai. It reads and saves buildings through claude.ai's page database. |
| `standalone/index.html` | The same app, set up to run on any computer. |
| `standalone/local-runtime.js` | Small helper that replaces the claude.ai database. It loads the buildings from `data/buildings.json` and keeps Admin edits in the browser. |
| `standalone/data/buildings.json` | All building data: Block A (corporate office), Block B (warehouse with racks), Block C (corporate office). |

## Run it on another laptop

You need an internet connection (the 3D library loads from a public CDN) and Python, which is already installed on most machines.

1. Download this repository (green **Code** button, then **Download ZIP**) and unzip it.
2. Open a terminal in the `standalone` folder.
3. Run: `python -m http.server 8000` (on some machines: `python3 -m http.server 8000`).
4. Open `http://localhost:8000` in Chrome.

Opening `index.html` by double-clicking will not work, because the browser blocks the data file. Always use step 3.

To undo Admin edits and go back to the data in `buildings.json`, open the browser console (F12) and run `resetFacilityData()`.

Not available in the standalone copy: storing uploaded floor-plan images and the "Build 3D with AI" button. Both need claude.ai services. Drawing a layout by hand in the Admin panel still works.

## Sign-in

The sign-in screen is currently skipped for testing, and the app opens as a normal User. To bring the sign-in screen back, search `index.html` for `AUTO_LOGIN` and change `'user'` to `null`. The login is only a screen inside the page; it is not real security. Ask Suren for the Admin and User sign-in details.

## Main features

- Office name, then a Blocks checklist, then a Floors checklist grouped by block. Blocks keep their real positions.
- Realistic offices, warehouse, entrances, planting and grounds, with a roof on every block. Click a roof for the whole block's details. "Hide roofs" shows the inside.
- Floors sit on top of each other, with stairs in every block.
- Click any outside wall, window or door for that block and floor. Click a chair, desk or laptop for that person's details. Click a room, rack, box, machine or fire extinguisher for its card.
- Walk through: choose a block, then walk in that block only, including its stairs. Restroom doors open and close by themselves.
- Search people (name, employee ID, extension) or stock (model number).
- Route from any place to any place, across floors and blocks, with a floor-by-floor route map and a walk-through that climbs the stairs. The From and To lists cover every floor of every block.
- Works on laptop and phone screens.
- Admin panel to create and edit buildings, floors, rooms, racks and positions.

## Technology

- Three.js 0.160 (3D), loaded from cdn.jsdelivr.net.
- One HTML file with plain JavaScript and CSS. No build step.
- Path finding: grid A* on each floor, plus a campus grid for walking between blocks.
- All staff, stock and booking data is generated sample data.
