export default function Pricing() {
  return (
    <section id="pricing" className="px-6 py-20 bg-slate-900/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-black mb-12">
          Simple Pricing
        </h2>

        <div className="bg-slate-900 border border-cyan-400 rounded-3xl p-12">
          <h3 className="text-5xl font-black text-cyan-400 mb-4">
            $89
          </h3>

          <p className="text-2xl font-bold mb-4">
            Initial Consultation
          </p>

          <p className="text-slate-300 mb-8">
            Transparent pricing with friendly local service.
          </p>

          <ul className="space-y-3 text-slate-300">
            <li>✔ In-home troubleshooting</li>
            <li>✔ Device setup assistance</li>
            <li>✔ Local support in Edison & Highland Park</li>
            <li>✔ Friendly non-technical explanations</li>
          </ul>
        </div>
      </div>
    </section>
  )
}