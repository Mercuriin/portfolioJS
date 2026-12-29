import './App.css'
// import { Carousel } from './components/ui/Carousel/Carousel'
// import { CarouselSlide } from './components/ui/Carousel/CarouselSlide'
// import { Anchor } from './components/ui/Anchor'
// import { ProfilePanel } from './features/Profile/ProfilePanel'
// import { ClientFlowSlide } from './features/ProjectShowcase/ProjectSlide/ClientFlowSlide'
// import { ElematesSlide } from './features/ProjectShowcase/ProjectSlide/Elemates'
// import { LighthouseKeeperSlide } from './features/ProjectShowcase/ProjectSlide/LighthouseKeeper'
// import { PortfolioJSSlide } from './features/ProjectShowcase/ProjectSlide/PortfolioJS'
// import { RiibirthSlide } from './features/ProjectShowcase/ProjectSlide/RiibirthSlide'
// import { RoadBoundSlide } from './features/ProjectShowcase/ProjectSlide/RoadBound'
// import { UnderbrewedSlide } from './features/ProjectShowcase/ProjectSlide/Underbrewed'

import {Routes, Route} from "react-router";
import {HomePage} from "./pages/HomePage";
import {ResumePage} from "./pages/ResumePage";
import {ProjectsPage} from "./pages/ProjectsPage";
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';

// function SiteHeader() {
//   return (
//     <header className="site-header">
//       <a className="brand" href="/" aria-label="Home">
//         JS<span>.</span>
//       </a>

//       <nav className="main-nav" aria-label="Main navigation">
//         <Anchor variant='muted' href="#work">Projects</Anchor>
//         <Anchor href="#about">About</Anchor>
//         <Anchor href="#contact">Contact</Anchor>
//       </nav>

//       <a className="availability" href="#contact">
//         <span className="availability-dot" />
//         <span>Available for work</span>
//       </a>
//     </header>
//   )
// }

// function HeroSection() {
//   return (
//     <section className="hero-section">
//       <div className="hero-content">
//         <p className="eyebrow">
//           <span className="eyebrow-line" />
//           WEB & GAME DEVELOPER
//         </p>

//         <h1>
//           Building digital
//           <br />
//           worlds<span>.</span>
//         </h1>

//         <p className="hero-description">
//           Creating web applications, interactive experiences and
//           creative experiments. Combining practical engineering
//           with a passion for thoughtful digital design.
//         </p>

//         <div className="hero-actions">
//           <a className="button button-primary" href="#work">
//             Explore my work <span aria-hidden="true">↗</span>
//           </a>

//           <a className="text-link" href="#about">
//             Get to know me <span aria-hidden="true">↓</span>
//           </a>
//         </div>
//       </div>
//       <ProfilePanel>

//       </ProfilePanel>
//       {/* <aside className="profile-panel" aria-label="Developer profile">
//         <div className="panel-heading">
//           <span>PLAYER PROFILE</span>
//           <span className="panel-id">ID: 001</span>
//         </div>

//         <div className="profile-avatar">
//           <div className="avatar-orbit avatar-orbit-outer" />
//           <div className="avatar-orbit avatar-orbit-inner" />
//           <div className="avatar-core">JS</div>
//           <span className="avatar-marker">01</span>
//         </div>

//         <div className="profile-name">
//           <span className="meta-label">CURRENT CLASS</span>
//           <h2>Developer</h2>
//           <p>Building things for the web.</p>
//         </div>

//         <div className="profile-divider" />

//         <div className="profile-stats">
//           <div>
//             <span className="meta-label">FOCUS</span>
//             <strong>Full-stack</strong>
//           </div>
//           <div>
//             <span className="meta-label">SPECIALTY</span>
//             <strong>Web apps</strong>
//           </div>
//         </div>

//         <div className="profile-footer">
//           <span>STATUS</span>
//           <span className="status-value">
//             <span className="availability-dot" />
//             ACTIVE
//           </span>
//         </div>
//       </aside>

//       <Card variant='default'>
//         <CardHeader>
//           Card
//           <Badge variant='info'>Active</Badge>
//         </CardHeader>

//         <CardContent>
//           A card to showcase the component
//           <ProgressBar variant='active' label='Progress' value={72}></ProgressBar>
//         </CardContent>

//         <CardFooter>
//           <Badge variant='neutral'>TypeScript</Badge>
//           <Badge variant='neutral'>React</Badge>
//         </CardFooter>
//       </Card>

//       <Card variant='default'>
//         <CardHeader>
//           Card
//           <Badge variant='info'>Active</Badge>
//         </CardHeader>

//         <CardContent>
//           A card to showcase the component
//           <ProgressBar variant='active' label='Progress' value={72}></ProgressBar>
//         </CardContent>

//         <CardFooter>
//           <Badge variant='neutral'>TypeScript</Badge>
//           <Badge variant='neutral'>React</Badge>
//         </CardFooter>
//       </Card> */}
//     </section>
//   )
// }

// function FeaturedWork() {
//   return (
//     <section className="work-section" id="work">
//       <div className="section-heading">
//         <div>
//           <p className="eyebrow">
//             <span className="eyebrow-line" />
//             QUEST LOG
//           </p>
//           <h2>Active projects<span>.</span></h2>
//         </div>

//         {/* <span className="section-index">01 / CURRENT QUESTS</span> */}
//       </div>

//       <Carousel>
//         <CarouselSlide title='ClientFlow'>
//           <ClientFlowSlide/>
//         </CarouselSlide>
//         <CarouselSlide title='Riibirth'>
//           <RiibirthSlide/>
//         </CarouselSlide>
//         <CarouselSlide title='Elemates'>
//           <ElematesSlide/>
//         </CarouselSlide>
//         <CarouselSlide title='PortfolioJS'>
//           <PortfolioJSSlide/>
//         </CarouselSlide>
//         <CarouselSlide title='Underbrewed'>
//           <UnderbrewedSlide/>
//         </CarouselSlide>
//         <CarouselSlide title='RoadBound'>
//           <RoadBoundSlide/>
//         </CarouselSlide>
//         <CarouselSlide title='LighthouseKeeper'>
//           <LighthouseKeeperSlide/>
//         </CarouselSlide>
//       </Carousel>
//     </section>
//   )
// }

// // function App() {
// //   return (
// //     <div className="site-shell">
// //       <SiteHeader />

// //       <main>
// //         <HeroSection />
// //         <FeaturedWork />
// //       </main>

// //       <footer className="site-footer" id="contact">
// //         <p>© 2026 JANNICK SICKEL. BUILT WITH CARE.</p>
// //         <a href="mailto:fake@mail.de">GET IN TOUCH ↗</a>
// //       </footer>
// //     </div>
// //   )
// // }

// // export default App

export default function App() {
  return(
    <div className="site-shell">
      <SiteHeader />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/resume' element={<ResumePage />} />
          <Route path='/projects' element={<ProjectsPage />} />
        </Routes>
      <SiteFooter />
    </div>
  )
}