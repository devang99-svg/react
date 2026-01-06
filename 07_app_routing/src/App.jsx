import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";   
import Home from "./pages/Home.jsx";            
import About from "./pages/About.jsx";          
import Contact from "./pages/ContactUs.jsx";    
import GitHub from "./pages/Github.jsx";        

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/github" element={<GitHub />} />
        </Routes>
      </Layout>
    </Router>
  );
}
