import { motion as Motion } from "framer-motion";

export default function Skills() {
  const skills = [
    {
      name: "React",
      description: "Building interactive UIs with components and hooks",
    },
    {
      name: "JavaScript",
      description: "Creating interactive features and handling web logic",
    },
    {
      name: "Tailwind CSS",
      description: "Styling efficiently with utility-first classes",
    },
    {
      name: "HTML",
      description: "Structuring and organizing web content",
    },
    {
      name: "CSS",
      description: "Responsive layouts and modern styling techniques",
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-neutral-50 to-emerald-100 px-6">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl w-full bg-white/90 backdrop-blur p-10 rounded-2xl shadow-md"
      >
        <h2 className="text-3xl font-extrabold mb-10 text-center text-slate-800">
          My <span className="text-emerald-700">Skills</span>
        </h2>

        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <Motion.li
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              whileHover={{ y: -4 }}
              className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm text-center hover:shadow-md transition"
            >
              <p className="font-semibold text-slate-800 mb-2">
                {skill.name}
              </p>
              <p className="text-sm text-slate-500">
                {skill.description}
              </p>
            </Motion.li>
          ))}
        </ul>
      </Motion.div>
    </section>
  );
}
