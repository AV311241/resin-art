import { useEffect, useRef } from 'react';
import { Award, Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Heart,
    title: 'Made with Care',
    description: 'Every piece is handcrafted with attention to detail and a deep respect for the material.',
  },
  {
    icon: Sparkles,
    title: 'Unique Designs',
    description: 'No two pieces are exactly alike. Each creation carries its own character and story.',
  },
  {
    icon: Award,
    title: 'Quality Materials',
    description: 'We use only premium, UV-stable resins and food-safe finishes for lasting beauty.',
  },
];

const processSteps = [
  {
    title: 'Design',
    description: 'Every piece begins with a vision. We sketch ideas, select color palettes, and plan the composition to ensure each creation tells a story.',
  },
  {
    title: 'Pour',
    description: 'Layer by layer, we pour resin mixed with pigments, creating depth and movement. This is where the magic happens—colors blend and flow organically.',
  },
  {
    title: 'Cure',
    description: 'Patience is key. Each piece cures slowly over several days, allowing the resin to achieve perfect clarity and hardness.',
  },
  {
    title: 'Finish',
    description: 'We sand, polish, and protect each piece by hand, ensuring a flawless surface that will last for years to come.',
  },
];

export function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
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

      // Story animation
      gsap.fromTo(
        storyRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top 80%',
          },
        }
      );

      // Values animation
      gsap.fromTo(
        valuesRef.current?.children || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
          },
        }
      );

      // Process animation
      gsap.fromTo(
        processRef.current?.children || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative bg-[#F6F5F2] min-h-screen pt-28 pb-20">
      {/* Hero Section */}
      <div ref={heroRef} className="w-full px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
            Our Story
          </span>
          <h1 className="mt-6 font-serif text-5xl lg:text-6xl xl:text-7xl text-[#2B2B2B] leading-[1.05]">
            Resin, shaped by hand and heart.
          </h1>
          <p className="mt-8 text-lg text-[#6E6A63] leading-relaxed max-w-2xl mx-auto">
            Resin Art Gallery began as a quiet pursuit of beauty—a way to capture light, 
            color, and movement in something tangible. Today, we create pieces that bring 
            calm and artistry into homes around the world.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div ref={storyRef} className="w-full px-6 lg:px-12 py-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 max-w-6xl mx-auto">
          <div className="w-full lg:w-1/2">
            <img
              src="/images/artist_portrait.jpg"
              alt="Mira Chen at work"
              className="w-full aspect-[4/5] object-cover rounded-xl shadow-[0_18px_45px_rgba(0,0,0,0.10)]"
            />
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="font-serif text-4xl lg:text-5xl text-[#2B2B2B] leading-[1.05]">
              Meet Mira
            </h2>
            <div className="mt-6 space-y-4 text-[#6E6A63] leading-relaxed">
              <p>
                I started working with resin five years ago, looking for a creative outlet 
                that would help me slow down from the fast pace of daily life. What began 
                as a personal meditation practice soon evolved into a deep passion for the 
                medium.
              </p>
              <p>
                Each piece I create is a conversation between control and chance—guiding 
                the flow of pigments while allowing the resin to express its own natural 
                beauty. I believe that art should feel alive, shifting and glowing as the 
                light changes throughout the day.
              </p>
              <p>
                Today, Resin Art Gallery is a small studio dedicated to creating thoughtful, 
                handcrafted pieces for those who appreciate the quiet beauty of artisan work. 
                Every item is made to order, ensuring that what arrives at your door is as 
                unique as the home it will inhabit.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="w-full px-6 lg:px-12 py-16 bg-[#E9E4DC]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl text-[#2B2B2B] text-center mb-12">
            Our Values
          </h2>
          <div ref={valuesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-8 shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
              >
                <div className="w-12 h-12 rounded-full bg-[#2F5D50]/10 flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-[#2F5D50]" />
                </div>
                <h3 className="font-serif text-2xl text-[#2B2B2B]">{value.title}</h3>
                <p className="mt-3 text-[#6E6A63] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="w-full px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl text-[#2B2B2B] text-center mb-4">
            Our Process
          </h2>
          <p className="text-[#6E6A63] text-center max-w-xl mx-auto mb-12">
            From the first pour to the final polish, every step is guided by patience and precision.
          </p>
          <div ref={processRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative bg-white rounded-xl p-6 shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
              >
                <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
                  Step {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif text-xl text-[#2B2B2B]">{step.title}</h3>
                <p className="mt-3 text-sm text-[#6E6A63] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="w-full px-6 lg:px-12 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl text-[#2B2B2B] text-center mb-12">
            Behind the Scenes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <img
              src="/images/hero_pour.jpg"
              alt="Pouring resin"
              className="w-full aspect-[3/4] object-cover rounded-xl"
            />
            <img
              src="/images/about_resin_detail.jpg"
              alt="Resin detail"
              className="w-full aspect-[3/4] object-cover rounded-xl"
            />
            <img
              src="/images/collection_moss_coasters.jpg"
              alt="Finished coasters"
              className="w-full aspect-[3/4] object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
