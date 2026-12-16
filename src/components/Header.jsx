import {Link} from "react-router-dom";

function Header() {
    return (

<header className="bg-cyan-200 text-cyan-800 p-4">
      <nav className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/resume">Resume</Link>
      </nav>
    </header>
    );
}

export default Header;
