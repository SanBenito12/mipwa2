# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Progressive Web Application (PWA) demo written in vanilla HTML, CSS, and JavaScript. The app demonstrates PWA capabilities including service worker functionality, chart generation using Quickchart.io, and canvas drawing functionality.

## Architecture

- **index.html**: Main application entry point containing the UI and core functionality
- **manifest.json**: PWA manifest defining app metadata, icons, and display settings
- **sw.js**: Service Worker that intercepts fetch requests and redirects image requests (jpg → unicorn.png, png → utp.png)
- **lib1.js**: Contains Quickchart class for generating pie charts via URL parameters
- **lib2.js**: Canvas drawing utilities for creating line patterns
- **Images**: PNG files for app icons and demo content (hola.png, unicorn.png, utp.png, homescreen*.png)

## Development Commands

This is a static web application with no build process or package manager. To develop:

- Serve files using any HTTP server (e.g., `python -m http.server` or `npx serve`)
- Open index.html in a browser to test PWA functionality
- Service Worker requires HTTPS or localhost for registration

## Key Features

- **PWA Functionality**: Installable app with service worker caching
- **Chart Generation**: Dynamic charts via Quickchart.io API using URL parameters
- **Canvas Drawing**: Interactive drawing with mouse and touch support
- **Image Interception**: Service worker redirects image requests for demo purposes

## URL Parameters

The application accepts URL parameters:
- `n`: Used by lib1.js for chart configuration
- `d`: Defines chart data segments (e.g., `?n=1&d=4`)