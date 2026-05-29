export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-800 sticky top-0 bg-slate-950/90 backdrop-blur z-50">
      <h1 className="text-2xl font-black text-cyan-400">
        Jonah's Tech Support
      </h1>

      <div className="hidden md:flex gap-6 text-sm font-medium">
        <a href="#services" className="hover:text-cyan-400">Services</a>
        <a href="#pricing" className="hover:text-cyan-400">Pricing</a>
        <a href="#about" className="hover:text-cyan-400">About</a>
        <a href="#contact" className="hover:text-cyan-400">Contact</a>
      </div>
    </nav>
  )
}