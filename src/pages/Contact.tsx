import { useState, useEffect, useRef } from 'react';
import { Mail, MapPin, Clock, Instagram, Facebook, Send } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        infoRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: infoRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thank you for reaching out! We will get back to you within 2 business days.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="relative bg-[#F6F5F2] min-h-screen pt-28 pb-20">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
            Get in Touch
          </span>
          <h1 className="mt-6 font-serif text-5xl lg:text-6xl text-[#2B2B2B] leading-[1.05]">
            Let's create something beautiful.
          </h1>
          <p className="mt-6 text-lg text-[#6E6A63] leading-relaxed">
            Whether you're interested in a custom piece, have questions about our process, 
            or just want to say hello—we'd love to hear from you.
          </p>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Contact Info */}
          <div ref={infoRef} className="w-full lg:w-2/5 opacity-0">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2F5D50]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#2F5D50]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#2B2B2B]">Email</h3>
                  <p className="mt-1 text-[#6E6A63]">hello@resinartgallery.studio</p>
                  <p className="text-sm text-[#6E6A63]/70 mt-1">
                    We typically reply within 2 business days
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2F5D50]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#2F5D50]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#2B2B2B]">Studio</h3>
                  <p className="mt-1 text-[#6E6A63]">By appointment only</p>
                  <p className="text-sm text-[#6E6A63]/70 mt-1">
                    Schedule a visit to see our pieces in person
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2F5D50]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#2F5D50]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#2B2B2B]">Custom Orders</h3>
                  <p className="mt-1 text-[#6E6A63]">4-6 weeks lead time</p>
                  <p className="text-sm text-[#6E6A63]/70 mt-1">
                    Each custom piece is made to order with care
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-8 border-t border-[#E9E4DC]">
              <h3 className="font-serif text-xl text-[#2B2B2B] mb-4">Follow Us</h3>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#6E6A63] hover:text-[#2F5D50] hover:shadow-md transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#6E6A63] hover:text-[#2F5D50] hover:shadow-md transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="w-full lg:w-3/5 bg-white rounded-xl p-8 lg:p-10 shadow-[0_10px_28px_rgba(0,0,0,0.08)] opacity-0"
          >
            <h2 className="font-serif text-2xl text-[#2B2B2B] mb-6">Send a Message</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm text-[#2B2B2B] mb-2">Your Name</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="bg-[#F6F5F2] border-0 rounded-lg px-4 py-6 text-[#2B2B2B] placeholder:text-[#6E6A63]/60 focus:ring-2 focus:ring-[#2F5D50]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-[#2B2B2B] mb-2">Your Email</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="bg-[#F6F5F2] border-0 rounded-lg px-4 py-6 text-[#2B2B2B] placeholder:text-[#6E6A63]/60 focus:ring-2 focus:ring-[#2F5D50]"
                  required
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-[#2B2B2B] mb-2">Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full bg-[#F6F5F2] border-0 rounded-lg px-4 py-4 text-[#2B2B2B] focus:ring-2 focus:ring-[#2F5D50] focus:outline-none"
                required
              >
                <option value="">Select a subject</option>
                <option value="custom-order">Custom Order Inquiry</option>
                <option value="product-question">Product Question</option>
                <option value="shipping">Shipping & Delivery</option>
                <option value="returns">Returns & Exchanges</option>
                <option value="other">Something Else</option>
              </select>
            </div>

            <div className="mb-8">
              <label className="block text-sm text-[#2B2B2B] mb-2">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project or question..."
                rows={6}
                className="w-full bg-[#F6F5F2] border-0 rounded-lg px-4 py-4 text-[#2B2B2B] placeholder:text-[#6E6A63]/60 focus:ring-2 focus:ring-[#2F5D50] focus:outline-none resize-none"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#2F5D50] hover:bg-[#2F5D50]/90 text-white rounded-full py-6"
            >
              <Send className="w-5 h-5 mr-2" />
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
