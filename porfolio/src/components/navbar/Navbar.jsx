import styles from "../navbar/Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <h1>ICON</h1>
      </div>
      <div className={styles.container}>
        <ul className={styles.navList}>
          <li className={styles.navItems}>Home</li>
          <li className={styles.navItems}>About</li>
          <li className={styles.navItems}>Projects</li>
          <li className={styles.navItems}>Contact</li>
          <li className={styles.navItems}>LINDLNEND</li>
          <li className={styles.navItems}>GITHUB</li>
          <li className={styles.navItems}>X</li>
        </ul>
      </div>
    </nav>
  );
}
export default Navbar;
