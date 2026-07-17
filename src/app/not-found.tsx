import Link from 'next/link'
import PageBanner from '../components/PageBanner'

export default function NotFound() {
  return (
    <>
      <PageBanner
        title="Page Not Found"
        backgroundImage="/hero-bg-2.jpg"
      />
      <section className="section text-center">
        <div className="container">
          <h2 className="display-4 fw-bold mb-4">Oops! The page you&apos;re looking for doesn&apos;t exist.</h2>
          <p className="lead text-muted mb-5">
            It might have been moved or deleted. Let&apos;s get you back on track.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link href="/" className="btn btn-primary rounded-pill px-5 py-3 fw-semibold shadow">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
