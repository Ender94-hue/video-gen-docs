export default function Installation() {
  return (
    <section id="installation" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
          Instalación
        </h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Sigue estos pasos para poner en marcha la aplicación en tu entorno local
        </p>

        <div className="space-y-8">
          {/* Prerrequisitos */}
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">1. Prerrequisitos</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start">
                <span className="text-blue-400 mr-3">✓</span>
                <span>Python 3.11 o superior</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-3">✓</span>
                <span><code className="bg-slate-800 px-2 py-1 rounded">pip</code> y <code className="bg-slate-800 px-2 py-1 rounded">venv</code> para la gestión de paquetes</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-3">✓</span>
                <span><code className="bg-slate-800 px-2 py-1 rounded">ffmpeg</code> para el procesamiento de video</span>
              </li>
            </ul>
            <div className="mt-6 bg-slate-800 rounded p-4">
              <p className="text-slate-400 text-sm mb-2">Instalar ffmpeg en Ubuntu:</p>
              <code className="text-green-400 text-sm">sudo apt-get update && sudo apt-get install -y ffmpeg</code>
            </div>
          </div>

          {/* Configuración del Entorno */}
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">2. Configuración del Entorno</h3>
            <div className="space-y-4">
              <div>
                <p className="text-slate-300 mb-2">Clona o descarga el proyecto:</p>
                <div className="bg-slate-800 rounded p-4">
                  <code className="text-green-400">git clone &lt;repositorio&gt;</code>
                </div>
              </div>
              <div>
                <p className="text-slate-300 mb-2">Navega al directorio:</p>
                <div className="bg-slate-800 rounded p-4">
                  <code className="text-green-400">cd video_gen_app</code>
                </div>
              </div>
              <div>
                <p className="text-slate-300 mb-2">Crea un entorno virtual:</p>
                <div className="bg-slate-800 rounded p-4">
                  <code className="text-green-400">python3.11 -m venv venv</code>
                </div>
              </div>
              <div>
                <p className="text-slate-300 mb-2">Activa el entorno virtual:</p>
                <div className="bg-slate-800 rounded p-4">
                  <code className="text-green-400">source venv/bin/activate  # Linux/macOS</code>
                </div>
              </div>
              <div>
                <p className="text-slate-300 mb-2">Instala las dependencias:</p>
                <div className="bg-slate-800 rounded p-4">
                  <code className="text-green-400">pip install -r requirements.txt</code>
                </div>
              </div>
            </div>
          </div>

          {/* Ejecución */}
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">3. Ejecutar el Servidor</h3>
            <p className="text-slate-300 mb-4">Una vez configurado, inicia el servidor con Uvicorn:</p>
            <div className="bg-slate-800 rounded p-4 mb-4">
              <code className="text-green-400">(venv) uvicorn main:app --host 0.0.0.0 --port 8000</code>
            </div>
            <p className="text-slate-300">El servidor estará disponible en <code className="bg-slate-800 px-2 py-1 rounded">http://localhost:8000</code></p>
          </div>
        </div>
      </div>
    </section>
  )
}
