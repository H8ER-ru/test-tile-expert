export default function Footer() {

  const links = ['TERMS OF SERVICE', 'PRIVACY POLICY', 'SHIPPING INFO', 'CONTACT US']

  return (
    <footer className="bg-brown-dark text-cream text-xs py-3 px-4 mt-auto">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="tracking-wide">© 2026 The Artisan Kiln. All rights reserved.</p>
        <nav className="flex gap-4 tracking-widest font-semibold">
          {links.map(link => (
            <a key={link} href="#" className="hover:text-gold transition-colors">{link}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
