import Image from "next/image";

// White and orange version for dark backgrounds, made from public/art/logo-centumlogics.svg.
export function Logo() {
  return <Image src="/logo.svg" alt="Centumlogics" width={155} height={28} unoptimized loading="eager" className="h-7 w-auto xl:h-8" />;
}
