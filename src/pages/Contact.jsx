import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully ✅");
    console.log(form);
  };

  return (
    <div>
      {/* TITLE */}
      <h2 className="text-center my-4 fw-bold text-warning">Contact Us</h2>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* LEFT SIDE */}
            <div className="col-md-6">
              <div className="p-4 shadow rounded bg-light h-100">
                <div className="mb-4">
                  <h4>ADDRESS</h4>
                  <p>📍 Alexandria, Egypt</p>
                  <p>📞 Phone: 01030097804</p>
                  <p>📧 support@user.com</p>
                </div>

                <div className="mb-4">
                  <h4>WORKING HOURS</h4>
                  <p>8:00 am to 10:00 pm on Weekdays</p>
                  <p>10:00 am to 2:00 am on Weekends</p>
                </div>

                <div>
                  <h4>FOLLOW US</h4>

                  <div className="d-flex gap-3 fs-4">
                    <a href="#home">🌐</a>
                    <a href="#home">🐦</a>
                    <a href="#home">📸</a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="col-md-6">
              <div className="p-4 shadow rounded bg-white">
                <h4 className="mb-3">Send Message</h4>

                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="name"
                    className="form-control mb-3"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    className="form-control mb-3"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="subject"
                    className="form-control mb-3"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    name="message"
                    className="form-control mb-3"
                    rows="5"
                    placeholder="Message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />

                  <button className="btn btn-warning w-100">
                    SEND MESSAGE
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
