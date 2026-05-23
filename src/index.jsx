const { useState, useEffect } = dc;
const { LoadingLogo } = await dc.require(dc.resolvePath("LOADING LOGO/src/App.jsx"));

// FullTab Stylesheet Injector for immersive full pane mode
const immersiveCss = `
  .workspace-leaf-content[data-type="markdown"] .view-header {
    display: none !important;
  }
  .workspace-leaf-content[data-type="markdown"] .view-content {
    padding: 0 !important;
    overflow: hidden !important;
  }
  .status-bar {
    display: none !important;
  }
  .markdown-source-view.mod-cm6 .cm-scroller {
    padding: 0 !important;
  }
`;

const RootView = () => {
  const [stamp, setStamp] = useState(0);

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.id = "loading-logo-immersive";
    styleEl.innerHTML = immersiveCss;
    document.head.appendChild(styleEl);
    
    const cmdFile = dc.resolvePath("LOADING LOGO/data/mcp_commands.json");
    // Polling watch daemon
    const interval = setInterval(async () => {
      try {
        if (!cmdFile) return;
        const stat = await app.vault.adapter.stat(cmdFile);
        if (stat && stat.mtime > stamp) {
          setStamp(stat.mtime);
        }
      } catch (e) {
        // Ignore file not found
      }
    }, 2000);

    return () => {
      clearInterval(interval);
      const existing = document.getElementById("loading-logo-immersive");
      if (existing) existing.remove();
    };
  }, [stamp]);

  return <LoadingLogo key={stamp} />;
};

return { View: RootView };
