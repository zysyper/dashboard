
const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // 🌞 Light Mode
          primary: { main: "#1e88e5" },
          background: { 
            default: "#f9fafb",
            paper: "#ffffff"
          },
          text: {
            primary: "#111827",
            secondary: "#4b5563"
          }
        }
      : {
          // 🌙 Dark Mode
          primary: { main: "#90caf9" },
         
          background: { 
            default: "#0f172a",
          },
          text: {
            primary: "#f9fafb",
            secondary: "#cbd5e1"
          }
        }),
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h1: { fontWeight: 700, fontSize: "2.25rem" },
    h2: { fontWeight: 600, fontSize: "1.75rem" },
    h3: { fontWeight: 600, fontSize: "1.5rem" },
    body1: { fontSize: "1rem", lineHeight: 1.6 },
    body2: { fontSize: "0.875rem", lineHeight: 1.6 },
  },
});


export default getDesignTokens;
