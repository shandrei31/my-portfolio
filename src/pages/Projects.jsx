// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const projects = [
  {
    title: "Unsplash Gallery",
    description: "A responsive gallery app that fetches images from the Unsplash API.",
    tech: ["React", "Tailwind", "JavaScript"],
    link: "https://unsplash-gallery-beta.vercel.app/",
  },
  {
    title: "CRUD NOTES APP",
    description: "A full-stack CRUD application for managing notes with a clean UI.",
    tech: ["React", "JavaScript", "Tailwind"],
    link: "https://github.com/shandrei31/crud-shandrei.git",
  },
  {
    title: "Youtube Clone",
    description: "A responsive YouTube clone built with modern frontend tools.",
    tech: ["React", "Tailwind", "JavaScript"],
    link: "https://github.com/shandrei31/-Option-A-Practical-Exam-Cloning-YouTube-UI-Shandrei-Ocana.git",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const card = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-linear-to-br from-stone-50 via-neutral-50 to-emerald-100 px-6 md:px-16 py-20"
    >
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-14"
      >
        My <span className="text-emerald-700">Projects</span>
      </motion.h2>

     
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={card}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 260 }}
            className="p-6 rounded-2xl bg-white/90 backdrop-blur shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              {project.title}
            </h3>

            <p className="text-slate-600 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm rounded-full bg-emerald-50 text-emerald-700 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-emerald-700 font-semibold hover:underline"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
