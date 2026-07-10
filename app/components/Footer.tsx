const socials = ["Instagram", "Facebook", "Pinterest", "YouTube"];

export default function Footer() {
  return (
    <footer className="bg-navy-950 py-14 text-cream-100/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-serif text-2xl text-cream-50">
            Aurelia <span className="text-gold-400">Events</span>
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed">
            Weddings, corporate events and private celebrations — planned end to
            end across Mumbai, Pune, Goa and beyond.
          </p>
        </div>

        <div className="flex gap-6 text-sm">
          {socials.map((s) => (
            <a key={s} href="#top" className="transition hover:text-gold-300">
              {s}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-navy-800 px-6 pt-6 text-center text-xs text-cream-100/35">
        © {new Date().getFullYear()} Aurelia Events. All rights reserved.
      </div>
    </footer>
  );
}
