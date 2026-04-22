export default function Features() {
  const features = [
    {
      title: "Backend Ligero",
      description: "Construido con FastAPI, ideal para ejecutarse en máquinas con recursos limitados.",
      icon: "⚡"
    },
    {
      title: "Generación en la Nube",
      description: "Todo el procesamiento pesado de IA se realiza en la infraestructura de Hugging Face.",
      icon: "☁️"
    },
    {
      title: "Stitching de Clips",
      description: "Genera múltiples clips de video cortos y los une automáticamente para crear videos más largos.",
      icon: "🎬"
    },
    {
      title: "Alto Dinamismo",
      description: "Optimizado para generar videos con mucho movimiento y calidad cinematográfica.",
      icon: "🎥"
    },
    {
      title: "Interfaz Moderna",
      description: "Una interfaz limpia y responsiva con barra de progreso en tiempo real.",
      icon: "🎨"
    },
    {
      title: "Descarga Fácil",
      description: "Descarga tus videos generados directamente desde la aplicación.",
      icon: "📥"
    }
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
          Características Principales
        </h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Todo lo que necesitas para generar videos increíbles con IA
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-slate-700/50 border border-slate-600 rounded-lg p-8 hover:border-blue-500 transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
