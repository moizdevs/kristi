/** Hamburger that morphs into a close icon. Transform and opacity only. */
const bar =
  "absolute left-0 h-px w-6 bg-current transition-[transform,opacity] duration-500 ease-luxe";

const MenuToggle = ({ open }) => (
  <span className="relative block h-4 w-6" aria-hidden="true">
    <span className={`${bar} top-0 ${open ? "translate-y-[7.5px] rotate-45" : ""}`} />
    <span className={`${bar} top-[7.5px] ${open ? "opacity-0" : ""}`} />
    <span className={`${bar} top-[15px] ${open ? "-translate-y-[7.5px] -rotate-45" : ""}`} />
  </span>
);

export default MenuToggle;
