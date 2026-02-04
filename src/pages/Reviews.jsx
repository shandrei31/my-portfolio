import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Reviews() {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(stored);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const newReview = { id: Date.now(), name, comment };
    const updated = [...reviews, newReview];
    localStorage.setItem("reviews", JSON.stringify(updated));
    setReviews(updated);
    setName("");
    setComment("");
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen px-6 md:px-16 py-20 grid md:grid-cols-2 gap-10 bg-linear-to-br from-stone-50 via-neutral-50 to-emerald-100"
    >
      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          Leave a Review
        </h2>

        <input
          className="w-full border border-slate-200 p-3 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <textarea
          className="w-full border border-slate-200 p-3 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="Your Comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />

        <button className="bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-800 transition">
          Submit Review
        </button>
      </motion.form>

      {/* Reviews List */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          Reviews
        </h2>

        <ul className="space-y-4">
          <AnimatePresence>
            {reviews.map((r) => (
              <motion.li
                key={r.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="bg-white/90 backdrop-blur p-5 rounded-2xl shadow-md"
                layout
              >
                <Link
                  to={`/reviews/${r.id}`}
                  className="text-emerald-700 font-semibold hover:underline"
                >
                  {r.name}
                </Link>

                <p className="text-slate-600 mt-1 truncate">
                  {r.comment}
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </motion.div>
    </motion.section>
  );
}
