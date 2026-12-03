function ServiceCard({ service }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div
        className="border border-secondary rounded p-4 h-100 text-center"
        style={{ backgroundColor: '#242424' }}
      >
        <h3 className="fw-bold mb-3">
          {service.name}
        </h3>

        <p className="text-light">
          {service.description}
        </p>

        <h4 className="fw-bold mt-4">
          ₱{service.price}
        </h4>
      </div>
    </div>
  )
}

export default ServiceCard