
const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // 🌞 Light Mode
          primary: { main: "#1e88e5" }, // أزرق حديث
         
          background: { 
            default: "#f9fafb",  // رمادي فاتح (قريب من خلفيات مواقع SaaS)
            paper: "#ffffff"     // أبيض نقي للكروت
          },
          text: {
            primary: "#111827",  // رمادي غامق للقراءة
            secondary: "#4b5563" // رمادي متوسط للعناوين الفرعية
          }
        }
      : {
          // 🌙 Dark Mode
          primary: { main: "#90caf9" }, // أزرق فاتح على الخلفية الغامقة
         
          background: { 
            default: "#0f172a",  // أزرق-رمادي غامق (قريب من Tailwind slate-900)
            paper: "#1e293b"     // كروت بلون أفتح شوية
          },
          text: {
            primary: "#f9fafb",  // أبيض تقريبًا
            secondary: "#cbd5e1" // رمادي فاتح للنصوص الثانوية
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
