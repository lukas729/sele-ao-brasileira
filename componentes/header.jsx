'use client';
 
export default function Header() {
  return (
    <section className="max-w-6xl mx-auto mb-6">
            <div className="relative w-300 h-5 md:h-48 rounded-2xl overflow-hidden">
        <img
          src="https://assets-global.website-files.com/60ff690cd7b0537edb99a29a/63167908e5625c87146b50a5_O%20significado%20das%20cores%20da%20bandeira%20do%20Brasil.webp"
          alt="Bandeira do Brasil"
          className="w-287 h-45 rounded-2xl"
        />
        {/* Overlay para garantir contraste se necessário */}
        <div className="absolute inset-0 bg-gradient from-slate-900/20 to-transparent" />
      </div>

 
      <div className="relative overflow-hidden rounded-2xl bg-green-500 p-8 md:p-12 shadow-2xl">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_25%,
            rgba(68,68,68,.2)_50%,transparent_50%,transparent_75%,rgba(68,68,68,.2)_75%,rgba(68,68,68,.2))] " />
          </div>
 
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Left: Title and subtitle */}
            <div className="md:col-span-2">
              <h1 className="text-5xl md:text-6xl font-black text-black mb-2 leading-tight">
                Convocados para a copa do Mundo 2026
              </h1>
              
            </div>
 
            {/* Right: Brazil flag and CBF logo area */}
            <div className="flex flex-col items-center justify-center space-y-4">
              {/* Brazil Flag */}
              <div className="w-24 h-16 md:w-32 md:h-20 rounded-lg overflow-hidden">
                <img
                  src="https://www.logoquake.com/wp-content/uploads/2024/06/cbf-confederacao-brasileira-de-futebol-logoquake_215f8d-768x768.png"
                  alt="Bandeira do Brasil"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-black">CBF</p>
                <p className="text-xs text-black">Confederação Brasileira</p>
              </div>
            </div>
          </div>
 
          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 from-amber-900 via-amber-700 to-amber-900" />
        </div>
      </section>
  );
}