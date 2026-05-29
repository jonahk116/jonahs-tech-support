const services = [
  'Computer Troubleshooting',
  'Virus & Malware Removal',
  'Printer Setup',
  'New Device Setup',
  'Email Assistance',
  'Smart Home Device Help',
]

export default function Services() {
  return (
    <section id="services" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-black mb-12 text-center">
          Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service}
              className="bg-slate-900 border border-slate-800 p-8 rounded-3xl hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-3">
                {service}
              </h3>

              <p className="text-slate-300">
                Reliable and friendly local support for your home technology needs.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}