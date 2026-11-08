import { BarChart3, Eye, LibraryBig, Package, ShoppingCart, Star } from "lucide-react";

// Order here is the order in the sidebar. `component` is resolved in the shell.
export const ADMIN_TABS = [
  { id: "dashboard", label: "Dashboard", icon: Eye },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "collections", label: "Collections", icon: LibraryBig },
  { id: "products", label: "Products", icon: Package },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "reports", label: "Reports", icon: BarChart3 },
];

// The bottom bar on phones has room for five.
export const MOBILE_TABS = ADMIN_TABS.slice(0, 5);
