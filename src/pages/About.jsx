import { motion as Motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-br from-stone-50 via-neutral-50 to-emerald-100 px-6">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl w-full bg-white/90 backdrop-blur p-10 rounded-2xl shadow-md"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-slate-800">
          About <span className="text-emerald-700">Me</span>
        </h2>

        <p className="text-slate-600 leading-relaxed text-center mb-4">
          I'm a frontend developer focused on building clean, responsive, and
          user-friendly web experiences. With a passion for creating intuitive
          interfaces, I combine modern web technologies with design principles
          to deliver engaging digital solutions.
        </p>

        <p className="text-slate-600 leading-relaxed text-center mb-4">
          I specialize in React and modern JavaScript, leveraging tools like
          Tailwind CSS to build scalable applications. I'm committed to
          continuous learning and staying updated with the latest web
          development trends.
        </p>

        <p className="text-slate-600 leading-relaxed text-center">
          When I'm not coding, I enjoy exploring new technologies, contributing
          to open-source projects, and collaborating with other developers to
          create meaningful web experiences.
        </p>
      </Motion.div>
    </section>
  );
}
