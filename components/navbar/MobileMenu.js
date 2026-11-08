import Link from "next/link";
import { navLinks } from "@/data/site";

// Static class names so Tailwind can see them. Each link follows the last by 60ms.
const openDelays = ["delay-[60ms]", "delay-[120ms]", "delay-[180ms]", "delay-[240ms]"];

/**
 * Full height mobile menu. Sits under the sticky navbar so the toggle stays
 * visible, and its links rise in one after another.
 */
const MobileMenu = ({ open, pathname, onNavigate }) => (
  <div
    id="mobile-menu"
    aria-hidden={!open}
    inert={!open}
    className={`fixed inset-0 z-20 bg-cream/95 pt-24 backdrop-blur-xl transition-opacity duration-500 ease-luxe md:hidden ${
      open ? "opacity-100" : "pointer-events-none opacity-0"
    }`}
  >
    <nav aria-label="Mobile" className="page-container pt-8">
      <ul className="flex flex-col">
        {navLinks.map(({ href, label }, index) => (
          <li
            key={href}
            className={`border-b border-line transition-[opacity,transform] duration-500 ease-luxe motion-reduce:translate-y-0 ${
              open
                ? `translate-y-0 opacity-100 ${openDelays[index] ?? ""}`
                : "translate-y-6 opacity-0"
            }`}
          >
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={pathname === href ? "page" : undefined}
              className="heading-4 block py-4 text-ink/60 transition-colors duration-300 ease-luxe hover:text-gold aria-[current=page]:text-ink"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </div>
);

export default MobileMenu;
