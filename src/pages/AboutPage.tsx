import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhotoSlot from '../components/PhotoSlot';

const team = [
  { name: 'Yuvraj Jindal', role: 'Founder', photo: '/yuvi.jpg', story: 'Yuvraj spent years playing travel ball and varsity baseball. Whenever he needed a coach for a specific part of his game, he found himself starting the search from scratch. That experience led him to start CoachGo.' },
  { name: 'Ethan Wong', role: 'Founding engineer', photo: '/ethan.jpeg', story: 'Ethan knew the same frustration from playing baseball. When Yuvraj shared the idea, Ethan helped build a place where players could find and contact a specialist.' },
];

export default function AboutPage() {
  return (
    <div className="field-page">
      <div className="field-wrap">
        <section className="field-hero">
          <div>
            <p className="field-kicker mb-5">About CoachGo</p>
            <h1>Why we built CoachGo</h1>
            <p className="field-copy mt-6">Growing up playing baseball, we found coaches through teammates and word of mouth. Finding someone who could help with a specific part of the game took trial and error. We built CoachGo to give players a clearer place to start.</p>
          </div>
          <PhotoSlot number="12" label="About hero · CoachGo team on the field" crop="5:4 desktop · 4:3 mobile" tone="clay" />
        </section>
        <section className="field-section">
          <h2 className="mb-7">Meet the team</h2>
          <div className="grid gap-7 md:grid-cols-2">
            {team.map(person => (
              <article key={person.name} className="field-cta">
                <img src={person.photo} alt={person.name} width={112} height={112} loading="lazy" className="h-28 w-28 rounded-3xl object-cover object-top mb-5" />
                <h3>{person.name}</h3>
                <p className="font-medium mt-1">{person.role}</p>
                <p className="mt-3">{person.story}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="field-section field-story">
          <PhotoSlot number="13" label="Outreach journal · Team with community members" tone="oat" />
          <div>
            <h2>Outreach journal</h2>
            <p className="field-copy mt-4">Add the event name, date, and a caption about what the team did.</p>
            <Link to="/outreach" className="field-button field-button--outline mt-5">Explore outreach <ArrowRight size={16} /></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
