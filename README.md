# Nexus Homepage — SPFx Web Part

IMF Nexus intranet homepage built as a SharePoint Framework (SPFx) 1.20.0 web part, ready to develop in **GitHub Codespaces** with zero local setup.

---

## Quick Start — GitHub Codespaces

### 1. Open in Codespaces

1. Push this repo to GitHub
2. Click **Code → Codespaces → New codespace**
3. Wait for the container to build (uses `m365pnp/spfx:1.20.0` image — ~2 min first time)
4. All dependencies install automatically via `postCreateCommand`

### 2. Trust the Dev Certificate

The first time you serve, SPFx generates an SSL cert. You must trust it locally:

```bash
gulp trust-dev-cert
```

Then download the cert from the Codespace and install it in your OS certificate store:
- **Windows**: Double-click → Install → Local Machine → Trusted Root
- **Mac**: Keychain Access → trust the cert

### 3. Serve the Web Part

```bash
gulp serve
```

This starts the dev server on port **4321**. Codespaces will auto-forward the port.

### 4. Open the Workbench

Navigate to your SharePoint tenant workbench:

```
https://<your-tenant>.sharepoint.com/_layouts/workbench.aspx
```

Add the **"Nexus Home"** web part from the toolbox.

---

## Project Structure

```
nexus-homepage/
├── .devcontainer/
│   └── devcontainer.json          # Codespaces config (m365pnp/spfx:1.20.0)
├── config/
│   ├── config.json                # Bundle entry points
│   ├── package-solution.json      # SPFx package config
│   ├── serve.json                 # Dev server (hostname: 0.0.0.0 for Codespaces)
│   └── write-manifests.json
├── src/
│   └── webparts/nexusHome/
│       ├── NexusHomeWebPart.ts        # Web part entry class
│       ├── NexusHomeWebPart.manifest.json
│       ├── components/
│       │   ├── NexusHome.tsx          # Main React component
│       │   └── INexusHomeProps.ts     # Props interface
│       └── styles/
│           └── NexusHome.module.scss  # CSS Modules stylesheet
├── package.json
├── tsconfig.json
├── gulpfile.js
└── .eslintrc.js
```

---

## Web Part Properties

Configure via the property pane (edit mode in SharePoint):

| Property   | Default         | Description                          |
|------------|-----------------|--------------------------------------|
| `userName` | Logged-in user  | Override display name in hero banner |
| `userTitle`| `IMF Staff`     | Job title shown in hero banner       |

In production, `this.context.pageContext.user.displayName` is used automatically.

---

## Sections

| Section | Description |
|---|---|
| **Top Navigation** | Nexus logo, nav links, search, icons, user avatar |
| **Hero Banner** | Animated bubble background, welcome message, user info |
| **My Assignments** | Scrollable cards with On Time / Due Soon / Late badges |
| **Recently Accessed** | Tabbed file list (All / Folders / Files) |
| **Favourites** | Starred files with tab filter |
| **Reserved Documents** | Legal hold docs with expiry indicators |
| **Enterprise** | Sortable folder table with checkboxes |
| **Footer** | IMF copyright + social links |

---

## Build & Package

```bash
# Development
gulp serve

# Production build
gulp bundle --ship
gulp package-solution --ship
# → Upload solution/nexus-homepage.sppkg to your App Catalog
```

---

## Codespaces Port Notes

`config/serve.json` is set to `"hostname": "0.0.0.0"` which is required for Codespaces to correctly forward port 4321 to the remote host instead of binding only to localhost.

---

## Next Steps

- Replace mock data arrays in `NexusHome.tsx` with real SharePoint REST API / Graph API calls
- Use `this.context.spHttpClient` for SharePoint list data (assignments, recent files)
- Use `this.context.msGraphClientFactory` for user profile data
- Add `@microsoft/mgt-react` for richer M365 components (People picker, Agenda, etc.)
