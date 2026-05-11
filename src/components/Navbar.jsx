import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import "../styles/style.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleScroll = (id) => {
    navigate("/");

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  return (
    <div id="navbar">
      <img src={logo} alt="Food Lover Logo" />

      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("about");
              }}>
              About
            </Link>
          </li>

          <li>
            <Link to="/menu">Menu</Link>
          </li>

          <li>
            <Link
              to="/"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("gallery");
              }}>
              Gallery
            </Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>

          <li>
            <Link to="/cart">Cart 🛒</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
