import { useContext } from "react";
import FoodCard from "../components/FoodCard";
import { CartContext } from "../context/CartContext";
import { menuData } from "../data/menuData";

export default function Menu() {
  const { addToCart } = useContext(CartContext);

  return (
    <section id="menu">
      <div className="container">
        <div className="title">
          <h2>Our Special Menu</h2>
          <p>Order two and get third for free</p>
        </div>

        <div className="row">
          {menuData.map((food) => (
            <div className="col-md-4" key={food.id}>
              <FoodCard food={food} onAdd={addToCart} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
