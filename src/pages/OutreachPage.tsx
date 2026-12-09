import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoSlot from '../components/PhotoSlot';

export default function OutreachPage({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? 'h3' : 'h1';
  return (
    <div className={embedded ? 'field-embedded' : 'field-page'}>
      <div className="field-wrap">
        <section className="field-hero">
          <div>
            <p className="field-kicker mb-5">CoachGo outreach</p>
            <Heading>Baseball in our community</Heading>
            <p className="field-copy mt-6">Meet the people behind CoachGo’s outreach and get in touch about working together.</p>
            <Link to="/contact" className="field-button mt-6">Contact CoachGo <ArrowRight size={16} /></Link>
          </div>
          <PhotoSlot number="08" label="Outreach hero · CoachGo team in action" crop="5:4 desktop · 4:3 mobile" />
        </section>
        <section className="field-section">
          <h2 className="mb-6">From the field</h2>
          <div className="field-grid">
            <article><PhotoSlot number="09" label="Recap photo · Candid instruction" tone="oat" /><h3 className="mt-4">Event recap</h3><p>Add the event name, date, and a short recap.</p></article>
            <article><PhotoSlot number="10" label="Partner photo · Community organization" tone="clay" /><h3 className="mt-4">Community partners</h3><p>Add an approved partner name and a caption about their role.</p></article>
            <article><PhotoSlot number="11" label="Team photo · Volunteers at work" /><h3 className="mt-4">Volunteer with us</h3><p><Link to="/contact" className="underline">Ask about volunteering</Link></p></article>
          </div>
        </section>
        <section className="field-section">
          <div className="field-cta">
            <h2>Upcoming events</h2>
            <p className="mt-4">Event details will appear here once confirmed.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
