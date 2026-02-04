import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-stone-50 via-neutral-50 to-emerald-100"
    >
      <div className="w-full max-w-lg bg-white/90 backdrop-blur rounded-2xl shadow-md p-10 text-center">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-4">
          Get in <span className="text-emerald-700">Touch</span>
        </h2>

        <p className="text-slate-600 mb-8">
          Feel free to reach out for collaborations, or just a friendly hello!
        </p>

        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-700"
          >
            <span className="font-medium">Email:</span>{" "}
            <a
              href="mailto:dreishan7@gmail.com"
              className="text-emerald-700 hover:underline"
            >
              dreishan7@gmail.com
            </a>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-700"
          >
            <span className="font-medium">GitHub:</span>{" "}
            <a
              href="https://github.com/shandrei31"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 hover:underline"
            >
              github.com/shandrei31
            </a>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-700"
          >
            <span className="font-medium">📱:</span>{" "}
            <span className="text-slate-700">
              +63&nbsp;920&nbsp;495&nbsp;1447
            </span>
          </motion.p>
        </div>
      </div>
    </motion.section>
  );
}
