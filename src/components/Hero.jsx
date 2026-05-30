import { useState } from "react";

function Hero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="hero">
      <div>
        <h1>
          Website Development
          <br />
          & Designing for
          <br />
          <span className="highlight">Business Growth</span>
        </h1>

        <p>
          Embrace AI chatbot technology in a GPT-4 supported
          communication tool to help your customers,
          empower your team and reduce your workload.
        </p>
      </div>

      {submitted ? (
        <div className="hero-form">
          <h2>✅ Thank You!</h2>
          <p>We will contact you soon.</p>
        </div>
      ) : (
        <div className="hero-form">
          <h2>Contact Form</h2>

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <select>
            <option>Select Service</option>
            <option>Website Development</option>
            <option>UI/UX Design</option>
            <option>SEO</option>
          </select>

          <button
            onClick={() => {
              if (!name || !email || !phone) {
                alert("Please fill all fields");
                return;
              }

              setName("");
              setEmail("");
              setPhone("");

              setSubmitted(true);
            }}
          >
            Submit
          </button>
        </div>
      )}
    </section>
  );
}

export default Hero;