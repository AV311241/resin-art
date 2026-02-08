import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories, getProductsByCategory } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export function Collections() {
  const heroRef = useRef<HTMLDivElement>(null);
  const gridsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top 80%',
          },
        }
      );

      gridsRef.current.forEach((grid) => {
        if (grid) {
          gsap.fromTo(
            grid.children,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 80%',
              },
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative bg-[#F6F5F2] min-h-screen pt-28 pb-20">
      {/* Hero */}
      <div ref={heroRef} className="w-full px-6 lg:px-12 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
            Browse
          </span>
          <h1 className="mt-6 font-serif text-5xl lg:text-6xl text-[#2B2B2B] leading-[1.05]">
            Our Collections
          </h1>
          <p className="mt-6 text-lg text-[#6E6A63] leading-relaxed">
            Explore our curated collections of handcrafted resin art, each piece 
            designed to bring beauty and tranquility to your space.
          </p>
        </div>
      </div>

      {/* Category Sections */}
      <div className="w-full px-6 lg:px-12 space-y-24">
        {categories.map((category, index) => {
          const categoryProducts = getProductsByCategory(category.slug).slice(0, 3);
          if (categoryProducts.length === 0) return null;

          return (
            <section key={category.id} className="max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Category Info */}
                <div className="w-full lg:w-1/3">
                  <div className="lg:sticky lg:top-32">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full aspect-[4/5] object-cover rounded-xl mb-6"
                    />
                    <h2 className="font-serif text-3xl text-[#2B2B2B]">{category.name}</h2>
                    <p className="mt-2 text-[#6E6A63]">{category.description}</p>
                    <Link
                      to={`/shop?category=${category.slug}`}
                      className="inline-flex items-center gap-2 mt-4 text-sm text-[#2F5D50] hover:underline"
                    >
                      View all {category.name.toLowerCase()}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Products Grid */}
                <div
                  ref={(el) => { gridsRef.current[index] = el; }}
                  className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {categoryProducts.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="group bg-white rounded-xl overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.08)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)] transition-shadow"
                    >
                      <div className="relative aspect-square overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif text-lg text-[#2B2B2B] group-hover:text-[#2F5D50] transition-colors">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-[#2F5D50] font-medium">${product.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA */}
      <div className="w-full px-6 lg:px-12 mt-24">
        <div className="max-w-4xl mx-auto text-center bg-[#E9E4DC] rounded-2xl p-12 lg:p-16">
          <h2 className="font-serif text-3xl lg:text-4xl text-[#2B2B2B]">
            Can't find what you're looking for?
          </h2>
          <p className="mt-4 text-[#6E6A63] max-w-lg mx-auto">
            We love creating custom pieces. Share your vision with us and let's 
            bring it to life together.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-8 bg-[#2F5D50] text-white px-8 py-4 rounded-full hover:bg-[#2F5D50]/90 transition-colors"
          >
            Request a custom piece
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
