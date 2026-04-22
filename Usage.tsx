export default function Usage() {
  const steps = [
    {
      number: 1,
      title: "Abre la aplicación",
      description: "Accede a http://localhost:8000 en tu navegador web"
    },
    {
      number: 2,
      title: "Escribe tu prompt",
      description: "Describe el video que deseas generar de forma detallada"
    },
    {
      number: 3,
      title: "Selecciona clips",
      description: "Elige cuántos clips deseas generar y unir (2-4 recomendado)"
    },
    {
      number: 4,
      title: "Genera el video",
      description: "Haz clic en 'Generar Video' y observa el progreso"
    },
    {
      number: 5,
      title: "Descarga",
      description: "Una vez completado, descarga tu video final"
    }
  ]

  return (
    <section id="usage" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
          Cómo Usar
        </h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Sigue estos sencillos pasos para generar tu primer video
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-6 h-full">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-300 text-sm">{step.description}</p>
              </div>
              {step.number < 5 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/50 rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-white mb-4">💡 Consejos para Mejores Resultados</h3>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>Usa prompts descriptivos con palabras clave de movimiento como "cinematic motion", "high dynamic range", "fluid movement"</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>Comienza con 2-3 clips para pruebas rápidas, aumenta a 4 para videos más largos</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>El proceso puede tardar varios minutos dependiendo de la carga de la API de Hugging Face</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-400 mr-3">•</span>
              <span>Asegúrate de tener suficiente espacio en disco para almacenar los videos generados</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
