"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useSyncExternalStore, type MouseEvent } from "react";
import links from "@/data/links.json";

// Hash als externe store, zodat de actieve link meebeweegt met #projects
const HASH_EVENT = "hashchange";

function subscribe(callback: () => void) {
  window.addEventListener(HASH_EVENT, callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(HASH_EVENT, callback);
    window.removeEventListener("popstate", callback);
  };
}

const getHash = () => window.location.hash;
const getServerHash = () => "";

function scrollToHash(hash: string) {
  if (hash) {
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Header() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  const menuRef = useRef<HTMLUListElement>(null);

  function handleClick(event: MouseEvent<HTMLAnchorElement>, to: string) {
    // Menu sluiten op mobiel
    const menu = menuRef.current;
    if (menu?.matches(":popover-open")) menu.hidePopover();

    // Binnen dezelfde pagina: zelf scrollen (ook bij nogmaals klikken)
    const url = new URL(to, window.location.href);
    if (url.pathname !== pathname) return;
    event.preventDefault();
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(HASH_EVENT));
    scrollToHash(url.hash);
  }

  return (
    <header>
      <nav>
        <button popoverTarget="menu">Menu</button>

        <ul id="menu" popover="auto" ref={menuRef}>
          {links.map((link) => {
            const [linkPath, linkHash = ""] = link.to.split("#");
            const samePath = pathname === linkPath;
            const isActive =
              samePath && hash === (linkHash ? `#${linkHash}` : "");

            return (
              <li key={link.to}>
                <Link
                  href={link.to}
                  className={isActive ? "active" : undefined}
                  aria-current={samePath ? "page" : undefined}
                  onClick={(event) => handleClick(event, link.to)}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
