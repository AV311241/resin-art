import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getProductById } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

gsap.registerPlugin(ScrollTrigger);

export function SignaturePiece() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const product = getProductById('ocean-veil-wall');

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const blob = blobRef.current;
    const text = textRef.current;

    if (!section || !image || !blob || !text) return;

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

      // Image entrance and exit
      scrollTl
        .fromTo(image,
          { x: '-60vw', scale: 1.05, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .to(image,
          { x: '-10vw', opacity: 0, ease: 'power2.in' },
          0.70
        );

      // Blob entrance and exit
      scrollTl
        .fromTo(blob,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 0.28, ease: 'none' },
          0.05
        )
        .to(blob,
          { opacity: 0, ease: 'power2.in' },
          0.70
        );

      // Text entrance and exit
      scrollTl
        .fromTo(text,
          { x: '40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.08
        )
        .to(text,
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.70
        );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, 1);
    }
  };

  if (!product) return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F6F5F2] overflow-hidden"
    >
      {/* Green Blob */}
      <div
        ref={blobRef}
        className="absolute left-[4vw] top-[22vh] w-[30vw] h-[52vh] opacity-0"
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

      {/* Image Block */}
      <div
        ref={imageRef}
        className="absolute left-[8vw] top-[14vh] w-[46vw] h-[72vh] opacity-0"
        style={{ zIndex: 2 }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Text Block */}
      <div
        ref={textRef}
        className="absolute left-[60vw] top-[26vh] w-[32vw] opacity-0"
        style={{ zIndex: 3 }}
      >
        <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
          Signature piece
        </span>
        <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-[56px] text-[#2B2B2B] leading-[1.05]">
          {product.name}
        </h2>
        <p className="mt-6 text-[#6E6A63] leading-relaxed">
          {product.description}
        </p>
        <p className="mt-6 font-serif text-2xl text-[#2B2B2B]">
          From ${product.price}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleAddToCart}
            className="bg-[#2F5D50] hover:bg-[#2F5D50]/90 text-white rounded-full px-8 py-6"
          >
            Add to Cart
          </Button>
          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center justify-center gap-2 text-sm text-[#6E6A63] hover:text-[#2F5D50] transition-colors"
          >
            See sizing options
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
