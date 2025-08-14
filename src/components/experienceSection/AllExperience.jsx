import { FaArrowRight } from "react-icons/fa";
import SingleExperience from "./SingleExperience";

import { motion } from "framer-motion";
import { fadeIn } from "../framerMotion/variant";

const experiences = [
  {
    job: "Front-End Student",
    company: "Personal Projects",
    date: "2024 - Present",
    responsibilities: [
      "Learning JavaScript, React, and modern web development practices.",
      "Developing responsive user interfaces using HTML, CSS, and TailwindCSS.",
      "Practicing component-based architecture with React.",
    ],
  },
  {
    job: "Self-Taught Developer",
    company: "Online Platforms",
    date: "2024 - Present",
    responsibilities: [
      "Completing coding challenges and exercises on learning platforms.",
      "Building small applications to apply and test new skills.",
      "Exploring different tools and libraries to improve workflow.",
    ],
  },
  {
    job: "Independent Learner",
    company: "Git & GitHub",
    date: "2024 - Present",
    responsibilities: [
      "Managing code versions and commits with Git.",
      "Publishing, updating, and maintaining repositories on GitHub.",
      "Collaborating with open-source projects for practice.",
    ],
  },
];

const AllExperience = () => {
  return (
    <div className="flex md:flex-row sm:flex-col items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 2 ? (
              <motion.div
                variants={fadeIn("right", 0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0 }}
              >
                <FaArrowRight className="text-6xl text-orange lg:block sm:hidden" />
              </motion.div>
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperience;
