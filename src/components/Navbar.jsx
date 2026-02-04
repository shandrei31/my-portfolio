import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-xl text-sm font-medium transition-all
     ${
       isActive
         ? "bg-emerald-700 text-white shadow-sm"
         : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
     }`;

  return (
    <nav className="sticky top-0 z-50 bg-linear-to-r from-stone-50 via-white to-emerald-50 backdrop-blur border-b border-emerald-100">
      <div className="w-full px-6 md:px-16 py-4 flex items-center gap-2">
        
       
        <span className="text-lg font-bold text-emerald-700 mr-auto">
          Shandrei
          <span className="text-emerald-600">.</span>
        </span>

    
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/skills" className={linkClass}>Skills</NavLink>
        <NavLink to="/projects" className={linkClass}>Projects</NavLink>
        <NavLink to="/reviews" className={linkClass}>Reviews</NavLink>

      
        <NavLink
          to="/contact"
          className="ml-3 px-5 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold shadow hover:bg-emerald-800 transition"
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
