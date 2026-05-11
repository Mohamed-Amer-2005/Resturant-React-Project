import { useEffect, useState, useContext } from "react";
import FoodCard from "../components/FoodCard";
import { CartContext } from "../context/CartContext";

export default function Menu() {
  const [foods, setFoods] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
      .then((res) => res.json())
      .then((data) => {
        const mealsWithPrice = data.meals.map((food) => ({
          ...food,
          price: Math.floor(Math.random() * 100) + 20,
        }));

        setFoods(mealsWithPrice);
      });
  }, []);

  return (
    <section className="menu-page">
      <div className="container">
        <div className="menu-header">
          <h2>🍽 Our Menu</h2>
          <p>Fresh food made with love</p>
        </div>

        <div className="row justify-content-center">
          {foods?.map((food) => (
            <div className="col-12 col-sm-6 col-md-4 mb-4" key={food.idMeal}>
              <FoodCard
                food={{
                  id: food.idMeal,
                  title: food.strMeal,
                  image: food.strMealThumb,
                  price: food.price,
                }}
                onAdd={addToCart}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
