import '.././App.css'
import styles from './HomePage.module.css'
import { ProfilePanel } from '.././features/Profile/ProfilePanel'
import { Link } from 'react-router'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { ProjectShowcase } from '../features/ProjectShowcase/ProjectShowcase'

function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className="hero-content">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          WEB & GAME DEVELOPER
        </p>

        <h1>
          Building digital
          <br />
          worlds<span>.</span>
        </h1>

        <p className="hero-description">
          Creating web applications, interactive experiences and
          creative experiments. Combining practical engineering
          with a passion for thoughtful digital design.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <span aria-hidden="true">↗</span>
          </a>

          <a className="text-link" href="#about">
            Get to know me <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <Link to="/resume">
        <ProfilePanel/>
      </Link>
    </section>
  )
}

function FeaturedWork() {
  return (
    <section className={styles.workSection} id="work">
      <ProjectShowcase/>
    </section>
  )
}

export function HomePage() {
  return (
    <div className="pageContainer">
      {/* <SiteHeader /> */}

      <main>
        <HeroSection />
        <FeaturedWork />
      </main>

      {/* <SiteFooter/> */}
    </div>
  )
}