import { useTheme } from "../../context/ThemeContext";
import styles from "../MainPage/MainPage.module.css";

export function MainPage() {
  const { theme } = useTheme();

  const themeClass = theme == "light" ? styles.light : styles.dark;

  return (
    <div className={`${themeClass}`}>
      <h1>Hello World</h1>
    </div>
  );
}

export default MainPage;
