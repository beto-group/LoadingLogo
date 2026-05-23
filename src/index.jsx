const { useState, useEffect } = dc;
const { LoadingLogo } = await dc.require(dc.resolvePath("LOADING LOGO/src/App.jsx"));

const RootView = () => {
  const [stamp, setStamp] = useState(0);

  useEffect(() => {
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
    };
  }, [stamp]);

  return <LoadingLogo key={stamp} />;
};

return { View: RootView };
