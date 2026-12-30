"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/home/LanguageSwitcher";
import { useLanguage } from "@/components/home/LanguageProvider";
import { BrandLockup } from "@/components/layout/BrandLockup";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // The menu keeps its floating look while it animates away. Dropping the
  // state on the click would bring the green header back under the panel that
  // is still on screen, and the menu would flash green on its way out.
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { dictionary } = useLanguage();
  const navigation = dictionary.nav.items;

  const closeMenu = () => setIsOpen(false);

  const openMenu = () => {
    setIsMenuVisible(true);
    setIsOpen(true);
  };

  // The open menu floats over the Home hero video, so the hero copy steps
  // aside while the menu is on screen instead of reading through it.
  useEffect(() => {
    if (!isMenuVisible) {
      return;
    }

    document.body.classList.add("menu-open");

    return () => document.body.classList.remove("menu-open");
  }, [isMenuVisible]);

  // The Home hero video runs under the navigation bar on the sizes where the
  // menu collapses. The bar starts transparent and becomes solid as soon as
  // the page moves, so the copy never slides under a floating header.
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      setIsScrolled((current) => (current === next ? current : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOverHero = pathname === "/";

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 w-full isolate",
        isOverHero && "site-header--over-hero",
        isScrolled && "site-header--scrolled",
        isMenuVisible && "site-header--menu-open",
      )}
    >
      <Container className="site-header__bar flex h-20 items-center justify-between gap-5 xl:gap-8">
        <BrandLockup ariaLabel={dictionary.nav.primaryLabel} priority variant="header" />

        <nav className="hidden min-w-0 flex-1 items-center justify-end gap-1 xl:flex" aria-label={dictionary.nav.primaryNavLabel}>
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-2.5 py-2 text-[13px] font-medium text-white/90 transition-[color,background-color,opacity] duration-300 hover:bg-overlay-soft hover:text-white 2xl:px-3",
                  isActive ? "bg-overlay-soft text-white" : "text-white/90",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contacto"
            className="site-header__contact hidden shrink-0 xl:inline-flex"
          >
            {dictionary.nav.contactCta}
          </Link>
          <LanguageSwitcher id="site-language-switcher-desktop" />
        </nav>

        <button
          type="button"
          className="site-header__toggle xl:hidden"
          aria-label={isOpen ? dictionary.nav.closeMenu : dictionary.nav.openMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => (isOpen ? closeMenu() : openMenu())}
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </Container>

      <AnimatePresence onExitComplete={() => setIsMenuVisible(false)}>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            className="site-menu site-menu--floating"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label={dictionary.nav.mobileNavLabel}>
              <ul className="site-menu__list">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "site-menu__link",
                          isActive && "site-menu__link--active",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="site-menu__footer">
              <LanguageSwitcher id="site-language-switcher-mobile" />
              <Link href="/contacto" onClick={closeMenu} className="site-button site-button--paper">
                {dictionary.nav.contactCta}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
