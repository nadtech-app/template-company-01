import Image from "next/image";
import Link from "next/link";
import data from "@/data/home.json";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/"><Image src={data.site.logo} alt="HI-FOODS" width={140} height={56} className="h-12 w-auto" priority /></Link>
        <nav className="hidden lg:block">
          <ul className="flex gap-6 text-sm font-semibold">
            {data.menu.map((m) => (
              <li key={m.label} className="group relative">
                <Link href={m.href} className="py-4 hover:text-brand">{m.label}</Link>
                {m.children && (
                  <ul className="invisible absolute left-0 top-full min-w-48 rounded-lg bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                    {m.children.map((c) => <li key={c.href}><Link href={c.href} className="block rounded px-3 py-2 hover:bg-brand/10 hover:text-brand">{c.label}</Link></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <a href={data.site.shopUrl} className="btn-grad flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white">
          <Image src={data.site.cartIcon} alt="" width={20} height={20} /> Mua hàng
        </a>
      </div>
      {/* shortcut: mobile menu is a horizontal scroll strip, upgrade to a drawer if needed */}
      <nav className="overflow-x-auto border-t border-black/5 lg:hidden">
        <ul className="flex gap-5 whitespace-nowrap px-4 py-2 text-xs font-semibold">
          {data.menu.map((m) => <li key={m.label}><Link href={m.href}>{m.label}</Link></li>)}
        </ul>
      </nav>
    </header>
  );
}
