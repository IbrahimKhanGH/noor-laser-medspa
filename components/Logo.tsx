import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#top"
      aria-label="Noor Laser Medspa"
      className={`group inline-flex items-center ${className}`}
    >
      <Image
        src="/noor-logo.png"
        alt="Noor Laser Medspa"
        width={200}
        height={200}
        priority
        className="h-16 w-auto transition-opacity duration-500 group-hover:opacity-80 sm:h-20 lg:h-24"
      />
    </a>
  );
}
