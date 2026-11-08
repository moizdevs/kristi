"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { Search01Icon, ShoppingCart02Icon } from "@hugeicons/core-free-icons";
import IconButton from "@/components/navbar/IconButton";
import MenuToggle from "@/components/navbar/MenuToggle";
import NavLinks from "@/components/navbar/NavLinks";
import MobileMenu from "@/components/navbar/MobileMenu";
import SearchOverlay from "@/components/navbar/SearchOverlay";
import CartDrawer from "@/components/navbar/CartDrawer";

const Navbar = () => {
  const pathname = usePathname();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // The menu is open only for the page it was opened on, so navigating to
  // another route closes it without an effect.
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const isMobileMenuOpen = menuOpenPath === pathname;
  const setIsMobileMenuOpen = (open) => {
    setMenuOpenPath(open ? pathname : null);
  };
  const [showSearch, setShowSearch] = useState(false);

  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  // Lock page scroll while the cart or mobile menu is open.
  useEffect(() => {
    document.body.style.overflow =
      isDrawerOpen || isMobileMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isDrawerOpen, isMobileMenuOpen]);

  // Escape closes whichever panel is open.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setIsDrawerOpen(false);
      setIsMobileMenuOpen(false);
      setShowSearch(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="page-container grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20"
        >
          {/* Left: links on desktop, menu toggle on mobile */}
          <div className="flex items-center">
            <NavLinks pathname={pathname} />
            <IconButton
              label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="-ml-2 md:hidden"
            >
              <MenuToggle open={isMobileMenuOpen} />
            </IconButton>
          </div>

          {/* Centre: brand */}
          <Link href="/" aria-label="Kristi home">
            <img src="/Logo.svg" alt="Kristi" className="w-20 md:w-24" />
          </Link>

          {/* Right: actions */}
          <div className="flex items-center justify-end gap-1">
            <IconButton label="Search products" onClick={() => setShowSearch(true)}>
              <HugeiconsIcon icon={Search01Icon} size={22} />
            </IconButton>

            <IconButton
              label={`Open cart, ${totalQuantity} items`}
              onClick={() => setIsDrawerOpen(true)}
              className="-mr-2 md:mr-0"
            >
              <HugeiconsIcon icon={ShoppingCart02Icon} size={22} />
              {totalQuantity > 0 && (
                <span className="caption-4 absolute top-0.5 right-0.5 grid size-4 place-items-center rounded-full bg-gold text-ink">
                  {totalQuantity}
                </span>
              )}
            </IconButton>
          </div>
        </nav>
      </header>

      <MobileMenu
        open={isMobileMenuOpen}
        pathname={pathname}
        onNavigate={() => setIsMobileMenuOpen(false)}
      />

      {showSearch && <SearchOverlay onClose={() => setShowSearch(false)} />}

      <CartDrawer open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
};

export default Navbar;
