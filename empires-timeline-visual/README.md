# Empires Timeline Visualization

**TL;DR**: An interactive web-based GeoHistogram showing the rise and fall of major world empires from 7000 BCE to 2000 CE, with geography on the x-axis (west to east) and time on the y-axis (bottom to top). Features both ellipse and organic polygon rendering modes with smooth curves.

## Purpose

This experiment recreates the "World GeoHistogram" created by the Michigan Geographic Alliance - a powerful educational tool that visualizes both the temporal and spatial extent of historical empires and civilizations. Unlike traditional timelines that only show time, the GeoHistogram adds geography as a dimension, making it easy to see:

- When empires existed (vertical position)
- Where they were located (horizontal position)
- How large and powerful they were (size of colored areas)
- Which empires overlapped in time or space

## Structure

The visualization uses:
- **7 geographic columns** (west to east): Americas, Europe, Africa, Middle East, Central & South Asia, East Asia, Oceania
- **Non-linear time scale** (7000 BCE to 2000 CE): compressed for ancient periods, stretched for recent history
- **Colored shapes**: Each empire is represented as a colored blob/oval showing its geographic and temporal extent

## Setup

Simply open `index.html` in a web browser. No build step or dependencies required.

## Deployment

This experiment is automatically deployed to GitHub Pages via GitHub Actions on every push to `main`. The site will be available at:
- `<your-username>.github.io/experiments-a/experiments/empires-timeline-visual/`
- Or with a custom domain: `danielmurnane.com/experiments/empires-timeline-visual/`

The GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) handles:
- Building the subdirectory structure
- Copying static files
- Deploying to GitHub Pages

## Technology

- Pure HTML/CSS/JavaScript
- D3.js for data-driven visualization
- SVG for scalable graphics
- Interactive features: hover for details, zoom, pan

## Data Source

Empire data extracted from the Michigan Geographic Alliance's World GeoHistogram (2010), which was funded by the National Geographic Education Foundation.

## Features

- **Dual rendering modes**: Toggle between simple ellipses (V1) and organic polygons with smooth curves (V2)
- Interactive hover tooltips showing empire names and dates
- Zoom and pan controls for exploring specific regions or time periods
- Smooth animations
- Color-coded empires for easy visual distinction
- Responsive design

## Rendering Modes

### V1: Ellipse Mode (Default)
Simple, clean ellipses representing each empire's temporal and geographic extent. Easy to read and understand.

### V2: Polygon Mode
Organic, blob-like shapes with smooth curved corners that give a more natural appearance to empire boundaries. Each polygon is procedurally generated with consistent randomness based on the empire name, creating unique but reproducible shapes.

Toggle between modes using the "Switch to Polygon Mode" / "Switch to Ellipse Mode" button.

## Data Exploration

While developing V2, we investigated using actual historical empire polygon data from the [Historical Basemaps](https://github.com/aourednik/historical-basemaps) repository, which contains GeoJSON files with real geographic boundaries for empires from 123,000 BCE to 1492 CE. Sample data was downloaded and examined (files excluded from git via .gitignore).

However, we opted for a procedural generation approach because:
1. The GeoHistogram uses abstract regional columns (not a geographic map)
2. The visualization emphasizes temporal extent (vertical) rather than spatial accuracy
3. Procedurally generated polygons create consistent, organic shapes that better serve the educational purpose

## Learnings

- **D3.js curve functions** (like `curveCatmullRomClosed`) create beautifully smooth, organic shapes from a small number of control points
- **Deterministic randomness** using empire names as seeds ensures consistent shapes across renders while still appearing natural
- **Dual rendering modes** provide flexibility: ellipses for clarity, polygons for visual appeal
- **Historical GIS data** is increasingly available in open formats (GeoJSON, shapefiles) for research and visualization projects

## Resources

- [Visual Capitalist: World's Biggest Empires](https://www.visualcapitalist.com/the-worlds-biggest-empires-of-history-on-one-epic-visual-timeline/)
- [Michigan Geographic Alliance](https://www.cmich.edu/academics/colleges/college-science-engineering/centers/michigan-geographic-alliance)
- [Historical Basemaps Repository](https://github.com/aourednik/historical-basemaps) - GeoJSON data for historical empire boundaries
- Original GeoHistogram PDF: Copyright 2010, Michigan Geographic Alliance / Central Michigan University
