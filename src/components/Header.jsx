import { useSettings } from "../SettingsContext";

export default function Header() {
  const { language } = useSettings();

  const title = language === "en" ? "Welcome" : "ยินดีต้อนรับ";

  return (
    <header style={{ padding: "20px", textAlign: "center" }}>
      <h1>{title}</h1>
    </header>
  );
}