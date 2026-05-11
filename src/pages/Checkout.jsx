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
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCVV: "",
  });

  const [ordered, setOrdered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "cardNumber") {
      value = value.replace(/\D/g, "").slice(0, 16);
      value = value.replace(/(.{4})/g, "$1 ").trim();
    }

    if (name === "cardExpiry") {
      value = value.replace(/\D/g, "").slice(0, 4);
      if (value.length >= 3) value = value.slice(0, 2) + "/" + value.slice(2);
    }

    if (name === "cardCVV") {
      value = value.replace(/\D/g, "").slice(0, 3);
    }

    setForm({ ...form, [name]: value });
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

    if (form.payment === "card") {
      if (
        !form.cardNumber ||
        !form.cardName ||
        !form.cardExpiry ||
        !form.cardCVV
      ) {
        alert("Please fill all card details 💳");
        return;
      }
      if (form.cardNumber.replace(/\s/g, "").length < 16) {
        alert("Invalid card number");
        return;
      }
      if (form.cardCVV.length < 3) {
        alert("Invalid CVV");
        return;
      }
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

      {error && <div className="alert alert-danger mt-3">{error}</div>}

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

        <select
          name="payment"
          className="form-control mb-3"
          onChange={handleChange}>
          <option value="cash">Cash on Delivery</option>
          <option value="card">Credit Card</option>
        </select>

        {form.payment === "card" && (
          <div
            className="border rounded p-3 mb-3 bg-white"
            style={{ animation: "fadeIn 0.3s ease" }}>
            <h6 className="mb-3">💳 Card Details</h6>

            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number (1234 5678 9012 3456)"
              className="form-control mb-2"
              value={form.cardNumber}
              onChange={handleChange}
              maxLength={19}
            />

            <input
              type="text"
              name="cardName"
              placeholder="Name on Card"
              className="form-control mb-2"
              value={form.cardName}
              onChange={handleChange}
            />

            <div className="d-flex gap-2">
              <input
                type="text"
                name="cardExpiry"
                placeholder="MM/YY"
                className="form-control"
                value={form.cardExpiry}
                onChange={handleChange}
                maxLength={5}
              />

              <input
                type="text"
                name="cardCVV"
                placeholder="CVV"
                className="form-control"
                value={form.cardCVV}
                onChange={handleChange}
                maxLength={3}
              />
            </div>
          </div>
        )}

        <button className="btn btn-success w-100" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
