import styles from './SiteHeader.module.css';
import { NavLink } from "react-router";
import { Anchor } from "../ui/Anchor";

export function SiteHeader() {
  return (
    <header className={styles.siteHeader}>
      <NavLink className={styles.brand} to="/" aria-label="Home">
        JS<span>.</span>
      </NavLink>

      <nav className={styles.mainNav} aria-label="Main navigation">
        <NavLink to="/" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
          Home
        </NavLink>
        <NavLink to="/projects" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
          Projects
        </NavLink>
        <NavLink to="/resume" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
          About
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
          Contact
        </NavLink>
      </nav>

      <a className={styles.availability} href="#contact">
        <span className={styles.availabilityDot} />
        <span>Available for work</span>
      </a>
    </header>
  )
}