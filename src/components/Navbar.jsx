import { Link } from "react-router-dom";

import "../styles/navbar.css";

export default function Navbar(){

return(

<nav className="navbar">

<h1>

🎬 JuzzWatch

</h1>

<div className="nav-links">

<Link to="/">Home</Link>

<Link to="/favorites">

Favorites

</Link>

</div>

</nav>

);

}