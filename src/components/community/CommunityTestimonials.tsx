import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { testimonials } from '@/data/communityData';

const FIRST_VIEW = 12;

export default function CommunityTestimonials() {
  const { ref, isVisible } = useScrollAnimation(0.05);
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? testimonials : testimonials.slice(0, FIRST_VIEW);

  return (
    <section ref={ref} style={{ background: '#000000', padding: 'clamp(40px, 5vw, 72px) 0' }}>
      <div
        className={`forge-fade-up${isVisible ? ' visible' : ''}`}
        style={{ textAlign: 'center', padding: '0 24px', marginBottom: 36 }}
      >
        <p className="forge-subheading forge-subheading--light">What They Said</p>
        <div className="forge-heading forge-heading--light" style={{ fontSize: 'clamp(32px, 5vw, 52px)' }}>
          From Strangers to Friends for Life in a week
        </div>
      </div>

      <div className={`tw-grid forge-fade-up${isVisible ? ' visible' : ''}`} style={{ transitionDelay: '150ms' }}>
        {shown.map((t) => (
          <figure key={t.name} className={`tw-card${t.photo ? '' : ' tw-card--text'}`}>
            {t.photo && (
              <div className={`tw-photo${t.tall ? ' tw-photo--tall' : ''}`}>
                <img src={t.photo} alt={t.name} width={640} height={t.tall ? 800 : 640} loading="lazy" decoding="async" />
              </div>
            )}
            <div className="tw-body">
              <blockquote className="tw-quote">{t.quote}</blockquote>
              <figcaption>
                <div className="tw-name">{t.name}</div>
                {t.role && <div className="tw-role">{t.role}</div>}
                <div className="tw-program">{t.program}</div>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>

      {!showAll && testimonials.length > FIRST_VIEW && (
        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <button type="button" className="tw-more" onClick={() => setShowAll(true)}>
            Read more from alumni
          </button>
        </div>
      )}
    </section>
  );
}
