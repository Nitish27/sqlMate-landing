import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="site-brand" aria-label="sqlMate home">
      <Image src="/app-icon.svg" alt="" width={24} height={24} />
      <span>sqlMate</span>
    </Link>
  );
}
