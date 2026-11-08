import Image from "next/image";
import { LogOut } from "lucide-react";
import { ADMIN_TABS, MOBILE_TABS } from "@/components/admin/adminNav";

/** Top bar and bottom tab bar shown below the md breakpoint. */
export default function AdminMobileNav({ activeTab, onSelect, onLogout }) {
  const current = ADMIN_TABS.find((t) => t.id === activeTab);

  return (
    <>
      <header className="flex shrink-0 items-center gap-3 border-b border-line bg-white px-4 py-3 md:hidden">
        <Image src="/Logo.png" width={72} height={30} alt="Kristi" priority />
        <p className="title-4 ml-auto text-muted">{current?.label}</p>
        <button
          type="button"
          onClick={onLogout}
          aria-label="Sign out"
          className="cursor-pointer rounded-sm p-2 text-muted transition-colors duration-300 ease-luxe hover:text-ink"
        >
          <LogOut size={18} />
        </button>
      </header>

      <nav
        aria-label="Admin navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white md:hidden"
      >
        {MOBILE_TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={active ? "page" : undefined}
              className={`caption-4 flex min-h-14 flex-1 cursor-pointer flex-col items-center justify-center gap-1 transition-colors duration-300 ease-luxe ${
                active ? "text-ink" : "text-muted"
              }`}
            >
              <Icon size={20} className={active ? "text-gold" : ""} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </nav>
    </>
  );
}
