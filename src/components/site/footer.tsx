import Image from "next/image";
import Link from "next/link";
import data from "@/data/home.json";

const { contact: c, footer: f } = data;
const col = (title: string, links: { label: string; href: string }[]) => (
  <div>
    <h3 className="mb-4 font-bold text-brand">{title}</h3>
    <ul className="space-y-2 text-sm">{links.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-brand">{l.label}</Link></li>)}</ul>
  </div>
);

export function Footer() {
  return (
    <footer className="border-t border-black/10 pt-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src={data.site.footerLogo} alt="HI-FOODS" width={160} height={64} className="h-14 w-auto" />
          <p className="mt-4 font-bold uppercase">Công ty Cổ phần Thương mại HI-FOODS</p>
          <h3 className="mt-6 mb-2 font-bold text-brand">LIÊN HỆ</h3>
          <ul className="space-y-1 text-sm">
            <li>{c.company} – {c.tagline}</li>
            <li>Hotline: <a href={`tel:${c.phone}`} className="font-semibold">{c.phoneDisplay}</a></li>
            <li>Góp ý, khiếu nại: <a href={`tel:${c.phone}`} className="font-semibold">{c.phoneDisplay}</a></li>
            <li>Email: <a href={`mailto:${c.email}`} className="font-semibold">{c.email}</a></li>
            <li>Website: <a href={c.website} className="font-semibold">nadtech.app</a></li>
          </ul>
          <h3 className="mt-6 mb-2 font-bold text-brand">THEO DÕI TẠI</h3>
          <div className="flex gap-3 text-sm font-semibold">
            <a href={c.facebook} className="rounded-full border border-brand px-4 py-1 text-brand">Facebook</a>
            <a href={c.zalo} className="rounded-full border border-brand px-4 py-1 text-brand">Zalo</a>
          </div>
        </div>
        {col("HỖ TRỢ KHÁCH HÀNG", f.support)}
        {col("VỀ HI-FOODS", f.about)}
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-black/10 px-4 py-6 text-sm">
        <div className="flex gap-6">{f.legal.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</div>
        <p>Copyright © {c.company}. All Rights Reserved.</p>
      </div>
      <p className="bg-brand py-3 text-center text-sm text-white"><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>
    </footer>
  );
}
