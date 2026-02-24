import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Bot, Zap, Maximize, MousePointer2 } from 'lucide-react';
import { getCalApi } from '@calcom/embed-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MagneticButton = ({ children, className = '', onClick }) => {
  return (
    <button onClick={onClick} className={`btn-magnetic group px-8 py-3 bg-dark text-background ${className}`}>
      <span className="btn-bg bg-accent"></span>
      <span className="btn-text group-hover:text-dark flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};

const Navbar = () => {
  const navRef = useRef(null);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      onUpdate: (self) => {
        if (self.direction === 1) {
          gsap.to(navRef.current, { yPercent: -100, duration: 0.3, ease: 'power2.inOut' });
        } else {
          gsap.to(navRef.current, {
            yPercent: 0,
            duration: 0.3,
            ease: 'power2.inOut',
            backgroundColor: 'rgba(250, 252, 255, 0.8)',
            backdropFilter: 'blur(16px)',
            color: '#111827',
            borderBottom: '1px solid rgba(17, 24, 39, 0.1)'
          });
        }
      },
      onLeaveBack: () => {
        gsap.to(navRef.current, {
          backgroundColor: 'transparent',
          backdropFilter: 'blur(0px)',
          color: '#FAFCFF',
          borderBottom: '1px solid transparent'
        });
      }
    });
  });

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 transition-colors duration-300 text-background">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-sans font-bold text-xl tracking-tight">Opti-Flow</div>
        <div className="hidden md:flex items-center gap-8 font-mono text-sm">
          <a href="#features" className="link-lift">Features</a>
          <a href="#philosophy" className="link-lift">Philosophy</a>
          <a href="#protocol" className="link-lift">Protocol</a>
        </div>
        <MagneticButton onClick={() => window.open('https://cal.com/bryan-engel-amlxcu/30min', '_blank')} className="!py-2 !px-6 !bg-primary !text-dark text-sm" data-cal-link="bryan-engel-amlxcu/30min">
          Book
        </MagneticButton>
      </div>
    </nav>
  );
};

const Hero = () => {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.hero-text',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, delay: 0.2 }
    );
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full h-[100dvh] flex items-end pb-24 px-6 md:px-12 lg:px-24 bg-dark overflow-hidden">
      {/* Background Image: Studio Fresh mood */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2940&auto=format&fit=crop"
          alt="Bright studio workspace"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-5xl">
        <h1 className="flex flex-col gap-2 mb-8">
          <span className="hero-text font-sans font-bold text-4xl md:text-6xl text-primary tracking-tight">
            Automate something
          </span>
          <span className="hero-text font-drama italic text-7xl md:text-9xl text-background leading-none -ml-1">
            worth scaling.
          </span>
        </h1>
        <p className="hero-text text-background/80 font-sans text-lg md:text-xl max-w-xl mb-10">
          Revolutionizing business operations with no-code AI solutions tailored for efficiency and growth.
        </p>
        <div className="hero-text">
          <MagneticButton onClick={() => window.open('https://cal.com/bryan-engel-amlxcu/30min', '_blank')} className="!bg-accent !text-dark text-lg px-10 py-4" data-cal-link="bryan-engel-amlxcu/30min">
            Book Call Now <ArrowRight className="w-5 h-5" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

const DiagnosticShuffler = () => {
  const [cards, setCards] = useState([
    { id: 1, text: "Deploy AI Workflows" },
    { id: 2, text: "Minimize Setup Time" },
    { id: 3, text: "Immediate ROI" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newCards = [...prev];
        const last = newCards.pop();
        newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-dark/5 flex flex-col h-[400px] relative overflow-hidden group">
      <div className="mb-6 relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-5 h-5 text-accent" />
          <h3 className="font-sans font-bold text-xl">Rapid Implementation</h3>
        </div>
        <p className="text-dark/60 font-sans">Quickly deploy AI tools tailored for your operations with minimal setup time.</p>
      </div>

      <div className="relative flex-1 flex items-center justify-center pointer-events-none mt-8">
        {cards.map((card, i) => {
          const isTop = i === 0;
          return (
            <div
              key={card.id}
              className="absolute w-full px-6 py-4 bg-background border border-dark/10 rounded-2xl shadow-sm transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] font-mono text-sm flex items-center justify-between"
              style={{
                transform: `translateY(${i * 12}px) scale(${1 - i * 0.05})`,
                opacity: 1 - i * 0.2,
                zIndex: 10 - i,
                backgroundColor: isTop ? '#D4EEFF' : '#FAFCFF',
                color: '#111827'
              }}
            >
              <span>{card.text}</span>
              {isTop && <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TelemetryTypewriter = () => {
  const fullText = "Operations scaled smoothly to handle increased workloads. Sustainable long-term growth pattern recognized.";
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[index]);
        setIndex(i => i + 1);
      }, 50 + Math.random() * 50);
      return () => clearTimeout(timeout);
    } else {
      const reset = setTimeout(() => {
        setDisplayedText("");
        setIndex(0);
      }, 4000);
      return () => clearTimeout(reset);
    }
  }, [index, fullText]);

  return (
    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-dark/5 flex flex-col h-[400px]">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Maximize className="w-5 h-5 text-accent" />
          <h3 className="font-sans font-bold text-xl">Scalability</h3>
        </div>
        <p className="text-dark/60 font-sans">Solutions that evolve seamlessly as your business expands and changes.</p>
      </div>

      <div className="flex-1 bg-dark rounded-2xl p-6 font-mono text-xs md:text-sm text-primary relative overflow-hidden flex flex-col">
        <div className="flex items-center gap-2 mb-4 text-accent/80 pb-2 border-b border-white/10">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span>LIVE FEED</span>
        </div>
        <p className="flex-1 leading-relaxed opacity-90">
          {displayedText}
          <span className="inline-block w-2.5 h-4 bg-accent ml-1 animate-pulse align-middle"></span>
        </p>
      </div>
    </div>
  );
};

const ProtocolScheduler = () => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const dayRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1, defaults: { ease: 'power2.inOut' } });

    tl.set(cursorRef.current, { x: 0, y: 150, opacity: 0 })
      .set(dayRef.current, { backgroundColor: 'transparent', color: '#111827' })
      .to(cursorRef.current, { opacity: 1, duration: 0.3 })
      .to(cursorRef.current, { x: 90, y: 20, duration: 1 })
      .to(cursorRef.current, { scale: 0.9, duration: 0.1 })
      .to(dayRef.current, { backgroundColor: '#A8E63D', color: '#111827', duration: 0.1 }, "<")
      .to(cursorRef.current, { scale: 1, duration: 0.1 })
      .to(cursorRef.current, { x: 200, y: 130, duration: 1, delay: 0.5 })
      .to(cursorRef.current, { scale: 0.9, duration: 0.1 })
      .to(cursorRef.current, { scale: 1, duration: 0.1 })
      .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.5 });

  }, { scope: containerRef });

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div ref={containerRef} className="bg-white rounded-[2rem] p-8 shadow-sm border border-dark/5 flex flex-col h-[400px] relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Bot className="w-5 h-5 text-accent" />
          <h3 className="font-sans font-bold text-xl">Custom Solutions</h3>
        </div>
        <p className="text-dark/60 font-sans">AI crafted specifically to meet your unique challenges and workflows.</p>
      </div>

      <div className="flex-1 border border-dark/10 rounded-2xl p-6 relative bg-background/50">
        <div className="flex justify-between mb-8">
          {days.map((d, i) => (
            <div
              key={i}
              ref={i === 3 ? dayRef : null}
              className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-sm border border-dark/5"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 right-6 px-4 py-2 bg-dark text-background rounded-lg font-mono text-xs">
          Save Workflow
        </div>

        <div ref={cursorRef} className="absolute z-20 pointer-events-none">
          <MousePointer2 className="w-6 h-6 text-dark fill-white drop-shadow-md" />
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-32 px-6 md:px-12 lg:px-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="font-sans font-bold text-4xl mb-4">Functional Artifacts</h2>
          <p className="font-drama italic text-2xl text-dark/70">Engineered for immediate operational clarity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <DiagnosticShuffler />
          <TelemetryTypewriter />
          <ProtocolScheduler />
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  const container = useRef(null);

  useGSAP(() => {
    const textNodes = gsap.utils.toArray('.phil-text');

    textNodes.forEach(node => {
      gsap.fromTo(node,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 85%',
          }
        }
      );
    });
  }, { scope: container });

  return (
    <section id="philosophy" ref={container} className="py-40 px-6 md:px-12 lg:px-24 bg-dark text-background relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
        <img
          src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2600&auto=format&fit=crop"
          alt="Creative process"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col gap-12">
        <p className="phil-text font-sans text-xl md:text-2xl text-primary/70 max-w-2xl">
          Most technology focuses on: complicated integrations and steep learning curves.
        </p>
        <h2 className="phil-text font-drama italic text-5xl md:text-8xl leading-tight">
          We focus on: <br />
          <span className="text-accent not-italic font-sans font-bold">immediate clarity.</span>
        </h2>
      </div>
    </section>
  );
};

const ProtocolCard = ({ step, title, desc, animType, zIndex, isLast }) => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);

  useGSAP(() => {
    if (!isLast) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=100%',
        scrub: true,
        animation: gsap.to(contentRef.current, {
          scale: 0.9,
          filter: 'blur(20px)',
          opacity: 0.5,
          ease: 'none'
        })
      });
    }

    if (animType === 'rotate') {
      gsap.to(visualRef.current, { rotation: 360, duration: 20, repeat: -1, ease: 'linear' });
    } else if (animType === 'scan') {
      gsap.fromTo(visualRef.current, { y: -100 }, { y: 100, duration: 2, repeat: -1, yoyo: true, ease: 'power1.inOut' });
    } else {
      gsap.to(visualRef.current, { strokeDashoffset: 0, duration: 2, repeat: -1, ease: 'power1.inOut', yoyo: true });
    }
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="w-full h-[100dvh] sticky top-0" style={{ zIndex }}>
      <div ref={contentRef} className="w-full h-full bg-background flex items-center justify-center p-6 md:p-12 origin-top">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="font-mono text-primary text-xl mb-4 py-1 px-3 bg-dark inline-block rounded-md">[{step}]</div>
            <h2 className="font-sans font-bold text-4xl md:text-6xl mb-6">{title}</h2>
            <p className="font-sans text-xl text-dark/70 text-balance leading-relaxed">
              {desc}
            </p>
          </div>
          <div className="aspect-square bg-dark/5 rounded-[3rem] flex items-center justify-center border border-dark/10 relative overflow-hidden">
            {animType === 'rotate' && (
              <div ref={visualRef} className="w-64 h-64 border-2 border-primary border-dashed rounded-full flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-accent border-dotted rounded-full"></div>
              </div>
            )}
            {animType === 'scan' && (
              <div className="w-64 h-64 border border-dark/20 rounded-xl relative overflow-hidden flex flex-wrap gap-2 p-2 justify-center content-center">
                {Array.from({ length: 36 }).map((_, i) => <div key={i} className="w-8 h-8 rounded-sm bg-dark/10"></div>)}
                <div ref={visualRef} className="absolute left-0 w-full h-1 bg-accent/80 shadow-[0_0_15px_rgba(168,230,61,0.5)]"></div>
              </div>
            )}
            {animType === 'pulse' && (
              <svg viewBox="0 0 200 100" className="w-[80%] stroke-primary stroke-2 fill-none overflow-visible">
                <path
                  ref={visualRef}
                  d="M 0 50 L 50 50 L 70 20 L 90 80 L 110 20 L 130 80 L 150 50 L 200 50"
                  strokeDasharray="400"
                  strokeDashoffset="400"
                />
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Protocol = () => {
  return (
    <section id="protocol" className="relative bg-background">
      <ProtocolCard
        step="01"
        title="Discovery"
        desc="We meticulously analyze your existing workflows to identify critical operational bottlenecks ripe for automation."
        animType="rotate"
        zIndex={10}
      />
      <ProtocolCard
        step="02"
        title="Integration"
        desc="Swiftly deploy tailored, no-code AI solutions that seamlessly integrate without disrupting your current systems."
        animType="scan"
        zIndex={20}
      />
      <ProtocolCard
        step="03"
        title="Scaling"
        desc="Expand your digital capabilities effortlessly as your business grows and data compounds over time."
        animType="pulse"
        zIndex={30}
        isLast={true}
      />
    </section>
  );
};

const Pricing = () => {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-background relative z-40">
      <div className="max-w-4xl mx-auto text-center bg-primary rounded-[3rem] p-12 md:p-24 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full opacity-20 blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-dark rounded-full opacity-10 blur-3xl translate-y-1/2 -translate-x-1/3"></div>

        <div className="relative z-10">
          <h2 className="font-drama italic text-5xl md:text-7xl mb-6 text-dark tracking-tight">
            Ready to scale?
          </h2>
          <p className="font-sans text-xl text-dark/70 mb-12 max-w-lg mx-auto">
            Connect with Opti-Flow today and let's build the perfect custom AI solution for your operations.
          </p>
          <MagneticButton onClick={() => window.open('https://cal.com/bryan-engel-amlxcu/30min', '_blank')} className="!text-lg !px-12 !py-5 shadow-xl" data-cal-link="bryan-engel-amlxcu/30min">
            Book a Consultation
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark text-background rounded-t-[4rem] px-6 py-20 md:px-12 lg:px-24 relative z-40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="font-sans font-bold text-2xl tracking-tight mb-2">Opti-Flow</h3>
            <p className="font-mono text-sm text-primary/60 max-w-sm">
              Revolutionizing business operations with tailored no-code AI.
            </p>
          </div>

          <div className="mt-16 flex items-center gap-3 font-mono text-xs text-primary/80">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            SYSTEM OPERATIONAL
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-sans font-bold text-primary mb-4">Platform</h4>
          <a href="#" className="font-sans text-background/70 hover:text-accent transition-colors">Features</a>
          <a href="#" className="font-sans text-background/70 hover:text-accent transition-colors">Philosophy</a>
          <a href="#" className="font-sans text-background/70 hover:text-accent transition-colors">Protocol</a>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-sans font-bold text-primary mb-4">Legal</h4>
          <a href="#" className="font-sans text-background/70 hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" className="font-sans text-background/70 hover:text-accent transition-colors">Terms of Service</a>
          <a href="#" className="font-sans text-background/70 hover:text-accent transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

function App() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#D4EEFF" },
          dark: { "cal-brand": "#D4EEFF" }
        },
        hideEventTypeDetails: false,
        layout: "month_view"
      });
    })();
  }, []);

  return (
    <main className="w-full bg-background min-h-screen font-sans selection:bg-accent selection:text-dark">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Footer />
    </main>
  );
}

export default App;
