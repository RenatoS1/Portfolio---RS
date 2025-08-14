import AboutMeMain from "./components/AboutMeSection/AboutMeMain"
import ContactMeMain from "./components/contactMeSection/ContactMeMain"
import ExperienceMain from "./components/experienceSection/ExperienceMain"
import FooterMain from "./components/footer/FooterMain"
import HeroGradient from "./components/heroSection/HeroGradient"
import HeroMain from "./components/heroSection/HeroMain"
import SubHeroSection from "./components/heroSection/SubHeroSection"
import NavbarMain from "./components/NavBar/NavbarMain"
import ProjectsMain from "./components/projectsSection/ProjectsMain"
import SkillsMain from "./components/SkillsSection/SkillsMain"
import SubSkills from "./components/SkillsSection/SubSkills"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

function App() {


  return (
    <main className="font-body text-white relative overflow-hidden">
      <NavbarMain />
      <HeroMain />
      <HeroGradient />
      <SubHeroSection />
      <AboutMeMain />
      <SkillsMain />
      <SubSkills />
      <ExperienceMain />
      <ProjectsMain />
      <ContactMeMain />
      <FooterMain />
      {/* ToastContainer para as notificações */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </main>
  )
}

export default App
