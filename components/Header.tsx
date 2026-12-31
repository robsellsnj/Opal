"use client";

import { useState } from "react";

const links = [
  ["The home", "home"],
  ["Gallery", "gallery"],
  ["Location", "location"],
  ["Rates", "rates"],
  ["FAQ", "faq"],
] as const;

function go(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Header() {
  const [open, setOpen] = useState(false);

  function navigate(id: string) {
    setOpen(false);
    go(id);
  }

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <button className="brand" type="button" onClick={() => navigate("top")}>
          <span className="brand-kicker">Aruba Rentals</span>
          <span className="brand-name">Opal</span>
        </button>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Primary">
          {links.map(([label, id]) => (
            <button key={id} type="button" onClick={() => navigate(id)}>
              {label}
            </button>
          ))}
          <button className="btn btn-primary" type="button" onClick={() => navigate("inquire")}>
            Check availability
          </button>
        </nav>
      </div>
    </header>
  );
}
