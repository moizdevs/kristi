/** Square icon-only button used in the navbar and its overlays. */
const IconButton = ({ label, className = "", children, ...props }) => (
  <button
    type="button"
    aria-label={label}
    className={`relative grid size-10 cursor-pointer place-items-center rounded-sm transition-[color,transform] duration-300 ease-luxe hover:text-gold active:scale-95 ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default IconButton;
