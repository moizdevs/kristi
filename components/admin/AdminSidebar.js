import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, LogOut } from "lucide-react";
import Button from "@/components/ui/Button";
import { ADMIN_TABS } from "@/components/admin/adminNav";

/** Desktop navigation. Collapses to an icon rail. */
export default function AdminSidebar({ activeTab, onSelect, open, onToggle, onLogout }) {
  return (
    <aside
      aria-label="Admin navigation"
      className={`hidden flex-col border-r border-line bg-white transition-[width] duration-500 ease-luxe md:flex ${
        open ? "w-64" : "w-20"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-line p-4">
        <Link href="/admin/dashboard" aria-label="Kristi admin home" className={open ? "" : "mx-auto"}>
          <Image src="/Logo.png" width={open ? 96 : 40} height={open ? 40 : 17} alt="Kristi" priority />
        </Link>
        {open && (
          <button
            type="button"
            onClick={onToggle}
            aria-label="Collapse sidebar"
            className="cursor-pointer rounded-sm p-2 text-muted transition-colors duration-300 ease-luxe hover:text-ink"
          >
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      {!open && (
        <button
          type="button"
          onClick={onToggle}
          aria-label="Expand sidebar"
          className="mx-auto mt-4 cursor-pointer rounded-sm p-2 text-muted transition-colors duration-300 ease-luxe hover:text-ink"
        >
          <ChevronRight size={18} />
        </button>
      )}

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {ADMIN_TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={active ? "page" : undefined}
              title={open ? undefined : label}
              className={`title-4 flex cursor-pointer items-center gap-3 rounded-sm border px-3 py-3 text-left transition-colors duration-300 ease-luxe ${
                active
                  ? "border-line bg-cream text-ink"
                  : "border-transparent text-muted hover:bg-cream hover:text-ink"
              } ${open ? "" : "justify-center"}`}
            >
              <Icon size={20} className={active ? "text-gold" : ""} aria-hidden="true" />
              {open ? label : <span className="sr-only">{label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col gap-2 border-t border-line p-3">
        <Button href="/" variant="outline" size="sm" full aria-label="View store">
          {open ? "View store" : <ExternalLink size={16} />}
        </Button>
        <Button variant="outline" size="sm" full onClick={onLogout} aria-label="Sign out">
          {open ? "Sign out" : <LogOut size={16} />}
        </Button>
      </div>
    </aside>
  );
}
