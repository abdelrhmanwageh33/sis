import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";



const navigation = [
  { href: "/", label: "Home" },
  { href: "/product", label: "Products" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-[1680px] items-center justify-between px-6 py-5 sm:px-10 lg:px-16 xl:px-24">
        <Link href="/" className="text-lg font-semibold tracking-normal text-neutral-950">
          sis
        </Link>
        <div className="hidden items-center gap-10 text-[15px] font-medium text-neutral-600 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="border-t-2 border-transparent pt-2 transition hover:border-neutral-950 hover:text-neutral-950">
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center border border-neutral-950 px-5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
        >
          Learn more
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white text-neutral-950">
      <div className="mx-auto grid max-w-[1680px] gap-10 px-6 py-16 sm:px-10 md:grid-cols-[1fr_1.4fr] lg:px-16 xl:px-24">
        <div>
          <p className="text-2xl font-semibold tracking-normal">sis</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-600">
            Premium implant systems for clinicians who need strength, clarity, and predictable performance.
          </p>
        </div>
        <div className="grid gap-8 text-sm text-neutral-600 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-neutral-950">Solutions</p>
            <p className="mt-4">Implant systems</p>
            <p className="mt-3">Digital planning</p>
          </div>
          <div>
            <p className="font-semibold text-neutral-950">Company</p>
            <p className="mt-4">Clinical evidence</p>
            <p className="mt-3">Education</p>
          </div>
          <div>
            <p className="font-semibold text-neutral-950">Contact</p>
            <p className="mt-4">hello@aurelia.example</p>
            <p className="mt-3">New York, NY</p>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-200">
        <div className="mx-auto max-w-[1680px] px-6 py-6 text-xs text-neutral-500 sm:px-10 lg:px-16 xl:px-24">
          © 2026 Aurelia Implant Systems. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-950 antialiased">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
