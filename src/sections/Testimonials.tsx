import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { testimonials } from '@/data/products';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !headline || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(headline,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
          }
        }
      );

      // Cards animation (staggered)
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { y: '8vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: `top ${75 - index * 5}%`,
              end: `top ${40 - index * 5}%`,
              scrub: 0.5,
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F6F5F2] py-24 lg:py-32 overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16 opacity-0">
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-[56px] text-[#2B2B2B] leading-[1.05]">
            What collectors say
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 justify-center">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              ref={el => { cardsRef.current[index] = el; }}
              className="w-full lg:w-[24vw] bg-white rounded-xl shadow-[0_10px_28px_rgba(0,0,0,0.08)] p-8 opacity-0"
            >
              <Quote className="w-8 h-8 text-[#2F5D50]/20 mb-4" />
              <p className="font-serif text-xl text-[#2B2B2B] leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="mt-6 pt-6 border-t border-[#E9E4DC]">
                <p className="text-sm text-[#2B2B2B] font-medium">
                  {testimonial.author}
                </p>
                <p className="text-xs text-[#6E6A63] mt-1">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
