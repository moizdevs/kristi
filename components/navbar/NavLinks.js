import Link from "next/link";
import { navLinks } from "@/data/site";

/** Desktop navigation. The current page keeps its gold underline. */
const NavLinks = ({ pathname }) => (
  <ul className="hidden items-center gap-8 md:flex">
    {navLinks.map(({ href, label }) => (
      <li key={href}>
        <Link
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className="title-4 relative py-1 tracking-wide after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-luxe hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
        >
          {label}
        </Link>
      </li>
    ))}
  </ul>
);

export default NavLinks;
