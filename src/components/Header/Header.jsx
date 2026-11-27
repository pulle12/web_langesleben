import { NavLink } from "react-router-dom";
import logoMark from "../../assets/logo-mark.svg";
import styles from "./Header.module.css";

const linkClass = ({ isActive }) =>
  `${styles.link} ${isActive ? styles.active : ""}`;

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.logo} aria-label="Langes Leben – zur Startseite">
          <img src={logoMark} alt="" className={styles.logoMark} width="48" height="48" />
          <span className={styles.logoText}>
            <span>Langes <span className={styles.logoAccent}>Leben</span></span>
            <small className={styles.logoClaim}>miteinander gesund &amp; lebendig</small>
          </span>
        </NavLink>
        <nav className={styles.nav}>
          <NavLink to="/" end className={linkClass}>Start</NavLink>
          <NavLink to="/projekt" className={linkClass}>Projekt</NavLink>
        </nav>
      </div>
    </header>
  );
}