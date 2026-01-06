import { NavLink, Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">
        <Link to="/">React Router Demo</Link>
      </h1>
      <nav className="space-x-4">
        <NavLink to="/" className={({isActive}) => isActive ? "font-bold underline" : undefined} end>
          Home
        </NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? "font-bold underline" : undefined}>
          About
        </NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? "font-bold underline" : undefined}>
          Contact Us
        </NavLink>
        <NavLink to="/github" className={({isActive}) => isActive ? "font-bold underline" : undefined}>
          GitHub
        </NavLink>
      </nav>
    </header>
  );
}
