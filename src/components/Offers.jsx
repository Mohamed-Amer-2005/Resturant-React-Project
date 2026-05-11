import offer1 from "../assets/images/offer1.png";
import offer2 from "../assets/images/offer2.png";
import offer3 from "../assets/images/offer3.png";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Offers() {
  const { addToCart } = useContext(CartContext);

  return (
    <section id="offers">
      <div className="container">
        <div className="title">
          <h2>Our Special Offers</h2>
          <p>More than 20+ years of experience</p>
        </div>

        <div className="offers-items">
          {/* Offer 1 */}
          <div>
            <img src={offer1} alt="Quattro Pasta" />
            <div>
              <h3>Quattro Pasta</h3>
              <p>
                Creamy Italian pasta blended with rich cheese and fresh herbs.
              </p>
              <p>
                <del>$60.00</del> <span className="primary-text">$25.00</span>
              </p>
            </div>
            <button
              className="add-to-cart"
              onClick={() =>
                addToCart({
                  id: 101,
                  title: "Quattro Pasta",
                  price: 25,
                  quantity: 1,
                })
              }>
              Add to Cart
            </button>
          </div>

          {/* Offer 2 */}
          <div>
            <img src={offer2} alt="Vegetarian Pasta" />
            <div>
              <h3>Vegetarian Pasta</h3>
              <p>
                Fresh vegetable pasta served with light sauce and olive oil.
              </p>
              <p>
                <del>$40.00</del> <span className="primary-text">$15.00</span>
              </p>
            </div>
            <button
              className="add-to-cart"
              onClick={() =>
                addToCart({
                  id: 102,
                  title: "Vegetarian Pasta",
                  price: 15,
                  quantity: 1,
                })
              }>
              Add to Cart
            </button>
          </div>

          {/* Offer 3 */}
          <div>
            <img src={offer3} alt="Gluten-Free Pasta" />
            <div>
              <h3>Gluten-Free Pasta</h3>
              <p>
                Healthy gluten-free pasta made with natural fresh ingredients.
              </p>
              <p>
                <del>$50.00</del> <span className="primary-text">$20.00</span>
              </p>
            </div>
            <button
              className="add-to-cart"
              onClick={() =>
                addToCart({
                  id: 103,
                  title: "Gluten-Free Pasta",
                  price: 20,
                  quantity: 1,
                })
              }>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
