import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const blob = blobRef.current;
    const headline = headlineRef.current;
    const subhead = subheadRef.current;
    const cta = ctaRef.current;
    const caption = captionRef.current;
    const scrollHint = scrollHintRef.current;

    if (!section || !image || !blob || !headline || !subhead || !cta || !caption || !scrollHint) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      loadTl
        .fromTo(image, 
          { x: '18vw', scale: 1.06, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, duration: 0.9 }
        )
        .fromTo(blob,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 0.28, duration: 0.8 },
          '-=0.7'
        )
        .fromTo(headline,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(subhead,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(cta,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(caption,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(scrollHint,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.3'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([headline, subhead, cta, caption], { x: 0, opacity: 1 });
            gsap.set(image, { x: 0, scale: 1, opacity: 1 });
            gsap.set(blob, { x: 0, opacity: 0.28 });
            gsap.set(scrollHint, { opacity: 1 });
          }
        }
      });

      // ENTRANCE (0-30%): Hold the loaded state
      // SETTLE (30-70%): Static
      // EXIT (70-100%): Elements exit

      scrollTl
        // Headline group exits left
        .fromTo([headline, subhead, cta],
          { x: 0, opacity: 1 },
          { x: '-10vw', opacity: 0, ease: 'power2.in' },
          0.70
        )
        // Image exits right with scale
        .fromTo(image,
          { x: 0, scale: 1, opacity: 1 },
          { x: '10vw', scale: 0.98, opacity: 0, ease: 'power2.in' },
          0.70
        )
        // Blob exits further right
        .fromTo(blob,
          { x: 0, opacity: 0.28 },
          { x: '12vw', opacity: 0, ease: 'power2.in' },
          0.70
        )
        // Caption fades
        .fromTo(caption,
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.75
        )
        // Scroll hint fades early
        .fromTo(scrollHint,
          { opacity: 1 },
          { opacity: 0 },
          0.60
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F6F5F2] overflow-hidden"
    >
      {/* Green Blob */}
      <div
        ref={blobRef}
        className="absolute right-[2vw] top-[18vh] w-[34vw] h-[58vh] opacity-0"
        style={{ zIndex: 1 }}
      >
        <svg viewBox="0 0 400 500" className="w-full h-full">
          <path
            d="M200,50 Q320,100 350,220 Q380,340 280,420 Q180,500 100,400 Q20,300 50,180 Q80,60 200,50"
            fill="#2F5D50"
            opacity="0.28"
          />
        </svg>
      </div>

      {/* Hero Image */}
      <div
        ref={imageRef}
        className="absolute right-[6vw] top-[12vh] w-[46vw] h-[76vh] opacity-0"
        style={{ zIndex: 2 }}
      >
        <img
          src="/images/hero_pour.jpg"
          alt="Artisan pouring resin"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="absolute left-[9vw] top-[30vh] max-w-[34vw]" style={{ zIndex: 3 }}>
        <h1
          ref={headlineRef}
          className="font-serif text-5xl lg:text-7xl xl:text-[84px] text-[#2B2B2B] leading-[0.95] opacity-0"
        >
          Resin, shaped by hand.
        </h1>
        <p
          ref={subheadRef}
          className="mt-8 text-lg lg:text-xl text-[#6E6A63] leading-relaxed max-w-[30vw] opacity-0"
        >
          Small-batch pieces made with pigment, patience, and light.
        </p>
        <div ref={ctaRef} className="mt-10 flex items-center gap-6 opacity-0">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#2F5D50] text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#2F5D50]/90 transition-colors"
          >
            Explore the collection
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/about"
            className="text-sm text-[#6E6A63] hover:text-[#2B2B2B] underline underline-offset-4 transition-colors"
          >
            Meet the artist
          </Link>
        </div>
      </div>

      {/* Caption */}
      <p
        ref={captionRef}
        className="absolute left-[9vw] bottom-[8vh] text-xs uppercase tracking-[0.14em] text-[#6E6A63] opacity-0"
        style={{ zIndex: 3 }}
      >
        Wall art · Coasters · Tables · Jewelry stands
      </p>

      {/* Scroll Hint */}
      <div
        ref={scrollHintRef}
        className="absolute left-1/2 bottom-[6vh] -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
        style={{ zIndex: 3 }}
      >
        <span className="text-xs uppercase tracking-[0.14em] text-[#6E6A63]">Scroll</span>
        <ChevronDown className="w-4 h-4 text-[#6E6A63] animate-bounce" />
      </div>
    </section>
  );
}
