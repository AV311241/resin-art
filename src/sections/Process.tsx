import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { number: '01', title: 'Design', description: 'Color palette + surface plan' },
  { number: '02', title: 'Pour', description: 'Layered resin + pigment' },
  { number: '03', title: 'Cure', description: 'Slow set for clarity' },
  { number: '04', title: 'Finish', description: 'Sand, polish, protect' },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<SVGLineElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const rail = railRef.current;
    const nodes = nodesRef.current.filter(Boolean);

    if (!section || !headline || !rail || nodes.length === 0) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
        }
      });

      // Headline entrance and exit
      scrollTl
        .fromTo(headline,
          { x: '-8vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .to(headline,
          { opacity: 0, ease: 'power2.in' },
          0.70
        );

      // Rail line draw
      const railLength = rail.getTotalLength();
      gsap.set(rail, { strokeDasharray: railLength, strokeDashoffset: railLength });

      scrollTl
        .fromTo(rail,
          { strokeDashoffset: railLength },
          { strokeDashoffset: 0, ease: 'none' },
          0
        );

      // Nodes animation
      nodes.forEach((node, index) => {
        const startOffset = 0.05 + index * 0.06;
        
        scrollTl
          .fromTo(node,
            { y: '10vh', opacity: 0 },
            { y: 0, opacity: 1, ease: 'none' },
            startOffset
          )
          .to(node,
            { y: '6vh', opacity: 0, ease: 'power2.in' },
            0.70
          );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F6F5F2] overflow-hidden"
    >
      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[9vw] top-[10vh] max-w-[34vw] opacity-0"
      >
        <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
          The process
        </span>
        <h2 className="mt-4 font-serif text-4xl lg:text-5xl xl:text-[56px] text-[#2B2B2B] leading-[1.05]">
          From pour to polish.
        </h2>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 mt-6 text-sm text-[#6E6A63] hover:text-[#2F5D50] transition-colors"
        >
          See how commissions work
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Timeline */}
      <div className="absolute left-[9vw] top-[52vh] w-[82vw]">
        {/* Rail Line */}
        <svg className="absolute top-0 left-0 w-full h-2" style={{ transform: 'translateY(-50%)' }}>
          <line
            ref={railRef}
            x1="0"
            y1="1"
            x2="100%"
            y2="1"
            stroke="#E9E4DC"
            strokeWidth="2"
          />
        </svg>

        {/* Nodes */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => (
            <div
              key={step.number}
              ref={el => { nodesRef.current[index] = el; }}
              className="flex flex-col items-center opacity-0"
              style={{ 
                position: 'absolute',
                left: index === 0 ? '3vw' : index === 1 ? '27vw' : index === 2 ? '51vw' : '75vw',
                transform: 'translateX(-50%)',
              }}
            >
              {/* Step Number */}
              <span className="text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-4">
                {step.number}
              </span>
              
              {/* Node Circle */}
              <div className="w-4 h-4 rounded-full bg-[#2F5D50] border-4 border-[#F6F5F2] shadow-sm" />
              
              {/* Title */}
              <h3 className="mt-6 font-serif text-2xl text-[#2B2B2B]">
                {step.title}
              </h3>
              
              {/* Description */}
              <p className="mt-2 text-sm text-[#6E6A63] text-center max-w-[140px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
