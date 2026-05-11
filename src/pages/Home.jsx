import "../styles/style.css";
import Header from "../components/Header";
import About from "../components/About";
import Offers from "../components/Offers";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

import food1 from "../assets/images/food1.png";
import food2 from "../assets/images/food2.png";
import food3 from "../assets/images/food3.png";
import food4 from "../assets/images/food4.png";
import food5 from "../assets/images/food5.png";
import food6 from "../assets/images/food6.png";

import food7 from "../assets/images/food7.jpeg";
import food8 from "../assets/images/food8.jpeg";
import food9 from "../assets/images/food9.jpeg";
import food10 from "../assets/images/food10.jpeg";
import food11 from "../assets/images/food11.jpeg";
import food12 from "../assets/images/food12.jpeg";

import gallery1 from "../assets/images/gallery1.jpeg";
import gallery2 from "../assets/images/gallery2.jpeg";
import gallery3 from "../assets/images/gallery3.jpeg";
import gallery4 from "../assets/images/gallery4.jpeg";
import gallery5 from "../assets/images/gallery5.jpeg";
import gallery6 from "../assets/images/gallery6.jpeg";

import breakfastImg from "../assets/images/breckfastIcon.png";
import lunchImg from "../assets/images/lunchIcon.png";
import dinnerImg from "../assets/images/dinnerIcon.png";
import dessertImg from "../assets/images/dessertIcon.png";

export default function Home() {
  const { addToCart } = useContext(CartContext);

  const handleAdd = (item) => {
    addToCart(item);
  };

  return (
    <>
      <Header />

      <main>
        <About />
        <Offers />

        <section id="menu">
          <div className="container">
            <div className="title">
              <h2>Our Special Menu</h2>
              <p>Order two and get third for free</p>
            </div>

            <div className="menu-items">
              <div className="menu-items-left">
                <div className="menu-item">
                  <img src={food1} alt="food1" />
                  <div>
                    <h3>
                      LASAL CHEESE
                      <span className="primary-text">
                        $18.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 1,
                              title: "LASAL CHEESE",
                              price: 18,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Rich cheesy pasta layered with creamy sauce.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food2} alt="food2" />
                  <div>
                    <h3>
                      JUMBO CRAB SHRIMP
                      <span className="primary-text">
                        $24.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 2,
                              title: "JUMBO CRAB SHRIMP",
                              price: 24,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Fresh crab and shrimp with garlic butter.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food3} alt="food3" />
                  <div>
                    <h3>
                      KOKTAIL JUCIE
                      <span className="primary-text">
                        $12.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 3,
                              title: "KOKTAIL JUCIE",
                              price: 12,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Fresh tropical juice.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food4} alt="food4" />
                  <div>
                    <h3>
                      CAPO STEAK
                      <span className="primary-text">
                        $60.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 4,
                              title: "CAPO STEAK",
                              price: 60,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Juicy grilled steak.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food5} alt="food5" />
                  <div>
                    <h3>
                      ORGANIC FRUIT SALAD
                      <span className="primary-text">
                        $8.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 5,
                              title: "ORGANIC FRUIT SALAD",
                              price: 8,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Fresh fruits with honey.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food6} alt="food6" />
                  <div>
                    <h3>
                      CHEESE PIZZA
                      <span className="primary-text">
                        $18.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 6,
                              title: "CHEESE PIZZA",
                              price: 18,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Classic pizza with cheese.</p>
                  </div>
                </div>
              </div>

              <div className="menu-items-right">
                <div className="menu-item">
                  <img src={food7} alt="food7" />
                  <div>
                    <h3>
                      KOFTA MEAT
                      <span className="primary-text">
                        $40.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 7,
                              title: "KOFTA MEAT",
                              price: 40,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Grilled kofta meat.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food8} alt="food8" />
                  <div>
                    <h3>
                      SPANISH PIES
                      <span className="primary-text">
                        $14.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 8,
                              title: "SPANISH PIES",
                              price: 14,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Crispy pies.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food9} alt="food9" />
                  <div>
                    <h3>
                      CHEESE TOST
                      <span className="primary-text">
                        $6.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 9,
                              title: "CHEESE TOST",
                              price: 6,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Cheese toast.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food10} alt="food10" />
                  <div>
                    <h3>
                      FRUIT SALAD
                      <span className="primary-text">
                        $14.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 10,
                              title: "FRUIT SALAD",
                              price: 14,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Mixed fruits.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food11} alt="food11" />
                  <div>
                    <h3>
                      CHICKEN SHAWARMA
                      <span className="primary-text">
                        $20.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 11,
                              title: "CHICKEN SHAWARMA",
                              price: 20,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Chicken shawarma.</p>
                  </div>
                </div>

                <div className="menu-item">
                  <img src={food12} alt="food12" />
                  <div>
                    <h3>
                      MEGA CHEESE PIZZA
                      <span className="primary-text">
                        $30.00
                        <button
                          className="menu-btn-small"
                          onClick={() =>
                            handleAdd({
                              id: 12,
                              title: "MEGA CHEESE PIZZA",
                              price: 30,
                              quantity: 1,
                            })
                          }>
                          +
                        </button>
                      </span>
                    </h3>
                    <p>Large cheese pizza.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery">
          <div className="container">
            <h2>Our Food Gallery</h2>
            <div className="img-gallery">
              <img src={gallery1} alt="gallery1" />
              <img src={gallery2} alt="gallery2" />
              <img src={gallery3} alt="gallery3" />
              <img src={gallery4} alt="gallery4" />
              <img src={gallery5} alt="gallery5" />
              <img src={gallery6} alt="gallery6" />
            </div>
          </div>
        </section>

        <section id="daytime">
          <div className="container">
            <div className="daytime-items">
              <div className="daytime-item">
                <img src={breakfastImg} alt="Breakfast" />
                <h3>Breakfast</h3>
                <p>9:00 am to 11:00 am</p>
              </div>

              <div className="daytime-item">
                <img src={lunchImg} alt="Lunch" />
                <h3>Lunch</h3>
                <p>3:00 pm to 6:00 pm</p>
              </div>

              <div className="daytime-item">
                <img src={dinnerImg} alt="Dinner" />
                <h3>Dinner</h3>
                <p>8:00 pm to 12:00 Am</p>
              </div>

              <div className="daytime-item">
                <img src={dessertImg} alt="Dessert" />
                <h3>Dessert</h3>
                <p>All day</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
