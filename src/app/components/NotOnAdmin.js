"use client";

import { usePathname } from "next/navigation";

// Full-screen pages without the public header and footer: the portal (/login) and profile pages.
const BARE = ["/login", "/people/"];

export default function NotOnAdmin({ children }) {
  const path = usePathname();
  return BARE.some((p) => path.startsWith(p)) ? null : children;
}
