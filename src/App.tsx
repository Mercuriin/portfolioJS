import './App.css'
import {Routes, Route} from "react-router";
import {HomePage} from "./pages/HomePage";
import {ResumePage} from "./pages/ResumePage";
import {ProjectsPage} from "./pages/ProjectsPage";
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';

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