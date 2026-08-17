import { useSettings } from "../SettingsContext";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px", borderRadius: "8px" }}>
      <h3>Settings</h3>
      <div style={{ marginBottom: "10px" }}>
        <label>Theme: </label>
        <button onClick={() => setTheme("light")} disabled={theme === "light"}>Light</button>
        <button onClick={() => setTheme("dark")} disabled={theme === "dark"} style={{ marginLeft: "5px" }}>Dark</button>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Language: </label>
        <button onClick={() => setLanguage("en")} disabled={language === "en"}>EN</button>
        <button onClick={() => setLanguage("th")} disabled={language === "th"} style={{ marginLeft: "5px" }}>TH</button>
      </div>

      <button onClick={resetSettings}>Reset Settings</button>
    </div>
  );
}