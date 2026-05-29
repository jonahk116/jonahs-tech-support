export default function Hero() {
  return (
    <section className="px-6 py-24 text-center bg-gradient-to-b from-cyan-500/20 to-transparent">
      <div className="max-w-4xl mx-auto">
        <p className="text-cyan-400 font-semibold mb-4 uppercase tracking-widest">
          Serving Edison & Highland Park NJ
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
          Friendly Local
          <span className="text-cyan-400"> Tech Support </span>
          At Your Doorstep
        </h1>

        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Computer help, printer setup, virus cleanup, device support,
          and in-home tech assistance for local residents and small businesses.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition">
            Call Now
          </button>

          <button className="border border-cyan-400 text-cyan-400 px-8 py-4 rounded-2xl font-bold hover:bg-cyan-400 hover:text-black transition">
            View Services
          </button>
        </div>
      </div>
    </section>
  )
}