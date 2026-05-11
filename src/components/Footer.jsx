import { Link } from "react-router-dom";
import img1 from "../assets/images/food1.png";
import img2 from "../assets/images/food2.png";
import img3 from "../assets/images/food3.png";
import img4 from "../assets/images/food4.png";
import img5 from "../assets/images/food5.png";
import img6 from "../assets/images/food6.png";

export default function Footer() {
  return (
    <footer className="footer1">
      <div className="footer-container">
        <div className="footer-caption">
          <h2>Contact Us</h2>
          <a href="#..">10 Street, Alexandria</a>
          <a href="#..">+20 1278 476 635</a>
          <a href="#..">mohamed@gmail.com</a>
        </div>

        <div className="footer-caption">
          <h2>Quick Links</h2>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <a href="#about">About</a>
          <Link to="/contact">Contact</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <div className="footer-caption">
          <h2>Our Services</h2>
          <a href="#..">Fast Delivery</a>
          <a href="#..">Fresh Food</a>
          <a href="#..">Online Order</a>
          <a href="#..">Support</a>
          <a href="#..">Best Quality</a>
        </div>

        <div className="footer-caption">
          <h2 className="ph">Gallery</h2>
          <div className="footer-photo">
            <img src={img1} className="ph-footer" alt="food" />
            <img src={img2} className="ph-footer" alt="food" />
            <img src={img3} className="ph-footer" alt="food" />
            <img src={img4} className="ph-footer" alt="food" />
            <img src={img5} className="ph-footer" alt="food" />
            <img src={img6} className="ph-footer" alt="food" />
          </div>
        </div>
      </div>
    </footer>
  );
}
