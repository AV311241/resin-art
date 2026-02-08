import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export function ShopCategories() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const tiles = tilesRef.current.filter(Boolean);

    if (!section || !headline || tiles.length === 0) return;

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

      // Tiles animation (staggered)
      tiles.forEach((tile, index) => {
        gsap.fromTo(tile,
          { y: '10vh', scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: `top ${75 - index * 5}%`,
              end: `top ${35 - index * 5}%`,
              scrub: 0.5,
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  const mainCategories = categories.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F6F5F2] py-24 lg:py-32 overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16 opacity-0">
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-[56px] text-[#2B2B2B] leading-[1.05]">
            Shop by category
          </h2>
          <p className="mt-4 text-[#6E6A63] max-w-md mx-auto">
            Choose a piece that fits your space—or build a set.
          </p>
        </div>

        {/* Category Tiles */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 justify-center">
          {mainCategories.map((category, index) => (
            <Link
              key={category.id}
              ref={(el: HTMLAnchorElement | null) => { tilesRef.current[index] = el; }}
              to={`/shop?category=${category.slug}`}
              className="group relative w-full lg:w-[24vw] aspect-[3/4] overflow-hidden opacity-0"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              {/* Label */}
              <div className="absolute bottom-6 left-6">
                <h3 className="font-serif text-2xl text-white drop-shadow-lg">
                  {category.name}
                </h3>
                <p className="text-sm text-white/80 mt-1 drop-shadow-md">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Browse All Link */}
        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-[#6E6A63] hover:text-[#2F5D50] transition-colors"
          >
            Browse all products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
