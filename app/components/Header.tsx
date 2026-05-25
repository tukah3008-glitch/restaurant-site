"use client";

import Image from "next/image";
import { useState } from "react";
import { images, navLinks, restaurant } from "../data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sand/80 bg-ivory/90 backdrop-blur-md">
      <div className="pattern-border" aria-hidden />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#" className="flex items-center gap-3">
          <Image
            src={images.logo}
            alt="Habesha Restaurang & Kaffe"
            width={48}
            height={48}
            className="h-11 w-11 rounded-full object-cover"
          />
          <span>
            <span className="font-display text-lg font-semibold tracking-tight text-burgundy sm:text-xl">
              Habesha
            </span>
            <span className="block text-[10px] font-normal tracking-widest uppercase text-charcoal/70 sm:text-xs">
              Restaurang & Kaffe
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Huvudmeny">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal/80 transition hover:text-burgundy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href={`tel:${restaurant.phone}`}
            className="hidden rounded-full border border-burgundy/30 px-4 py-2 text-sm font-medium text-burgundy transition hover:bg-burgundy/5 md:inline-block"
          >
            {restaurant.phoneDisplay}
          </a>
          <a
            href={restaurant.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-burgundy px-4 py-2 text-sm font-medium text-ivory transition hover:bg-wine"
          >
            Hitta hit
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-sand lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Stäng meny" : "Öppna meny"}
          onClick={() => setOpen(!open)}
        >
          <span className="text-xl">{open ? "×" : "☰"}</span>
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-sand bg-ivory px-5 py-4 lg:hidden"
          aria-label="Mobilmeny"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-1 text-base font-medium"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`tel:${restaurant.phone}`}
                className="block py-2 font-medium text-burgundy"
                onClick={() => setOpen(false)}
              >
                Ring {restaurant.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block rounded-full bg-burgundy py-3 text-center font-medium text-ivory"
                onClick={() => setOpen(false)}
              >
                Vägbeskrivningar
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
