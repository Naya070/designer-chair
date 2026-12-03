import ChairCanvas from '@/components/3d/chair-canvas';
import Image from 'next/image';

export default function Home() {
  return (
    <main id="scroll-container" className="relative">
      <ChairCanvas />

      <div className="pointer-events-none">
        <section className="relative h-screen flex items-center">
          <div className="absolute inset-0 z-0 w-full h-screen">
            <Image
              src="/landing/background.jpg"
              alt="Hero"
              fill
              className="object-cover object-bottom-right"
            />
          </div>
        </section>

        <section className="relative h-screen">02</section>
        <section className="relative h-screen">03</section>
        <section className="relative h-screen">04</section>
      </div>
    </main>
  );
}
