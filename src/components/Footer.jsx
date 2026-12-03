function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <div className="container text-center">
        <h4 className="text-warning fw-bold">
          THE GENTLEMAN'S CUT
        </h4>

        <p>Precision. Style. Confidence.</p>

        <hr />

        <p className="small mb-0">
          © {new Date().getFullYear()} The Gentleman's Cut.
          All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer