const activities = ["Skiing", "Dog Sledding", "Kayaking", "Ice Fishing"];

const places = [
  { name: "Antarctic Peninsula", price: "$500+", days: "7 Days", mood: "ice" },
  { name: "South Georgia Island", price: "$700+", days: "8 Days", mood: "shore" },
  { name: "Deception Island", price: "$670+", days: "6 Days", mood: "fjord" },
  { name: "Lemaire Channel", price: "$560+", days: "5 Days", mood: "dusk" },
  { name: "Paradise Bay", price: "$800+", days: "9 Days", mood: "aurora" },
  { name: "Mount Erebus", price: "$870+", days: "10 Days", mood: "peak" },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <nav className="top-nav">
          <div className="brand">
            <span className="brand-mark">◌</span>
            <div>
              <p className="brand-title">arctic</p>
              <p className="brand-sub">travels</p>
            </div>
          </div>

          <div className="menu-pills">
            <button className="pill active">Home</button>
            <button className="pill">About</button>
            <button className="pill">Resort</button>
            <button className="pill">Testimonial</button>
            <button className="pill">Contact</button>
          </div>

          <button className="book-btn">Book Now</button>
        </nav>

        <h1 className="hero-title">ARCTIC</h1>
        <p className="hero-copy">Plan The Perfect Winter Trip</p>

        <div className="booking-card">
          <div className="field">
            <label>Location</label>
            <span>Queen Maud</span>
          </div>
          <div className="field">
            <label>Date</label>
            <span>December 20, 2026</span>
          </div>
          <div className="field">
            <label>Guest</label>
            <span>4 Adults</span>
          </div>
          <button className="search-btn">Book Trip</button>
        </div>
      </section>

      <section className="section activities">
        <p className="eyebrow">Travel Method</p>
        <h2>The Easiest Way To Experience The Arctic Beautifully</h2>
        <div className="chip-row">
          {activities.map((item, index) => (
            <button key={item} className={`chip ${index === 1 ? "selected" : ""}`}>
              {item}
            </button>
          ))}
        </div>

        <div className="gallery-row">
          <div className="gallery-card ice-1" />
          <div className="gallery-card ice-2" />
          <div className="gallery-card ice-3" />
          <div className="gallery-card ice-4" />
        </div>
      </section>

      <section className="section places">
        <h2>Places To Explore</h2>
        <p className="section-sub">Discover destinations where frozen landscapes feel almost unreal.</p>

        <div className="chip-row">
          <button className="chip selected">Popular Destination</button>
          <button className="chip">Ski trail</button>
          <button className="chip">Hiking</button>
          <button className="chip">Camping</button>
          <button className="chip">Ice Fishing</button>
          <button className="chip">Filter</button>
        </div>

        <div className="places-grid">
          {places.map((place) => (
            <article key={place.name} className="place-card">
              <div className={`place-image ${place.mood}`} />
              <div className="place-meta">
                <h3>{place.name}</h3>
                <p>{place.days}</p>
              </div>
              <strong>{place.price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section testimonial">
        <div>
          <h2>What Our Customer Say About Us</h2>
          <div className="quote-card">
            <p className="quote-name">Jayne Okan</p>
            <p>
              Every stop felt curated. The team balanced comfort with adventure,
              and the route timing around weather windows was excellent.
            </p>
          </div>
        </div>

        <div className="mosaic">
          <div className="tile t1" />
          <div className="tile t2" />
          <div className="tile t3" />
          <div className="tile t4" />
          <div className="tile t5" />
          <div className="tile t6" />
        </div>
      </section>

      <section className="section cta">
        <div className="cta-image" />
        <div>
          <h3>Journey to the Edge of the World</h3>
          <p>Join our newsletter for routes, weather windows, and seasonal offers.</p>
          <div className="cta-form">
            <input type="email" placeholder="Email Address" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <h4>Support</h4>
          <p>Travel Insurance</p>
          <p>Booking Policy</p>
          <p>Terms & Conditions</p>
        </div>
        <div>
          <h4>Company</h4>
          <p>Home</p>
          <p>About</p>
          <p>Resort</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>info@arctic.com</p>
          <p>FAQ</p>
          <p>Get in touch</p>
        </div>
        <div>
          <h4>Socials</h4>
          <p>Instagram</p>
          <p>LinkedIn</p>
          <p>YouTube</p>
        </div>
      </footer>
    </main>
  );
}
