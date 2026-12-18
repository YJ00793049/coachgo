import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoSlot from './PhotoSlot';
import { MOCK_COACHES } from '../pages/CoachesPage';
import OutreachPage from '../pages/OutreachPage';
import { ACTION_PHOTOS } from '../utils/actionPhotos';

const featured = ['2', '9'].flatMap(id => MOCK_COACHES.filter(coach => coach.id === id));

export default function ImpactSection() {
  return (
    <section id="our-impact" aria-labelledby="our-impact-heading" tabIndex={-1} className="field-page field-impact">
      <header className="field-wrap mb-8">
        <h2 id="our-impact-heading" className="field-display">Our Impact</h2>
        <p className="field-copy mt-4">From one-on-one practice to community outreach in San Diego.</p>
      </header>
      <figure className="field-wrap impact-photo-frame">
        <img src="/impact/community-group.png" alt="A group of young people posing together outdoors" width={885} height={666} loading="lazy" />
      </figure>

      <div className="field-wrap">
        <section className="field-section" aria-labelledby="at-practice">
          <h2 id="at-practice">At practice</h2>
          <p className="field-copy mt-3 mb-6">Meet coaches across two training specialties.</p>
          <div className="field-grid field-grid--two">
            {featured.map((coach, index) => (
              <article key={coach.id}>
                <PhotoSlot src={ACTION_PHOTOS[coach.user_id]?.src} alt={ACTION_PHOTOS[coach.user_id]?.alt} objectPosition={ACTION_PHOTOS[coach.user_id]?.position} number={String(index + 2).padStart(2, '0')} label={`Action photo · ${coach.name}`} tone={index === 1 ? 'clay' : 'oat'} />
                <div className="flex items-center gap-3 mt-4">
                  {coach.avatar_url && <img src={coach.avatar_url} alt="" width={48} height={48} loading="lazy" className="w-12 h-12 rounded-2xl object-cover object-top" />}
                  <div>
                    <h3><Link to={`/coaches/${coach.id}`}>{coach.name}</Link></h3>
                    <p className="capitalize text-sm">{coach.specialty}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <details className="field-section field-details">
          <summary className="field-story">
          <PhotoSlot number="06" label="Outreach photo · CoachGo at a community event" tone="oat" />
          <div>
            <span className="field-summary-title">In the community</span>
            <span className="field-copy block mt-4">See event recaps, community partners, and ways to get involved.</span>
            <span className="field-button field-button--outline mt-5">Explore outreach <ArrowDown size={16} /></span>
          </div>
          </summary>
          <OutreachPage embedded />
        </details>

      </div>
    </section>
  );
}
