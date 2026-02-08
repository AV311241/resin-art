import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getFeaturedProducts } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardARef = useRef<HTMLDivElement>(null);
  const cardBRef = useRef<HTMLDivElement>(null);
  const cardCRef = useRef<HTMLDivElement>(null);

  const featuredProducts = getFeaturedProducts().slice(0, 3);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cardA = cardARef.current;
    const cardB = cardBRef.current;
    const cardC = cardCRef.current;

    if (!section || !title || !cardA || !cardB || !cardC) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
        }
      });

      // Title entrance and exit
      scrollTl
        .fromTo(title,
          { y: '-10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .to(title,
          { opacity: 0, ease: 'power2.in' },
          0.70
        );

      // Card A (left) - enters from left, exits left
      scrollTl
        .fromTo(cardA,
          { x: '-55vw', rotate: -6, opacity: 0 },
          { x: 0, rotate: 0, opacity: 1, ease: 'none' },
          0
        )
        .to(cardA,
          { x: '-18vw', rotate: -3, opacity: 0, ease: 'power2.in' },
          0.70
        );

      // Card B (center) - enters from bottom, exits up
      scrollTl
        .fromTo(cardB,
          { y: '60vh', scale: 0.92, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, ease: 'none' },
          0.05
        )
        .to(cardB,
          { y: '-14vh', scale: 0.96, opacity: 0, ease: 'power2.in' },
          0.70
        );

      // Card C (right) - enters from right, exits right
      scrollTl
        .fromTo(cardC,
          { x: '55vw', rotate: 6, opacity: 0 },
          { x: 0, rotate: 0, opacity: 1, ease: 'none' },
          0.10
        )
        .to(cardC,
          { x: '18vw', rotate: 3, opacity: 0, ease: 'power2.in' },
          0.70
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F6F5F2] overflow-hidden"
    >
      {/* Section Title */}
      <div
        ref={titleRef}
        className="absolute left-[9vw] top-[10vh] opacity-0"
        style={{ zIndex: 10 }}
      >
        <h2 className="font-serif text-4xl lg:text-5xl text-[#2B2B2B]">
          Three favorites
        </h2>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 mt-4 text-sm text-[#6E6A63] hover:text-[#2F5D50] transition-colors"
        >
          View all collections
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Cards Container */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Card A - Left */}
        <div
          ref={cardARef}
          className="absolute left-[10vw] top-[30vh] w-[22vw] h-[52vh] opacity-0"
          style={{ zIndex: 3 }}
        >
          <div className="w-full h-full bg-white rounded-xl shadow-[0_18px_45px_rgba(0,0,0,0.10)] p-4 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-lg">
              <img
                src={featuredProducts[0]?.image}
                alt={featuredProducts[0]?.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="pt-4">
              <h3 className="font-serif text-lg text-[#2B2B2B]">{featuredProducts[0]?.name}</h3>
              <p className="text-sm text-[#6E6A63] mt-1">From ${featuredProducts[0]?.price}</p>
            </div>
          </div>
        </div>

        {/* Card B - Center */}
        <div
          ref={cardBRef}
          className="absolute left-[39vw] top-[30vh] w-[22vw] h-[52vh] opacity-0"
          style={{ zIndex: 4 }}
        >
          <div className="w-full h-full bg-white rounded-xl shadow-[0_18px_45px_rgba(0,0,0,0.10)] p-4 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-lg">
              <img
                src={featuredProducts[1]?.image}
                alt={featuredProducts[1]?.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="pt-4">
              <h3 className="font-serif text-lg text-[#2B2B2B]">{featuredProducts[1]?.name}</h3>
              <p className="text-sm text-[#6E6A63] mt-1">From ${featuredProducts[1]?.price}</p>
            </div>
          </div>
        </div>

        {/* Card C - Right */}
        <div
          ref={cardCRef}
          className="absolute left-[68vw] top-[30vh] w-[22vw] h-[52vh] opacity-0"
          style={{ zIndex: 3 }}
        >
          <div className="w-full h-full bg-white rounded-xl shadow-[0_18px_45px_rgba(0,0,0,0.10)] p-4 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-lg">
              <img
                src={featuredProducts[2]?.image}
                alt={featuredProducts[2]?.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="pt-4">
              <h3 className="font-serif text-lg text-[#2B2B2B]">{featuredProducts[2]?.name}</h3>
              <p className="text-sm text-[#6E6A63] mt-1">From ${featuredProducts[2]?.price}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
