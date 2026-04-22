export default function ProjectStructure() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
          Estructura del Proyecto
        </h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Conoce la organización de los archivos del proyecto
        </p>

        <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-8 overflow-x-auto">
          <pre className="text-slate-300 font-mono text-sm">
{`video_gen_app/
├── static/
│   └── index.html          # Frontend de la aplicación
│       ├── CSS moderno con Tailwind
│       └── JavaScript interactivo
│
├── temp_clips/             # Directorio temporal para clips
│   └── (Archivos temporales durante generación)
│
├── outputs/                # Directorio para videos finales
│   └── (Videos generados listos para descargar)
│
├── main.py                 # Backend con FastAPI
│   ├── Endpoints de API
│   ├── Lógica de generación de clips
│   ├── Stitching de videos
│   └── Gestión de descargas
│
├── requirements.txt        # Dependencias de Python
│   ├── fastapi
│   ├── uvicorn
│   ├── moviepy
│   ├── requests
│   └── pydantic
│
├── venv/                   # Entorno virtual de Python
│   └── (Librerías instaladas)
│
└── README.md               # Documentación del proyecto`}
          </pre>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">🔧 Tecnologías Backend</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• <strong>FastAPI:</strong> Framework web moderno y rápido</li>
              <li>• <strong>Uvicorn:</strong> Servidor ASGI de alto rendimiento</li>
              <li>• <strong>MoviePy:</strong> Edición de video en Python</li>
              <li>• <strong>Requests:</strong> Cliente HTTP para APIs</li>
              <li>• <strong>FFmpeg:</strong> Procesamiento de video</li>
            </ul>
          </div>

          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">🎨 Tecnologías Frontend</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• <strong>HTML5:</strong> Estructura semántica</li>
              <li>• <strong>CSS3:</strong> Estilos modernos con Tailwind</li>
              <li>• <strong>JavaScript:</strong> Interactividad y polling</li>
              <li>• <strong>Fetch API:</strong> Comunicación con backend</li>
              <li>• <strong>Progress Bar:</strong> Visualización en tiempo real</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/50 rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-white mb-4">🚀 Flujo de Generación de Video</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">1</div>
              <div>
                <p className="text-white font-semibold">Usuario envía prompt</p>
                <p className="text-slate-300 text-sm">El prompt se envía al servidor FastAPI</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">2</div>
              <div>
                <p className="text-white font-semibold">Generación de clips</p>
                <p className="text-slate-300 text-sm">Se generan múltiples clips usando la API de Hugging Face</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">3</div>
              <div>
                <p className="text-white font-semibold">Stitching de clips</p>
                <p className="text-slate-300 text-sm">Los clips se unen automáticamente con MoviePy</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">4</div>
              <div>
                <p className="text-white font-semibold">Video final listo</p>
                <p className="text-slate-300 text-sm">El video se guarda en outputs/ y está listo para descargar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
