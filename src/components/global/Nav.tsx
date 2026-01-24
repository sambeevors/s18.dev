"use client";

import Link from "next/link";
import { type ReactNode, useState, useEffect, useRef, useCallback } from "react";
import Close from "../icons/Close";
import Menu from "../icons/Menu";

type NavItemProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

const NavLogo = () => (
  <Link
    href="/"
    className="group focus-visible:italic focus-visible:outline-none"
  >
    <span className="group-hover:underline">s18.dev</span>&nbsp;
    <span className="group-hover:animate-blink">█</span>
  </Link>
);

const NavItem = ({ href, children, onClick }: NavItemProps) => (
  <Link
    href={href}
    onClick={onClick}
    className="hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background focus-visible:outline-none"
  >
    {children}
  </Link>
);

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Handle Escape key to close menu
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen, closeMenu]);

  // Focus trap when menu is open
  useEffect(() => {
    if (!isMenuOpen || !menuRef.current) return;

    const focusableElements = menuRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Focus first element when menu opens
    firstElement?.focus();

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleTabKey);
    return () => document.removeEventListener("keydown", handleTabKey);
  }, [isMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 flex h-24 w-full items-center justify-between border-b border-foreground bg-background p-6 sm:space-x-8">
        <NavLogo />
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="focus-visible:bg-foreground focus-visible:text-background focus-visible:outline-none sm:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <Close className="w-12" aria-hidden="true" />
          ) : (
            <Menu className="w-12" aria-hidden="true" />
          )}
        </button>
        {/* Desktop nav - inside header */}
        <nav aria-label="Main navigation" className="hidden sm:flex sm:flex-row sm:space-x-8 lowercase">
          <NavItem href="/about">About</NavItem>
          <NavItem href="/contact">Contact</NavItem>
        </nav>
      </header>

      {/* Mobile nav - conditionally rendered */}
      {isMenuOpen && (
        <nav
          ref={menuRef}
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-24 bottom-0 z-50 flex w-full flex-col items-center justify-center space-y-16 bg-background lowercase sm:hidden"
        >
          <NavItem href="/about" onClick={closeMenu}>About</NavItem>
          <NavItem href="/contact" onClick={closeMenu}>Contact</NavItem>
        </nav>
      )}
    </>
  );
};

export default Nav;
