const NAV_LINKS = ['HOME', 'SHOP', 'COLLECTIONS', 'ABOUT US', 'FAQ', 'GALLERY', 'BLOG'];

export default function Navigation() {
  return (
    <nav className="bg-brown-dark text-cream text-xs font-semibold tracking-widest border-b-2 border-gold">
      <div className="flex items-center justify-between px-4 py-2 max-w-screen-xl mx-auto overflow-x-auto">
        <ul className="flex gap-4 shrink-0">
          {NAV_LINKS.map(link => (
            <li key={link} className="shrink-0">
              <a href="#" className="hover:text-gold transition-colors whitespace-nowrap">{link}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3 text-xs shrink-0 ml-4">
          <span className="cursor-pointer hover:text-gold transition-colors whitespace-nowrap">🛒 2</span>
          <span className="cursor-pointer hover:text-gold transition-colors whitespace-nowrap hidden sm:inline">A. Smith ▾</span>
        </div>
      </div>
    </nav>
  );
}
