import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../api/api";

export default function Checkout() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "cash",
  });

  const [ordered, setOrdered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty 🛒");
      return;
    }

    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createOrder({
        customer: form,
        items: cart,
        total,
      });

      setOrdered(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (ordered) {
    return (
      <div className="container py-5 text-center">
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Thank you {form.name}, your food is on the way 🚚</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Checkout</h2>

      {/* ORDER SUMMARY */}
      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex justify-content-between border p-3 mb-2 rounded">
          <div>
            <h5>{item.title}</h5>
            <small>
              {item.price} EGP × {item.quantity}
            </small>
          </div>

          <strong>{item.price * item.quantity} EGP</strong>
        </div>
      ))}

      <h4 className="text-end mt-3">Total: {total} EGP</h4>

      {/* ERROR */}
      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="mt-4 p-4 border rounded bg-light">
        <h4 className="mb-3">Delivery Details</h4>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          className="form-control mb-3"
          onChange={handleChange}
        />

        {/* PAYMENT */}
        <select
          name="payment"
          className="form-control mb-3"
          onChange={handleChange}>
          <option value="cash">Cash on Delivery</option>
          <option value="card">Credit Card</option>
        </select>

        <button className="btn btn-success w-100" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}
