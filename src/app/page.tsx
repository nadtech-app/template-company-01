import { StatCount } from "@/components/stat-count";
import Image from "next/image";
import Link from "next/link";
import data from "@/data/home.json";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { MarketTabs } from "@/components/site/market-tabs";

type Stat = { value: string; suffix: string; unit?: string; label: string };

const Sub = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`mb-2 font-semibold uppercase tracking-wider ${light ? "text-sun" : "text-brand-light"}`}>{children}</p>
);
const Title = ({ lines, light }: { lines: string | string[]; light?: boolean }) => (
  <h2 className={`text-2xl font-bold leading-tight md:text-4xl ${light ? "text-white" : "text-brand"}`}>
    {[lines].flat().map((l) => <span key={l} className="block">{l}</span>)}
  </h2>
);
const More = ({ href, children = "Xem thêm" }: { href: string; children?: React.ReactNode }) => (
  <Link href={href} className="btn-grad inline-block rounded-full px-7 py-3 text-sm font-semibold text-white">{children}</Link>
);
const Stats = ({ items, light }: { items: Stat[]; light?: boolean }) => (
  <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
    {items.map((s) => (
      <div key={s.label} className={`border-l-2 pl-4 ${light ? "border-sun text-white" : "border-brand-light"}`}>
        <div className={`text-4xl font-bold md:text-5xl ${light ? "text-white" : "text-brand"}`}>
          <StatCount value={s.value} /><span className="text-hot">{s.suffix}</span>{s.unit && <span className="ml-1 text-xl">{s.unit}</span>}
        </div>
        <h3 className="mt-2 text-sm font-semibold">{s.label}</h3>
      </div>
    ))}
  </div>
);

export default function Home() {
  const { hero, about, factory, certs, tech, market, partners, categories, products, cooperation } = data;
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative flex min-h-[80vh] items-center overflow-hidden">
          <Image src={hero.bg} alt="" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl px-4 text-white">
            <h1 className="text-3xl font-bold leading-tight md:text-6xl">{hero.title.map((l) => <span key={l} className="block">{l}</span>)}</h1>
            <p className="mt-6 max-w-2xl text-lg italic">{hero.quote}</p>
            <a href="#about" className="mt-10 inline-block text-xs tracking-[0.3em]">SCROLL DOWN ↓</a>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 pt-28">
          <div className="grid gap-8 lg:grid-cols-2">
            <div><Sub>{about.sub}</Sub><Title lines={about.title} /></div>
            <div className="space-y-3">{about.desc.map((d) => <p key={d}>{d}</p>)}<More href={about.href} /></div>
          </div>
          <div className="mt-14"><Stats items={about.stats} /></div>
        </section>

        <section className="relative mt-28 overflow-hidden py-28">
          <Image src={factory.bg} alt="Nhà máy GN FOODS" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
          <div className="relative mx-auto max-w-7xl px-4">
            <Sub light>{factory.sub}</Sub><Title lines={factory.title} light />
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <More href={factory.href} />
              <a href={factory.video} className="font-semibold text-white underline underline-offset-4">▶ {factory.videoLabel}</a>
            </div>
            <div className="mt-40"><Stats items={factory.stats} light /></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pt-28">
          <div className="grid gap-6 lg:grid-cols-2">
            <div><Sub>{certs.sub}</Sub><Title lines={certs.title} /></div>
            <p className="self-end">{certs.desc}</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {certs.items.map((c) => (
              <Link key={c.name} href={c.href} className="group rounded-2xl border border-black/10 bg-white p-5 text-center transition hover:-translate-y-1 hover:shadow-lg">
                <Image src={c.img} alt={c.name} width={200} height={200} className="mx-auto h-28 w-28 object-contain" />
                <h3 className="mt-4 text-lg font-bold text-brand">{c.name}</h3>
                <p className="mt-2 text-sm">{c.desc}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-hot">Xem thêm →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pt-28">
          <Sub>{tech.sub}</Sub><Title lines={tech.title} />
          <p className="mt-4 max-w-3xl">{tech.desc}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tech.items.map((t) => (
              <div key={t.name} className="rounded-2xl bg-brand/5 p-6">
                <Image src={t.icon} alt="" width={64} height={64} className="h-14 w-14" />
                <h3 className="mt-4 text-lg font-bold text-brand"><Link href={t.href}>{t.name}</Link></h3>
                <p className="mt-2 text-sm">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8"><More href={tech.href} /></div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pt-24">
          <Sub>{market.sub}</Sub><Title lines={market.title} />
          <div className="mt-4 space-y-3">{market.desc.map((d) => <p key={d}>{d}</p>)}</div>
          <MarketTabs />
        </section>

        <section className="mt-16 overflow-hidden py-8">
          <div className="marquee flex w-max gap-16">
            {[...partners, ...partners].map((p, k) => <Image key={k} src={p} alt="" width={160} height={80} className="h-16 w-auto object-contain" />)}
          </div>
        </section>

        <section id="san-pham" className="mt-12 bg-[rgba(23,149,11,0.1)] py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Title lines="DANH MỤC SẢN PHẨM CHÍNH" />
              <div className="flex flex-wrap gap-3">
                {categories.map((c) => <Link key={c.href} href={c.href} style={{ borderColor: c.color, color: c.color }} className="rounded-full border-2 bg-white px-5 py-2 text-sm font-bold">{c.label}</Link>)}
              </div>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div key={p.href} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                  <Image src={p.images[0]} alt={p.name} width={600} height={600} className="aspect-square w-full object-cover" />
                  <div className="p-5">
                    <h3 className="font-bold text-brand">{p.name}</h3>
                    <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                      <dt className="text-black/60">Quy cách</dt><dd className="font-semibold">{p.pack}</dd>
                      <dt className="text-black/60">Trọng lượng</dt><dd className="font-semibold">{p.weights.join(" · ")}</dd>
                    </dl>
                    <Link href={p.href} className="mt-4 inline-block text-sm font-semibold text-hot">Xem chi tiết →</Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center"><More href="/trang-san-pham/">Xem tất cả</More></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-24">
          <Sub>{cooperation.sub}</Sub><Title lines={cooperation.title} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {cooperation.items.map((c) => (
              <Link key={c.name} href={c.href} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={c.img} alt={c.name} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <h3 className="absolute inset-x-4 bottom-4 font-bold text-white">{c.name}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-2">
        <a href={data.contact.zalo} className="rounded-full bg-[#0068ff] px-4 py-2 text-sm font-bold text-white shadow">Zalo</a>
        <a href={`tel:${data.contact.phone}`} className="btn-grad rounded-full px-4 py-2 text-sm font-bold text-white shadow">Gọi ngay</a>
      </div>
    </>
  );
}
