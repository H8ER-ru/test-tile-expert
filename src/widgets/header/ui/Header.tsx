export default function Header() {
  return (
    <header className="bg-cream-dark border-b-2 border-border py-4 px-4">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center gap-1">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏺</span>
          <div className="text-center">
            <h1
              className="text-2xl md:text-3xl font-bold tracking-widest text-brown-dark uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Ceramic Tile Order Form
            </h1>
            <p className="text-xs tracking-[0.3em] text-brown font-semibold uppercase">
              ✦ The Artisan Kiln ✦
            </p>
          </div>
          <span className="text-2xl">🔥</span>
        </div>
        <div className="flex gap-2 mt-1 text-lg">
          {['🟤','🟫','🟧','⬛','🟩'].map((icon, i) => (
            <span key={i}>{icon}</span>
          ))}
        </div>
      </div>
    </header>
  );
}
