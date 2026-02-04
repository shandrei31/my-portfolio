import profile from "../assets/profile.jpg";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-br from-stone-50 via-neutral-50 to-emerald-100 px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Profile Image */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center"
        >
          <img
            src={profile}
            alt="Profile"
            className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-full shadow-xl ring-4 ring-emerald-200/70"
          />
        </Motion.div>

        {/* Text Content */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            Hi, I’m{" "}
            <span className="text-emerald-700">
              Shandrei Ocaña
            </span>
          </h1>

          <p className="text-lg md:text-xl font-semibold text-slate-600 mb-4">
            Frontend Developer · BSIT Student
          </p>

          <p className="text-slate-500 leading-relaxed max-w-xl mb-8">
            Making the digital world a better place, one line of code at a time.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/projects"
              className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold shadow-md hover:bg-emerald-800 transition"
            >
              View Projects
            </Link>

            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl border border-emerald-300 text-emerald-700 font-semibold hover:bg-emerald-50 transition"
            >
              Contact Me
            </Link>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
