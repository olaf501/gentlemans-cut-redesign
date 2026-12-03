function About() {
  const team = [
    {
      id: 1,
      name: 'Olaf Izahk Garcia',
      role: 'Master Barber'
    },
    {
      id: 2,
      name: 'Mark Angelo Ravao',
      role: 'Senior Barber'
    },
    {
      id: 3,
      name: 'Hairline Dela Cruz',
      role: 'Grooming Specialist'
    }
  ]

  return (
    <div className="container py-5">
      <section className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          ABOUT US
        </h1>

        <p className="lead">
          Tradition. Precision. Confidence.
        </p>
      </section>

      <section className="row align-items-center g-4 mb-5">
        <div className="col-lg-6">
          <img
            src="/images/barber-hero.jpg"
            alt="The Gentleman's Cut barbershop interior"
            className="img-fluid rounded"
          />
        </div>

        <div className="col-lg-6">
          <h2 className="fw-bold">OUR STORY</h2>

          <p>
            The Gentleman&apos;s Cut is a barbershop dedicated
            to providing quality grooming services for
            modern gentlemen. We combine traditional
            barbering techniques with contemporary styles
            to deliver a comfortable and professional
            grooming experience.
          </p>

          <p>
            We believe every haircut should reflect
            personality, confidence, and individuality.
          </p>
        </div>
      </section>

      <section className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="border border-secondary rounded p-4 h-100">
            <h2 className="fw-bold">OUR MISSION</h2>

            <p>
              To provide professional grooming services
              through skilled craftsmanship, quality
              service, and customer satisfaction.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="border border-secondary rounded p-4 h-100">
            <h2 className="fw-bold">OUR VISION</h2>

            <p>
              To become a trusted barbershop recognized
              for excellent service, modern grooming,
              and timeless style.
            </p>
          </div>
        </div>
      </section>

      <section className="text-center py-4">
        <h2 className="fw-bold mb-4">
          MEET OUR TEAM
        </h2>

        <div className="row g-4">
          {team.map((member) => (
            <div className="col-md-4" key={member.id}>
              <div className="border border-secondary rounded p-4 h-100">
                <h3 className="fw-bold">
                  {member.name}
                </h3>

                <p className="mb-0">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About