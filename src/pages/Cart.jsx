import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, getTotal } =
    useContext(CartContext);

  const navigate = useNavigate();

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="d-flex justify-content-between align-items-center border p-3 mb-3 rounded">
              <div>
                <h5>{item.title}</h5>

                <p className="mb-1 text-success">
                  ${item.price} × {item.quantity}
                </p>

                <strong>Subtotal: ${item.price * item.quantity}</strong>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-dark"
                  onClick={() => decreaseQty(item.id)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  className="btn btn-dark"
                  onClick={() => increaseQty(item.id)}>
                  +
                </button>

                <button
                  className="btn btn-danger ms-3"
                  onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* TOTAL + CHECKOUT */}
          <div className="text-end mt-4 p-3 border rounded">
            <h4>Total: ${getTotal()}</h4>

            <button
              className="btn btn-success mt-2 px-4"
              onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
