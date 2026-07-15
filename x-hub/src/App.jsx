import { useState } from "react";
import "./App.css";

function App() {
  const [showWelcome, setShowWelcome] = useState(false);


  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <div>
    {
showWelcome &&

<div className="welcome-screen">

<div className="welcome-card">

<h1>X-Hub</h1>

<h2>Welcome to X-Hub</h2>

<p>
Where Student Brands Grow
</p>

<button
onClick={() => setShowWelcome(false)}
>
Get Started
</button>

<p className="login-link">
Already have an account?
<span> Login</span>
</p>

</div>

</div>

}

      {/* Navbar */}

      <nav className="navbar">

<div className="logo">
  X-Hub
</div>

<div className="menu-icon"
onClick={() => setSidebar(true)}
>
☰
</div>

<div className="links"></div>

        <h2>X-Hub</h2>

        <div className="links">
          <a href="#">Home</a>
          <a href="#">Marketplace</a>
          <a href="#">Brands</a>
          <a href="#">Bazaars</a>
          <a href="#">Workshops</a>
          <a href="#">Portfolio</a>
          <a href="#">Login</a>
        </div>

      </nav>
      <div
className={sidebar ? "sidebar active" : "sidebar"}
>

<div className="close-btn"
onClick={() => setSidebar(false)}
>
✕
</div>

<div className="profile">
{
sidebar &&
<div
className="overlay"
onClick={() => setSidebar(false)}
></div>
}

<h3>Welcome</h3>

<p>Student Account</p>

</div>

<ul>

<li>🏠 Home</li>

<li>🛍 Marketplace</li>

<li>🏷 Brands</li>

<li>🎪 Bazaars</li>

<li>🎓 Workshops</li>

<li>💼 Portfolio</li>

<li>❤️ Favorites</li>

<li>🛒 Cart</li>

<li>⚙ Settings</li>

<li>🚪 Logout</li>

</ul>

</div>

      {/* Hero */}

      <section className="hero">

        <h1>Empowering Student Brands</h1>

        <p>
          Buy, Sell, Learn and Build Your Future with X-Hub.
        </p>

        <button>Get Started</button>

      </section>

      {/* Search */}

      <section className="search-section">

        <h2>Explore Student Brands</h2>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search brands..."
          />

          <select>
            <option>All Categories</option>
            <option>Clothes</option>
            <option>Shoes</option>
            <option>Cosmetics</option>
            <option>Accessories</option>
            <option>Handmade</option>
            <option>Food</option>
          </select>

          <button>Search</button>

        </div>

      </section>
      {/* Statistics */}

      <section className="stats">

        <div className="stat-card">
          <h2>500+</h2>
          <p>Active Students</p>
        </div>

        <div className="stat-card">
          <h2>120+</h2>
          <p>Student Brands</p>
        </div>

        <div className="stat-card">
          <h2>45+</h2>
          <p>Workshops</p>
        </div>

        <div className="stat-card">
          <h2>18</h2>
          <p>Universities</p>
        </div>

      </section>

      {/* Features */}

      <section className="features">

        <h2>Everything Students Need in One Place</h2>

        <p className="features-text">
          X-Hub helps university students build their future through learning,
          selling products, showcasing projects, and joining exciting events.
        </p>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🛍 Marketplace</h3>
            <p>
              Buy and sell products created by talented university students.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎓 Workshops</h3>
            <p>
              Join workshops and improve your technical and business skills.
            </p>
          </div>

          <div className="feature-card">
            <h3>💼 Portfolio</h3>
            <p>
              Showcase your projects and achievements professionally.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎪 Bazaars</h3>
            <p>
              Discover upcoming university bazaars and participate easily.
            </p>
          </div>

        </div>

      </section>
      {/* Featured Brands */}

      <section className="brands">

        <h2>Featured Student Brands</h2>

        <p className="brands-text">
          Discover creative businesses built by talented university students.
        </p>

        <div className="brands-grid">

          <div className="brand-card">
            <img
              src="https://placehold.co/300x200"
              alt="Brand"
            />
            <h3>Bloom Fashion</h3>
            <p>Modern clothing designed by students.</p>
            <button>View Brand</button>
          </div>

          <div className="brand-card">
            <img
              src="https://placehold.co/300x200"
              alt="Brand"
            />
            <h3>Craft Studio</h3>
            <p>Handmade gifts and accessories.</p>
            <button>View Brand</button>
          </div>

          <div className="brand-card">
            <img
              src="https://placehold.co/300x200"
              alt="Brand"
            />
            <h3>Tech Store</h3>
            <p>Programming gadgets and accessories.</p>
            <button>View Brand</button>
          </div>

        </div>

      </section>

      {/* Upcoming Bazaars */}

      <section className="bazaars">

        <h2>Upcoming Bazaars</h2>

        <p className="bazaar-text">
          Join exciting university bazaars and discover amazing student products.
        </p>

        <div className="bazaar-grid">

          <div className="bazaar-card">
            <h3>Faculty of Computers</h3>
            <p>📅 20 July 2026</p>
            <p>📍 Alexandria</p>
            <button>View Details</button>
          </div>

          <div className="bazaar-card">
            <h3>Business School Bazaar</h3>
            <p>📅 5 August 2026</p>
            <p>📍 Cairo</p>
            <button>View Details</button>
          </div>

          <div className="bazaar-card">
            <h3>Engineering Expo</h3>
            <p>📅 15 August 2026</p>
            <p>📍 Mansoura</p>
            <button>View Details</button>
          </div>

        </div>

      </section>
      {/* Upcoming Workshops */}

      <section className="workshops">

        <h2>Upcoming Workshops</h2>

        <p className="workshops-text">
          Learn new skills with industry experts and university instructors.
        </p>

        <div className="workshop-grid">

          <div className="workshop-card">
            <h3>💙 Flutter Development</h3>
            <p>📅 25 July 2026</p>
            <p>👨‍🏫 Ahmed Ali</p>
            <p>⏳ 30 Seats</p>
            <button>Register</button>
          </div>

          <div className="workshop-card">
            <h3>🤖 Artificial Intelligence</h3>
            <p>📅 1 August 2026</p>
            <p>👩‍🏫 Sara Mohamed</p>
            <p>⏳ 40 Seats</p>
            <button>Register</button>
          </div>

          <div className="workshop-card">
            <h3>🛡 Cyber Security</h3>
            <p>📅 10 August 2026</p>
            <p>👨‍🏫 Mohamed Hassan</p>
            <p>⏳ 25 Seats</p>
            <button>Register</button>
          </div>

        </div>

      </section>

      {/* Success Stories */}

      <section className="success">

        <h2>Success Stories</h2>

        <div className="success-grid">

          <div className="success-card">
            <h3>👩‍💻 Aya</h3>
            <p>
              Started selling handmade products through X-Hub and reached over 500 customers.
            </p>
          </div>

          <div className="success-card">
            <h3>👨‍🎓 Omar</h3>
            <p>
              Built his portfolio on X-Hub and got accepted into a summer internship.
            </p>
          </div>

          <div className="success-card">
            <h3>🎨 Salma</h3>
            <p>
              Joined university bazaars and expanded her student business successfully.
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="footer">

        <h2>X-Hub</h2>

        <p>
          Empowering Student Brands Across Universities.
        </p>

        <div className="footer-links">
          <a href="#">Home</a>
          <a href="#">Marketplace</a>
          <a href="#">Workshops</a>
          <a href="#">Bazaars</a>
          <a href="#">Contact</a>
        </div>

        <p className="copyright">
          © 2026 X-Hub. All Rights Reserved.
        </p>
        {/* Contact */}

<section className="contact">

  <h2>Contact Us</h2>

  <p>Have a question or want to partner with X-Hub?</p>

  <div className="contact-container">

    <div className="contact-info">
      <h3>Get in Touch</h3>

      <p>📧 xhubstudent@gmail.com</p>

      <p>📱 +20 100 000 0000</p>

      <p>📍 Alexandria, Egypt</p>
    </div>

    <div className="contact-form">

      <input
        type="text"
        placeholder="Your Name"
      />

      <input
        type="email"
        placeholder="Your Email"
      />

      <textarea
        placeholder="Your Message"
      ></textarea>

      <button>Send Message</button>

    </div>

  </div>

</section>

      </footer>

    </div>
  );
}

export default App;