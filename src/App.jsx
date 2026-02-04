import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Reviews from "./pages/Reviews";
import ReviewDetail from "./pages/ReviewDetail";
import Contact from "./pages/Contact";


export default function App() {
return (
<Routes>
<Route path="/" element={<MainLayout />}>
<Route index element={<Home />} />
<Route path="about" element={<About />} />
<Route path="skills" element={<Skills />} />
<Route path="projects" element={<Projects />} />
<Route path="reviews" element={<Reviews />} />
<Route path="reviews/:id" element={<ReviewDetail />} />
<Route path="contact" element={<Contact />} />
</Route>
</Routes>
);
}