import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ArtistNote() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const quote = quoteRef.current;
    const line = lineRef.current;

    if (!section || !image || !quote || !line) return;

    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(image,
        { x: '-10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 0.5,
          }
        }
      );

      // Quote animation
      gsap.fromTo(quote,
        { x: '10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 35%',
            scrub: 0.5,
          }
        }
      );

      // Accent line animation
      gsap.fromTo(line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 0.5,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F6F5F2] py-24 lg:py-32 overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image */}
          <div
            ref={imageRef}
            className="w-full lg:w-[44vw] opacity-0"
          >
            <img
              src="/images/artist_portrait.jpg"
              alt="Artist at work"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>

          {/* Quote Block */}
          <div
            ref={quoteRef}
            className="w-full lg:w-[40vw] opacity-0"
          >
            {/* Accent Line */}
            <div
              ref={lineRef}
              className="w-10 h-0.5 bg-[#2F5D50] mb-8 origin-left"
            />
            
            <blockquote className="font-serif text-3xl lg:text-4xl xl:text-[42px] text-[#2B2B2B] leading-[1.15]">
              "I started working with resin to slow down. Now every piece feels like a conversation between control and chance."
            </blockquote>
            
            <p className="mt-8 text-[#6E6A63]">
              — Mira Chen, Founder
            </p>
            
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-10 text-sm text-[#2B2B2B] hover:text-[#2F5D50] underline underline-offset-4 transition-colors"
            >
              Read the full story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
