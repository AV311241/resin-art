import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { FeaturedCollection } from '@/sections/FeaturedCollection';
import { Process } from '@/sections/Process';
import { ShopCategories } from '@/sections/ShopCategories';
import { SignaturePiece } from '@/sections/SignaturePiece';
import { ArtistNote } from '@/sections/ArtistNote';
import { Testimonials } from '@/sections/Testimonials';
import { Newsletter } from '@/sections/Newsletter';
import { Footer } from '@/sections/Footer';

export function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <FeaturedCollection />
      <Process />
      <ShopCategories />
      <SignaturePiece />
      <ArtistNote />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
