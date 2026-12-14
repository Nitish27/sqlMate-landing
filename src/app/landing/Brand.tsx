import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand-link" aria-label="sqlMate home">
      <Image src="/app-icon.svg" className="brand-mark" alt="" width={36} height={36} />
      <span className="brand-word">sql<span>Mate</span></span>
    </Link>
  );
}
