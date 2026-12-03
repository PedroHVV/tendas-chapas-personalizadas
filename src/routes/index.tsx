import { createFileRoute, Link } from "@tanstack/react-router";
import { LaserPanel } from "@/components/LaserPanel";
import { SiteLayout, desenhoProprio } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { clientes, endereco, fotoFachada, projetos, SITE_EMPRESA, vantagens } from "@/lib/empresa";
import { modelos } from "@/lib/modelos";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const title = "Painéis em chapa cortados a laser em Goiânia | Tendas e Companhia";
const description =
  "Painéis decorativos, fachadas, divisórias e portões em chapa de aço cortada a laser. Feitos em Goiânia pela Tendas e Companhia.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const usos = [
  { n: "01", t: "Painéis decorativos", d: "Peças para parede de sala, recepção e área gourmet." },
  { n: "02", t: "Fachadas", d: "Chapas recortadas que vestem a frente de casas e comércios." },
  { n: "03", t: "Divisórias", d: "Separam ambientes sem fechar a passagem de luz e ar." },
  { n: "04", t: "Portões e fechamentos", d: "Privacidade em janelas, varandas e entradas." },
];

function Index() {
  return (
    <SiteLayout>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-10 md:grid-cols-[1.2fr_1fr] md:pt-16">
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Chapa de aço cortada a laser
          </p>
          <h1 className="text-5xl font-extrabold sm:text-6xl lg:text-7xl">
            O desenho que você quiser, <span className="text-accent">recortado no aço.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">
            Painéis, fachadas e divisórias feitos na nossa máquina a laser, pela mesma equipe que
            monta as estruturas dos grandes eventos de Goiânia.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#modelos"
              className="inline-flex items-center rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver modelos
            </a>
            <a
              href="#seu-desenho"
              className="inline-flex items-center rounded-full border border-border px-8 py-4 font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Tenho meu desenho
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xs">
          <LaserPanel design="linhas-1" label="Painel de aço com desenho de linhas" className="aspect-[1/2] rounded-lg shadow-glow" />
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {usos.map((u) => (
            <div key={u.n} className="bg-card p-8">
              <div className="font-display text-sm font-semibold text-accent">{u.n}</div>
              <h3 className="mt-4 text-2xl font-extrabold">{u.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{u.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="modelos" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-5xl font-extrabold sm:text-6xl">Modelos</h2>
          <p className="max-w-sm text-muted-foreground">
            Clique em um modelo para ver todas as opções de desenho. A máquina corta praticamente
            qualquer padrão.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {modelos.map((m) => {
            const capa = m.opcoes[0];
            if (!capa) return null;
            return (
              <Link key={m.slug} to="/modelos/$modelo" params={{ modelo: m.slug }} className="group block">
                <LaserPanel
                  design={capa.design}
                  finish={capa.finish}
                  label={`Painel modelo ${m.nome}`}
                  className="aspect-[1/2] rounded-lg transition-shadow duration-300 group-hover:shadow-glow"
                />
                <div className="mt-4">
                  <div className="font-display text-xl font-bold">{m.nome}</div>
                  <div className="text-sm text-muted-foreground">{m.uso}</div>
                  <div className="mt-2 text-sm font-semibold text-accent">
                    Ver {m.opcoes.length} opções <span aria-hidden>→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="seu-desenho" className="scroll-mt-6 px-6 pb-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-card">
          <div className="bg-brand-stripe h-1.5" />
          <div className="grid items-center gap-10 p-8 sm:p-14 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-4xl font-extrabold sm:text-5xl">
                Já tem um desenho <span className="text-accent">em mente?</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                Mande pelo WhatsApp uma foto, um rascunho ou só a ideia, junto com a medida que
                você precisa. A gente conversa e faz a peça do seu jeito.
              </p>
            </div>
            <div className="md:text-right">
              <a
                href={desenhoProprio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-whatsapp px-8 py-4 text-lg font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Chamar no WhatsApp
              </a>
              <p className="mt-3 text-sm text-muted-foreground">{WHATSAPP_DISPLAY}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="empresa" className="scroll-mt-6 border-t border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
          <img
            src={fotoFachada}
            alt="Fachada da sede da Tendas e Companhia em Goiânia"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-panel"
          />
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">A empresa</p>
            <h2 className="text-4xl font-extrabold sm:text-5xl">
              Quem monta os maiores eventos de Goiânia <span className="text-accent">agora corta sua chapa.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              A Tendas e Companhia é líder no mercado de tendas, galpões, pisos e tablados para
              eventos no Brasil. Montamos shows sertanejos, Moto GP e os principais eventos da
              cidade, além de galpões para grandes indústrias.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              A mesma máquina a laser que corta as sapatas das nossas estruturas agora faz painéis
              e peças sob desenho.
            </p>
            <a
              href={SITE_EMPRESA}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:bg-secondary"
            >
              Conhecer tendas e galpões
            </a>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-2xl bg-border px-0 sm:grid-cols-3 max-xl:mx-6">
          {vantagens.map((v) => (
            <div key={v.t} className="bg-card p-8">
              <div className="font-display text-3xl font-extrabold text-accent">{v.t}</div>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="eventos" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-5xl font-extrabold sm:text-6xl">Eventos e projetos</h2>
          <p className="max-w-sm text-muted-foreground">
            Algumas das estruturas que a Tendas e Companhia fabricou e montou.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projetos.map((p) => (
            <a
              key={p.nome}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl bg-card"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={p.foto}
                  alt={`Estrutura montada pela Tendas e Companhia: ${p.nome}, ${p.local}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <div className="text-sm font-semibold uppercase tracking-[0.15em] text-accent">{p.local}</div>
                <h3 className="mt-2 text-3xl font-extrabold">{p.nome}</h3>
                <p className="mt-3 text-muted-foreground">{p.texto}</p>
                <div className="mt-4 text-sm font-semibold text-primary">
                  Ver projeto <span aria-hidden>→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="clientes" className="scroll-mt-6 border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-4xl font-extrabold sm:text-5xl">Alguns de nossos clientes</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {clientes.map((c) => (
              <div key={c.nome} className="flex h-24 items-center justify-center rounded-xl bg-logo-tile p-4">
                <img src={c.logo} alt={c.nome} loading="lazy" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="localizacao" className="mx-auto grid max-w-6xl scroll-mt-6 items-stretch gap-10 px-6 py-24 md:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col justify-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Localização</p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Venha ver de perto</h2>
          <address className="mt-6 text-lg not-italic text-muted-foreground">
            {endereco.linha1}
            <br />
            {endereco.linha2}
            <br />
            {endereco.cep}
          </address>
          <p className="mt-4 text-lg text-muted-foreground">Telefone e WhatsApp: {WHATSAPP_DISPLAY}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={endereco.mapa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Abrir no Google Maps
            </a>
            <a
              href={desenhoProprio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:bg-secondary"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>
        <iframe
          title="Mapa com a localização da Tendas e Companhia em Goiânia"
          src={endereco.mapaEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-2xl border border-border md:h-full md:min-h-96"
        />
      </section>
    </SiteLayout>
  );
}
