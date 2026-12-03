function Contact() {
  return (
    <div className="container py-5">
      <section className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          CONTACT US
        </h1>

        <p className="lead">
          Your next great haircut starts here.
        </p>
      </section>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="border border-secondary rounded p-4 h-100">
            <h2 className="fw-bold mb-4">
              GET IN TOUCH
            </h2>

            <h5 className="fw-bold">Location</h5>
            <p>Angeles City, Pampanga, Philippines</p>

            <h5 className="fw-bold">Phone</h5>
            <p>0912 345 6789</p>

            <h5 className="fw-bold">Email</h5>
            <p>olavbalagbag24@example.com</p>

            <h5 className="fw-bold">Business Hours</h5>
            <p>Monday - Sunday</p>
            <p>10:00 AM - 8:00 PM</p>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="border border-secondary rounded p-4 h-100">
            <h2 className="fw-bold mb-4">
              SEND A MESSAGE
            </h2>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                alert('Thank you for your message! We will get back to you soon.')
              }}
            >
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  className="form-control"
                  rows="5"
                  placeholder="Enter your message"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-warning w-100 fw-bold"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>

      <section className="text-center mt-5">
        <h2 className="fw-bold text-warning">
          LOOK SHARP. FEEL CONFIDENT.
        </h2>

        <p>
          Experience professional grooming at The Gentleman's Cut.
        </p>
      </section>
    </div>
  )
}

export default Contact