import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <section
        className="d-flex align-items-center text-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/images/barber-hero.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '600px',
        }}
      >
        <div className="container py-5">
          <p className="text-uppercase text-warning fw-bold">
            Premium Grooming Experience
          </p>

          <h1 className="display-3 fw-bold mb-3">
            THE GENTLEMAN'S CUT
          </h1>

          <p className="lead text-white mb-4">
            Classic craftsmanship. Modern style.
            Confidence in every cut.
          </p>

          <Link
            to="/services"
            className="btn btn-warning btn-lg px-5"
          >
            Explore Services
          </Link>
        </div>
      </section>

      <section className="container text-center py-5">
        <h2 className="fw-bold mb-4">
          MORE THAN A HAIRCUT
        </h2>

        <p className="lead mx-auto" style={{ maxWidth: '800px' }}>
          The Gentleman's Cut brings together traditional
          barbering and modern grooming. Our goal is to
          provide a comfortable environment where every
          gentleman leaves looking sharp and feeling confident.
        </p>
      </section>

      <section className="py-5" style={{ backgroundColor: '#242424' }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-5">OUR SIGNATURE SERVICES</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="border border-secondary rounded p-4 h-100">
                <h3>Classic Haircut</h3>
                <p>Precision haircuts tailored to your personal style.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border border-secondary rounded p-4 h-100">
                <h3>Beard Grooming</h3>
                <p>Professional beard trimming, shaping, and styling.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border border-secondary rounded p-4 h-100">
                <h3>Premium Shave</h3>
                <p>A relaxing traditional shave with attention to detail.</p>
              </div>
            </div>
          </div>

          <Link
            to="/services"
            className="btn btn-outline-warning mt-4"
          >
            View All Services
          </Link>
        </div>
      </section>

      <section className="container text-center py-5">
        <h2 className="fw-bold mb-3">
          YOUR STYLE. YOUR CONFIDENCE.
        </h2>

        <p className="mb-4">
          Discover a grooming experience designed around you.
        </p>

        <Link to="/contact" className="btn btn-warning px-5">
          Contact Us
        </Link>
      </section>
    </>
  )
}

export default Home