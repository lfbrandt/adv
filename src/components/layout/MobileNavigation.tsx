"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { navigation } from "@/data/navigation";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const initialWidth = window.innerWidth;

    function close() {
      setIsOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        buttonRef.current?.focus();
      }
    }

    function handleResize() {
      if (window.innerWidth !== initialWidth) close();
    }

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    window.addEventListener("popstate", close);
    window.addEventListener("pagehide", close);
    window.addEventListener("pageshow", close);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("popstate", close);
      window.removeEventListener("pagehide", close);
      window.removeEventListener("pageshow", close);
    };
  }, [isOpen]);

  return (
    <div className="mobile-navigation">
      <button
        ref={buttonRef}
        className="mobile-navigation__toggle"
        type="button"
        aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d={isOpen ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
      <nav
        id={panelId}
        className="mobile-navigation__panel"
        aria-label="Navegação principal mobile"
        hidden={!isOpen}
      >
        <ul className="mobile-navigation__list">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                className="mobile-navigation__link"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="button button--primary mobile-navigation__cta"
          href="/#contato"
          onClick={() => setIsOpen(false)}
        >
          Fale conosco
        </Link>
      </nav>
    </div>
  );
}
