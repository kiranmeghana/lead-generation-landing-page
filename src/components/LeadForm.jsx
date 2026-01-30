import { useState } from "react";

function LeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Lead Submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section style={{ padding: "80px 20px" }}>
      <div
        style={{
          maxWidth: "450px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Get in Touch</h2>
        <p style={{ textAlign: "center", color: "#666" }}>
          Leave your details and we’ll reach out shortly.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <button type="submit" style={{ width: "100%", marginTop: "10px" }}>
            Submit
          </button>
        </form>

        {submitted && (
          <p style={{ color: "green", textAlign: "center", marginTop: "15px" }}>
            ✅ Thank you! We’ll contact you soon.
          </p>
        )}
      </div>
    </section>
  );
}

export default LeadForm;
