import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import services from '../data/services'

function Services() {
  return (
    <div className="container py-5">
      <section className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          OUR SERVICES
        </h1>

        <p className="lead">
          Professional grooming. Exceptional style.
        </p>
      </section>

      <div className="row g-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </div>

      <section className="text-center mt-5 py-4">
        <h2 className="fw-bold">
          READY FOR YOUR NEXT CUT?
        </h2>

        <p>
          Contact us to inquire about our grooming services.
        </p>

        <Link to="/contact" className="btn btn-warning px-5">
          Contact Us
        </Link>
      </section>
    </div>
  )
}

export default Services