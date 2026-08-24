"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search, UserRound } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { siteConfig, productCategories } from "@/config/site";
import SearchOverlay from "@/components/layout/SearchOverlay";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const totalItems = useCartStore((s) => s.getTotalItems());
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-md" : "bg-cream"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-bold font-display text-ink group-hover:text-clay transition-colors">
              Kiln
            </span>
            <span className="text-2xl font-light font-display text-clay">
              &amp;
            </span>
            <span className="text-2xl font-bold font-display text-ink group-hover:text-clay transition-colors">
              Hand
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink hover:text-clay transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-clay transition-all group-hover:w-full" />
              </Link>
            ))}
            {/* Category dropdown */}
            <div className="relative group">
              <button className="text-sm font-medium text-ink hover:text-clay transition-colors">
                Categories
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white rounded-xl shadow-xl border border-sand p-2 z-50">
                {productCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop/${cat.slug}`}
                    className="block px-3 py-2 text-sm text-ink hover:bg-sand hover:text-clay rounded-lg transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="text-ink hover:text-clay transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={openCart}
              aria-label="Cart"
              className="relative text-ink hover:text-clay transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-clay text-cream text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <Link
              href="/auth/login"
              aria-label="Sign in"
              className="flex items-center gap-2 text-ink hover:text-clay transition-colors"
            >
              <UserRound className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-medium">Sign in</span>
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-ink"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="md:hidden pb-4 border-t border-sand animate-fade-in">
            <div className="pt-4 space-y-2">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 text-sm font-medium text-ink hover:bg-sand rounded-lg"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-sand">
                <p className="px-3 py-1 text-xs text-ink-muted uppercase tracking-wider">
                  Categories
                </p>
                {productCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-sm text-ink hover:bg-sand rounded-lg"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        )}
      </div>
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
