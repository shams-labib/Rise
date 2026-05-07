import Hero from "@/Components/section/Hero";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <Hero />
      {/* Other sections here */}
      <section className="h-[50vh] bg-white text-black flex items-center justify-center font-bold text-3xl">
        More Content...
      </section>
    </main>
  );
}
