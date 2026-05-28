"use client";

export default function Home() {
  const memories = [
    {
      photo: "/fotos/1.jpeg",
      quote:
        "Nosso amor sempre foi algo que almejei e vivi ele com muito sentimento!",
    },
    {
      photo: "/fotos/2.jpeg",
      quote:
        "Te amo da cabeça aos pés, cada detalhe seu faz eu me apaixonar um pouco mais!",
    },
    {
      photo: "/fotos/3.jpeg",
      quote:
        "Esses olhos, esse cabelo, esse sorriso... ah garota como você é linda e perfeita!",
    },
    {
      photo: "/fotos/4.jpeg",
      quote:
        "Nossos planos e sonhos serão eternizados, nossa família será a mais linda já vista!",
    },
    {
      photo: "/fotos/5.jpeg",
      quote:
        "Um amor puro é algo que eu quero mais que tudo, mas só se for você o meu amor!",
    },
    {
      photo: "/fotos/alianca.jpeg",
      quote:
        "Tudo o que eu sempre quis, sonhei e conquistei foi graças a você! Muito obrigado, TE AMO!",
    },
  ];

  return (
    <main className="bg-[#050505] min-h-screen text-white overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,#4b1020_0%,#050505_55%)]" />

      {/* Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#7a1634]/20 blur-[140px] rounded-full pointer-events-none" />

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p className="uppercase tracking-[0.5em] text-sm text-slate-400 mb-6">
          Para Hannah
        </p>

        <h1 className="text-6xl md:text-8xl font-semibold leading-tight max-w-5xl">
          Você transformou
          <span className="block text-[#d46a8d]">
            minha vida em amor
          </span>
        </h1>

        <p className="mt-10 text-slate-400 text-lg max-w-2xl leading-8">
          Cada momento ao seu lado virou uma memória eterna.
          Você é meu sonho favorito vivendo na vida real.
        </p>

        <div className="mt-14">
          <a
            href="#memories"
            className="px-10 py-4 rounded-full bg-gradient-to-r from-[#6d102e] to-[#a1234f] hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(180,40,90,0.4)]"
          >
            Nossa História
          </a>
        </div>
      </section>

      {/* Memories */}
      <section
        id="memories"
        className="relative z-10 max-w-7xl mx-auto px-6 pb-32"
      >
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
          {memories.map((memory, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={memory.photo}
                  alt=""
                  className="w-full h-[600px] object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 p-8">
                <p className="text-2xl mb-4 text-[#d46a8d]">❝</p>

                <p className="text-lg leading-8 text-slate-100 font-light">
                  {memory.quote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spotify */}
      <section className="relative z-10 px-6 pb-32">
        <div className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 backdrop-blur-2xl">
          <div className="text-center mb-10">
            <p className="uppercase tracking-[0.4em] text-sm text-slate-400 mb-4">
              Nossa Playlist
            </p>

            <h2 className="text-4xl md:text-6xl font-semibold leading-tight">
              Cada música me lembra você
            </h2>
          </div>

          <iframe
            style={{ borderRadius: "24px" }}
            src="https://open.spotify.com/embed/playlist/6hTcci5LXdj4iY3DzEtrSY?utm_source=generator"
            width="100%"
            height="450"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <section className="relative z-10 pb-20 text-center px-6">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#d46a8d] to-transparent mx-auto mb-10" />

        <p className="text-3xl md:text-5xl font-light leading-relaxed max-w-4xl mx-auto">
          Você é o amor mais bonito que já aconteceu na minha vida.
        </p>

        <p className="mt-8 text-slate-500">
          Hannah & Daniel ♡
        </p>
      </section>
    </main>
  );
}

