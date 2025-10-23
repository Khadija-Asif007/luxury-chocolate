"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-cream/80 backdrop-blur-md shadow-sm">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold text-brown tracking-widest">
          ChocoLux
        </h1>
        <ul className="hidden md:flex gap-8 text-brown font-medium">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/products">Products</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
        <button
          className="md:hidden text-brown"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>
      {open && (
        <ul className="md:hidden bg-cream shadow-md flex flex-col items-center py-4 gap-4 text-brown font-medium">
          <li onClick={() => setOpen(false)}><Link href="/">Home</Link></li>
          <li onClick={() => setOpen(false)}><Link href="/products">Products</Link></li>
          <li onClick={() => setOpen(false)}><Link href="/about">About</Link></li>
          <li onClick={() => setOpen(false)}><Link href="/contact">Contact</Link></li>
        </ul>
      )}
    </header>
  );
}
