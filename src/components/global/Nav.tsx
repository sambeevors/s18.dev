"use client";

import classNames from "classnames";
import Link from "next/link";
import { type ReactNode, useState } from "react";
import Close from "../icons/Close";
import Menu from "../icons/Menu";

type NavItemProps = {
  href: string;
  children: ReactNode;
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

const NavItem = ({ href, children }: NavItemProps) => (
  <Link
    href={href}
    className="hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:outline-none"
  >
    {children}
  </Link>
);

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-50 flex h-24 w-full items-center justify-between border-b border-foreground bg-background p-6 sm:space-x-8">
        <NavLogo />
        <button
          role="button"
          className="focus-visible:bg-white focus-visible:text-black focus-visible:outline-none sm:hidden"
          onClick={(e) => {
            e.preventDefault();
            setIsMenuOpen(!isMenuOpen);
          }}
        >
          {isMenuOpen ? (
            <>
              <Close className="w-12" aria-hidden />
              <span className="sr-only">Close menu</span>
            </>
          ) : (
            <>
              <Menu className="w-12" aria-hidden />
              <span className="sr-only">Open menu</span>
            </>
          )}
        </button>
        {/* Desktop nav - inside header */}
        <nav className="hidden sm:flex sm:flex-row sm:space-x-8 lowercase">
          <NavItem href="/about">About</NavItem>
          <NavItem href="/contact">Contact</NavItem>
        </nav>
      </div>

      {/* Mobile nav - outside header for proper z-index stacking */}
      <nav
        className={classNames(
          "fixed inset-x-0 top-24 bottom-0 z-50 flex w-full flex-col items-center justify-center space-y-16 bg-background lowercase transition duration-300 sm:hidden",
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <NavItem href="/about">About</NavItem>
        <NavItem href="/contact">Contact</NavItem>
      </nav>
    </>
  );
};

export default Nav;
