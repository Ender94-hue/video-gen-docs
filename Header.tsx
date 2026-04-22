export default function Header() {
  return (
    <header className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
          <span className="text-xl font-bold text-white">AI Video Gen</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#features" className="text-slate-300 hover:text-white transition">Características</a>
          <a href="#installation" className="text-slate-300 hover:text-white transition">Instalación</a>
          <a href="#usage" className="text-slate-300 hover:text-white transition">Uso</a>
        </div>
        <a href="#" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
          GitHub
        </a>
      </nav>
    </header>
  )
}
