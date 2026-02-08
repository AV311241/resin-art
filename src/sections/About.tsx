import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const line = lineRef.current;

    if (!section || !image || !text || !line) return;

    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(image,
        { x: '-12vw', rotate: -1.5, opacity: 0 },
        {
          x: 0,
          rotate: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 35%',
            scrub: 0.5,
          }
        }
      );

      // Text animation
      gsap.fromTo(text,
        { x: '12vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 30%',
            scrub: 0.5,
          }
        }
      );

      // Decorative line animation
      gsap.fromTo(line,
        { y: '-2vh' },
        {
          y: '2vh',
          duration: 6,
          ease: 'none',
          repeat: -1,
          yoyo: true,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play pause resume pause',
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const features = [
    'UV-stable resin for lasting color',
    'Food-safe finishes on tabletops & coasters',
    'Custom sizes available on request',
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#F6F5F2] py-24 lg:py-32 overflow-hidden"
    >
      {/* Decorative vertical line */}
      <div
        ref={lineRef}
        className="absolute left-[5vw] top-1/4 w-px h-1/2 bg-[#2B2B2B] opacity-[0.08]"
      />

      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image Card */}
          <div
            ref={imageRef}
            className="w-full lg:w-[38vw] opacity-0"
          >
            <div className="relative bg-white p-4 lg:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.10)] rounded-xl">
              <img
                src="/images/about_resin_detail.jpg"
                alt="Resin texture detail"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div
            ref={textRef}
            className="w-full lg:w-[34vw] opacity-0"
          >
            <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
              About the craft
            </span>
            <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-[56px] text-[#2B2B2B] leading-[1.05]">
              Pigment, light, and patience.
            </h2>
            <div className="mt-8 space-y-4 text-[#6E6A63] leading-relaxed">
              <p>
                I work with epoxy resin, mineral pigments, and natural textures to build 
                surfaces that shift as the light changes.
              </p>
              <p>
                Every piece is poured, layered, and finished by hand—designed to feel calm, 
                clean, and quietly unique.
              </p>
            </div>

            {/* Features */}
            <ul className="mt-8 space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#2F5D50]/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#2F5D50]" />
                  </div>
                  <span className="text-sm text-[#2B2B2B]">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-10 text-sm text-[#2B2B2B] hover:text-[#2F5D50] underline underline-offset-4 transition-colors"
            >
              Read the story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
