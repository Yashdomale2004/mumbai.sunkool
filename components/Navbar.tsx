import Image from "next/image";

export default function Navbar() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-black"
      style={{ height: "var(--header-height)" }}
    >
      <nav className="container-lux flex h-full items-center">
        <a className="relative z-10 -ml-4 block sm:-ml-8" aria-label="SUNKOOL home" href="https://sunkool.in">
          <Image
            src="/logo.png"
            alt="SUNKOOL"
            width={220}
            height={55}
            priority
            className="h-20 w-auto object-contain brightness-110 sm:h-32"
          />
        </a>
      </nav>
    </header>
  );
}
