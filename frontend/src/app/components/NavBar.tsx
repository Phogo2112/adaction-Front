"use client";
import Link from "next/link";
import type { Volunteers } from "../../types/volunteers";

type Props = { volunteer?: Volunteers };

export default function Navbar({ volunteer }: Props) {
  return (
    <nav className="p-4 bg-green-300 flex gap-6 items-center justify-center">
      <Link href="/" className="bg-white">Accueil</Link>
      <Link href="/volunteers" className="bg-white">Bénévoles</Link>
      <Link href="/collects" className="bg-white">Collectes</Link>
      <Link href="/associations" className="bg-white">Associations</Link>
      <div className="">{volunteer?.points ?? 0}</div>
    </nav>
  );
}