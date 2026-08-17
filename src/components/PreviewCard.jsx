import { useSettings } from "../SettingsContext";

export default function PreviewCard() {
  const { theme, language } = useSettings();

  const message =
    language === "en"
      ? "This is your preference preview."
      : "นี่คือหน้าตัวอย่างการตั้งค่า";

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px", borderRadius: "8px" }}>
      <h3>Preview Card</h3>
      <p><strong>Current Theme:</strong> {theme}</p>
      <p><strong>Current Language:</strong> {language}</p>
      <p>{message}</p>
    </div>
  );
}