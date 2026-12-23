import { ArrowUpRight } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import MagneticButton from '../components/MagneticButton.jsx'

export default function NotFound() {
  return (
    <PageTransition className="notfound-page">
      <div className="page__inner notfound">
        <span className="eyebrow" data-reveal>
          Off script
        </span>
        <h1 className="display display--xl" data-reveal data-delay="100">
          404 — This scene <span className="text-red">was cut.</span>
        </h1>
        <p className="lede" data-reveal data-delay="200">
          The page you were looking for is not here. Head back to the main feature.
        </p>
        <div data-reveal data-delay="300">
          <MagneticButton to="/" className="btn btn--primary">
            Back to home
            <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </PageTransition>
  )
}
