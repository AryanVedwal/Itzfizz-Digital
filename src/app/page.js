import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white font-sans antialiased">
      <Hero />
      
      {/* Additional content below hero to showcase transition out of scroll animation */}
      <section className="h-screen w-full flex flex-col items-center justify-center bg-black relative z-30">
        <div className="max-w-4xl px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-6 tracking-wide text-neutral-200">
            Beyond Limits
          </h2>
          <p className="text-lg md:text-xl text-neutral-500 font-light leading-relaxed max-w-2xl mx-auto">
            Experience the pinnacle of fluid motion and interactive design. The journey has just begun. 
            Scroll back up to replay the premium vehicle animation.
          </p>
        </div>
      </section>
    </main>
  );
}

