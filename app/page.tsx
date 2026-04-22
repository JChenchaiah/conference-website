export default function Home() {
  return (
    <div>

      {/* Hero Section */}

      <section className="hero">

        <div className="hero-content">

          <h1>Global Medical Conference 2026</h1>

          <p>
            Join researchers, scientists and healthcare professionals 
            from around the world.
          </p>

          <div className="hero-details">
            <span>📅 June 20 - 22, 2026</span>
            <span>📍 Hyderabad, India</span>
          </div>

          <a href="/register" className="register-btn">
            Register Now
          </a>

        </div>

      </section>


      {/* About Section */}

      <section className="about">

        <div className="container">

          <h2>About The Conference</h2>

          <p>
            The Global Medical Conference 2026 brings together leading
            researchers, scientists, doctors and healthcare innovators
            to discuss the latest advancements in medical science,
            biotechnology, neurology and healthcare technologies.
          </p>

        </div>

      </section>


      {/* Speakers Section */}

<section className="speakers">

  <div className="container">

    <h2>Keynote Speakers</h2>

    <div className="speaker-grid">

      <div className="speaker-card">
        <img src="/speaker1.jpg" />
        <h3>Dr. John Smith</h3>
        <p>Harvard University</p>
      </div>

      <div className="speaker-card">
        <img src="/speaker2.jpg" />
        <h3>Dr. Sarah Lee</h3>
        <p>Stanford University</p>
      </div>

      <div className="speaker-card">
        <img src="/speaker3.jpg" />
        <h3>Dr. Michael Brown</h3>
        <p>Oxford University</p>
      </div>

    </div>

  </div>

</section>

{/* Topics */}

<section className="topics">

<div className="container">

<h2>Conference Topics</h2>

<ul className="topic-list">

<li>Medical Innovations</li>
<li>Biotechnology</li>
<li>Neurology Research</li>
<li>Healthcare Technologies</li>
<li>Clinical Trials</li>

</ul>

</div>

</section>


{/* Schedule */}

<section className="schedule">

<div className="container">

<h2>Conference Schedule</h2>

<div className="schedule-item">
<h4>Day 1</h4>
<p>Opening Ceremony & Keynote</p>
</div>

<div className="schedule-item">
<h4>Day 2</h4>
<p>Scientific Sessions & Workshops</p>
</div>

<div className="schedule-item">
<h4>Day 3</h4>
<p>Panel Discussions & Networking</p>
</div>

</div>

</section>


{/* Register CTA */}

<section className="cta">

<h2>Register for the Conference</h2>

<p>Secure your spot today and join global experts.</p>

<a href="/register" className="cta-btn">
Register Now
</a>

</section>


{/* Sponsors */}

<section className="sponsors">

<div className="container">

<h2>Our Sponsors</h2>

<div className="sponsor-logos">

<img src="/logo1.png" />
<img src="/logo2.png" />
<img src="/logo3.png" />

</div>

</div>

</section>

    </div>
  );
}