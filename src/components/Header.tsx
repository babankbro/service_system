import Link from "next/link";
import { BookOpenCheck } from "lucide-react";
import { SITE, type ServiceMeta, type SearchItem } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";
import Search from "./Search";
import MobileNav from "./MobileNav";

export default function Header({ index, services }: { index: SearchItem[]; services: ServiceMeta[] }) {
  return (
    <header className="sticky top-0 z-40 bg-card/85 backdrop-blur border-b border-line">
      <div className="h-1 w-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500" />
      <div className="max-w-[1400px] mx-auto flex items-center gap-3 px-4 h-16">
        <MobileNav services={services} />
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 via-fuchsia-600 to-pink-500 text-white shadow-sm">
            <BookOpenCheck size={20} />
          </span>
          <span className="hidden md:block leading-tight">
            <span className="block font-bold text-[15px]">{SITE.name}</span>
            <span className="block text-xs text-muted">{SITE.org}</span>
          </span>
        </Link>
        <div className="flex-1 min-w-0 flex justify-center">
          <Search index={index} />
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
