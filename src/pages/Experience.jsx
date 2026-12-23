import { ArrowUpRight } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import MagneticButton from '../components/MagneticButton.jsx'
import { images, site } from '../data/siteContent.js'

export default function Experience() {
  return (
    <PageTransition className="experience-page">
      <div className="page__inner exp">
        <header className="exp-head">
          <span className="eyebrow" data-reveal>
            02 · The experience
          </span>
          <h1 className="display display--xl" data-reveal data-delay="100">
            More than a café.
            <br />
            <span className="text-red">Your own</span> entertainment space.
          </h1>
          <div className="exp-head__row" data-reveal data-delay="200">
            <p className="lede">
              SeasonOne brings OTT entertainment, food and good company under one roof — so the
              plan does not end when the coffee does. Come to watch, play, eat, and stay a while.
            </p>
            <ul className="exp-head__chips" aria-label="What SeasonOne offers">
              <li>OTT entertainment</li>
              <li>Screens</li>
              <li>Comfortable seating</li>
              <li>Food &amp; beverages</li>
            </ul>
          </div>
        </header>

        <section className="exp-block exp-block--screen" aria-labelledby="exp-ott">
          <div className="exp-block__media" data-reveal="left">
            <PhotoSlot
              photo={images.experienceScreen}
              tone="red"
              className="exp-photo exp-photo--main"
              sizes="(max-width: 900px) 92vw, 55vw"
            />
            <div className="exp-media__float">
              <PhotoSlot
                photo={images.experienceSnacks}
                tone="amber"
                tag="compact"
                className="exp-photo exp-photo--float"
              />
            </div>
            <span className="exp-block__num" aria-hidden="true">
              01
            </span>
          </div>

          <div className="exp-block__copy">
            <span className="eyebrow" data-reveal>
              OTT entertainment
            </span>
            <h2 id="exp-ott" className="display display--lg" data-reveal data-delay="100">
              OTT entertainment, <span className="text-red">with your people.</span>
            </h2>
            <p className="body-copy" data-reveal data-delay="150">
              SeasonOne is built around OTT entertainment. Settle into comfortable seating, pick
              your spot, and make the screen the centre of the plan.
            </p>
            <ul className="exp-list">
              <li data-reveal data-delay="200">
                OTT entertainment on screen
              </li>
              <li data-reveal data-delay="300">
                Watch together — friends, couples, groups
              </li>
              <li data-reveal data-delay="400">
                Ask the team about access when you visit
              </li>
            </ul>
          </div>
        </section>

        <div className="band-ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1, 2, 3, 4, 5].map((group) => (
              <div className="ticker__group" key={group}>
                {site.vibes.map((vibe) => (
                  <span key={vibe}>
                    {vibe}
                    <em>+</em>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="exp-block exp-block--night exp-block--reverse" aria-labelledby="exp-night">
          <div className="exp-block__copy">
            <span className="eyebrow" data-reveal>
              Movie-night atmosphere
            </span>
            <h2 id="exp-night" className="display display--lg" data-reveal data-delay="100">
              Movie nights hit <span className="text-red">different</span> with company.
            </h2>
            <p className="body-copy" data-reveal data-delay="150">
              Catch up on a series, run a group marathon, or make a film the whole plan.
              SeasonOne is designed for long hangouts with friends — not rushed tables.
            </p>
            <p className="exp-pull" data-reveal data-delay="200">
              Watch. Play. Eat. Relax. Hang out.
            </p>
          </div>

          <div className="exp-block__media" data-reveal="right">
            <PhotoSlot
              photo={images.experienceFriends}
              tone="cocoa"
              className="exp-photo exp-photo--main"
              sizes="(max-width: 900px) 92vw, 50vw"
            />
            <span className="exp-block__num" aria-hidden="true">
              02
            </span>
          </div>
        </section>

        <section className="exp-block exp-block--food" aria-labelledby="exp-food">
          <div className="exp-block__media" data-reveal="left">
            <PhotoSlot
              photo={images.experienceFood}
              tone="amber"
              className="exp-photo exp-photo--main"
              sizes="(max-width: 900px) 92vw, 50vw"
            />
            <span className="exp-block__num" aria-hidden="true">
              03
            </span>
          </div>

          <div className="exp-block__copy">
            <span className="eyebrow" data-reveal>
              Food &amp; beverages
            </span>
            <h2 id="exp-food" className="display display--lg" data-reveal data-delay="100">
              Fuel <span className="text-red">the binge.</span>
            </h2>
            <p className="body-copy" data-reveal data-delay="150">
              Food and beverages are part of the experience — from quick bites between episodes
              to drinks that keep the table going. Head to the Menu for the latest verified
              dishes and prices.
            </p>
            <div data-reveal data-delay="200">
              <MagneticButton
                to="/menu"
                state={{ from: '/experience', intent: 'explore-menu' }}
                className="btn btn--surface"
              >
                Explore the menu
                <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>
        </section>

        <section className="exp-block exp-block--seating exp-block--reverse" aria-labelledby="exp-seating">
          <div className="exp-block__copy">
            <span className="eyebrow" data-reveal>
              Seating &amp; screens
            </span>
            <h2 id="exp-seating" className="display display--lg" data-reveal data-delay="100">
              Stay for the <span className="text-red">next episode.</span>
            </h2>
            <p className="body-copy" data-reveal data-delay="150">
              Comfortable seating and screens keep the session going. Upstairs, the bunker adds
              four bean-bag spaces and board games when the group wants a change of scene.
            </p>
            <div data-reveal data-delay="200">
              <MagneticButton
                to="/bunker"
                state={{ from: '/experience' }}
                className="btn btn--surface"
              >
                See the bunker
                <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="exp-block__media" data-reveal="right">
            <PhotoSlot
              photo={images.bunkerSeating}
              tone="cocoa"
              className="exp-photo exp-photo--main"
              sizes="(max-width: 900px) 92vw, 50vw"
            />
            <span className="exp-block__num" aria-hidden="true">
              04
            </span>
          </div>
        </section>

        <footer className="exp-foot">
          <p className="display display--md" data-reveal>
            Ready to make it a plan?
          </p>
          <div className="exp-foot__actions" data-reveal data-delay="100">
            <MagneticButton to="/visit" state={{ from: '/experience' }} className="btn btn--primary">
              Plan your visit
              <ArrowUpRight className="btn__icon" size={17} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton to="/offers" state={{ from: '/experience' }} className="btn btn--ghost">
              Check offers
            </MagneticButton>
          </div>
        </footer>
      </div>
    </PageTransition>
  )
}
