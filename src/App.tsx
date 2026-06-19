import { useEffect, useRef, useState } from "react";
import {
  Phone,
  CalendarCheck,
  ArrowRight,
  Check,
  ShieldCheck,
  Sparkles,
  Microscope,
  Stethoscope,
  MapPin,
  Clock,
  Mail,
  Smile,
  Activity,
  Layers,
} from "lucide-react";

const PHONE_DISPLAY = "(450) 461-1314";
const PHONE_HREF = "tel:+14504611314";

function ImageWithFallback({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#1a2c4e,#14223f)" }}>
      <img
        src={src}
        alt={alt}
        className={className}
        loading={eager ? "eager" : "lazy"}
        // @ts-expect-error fetchpriority is valid HTML
        fetchpriority={eager ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.6s ease" }}
      />
    </div>
  );
}

export default function App() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const move = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="site-wrapper">
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />

      {/* ─── NAVBAR ─── */}
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#top" className="nav-logo">
            <span className="logo-main">Parodontie</span>
            <span className="logo-accent">·</span>
            <span className="logo-main"> Saint-Bruno</span>
            <span className="logo-sub">Parodontie &amp; Implantologie</span>
          </a>
          <ul className="nav-links">
            <li><a className="nav-link" href="#services">Soins</a></li>
            <li><a className="nav-link" href="#approche">Notre approche</a></li>
            <li><a className="nav-link" href="#equipe">Équipe</a></li>
            <li><a className="nav-link" href="#rendez-vous">Contact</a></li>
          </ul>
          <div className="nav-right">
            <a href={PHONE_HREF} className="nav-phone">
              <Phone size={16} strokeWidth={2} /> {PHONE_DISPLAY}
            </a>
            <a href="#rendez-vous" className="btn-nav-cta">
              <CalendarCheck size={15} /> Rendez-vous
            </a>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <header className="hero" id="top">
        <div className="hero-bg">
          <ImageWithFallback src="/images/hero.webp" alt="Centre de parodontie et d'implantologie à Saint-Bruno" className="hero-img" eager />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <span className="hero-badge">
            <Sparkles size={13} /> Saint-Bruno-de-Montarville · Montérégie
          </span>
          <h1 className="hero-title">
            Gardez vos dents <span className="hero-title-accent">et votre sourire</span> pour la vie.
          </h1>
          <p className="hero-sub">
            Centre spécialisé en parodontie et implantologie. Une approche douce,
            une technologie de pointe et des soins sur mesure pour la santé durable
            de vos gencives.
          </p>
          <div className="hero-actions">
            <a href="#rendez-vous" className="btn-primary">
              Prendre rendez-vous <ArrowRight size={16} />
            </a>
            <a href={PHONE_HREF} className="btn-ghost">
              <Phone size={15} /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </header>

      {/* ─── STRIP (signature de la référence) ─── */}
      <section className="hero-strip">
        <div className="hero-strip-grid">
          <div className="strip-card">
            <Smile className="strip-icon" size={24} strokeWidth={1.5} />
            <span className="strip-eyebrow">Parodontie</span>
            <span className="strip-title">Traiter les gencives</span>
            <span className="strip-desc">Diagnostic, traitements chirurgicaux et non chirurgicaux des maladies parodontales.</span>
          </div>
          <div className="strip-card">
            <Layers className="strip-icon" size={24} strokeWidth={1.5} />
            <span className="strip-eyebrow">Implantologie</span>
            <span className="strip-title">Remplacer une dent</span>
            <span className="strip-desc">Chirurgie guidée par modélisation 3D pour des implants précis et durables.</span>
          </div>
          <div className="strip-card">
            <Activity className="strip-icon" size={24} strokeWidth={1.5} />
            <span className="strip-eyebrow">Technologie</span>
            <span className="strip-title">Laser &amp; imagerie 3D</span>
            <span className="strip-desc">Radiographie numérique 2D/3D et thérapie au laser pour des soins minimalement invasifs.</span>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="stats-band">
        <div className="stats-inner">
          <div className="stat-item">
            <div className="stat-number">4</div>
            <div className="stat-label">Spécialistes</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3<span>D</span></div>
            <div className="stat-label">Imagerie guidée</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">25<span>+</span></div>
            <div className="stat-label">Ans d'expertise</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100<span>%</span></div>
            <div className="stat-label">Soins personnalisés</div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="services-section" id="services">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-eyebrow">Nos soins</span>
            <h2 className="section-title">
              Une expertise dédiée à la <span className="title-accent">santé de vos gencives</span>
            </h2>
            <p className="section-intro">
              Du diagnostic précoce à la reconstruction osseuse, nous offrons l'ensemble
              des soins parodontaux et implantaires dans un environnement à la fine pointe.
            </p>
          </div>

          <div className="services-grid">
            <article className="service-card">
              <div className="service-img-wrap">
                <ImageWithFallback src="/images/service-1.webp" alt="Traitement des maladies parodontales" className="service-img" />
                <div className="service-img-overlay" />
                <span className="service-num">01</span>
              </div>
              <div className="service-body">
                <div className="service-icon-wrap"><Smile size={20} strokeWidth={1.6} /></div>
                <h3 className="service-title">Traitement des gencives</h3>
                <p className="service-desc">
                  Détection, diagnostic et traitement des maladies parodontales,
                  chirurgicaux comme non chirurgicaux, pour préserver vos dents naturelles.
                </p>
                <ul className="service-list">
                  <li><Check size={15} /> Détartrage profond &amp; surfaçage</li>
                  <li><Check size={15} /> Greffes gingivales</li>
                  <li><Check size={15} /> Suivi parodontal</li>
                </ul>
                <a href="#rendez-vous" className="service-link">En savoir plus <ArrowRight size={14} /></a>
              </div>
            </article>

            <article className="service-card">
              <div className="service-img-wrap">
                <ImageWithFallback src="/images/service-2.webp" alt="Implants dentaires guidés en 3D" className="service-img" />
                <div className="service-img-overlay" />
                <span className="service-num">02</span>
              </div>
              <div className="service-body">
                <div className="service-icon-wrap"><Layers size={20} strokeWidth={1.6} /></div>
                <h3 className="service-title">Implants dentaires</h3>
                <p className="service-desc">
                  Planification et pose d'implants par chirurgie guidée et modélisation
                  informatique 3D, incluant élévation sinusale et préservation osseuse.
                </p>
                <ul className="service-list">
                  <li><Check size={15} /> Chirurgie guidée 3D</li>
                  <li><Check size={15} /> Élévation sinusale</li>
                  <li><Check size={15} /> Reconstruction osseuse</li>
                </ul>
                <a href="#rendez-vous" className="service-link">En savoir plus <ArrowRight size={14} /></a>
              </div>
            </article>

            <article className="service-card">
              <div className="service-img-wrap">
                <ImageWithFallback src="/images/service-3.webp" alt="Technologie laser et imagerie numérique" className="service-img" />
                <div className="service-img-overlay" />
                <span className="service-num">03</span>
              </div>
              <div className="service-body">
                <div className="service-icon-wrap"><Microscope size={20} strokeWidth={1.6} /></div>
                <h3 className="service-title">Technologie &amp; laser</h3>
                <p className="service-desc">
                  Radiographie numérique 2D et 3D, chirurgie et thérapie au laser
                  (Nd:YAG et Er:YAG) pour des soins précis, confortables et minimalement invasifs.
                </p>
                <ul className="service-list">
                  <li><Check size={15} /> Imagerie numérique 2D/3D</li>
                  <li><Check size={15} /> Thérapie au laser</li>
                  <li><Check size={15} /> Biopsies</li>
                </ul>
                <a href="#rendez-vous" className="service-link">En savoir plus <ArrowRight size={14} /></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ─── EDITORIAL / APPROCHE ─── */}
      <section className="editorial-section" id="approche">
        <div className="editorial-inner">
          <div className="editorial-visual">
            <div style={{ position: "relative", height: 580 }}>
              <ImageWithFallback src="/images/editorial.webp" alt="Clinique de parodontie moderne" className="editorial-img" />
            </div>
            <div className="editorial-badge-float">
              <span className="editorial-badge-num">3D</span>
              <span className="editorial-badge-text">Chirurgie guidée<br />par ordinateur</span>
            </div>
          </div>
          <div className="editorial-content">
            <span className="section-eyebrow">Notre approche</span>
            <h2 className="section-title section-title--light">
              Préserver le naturel, <span className="title-accent">avant tout</span>
            </h2>
            <p className="editorial-quote">
              « Le but premier de nos soins est de vous permettre de garder vos dents
              et votre sourire pour la vie. »
            </p>
            <p className="editorial-desc">
              Chaque traitement débute par un diagnostic rigoureux et une écoute attentive.
              Nous privilégions les approches les plus conservatrices possibles, soutenues
              par l'imagerie 3D et le laser, afin de protéger vos tissus naturels et d'assurer
              des résultats durables.
            </p>
            <div className="pillars">
              <div className="pillar">
                <div className="pillar-icon"><ShieldCheck size={18} /></div>
                <div>
                  <div className="pillar-title">Soins minimalement invasifs</div>
                  <div className="pillar-desc">Le laser et la chirurgie guidée réduisent l'inconfort et accélèrent la guérison.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-icon"><Stethoscope size={18} /></div>
                <div>
                  <div className="pillar-title">Une équipe de spécialistes</div>
                  <div className="pillar-desc">Quatre parodontistes dédiés exclusivement à la santé de vos gencives.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-icon"><Sparkles size={18} /></div>
                <div>
                  <div className="pillar-title">Technologie de pointe</div>
                  <div className="pillar-desc">Radiographie numérique 2D/3D et modélisation informatique pour chaque plan de traitement.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ÉQUIPE ─── */}
      <section className="team-section" id="equipe">
        <div className="section-inner">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Notre équipe</span>
            <h2 className="section-title">
              Des spécialistes <span className="title-accent">à votre écoute</span>
            </h2>
          </div>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-name">Dr Delnour</div>
              <div className="team-role">Parodontiste</div>
            </div>
            <div className="team-card">
              <div className="team-name">Dre Finan</div>
              <div className="team-role">Parodontiste</div>
            </div>
            <div className="team-card">
              <div className="team-name">Dre Morand</div>
              <div className="team-role">Parodontiste</div>
            </div>
            <div className="team-card">
              <div className="team-name">Dre Payne</div>
              <div className="team-role">Parodontiste</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="cta-section" id="rendez-vous">
        <div className="cta-bg">
          <ImageWithFallback src="/images/cta.webp" alt="Prendre rendez-vous au centre de parodontie" className="cta-img" />
          <div className="cta-overlay" />
        </div>
        <div className="cta-content">
          <div className="cta-inner">
            <span className="cta-offer-badge">
              <Clock size={14} /> Lundi au vendredi · 9 h à 16 h 30
            </span>
            <h2 className="cta-title">
              Prêt à prendre soin de <span className="cta-title-accent">votre sourire ?</span>
            </h2>
            <p className="cta-sub">
              Contactez notre centre de Saint-Bruno-de-Montarville pour une consultation.
              Notre équipe vous accompagne à chaque étape de votre traitement.
            </p>
            <div className="cta-actions">
              <a href={PHONE_HREF} className="btn-primary">
                <Phone size={16} /> {PHONE_DISPLAY}
              </a>
              <a href="mailto:info@parodontie.net" className="btn-cta-phone">
                <Mail size={16} /> info@parodontie.net
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-logo">Parodontie <span>·</span> Saint-Bruno</div>
            <p className="footer-tagline">
              Centre de parodontie et d'implantologie dédié à la santé durable de vos
              gencives et à la préservation de votre sourire naturel.
            </p>
            <div className="footer-contact">
              <a href={PHONE_HREF} className="footer-phone">
                <Phone size={17} /> {PHONE_DISPLAY}
              </a>
              <div className="footer-row">
                <Mail size={15} /> info@parodontie.net
              </div>
            </div>
          </div>

          <div>
            <div className="footer-heading">Nos soins</div>
            <ul className="footer-links">
              <li><a href="#services">Traitement des gencives</a></li>
              <li><a href="#services">Implants dentaires</a></li>
              <li><a href="#services">Greffes &amp; reconstruction</a></li>
              <li><a href="#services">Technologie laser</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Le centre</div>
            <ul className="footer-links">
              <li><a href="#approche">Notre approche</a></li>
              <li><a href="#equipe">Notre équipe</a></li>
              <li><a href="#rendez-vous">Rendez-vous</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Coordonnées</div>
            <div className="footer-contact">
              <div className="footer-row">
                <MapPin size={15} /> 1494 rue Montarville, suite 201<br />Saint-Bruno-de-Montarville, QC J3V 3T5
              </div>
              <div className="footer-row">
                <Clock size={15} /> Lun – Ven · 9 h 00 à 16 h 30 (HE)
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Centre de Parodontie et d'Implantologie Saint-Bruno. Tous droits réservés.</span>
          <div className="footer-legal">
            <a href="#approche">Confidentialité</a>
            <a href="#rendez-vous">Accessibilité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
