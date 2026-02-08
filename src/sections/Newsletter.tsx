import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGSVGElement>(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const arc = arcRef.current;

    if (!section || !content || !arc) return;

    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(content,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 45%',
            scrub: 0.5,
          }
        }
      );

      // Arc animation
      gsap.fromTo(arc,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 0.12,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 45%',
            scrub: 0.5,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F6F5F2] py-24 lg:py-32 overflow-hidden"
    >
      {/* Decorative Arc */}
      <svg
        ref={arcRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vh] opacity-0"
        viewBox="0 0 800 400"
      >
        <path
          d="M0,400 Q400,0 800,400"
          fill="none"
          stroke="#2F5D50"
          strokeWidth="1"
        />
      </svg>

      <div className="w-full px-6 lg:px-12 relative" style={{ zIndex: 2 }}>
        <div ref={contentRef} className="max-w-xl mx-auto text-center opacity-0">
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-[56px] text-[#2B2B2B] leading-[1.05]">
            Bring resin light into your home.
          </h2>
          <p className="mt-6 text-[#6E6A63]">
            New pieces drop monthly. No spam—just quiet updates.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white border-[#E9E4DC] rounded-full px-6 py-6 text-[#2B2B2B] placeholder:text-[#6E6A63]/60 focus:border-[#2F5D50] focus:ring-[#2F5D50]"
              required
            />
            <Button
              type="submit"
              className="bg-[#2F5D50] hover:bg-[#2F5D50]/90 text-white rounded-full px-8 py-6"
            >
              Join the list
            </Button>
          </form>

          {/* Secondary CTA */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-8 text-sm text-[#6E6A63] hover:text-[#2F5D50] transition-colors"
          >
            Request a custom piece
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
