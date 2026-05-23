<div align="center">
  <img src="assets/BETO_Logo_T_Loading.svg" width="100" />
  <br/>
  <h1>Loading Logo</h1>
  <h3>Specific resilient branding loader</h3>
  <br/>
  <a href="https://beto.group">
    <img src="https://img.shields.io/badge/WEBSITE-8152eb?style=for-the-badge&logo=Web&logoColor=white" alt="WEBSITE">
  </a>
  <a href="https://discord.gg/beto">
    <img src="https://img.shields.io/badge/DISCORD-8152eb?style=for-the-badge&logo=discord&logoColor=white" alt="DISCORD">
  </a>
  <a href="https://github.com/sponsors/beto-group">
    <img src="https://img.shields.io/badge/SPONSOR-8152eb?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="SPONSOR">
  </a>
  <br/>
  <br/>
  <!-- BOTTOM GOLD TAXONOMY -->
  <img src="https://img.shields.io/badge/TARGET-DATACORE-000?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNGRkUxNjUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48ZWxsaXBzZSBjeD0iMTIiIGN5PSI1IiByeD0iOSIgcnk9IjMiLz48cGF0aCBkPSJNIDMgNXYxNGE5IDMgMCAwIDAgMTggMHYtMTQiLz48cGF0aCBkPSJNIDMgMTJhOSAzIDAgMCAwIDE4IDAiLz48L3N2Zz4=" alt="TARGET">
  <img src="https://img.shields.io/badge/SECURITY-SANDBOXED-000?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNGRkUxNjUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjAgMTNjMCA1LTMuNSA3LjUtNy42NiA4Ljk1YTEgMSAwIDAgMS0uNjctLjAxQzcuNSAyMC41IDQgMTggNCAxM1Y2YTEgMSAwIDAgMSAxLTFjMiAwIDQuNS0xLjIgNi4yNC0yLjcyYTEuMTcgMS4xNyAwIDAgMSAxLjUyIDBDMTQuNTEgMy44MSAxNyA1IDE5IDVhMSAxIDAgMCAxIDEgMXoiLz48L3N2Zz4=" alt="SECURITY">
  <img src="https://img.shields.io/badge/RUNTIME-PUREJS-000?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNGRkUxNjUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTQuNSAySDZhMiAyIDAgMCAwLTIgMnYxNmEyIDAgMCAwIDAgMiAyaDEyYTIgMiAwIDAgMCAyLTJWNy41TDE0LjUgMnoiLz48cG9seWxpbmUgcG9pbnRzPSIxNCAyIDE0IDggMjAgOCIvPjxsaW5lIHgxPSIxNiIgeDI9IjgiIHkxPSIxMyIgeTI9IjEzIi8+PGxpbmUgeDE9IjE2IiB4Mj0iOCIgeTE9IjE3IiB5Mj0iMTciLz48bGluZSB4MT0iMTAiIHgyPSI4IiB5MT0iOSIgeTI9IjkiLz48L3N2Zz4=" alt="RUNTIME">
  <hr>
</div>

<div align="center">
  <img src="assets/loadinglogo.clip.gif" width="100%" />
</div>

A specific, resilient component designed to locate and display the animated BETO logo using fuzzy search and session-based caching.

## Component Features

### Fuzzy File Search
Instead of requiring a hardcoded path, it only needs the filename (`BETO_Logo_T_Loading.svg`). It then uses the `Fuse.js` library to perform a fuzzy search across the entire vault to find the best matching file.

### Efficient Session-Level Script Caching
Intelligently checks if `Fuse.js` has already been loaded **in the current Obsidian session** by using a global window object as a cache. If the script is not in the session cache, it downloads it from a CDN. This prevents re-downloading the script if the component is used multiple times in different notes without restarting Obsidian.

### Graceful Fade-In Animation
The component initially renders an invisible `<img>` tag. Once the browser has fully downloaded the image, it smoothly fades it into view, preventing a jarring "pop-in."

## Directory Index

| File/Folder | Description |
| ----------- | ----------- |
| [src/App.jsx](src/App.jsx) | UI Logic Coordinator |
| [src/index.jsx](src/index.jsx) | Default view bootstrapper & FullTab Injector |
| [data/mcp_commands.json](data/mcp_commands.json) | Local agent control loop daemon |
| [LOADING LOGO.md](LOADING%20LOGO.md) | Standard Obsidian active rendering leaf |
| [METADATA.md](METADATA.md) | Universal metadata manifest |

<hr>
<br>

<div align="center">
   <a href="https://github.com/beto-group">
      <img src="https://avatars.githubusercontent.com/u/149989002?s=48&v=4" width="24" style="border-radius: 50%;">
   </a>
   <br>
   <b>Built by beto.group</b>
</div>
