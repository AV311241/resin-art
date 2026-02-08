import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;

    if (!section || !left || !right) return;

    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(left,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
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

      // Right column animation
      gsap.fromTo(right,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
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

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
  };

  return (
    <footer
      ref={sectionRef}
      className="relative w-full bg-[#E9E4DC] py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
          {/* Left Column - Contact Info */}
          <div ref={leftRef} className="w-full lg:w-1/2 opacity-0">
            <h2 className="font-serif text-4xl lg:text-5xl text-[#2B2B2B] leading-[1.05]">
              Let's make something together.
            </h2>
            
            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2F5D50]/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#2F5D50]" />
                </div>
                <span className="text-[#2B2B2B]">hello@resinartgallery.studio</span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2F5D50]/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#2F5D50]" />
                </div>
                <span className="text-[#2B2B2B]">Studio visits by appointment</span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2F5D50]/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#2F5D50]" />
                </div>
                <span className="text-[#2B2B2B]">Typically replies within 2 business days</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#6E6A63] hover:text-[#2F5D50] hover:shadow-md transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#6E6A63] hover:text-[#2F5D50] hover:shadow-md transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div ref={rightRef} className="w-full lg:w-1/2 opacity-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Your name"
                  className="bg-white border-0 rounded-lg px-6 py-6 text-[#2B2B2B] placeholder:text-[#6E6A63]/60 focus:ring-2 focus:ring-[#2F5D50]"
                  required
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your email"
                  className="bg-white border-0 rounded-lg px-6 py-6 text-[#2B2B2B] placeholder:text-[#6E6A63]/60 focus:ring-2 focus:ring-[#2F5D50]"
                  required
                />
              </div>
              <div>
                <textarea
                  placeholder="Your message"
                  rows={5}
                  className="w-full bg-white border-0 rounded-lg px-6 py-4 text-[#2B2B2B] placeholder:text-[#6E6A63]/60 focus:ring-2 focus:ring-[#2F5D50] focus:outline-none resize-none"
                  required
                />
              </div>
              <Button
                type="submit"
                className="bg-[#2F5D50] hover:bg-[#2F5D50]/90 text-white rounded-full px-10 py-6"
              >
                Send message
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-[#2B2B2B]/10">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <p className="text-sm text-[#6E6A63]">
              © Resin Art Gallery. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <Link to="#" className="text-sm text-[#6E6A63] hover:text-[#2B2B2B] transition-colors">
                Shipping
              </Link>
              <Link to="#" className="text-sm text-[#6E6A63] hover:text-[#2B2B2B] transition-colors">
                Returns
              </Link>
              <Link to="#" className="text-sm text-[#6E6A63] hover:text-[#2B2B2B] transition-colors">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
