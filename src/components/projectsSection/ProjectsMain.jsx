import ProjectsText from "./ProjectsText";
import SingleProjects from "./SingleProjects";

import { motion } from "framer-motion";
import { fadeIn } from "../framerMotion/variant";

const projects = [
  {
    name: "About Renato",
    year: "Dez2024",
    align: "right",
    image: "/images/website-01.png",
    link: "https://projeto-portfolio-coral-eight.vercel.app/",
  },
  {
    name: "Chronos Pomodoro",
    year: "Ago2025",
    align: "left",
    image: "/images/website-02.png",
    link: "https://chronos-pomodoro-two-blue.vercel.app/",
  },
  {
    name: "TaskFlow",
    year: "Jul2025",
    align: "right",
    image: "/images/website-03.png",
    link: "https://to-do-list-psi-green.vercel.app/",
  },
  {
    name: "StreamOn",
    year: "Sep2024",
    align: "left",
    image: "/images/website-04.png",
    link: "https://renatos1.github.io/Projeto-Streaming/",
  },
];

const ProjectsMain = () => {
  return (
    <div id="projects" className="max-w-[1200px] mx-auto px-4">
      <motion.div
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
      >
        <ProjectsText />
      </motion.div>

      <div className="flex flex-col gap-20 max-w-[900px] mx-auto mt-12">
        {projects.map((project, index) => {
          return (
            <SingleProjects
              key={index}
              name={project.name}
              year={project.year}
              align={project.align}
              image={project.image}
              link={project.link}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProjectsMain;
