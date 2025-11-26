import { useTheme } from "../../context/ThemeContext";

function ThemeToggle() {
  const { theme, themeToggle } = useTheme();

  return <button onClick={themeToggle}>Click</button>;
}

export default ThemeToggle;
