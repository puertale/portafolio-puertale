import React, { useState } from 'react';
import { MapPin, Mail, MessageCircle, Play, Image as ImageIcon } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import './index.css';

/* ── Custom icons ── */
const LinkedinIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/* ── Reusable animated wrapper that triggers on scroll into view ── */
function FadeInWhenVisible({ children, delay = 0, direction = 'up', className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Thumbnail→Video card ── */
function VideoCard({ item, index }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const iframeContent = (
    <iframe
      src={item.url}
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      title={item.title}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    />
  );

  return (
    <motion.div
      ref={ref}
      className="portfolio-card"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
    >
      <div className={`card-media ratio-${item.format.replace(':', '-')}`}>
        {playing && item.url ? (
          iframeContent
        ) : item.thumbnail ? (
          <div className="thumbnail-wrapper" onClick={() => setPlaying(true)}>
            <img src={item.thumbnail} alt={item.title} loading="lazy" />
            <div className="play-overlay">
              <div className="play-btn">
                <Play size={26} color="#fff" fill="#fff" />
              </div>
            </div>
          </div>
        ) : item.url ? (
          iframeContent
        ) : (
          <div className="placeholder">
            <Play size={48} opacity={0.4} />
          </div>
        )}
      </div>
      <div className="card-content">
        <div className="card-category">{item.category}</div>
        <h3 className="card-title">{item.title}</h3>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════ */
/*  APP                                                     */
/* ════════════════════════════════════════════════════════ */
export default function App() {
  const channelAvatars = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    src: `https://videos.puertale.com/thumbnails/channels${i + 1}_profile.jpg`,
    alt: `Canal colaborador ${i + 1}`,
  }));

  const portfolioItems = [
    {
      id: 1,
      title: 'Video Promocional para Negocios',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      thumbnail: 'https://videos.puertale.com/thumbnails/image-%281%29.webp',
      url: 'https://drive.google.com/file/d/1EQivpbyiwpOsCh2sLzkTW_0IPTUQzu7-/preview',
    },
    {
      id: 2,
      title: 'Video Promocional para Negocios',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      thumbnail: 'https://videos.puertale.com/thumbnails/image-%282%29.webp',
      url: 'https://drive.google.com/file/d/1Rqf0jAsXMkZQCB05PPjSeaJDaARB6IGS/preview',
    },
    {
      id: 3,
      title: 'Video UGC con IA',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      thumbnail: 'https://videos.puertale.com/thumbnails/jenny-1.png',
      url: 'https://www.instagram.com/p/DTbM22eCB1q/embed',
    },
    {
      id: 4,
      title: 'Video UGC con IA',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      thumbnail: 'https://videos.puertale.com/thumbnails/jenny-2.png',
      url: 'https://www.instagram.com/p/DTV2m-rGDJA/embed',
    },
    {
      id: 5,
      title: 'Vlogs Personales',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      url: 'https://www.youtube.com/embed/znpn4-Z48DQ',
    },
    {
      id: 6,
      title: 'Vlogs Personales',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      url: 'https://www.youtube.com/embed/56ajOxntEOI',
    },
    {
      id: 7,
      title: 'Curiosidades',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      url: 'https://www.youtube.com/embed/fOxx6tAtSPQ',
    },
    {
      id: 8,
      title: 'Curiosidades',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      url: 'https://www.youtube.com/embed/6tr116IdmeM',
    },
    {
      id: 9,
      title: 'Curiosidades',
      category: 'Edición de Video',
      format: '9:16',
      type: 'video',
      url: 'https://www.youtube.com/embed/s4y3T2PBHSM',
    },
    {
      id: 10,
      title: 'Documental True Crime',
      category: 'Edición de Video',
      format: '16:9',
      type: 'video',
      thumbnail: 'https://videos.puertale.com/thumbnails/documental4.jpg',
      url: 'https://drive.google.com/file/d/1t8L8kAVR_6uHWoI990xGJ1icY7Um8sFj/preview',
    },
    {
      id: 11,
      title: 'Documental True Crime',
      category: 'Edición de Video',
      format: '16:9',
      type: 'video',
      thumbnail: 'https://videos.puertale.com/thumbnails/documental2.jpg',
      url: 'https://drive.google.com/file/d/1vKEOWHc4EXOAhZlZXN1g2lXD9ZiM5XN0/preview',
    },
    {
      id: 12,
      title: 'Documental True Crime',
      category: 'Edición de Video',
      format: '16:9',
      type: 'video',
      thumbnail: 'https://videos.puertale.com/thumbnails/maxresdefault%20%284%29.jpg',
      url: 'https://drive.google.com/file/d/1Lc1nY6yp1-KU3Ydy2jmDT6d28yaOltG_/preview',
    },
  ];

  return (
    <>
      {/* ── NAVBAR ── */}
      <motion.nav
        className="navbar"
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container navbar-container">
          <div className="logo">PUERTALE</div>
          <div className="nav-links">
            {['Portafolio', 'Sobre Mí', 'Contacto'].map((label, i) => (
              <motion.a
                key={label}
                href={`#${label === 'Portafolio' ? 'portfolio' : label === 'Sobre Mí' ? 'about' : 'contact'}`}
                className="nav-link"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
              >
                {label}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>

      <main>
        {/* ── HERO ── */}
        <section className="hero">
          {/* Background image — real <img> so it always loads */}
          <img
            className="hero-bg-img"
            src="https://videos.puertale.com/background-1.jpg"
            alt=""
            aria-hidden="true"
          />
          <div className="hero-overlay" />
          <div className="hero-glow" />

          <div className="container hero-content">
            <motion.div
              className="location-badge"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <MapPin size={16} className="text-brand" />
              <span>Ubicado en Maracay, Aragua, Venezuela</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Puertale |{' '}
              <span className="text-gradient">Freelancer Creativo</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
            >
              Edición de Video &amp; Diseño Gráfico que conecta y convierte.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              <a href="#portfolio" className="btn btn-primary">Ver mis trabajos</a>
              <a href="#contact" className="btn btn-secondary">Contáctame</a>
            </motion.div>
          </div>
        </section>

        {/* ── CHANNEL LOGOS ── */}
        <section className="channels-section">
          <div className="container">
            <FadeInWhenVisible delay={0}>
              <p className="channels-label">Canales con los que he colaborado</p>
            </FadeInWhenVisible>
            <div className="channels-row">
              {channelAvatars.map((ch, i) => (
                <motion.img
                  key={ch.id}
                  src={ch.src}
                  alt={ch.alt}
                  className="channel-avatar"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: 'backOut' }}
                  whileHover={{ scale: 1.2, y: -4 }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── PORTFOLIO ── */}
        <section
          id="portfolio"
          className="section section-with-bg"
        >
          <img
            className="section-bg-img"
            src="https://videos.puertale.com/background-2.jpg"
            alt=""
            aria-hidden="true"
          />
          <div className="section-bg-overlay" />
          <div className="section-content container">
            <FadeInWhenVisible delay={0}>
              <h2 className="section-title">Trabajos Destacados</h2>
            </FadeInWhenVisible>
            <div className="portfolio-grid">
              {portfolioItems.map((item, i) => (
                <VideoCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section
          id="about"
          className="section section-with-bg"
        >
          <img
            className="section-bg-img"
            src="https://videos.puertale.com/background-3.jpg"
            alt=""
            aria-hidden="true"
          />
          <div className="section-bg-overlay" />
          <div className="section-content container">
            <div className="about-grid">
              <FadeInWhenVisible direction="right" delay={0}>
                <div className="about-image-wrapper">
                  <img
                    src="https://videos.puertale.com/thumbnails/puertale.jpg"
                    alt="Luis Alejandro Puerta — Foto de perfil"
                  />
                </div>
              </FadeInWhenVisible>

              <FadeInWhenVisible direction="left" delay={0.15}>
                <div className="about-content">
                  <h2 className="about-name">Luis Alejandro Puerta</h2>
                  <p>
                    Mi pasión por el arte comenzó en la infancia a través del dibujo, lo que me
                    impulsó a especializarme en el diseño gráfico y la producción audiovisual.
                  </p>
                  <br />
                  <p>
                    Durante 4 años formé parte del equipo de la agencia{' '}
                    <strong style={{ color: '#fff' }}>Soluciones Kusarive C.A.</strong>, donde
                    tuve el privilegio de colaborar con más de 50 marcas en proyectos de todo
                    tipo: desde diseño web hasta la edición y creación de videos de alto impacto.
                  </p>
                  <br />
                  <p>
                    Este año decidí dar el salto como freelancer independiente para aportar
                    toda esa experiencia, creatividad y visión estratégica directamente a
                    negocios y creadores que buscan destacar en el mundo digital.
                  </p>
                </div>
              </FadeInWhenVisible>
            </div>
          </div>
        </section>
      </main>

      {/* ── CONTACT ── */}
      <footer id="contact" className="contact-section section-with-bg">
        <img
          className="section-bg-img"
          src="https://videos.puertale.com/background-4.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className="section-bg-overlay" />
        <div className="section-content container">
          <FadeInWhenVisible delay={0}>
            <h2 className="contact-title">Hagamos realidad tu próximo proyecto</h2>
          </FadeInWhenVisible>
          <div className="contact-cards">
            {[
              {
                href: 'mailto:contacto@puertale.com',
                icon: <Mail size={24} />,
                label: 'Email',
                text: 'contacto@puertale.com',
                target: '_self',
              },
              {
                href: 'https://wa.me/584243306708',
                icon: <MessageCircle size={24} />,
                label: 'WhatsApp',
                text: '+58 424 3306708',
                target: '_blank',
              },
              {
                href: 'https://www.linkedin.com/in/luis-puerta/',
                icon: <LinkedinIcon size={24} />,
                label: 'LinkedIn',
                text: 'Luis Puerta',
                target: '_blank',
              },
            ].map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.target}
                rel={card.target === '_blank' ? 'noopener noreferrer' : undefined}
                className="contact-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -5, scale: 1.01 }}
              >
                <div className="contact-icon">{card.icon}</div>
                <div>
                  <div className="contact-label">{card.label}</div>
                  <div className="contact-text">{card.text}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
