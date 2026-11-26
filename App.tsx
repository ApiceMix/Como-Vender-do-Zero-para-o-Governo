import coverUrl from "container:///mnt/data/src/assets/9bcfd0a2712ecaea-image_20261126_121325.webp";
import { useState } from "react";

const HOTMART_URL = "https://pay.hotmart.com/M108678699S";

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen w-full bg-[var(--paper)] text-[var(--ink)] overflow-x-clip"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* Top bar */}
      <div className="bg-[var(--navy)] text-white text-[11px] sm:text-[12px] tracking-wide">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-2.5 flex justify-between items-center">
          <span className="uppercase font-semibold tracking-[0.14em] opacity-90">Conteúdo 100% Educacional • Base Lei 14.133/2021</span>
          <span className="hidden sm:inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
            Oferta única • De R$197 por R$97 • 12x R$9,80
          </span>
        </div>
      </div>

      {/* Header */}
      <header
        data-safe-area-sticky-top
        className="sticky z-30 backdrop-blur-xl bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] border-b border-[var(--line)]"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-[10px] bg-[var(--navy)] flex items-center justify-center text-[var(--gold)] font-bold text-[14px]">G</div>
            <div className="leading-none">
              <div className="font-bold text-[13px] tracking-[0.12em] uppercase">GovVendas</div>
              <div className="text-[11px] text-[var(--ink-2)] mt-[2px]">Método Educacional</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-[11px] border border-[var(--line)] rounded-full px-3 py-1.5 bg-[var(--paper-2)]">
              <span className="w-2 h-2 rounded-full bg-emerald-600" /> De R$197 por R$97 • 12x R$9,80
            </div>
            <a href={HOTMART_URL} target="_blank" rel="noopener" className="inline-flex h-10 px-5 rounded-full bg-[var(--navy)] text-white text-[13px] font-semibold tracking-wide hover:bg-[var(--navy-80)] transition">
              Garantir acesso
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-[1180px] px-4 sm:px-6 pt-10 sm:pt-16 pb-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper-2)] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase">
            <span className="px-2 py-0.5 rounded-full bg-[var(--navy)] text-white">Novo</span>
            <span>Para MEI, ME e EPP que nunca venderam para o governo</span>
          </div>

          <h1 className="mt-6 text-[clamp(32px,5vw,56px)] leading-[0.95] font-bold">
            Como Vender do Zero
            <span className="block text-[var(--navy-60)] dark:text-[var(--gold)]">para o Governo</span>
            <span className="block mt-3 text-[16px] sm:text-[18px] font-sans font-medium tracking-normal leading-[1.4] text-[var(--ink-2)] max-w-[560px]">
              O Guia Prático Para Vender Todos os Meses Para Prefeituras — com base na Lei 14.133/2021, sem atalhos ilegais e sem promessas irreais.
            </span>
          </h1>

          {/* Price highlight - NOVO SIMPLES */}
          <div className="mt-6 rounded-[16px] border border-[var(--line)] bg-white dark:bg-[var(--paper-2)] p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[13px] text-[var(--ink-2)] line-through">De R$ 197</span>
                <span className="rounded-full bg-[var(--navy)] text-white text-[12px] font-bold px-3 py-1">por apenas R$ 97 à vista</span>
                <span className="rounded-full bg-[var(--gold)] text-[var(--navy)] text-[11px] font-bold px-3 py-1 tracking-wide">ECONOMIA DE R$100</span>
              </div>
            </div>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              <div className="rounded-[12px] bg-[var(--navy)] text-white p-3.5 flex gap-3 items-center">
                <div className="h-10 w-10 rounded-full bg-white text-[var(--navy)] flex items-center justify-center text-[12px] font-bold">R$</div>
                <div className="leading-tight">
                  <div className="text-[14px] font-bold">R$ 97 à vista</div>
                  <div className="text-[11px] text-white/70">Preço cheio fixo • Economia de R$100 sobre R$197</div>
                </div>
              </div>
              <div className="rounded-[12px] bg-[var(--paper-2)] border border-[var(--line)] p-3.5 flex gap-3 items-center">
                <div className="h-10 w-10 rounded-full bg-[var(--gold)] text-[var(--navy)] flex items-center justify-center text-[11px] font-bold">12x</div>
                <div className="leading-tight">
                  <div className="text-[14px] font-bold">12x de R$ 9,80</div>
                  <div className="text-[11px] text-[var(--ink-2)]">Exemplo com juros da Hotmart • Acesso imediato</div>
                </div>
              </div>
            </div>
            <div className="mt-3 text-[11px] leading-[1.5] text-[var(--ink-2)] rounded-[10px] bg-[var(--paper-2)] p-2.5 border border-[var(--line)]">
              <strong className="text-[var(--ink)]">Oferta simples e transparente:</strong> Um único preço de R$ 97. Você paga à vista ou parcela em até 12x de R$9,80 (valor exemplificativo com taxas da plataforma). Sem taxas escondidas.
            </div>
          </div>

          <div className="mt-6 rounded-[16px] border border-[var(--line)] bg-[var(--paper-2)] p-4 flex gap-3">
            <div className="h-8 w-8 rounded-full bg-[var(--navy)] text-white flex items-center justify-center text-[12px] shrink-0">!</div>
            <p className="text-[13px] leading-[1.5] text-[var(--ink-2)]">
              <strong className="text-[var(--ink)]">Aviso de conformidade:</strong> Este material é educacional. Não garantimos faturamento, contratos ou aprovação automática. A dispensa de licitação existe e é legal, prevista no Art. 75 da Lei 14.133/2021, dentro do limite (atualmente até <strong>R$ 62.725,59</strong> para compras e outros serviços — valores atualizáveis por Decreto), e sempre exige processo formal, documentação e transparência no PNCP.
            </p>
          </div>

          <div className="mt-7 grid sm:grid-cols-3 gap-3">
            {[
              { k: "18 capítulos", v: "em 6 módulos" },
              { k: "5 bônus", v: "modelos práticos" },
              { k: "Base legal", v: "Lei 14.133/2021 + LC 123/06" },
            ].map((i) => (
              <div key={i.k} className="rounded-[14px] border border-[var(--line)] bg-white dark:bg-[var(--paper-2)] p-4">
                <div className="text-[13px] font-bold">{i.k}</div>
                <div className="text-[12px] text-[var(--ink-2)] mt-1">{i.v}</div>
              </div>
            ))}
          </div>

          {/* CTA 1 - HERO */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={HOTMART_URL} target="_blank" rel="noopener" className="inline-flex h-[56px] items-center justify-center rounded-full bg-[var(--navy)] px-8 text-[15px] font-semibold text-white hover:bg-[var(--navy-80)] transition shadow-[0_10px_30px_-12px_rgba(10,25,49,0.5)]">
              Quero Garantir Meu Acesso por R$ 97
            </a>
            <a href="#conteudo" className="inline-flex h-[56px] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] px-7 text-[14px] font-semibold hover:bg-[var(--paper-2)] transition">
              Ver conteúdo completo
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1.5"><span className="text-[var(--success)]">✔</span> R$ 97 à vista • Economia R$100</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1.5"><span className="text-[var(--success)]">✔</span> 12x de R$ 9,80</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1.5"><span className="text-[var(--success)]">✔</span> 7 dias garantia</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1.5 bg-[var(--paper-2)]">🔒 Checkout Hotmart</span>
          </div>
        </div>

        {/* Cover */}
        <div className="order-1 lg:order-2 lg:sticky lg:top-[88px]">
          <div className="relative mx-auto max-w-[420px]">
            <div className="absolute -inset-6 rounded-[32px] bg-[var(--paper-2)] -z-10" />
            <div className="absolute -top-3 right-0 z-10 flex flex-col items-end gap-2">
              <div className="rounded-full bg-[var(--gold)] text-[var(--navy)] text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 shadow">Edição 2026</div>
              <div className="rounded-full bg-[var(--navy)] text-white text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 shadow">De R$197 por R$97</div>
            </div>
            <div className="rounded-[22px] overflow-hidden border border-[var(--line)] bg-white shadow-[0_30px_80px_-30px_rgba(10,25,49,0.5)]">
              <img src={coverUrl} alt="Capa 3D e-book Como Vender do Zero para o Governo - livro azul marinho" className="w-full h-auto object-cover aspect-[3/4.2]" />
              <div className="p-4 bg-[var(--navy)] text-white flex items-center justify-between">
                <div className="text-[11px] uppercase tracking-widest opacity-80">E-book + 5 bônus</div>
                <div className="text-[12px] font-semibold">R$97 • 12x R$9,80</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-[72px_1fr] gap-3 items-center rounded-[14px] border border-[var(--line)] bg-white dark:bg-[var(--paper-2)] p-2.5">
              <div className="h-[72px] w-[72px] rounded-[10px] overflow-hidden border border-[var(--line)] bg-[var(--paper)]">
                <img src={coverUrl} alt="Mockup 3D livro azul marinho - capa e-book" className="h-full w-full object-cover" />
              </div>
              <div className="text-[11px] leading-[1.4]">
                <strong className="text-[12px]">Oferta única: R$97 • Economia R$100</strong><br />
                <span className="text-[var(--ink-2)]">De R$197 por apenas R$97 à vista ou 12x de R$9,80. Acesso imediato via Hotmart.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O que vai aprender */}
      <section id="aprender" className="bg-[var(--navy)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: `22px 22px` }} />
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-20 relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="inline-flex rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] tracking-[0.12em] uppercase">O que você vai aprender</div>
              <h2 className="mt-4 text-[clamp(28px,4vw,44px)] leading-[0.95] max-w-[620px]">Um método passo a passo, sem juridiquês desnecessário, para quem está começando.</h2>
            </div>
            <p className="max-w-[360px] text-[14px] leading-[1.6] text-white/70">Todo o conteúdo é orientado à prática, com exemplos de editais reais e explicação clara sobre quando é possível dispensar licitação e quando é obrigatório licitar.</p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Como o governo realmente compra: fluxo de empenho, liquidação e pagamento, e onde sua empresa se encaixa.",
              "Como se cadastrar corretamente no PNCP, Compras.gov.br, SICAF e no portal da sua prefeitura sem travar em documentos.",
              "Como encontrar oportunidades todos os dias no Contrata+Brasil, PNCP e Diário Oficial com filtros para MEI/ME/EPP.",
              "Como ler um edital em 15 minutos com checklist de habilitação, impedimentos e prazos — sem sustos.",
              "Quando a dispensa é legal (art. 75, I e II da Lei 14.133/2021) e como montar o processo formal com 3 orçamentos, ETP simplificado e justificativa.",
              "Como montar propostas que respeitam a LC 123/2006 (benefícios para MEI/ME/EPP) e evitam desclassificação.",
              "Como entregar, medir e receber: Nota Fiscal, ateste, retenções e o que fazer se o pagamento atrasar (com base legal).",
              "Como criar rotina mensal de vendas: planilha de acompanhamento, calendário de compras públicas e modelo de prospecção para secretarias.",
            ].map((t, i) => (
              <div key={i} className="rounded-[18px] bg-white/[0.06] border border-white/10 p-5 backdrop-blur">
                <div className="h-8 w-8 rounded-full bg-[var(--gold)] text-[var(--navy)] flex items-center justify-center font-bold text-[13px]">{i + 1}</div>
                <p className="mt-4 text-[13.5px] leading-[1.5] text-white/90">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para quem é / não é */}
      <section className="mx-auto max-w-[1180px] px-4 sm:px-6 py-12 sm:py-16 grid md:grid-cols-2 gap-6">
        <div className="rounded-[20px] border border-[var(--line)] bg-white dark:bg-[var(--paper-2)] p-6 sm:p-8">
          <h3 className="text-[22px]">Para quem é este guia</h3>
          <ul className="mt-5 space-y-3 text-[14px] leading-[1.5] text-[var(--ink-2)]">
            <li className="flex gap-3"><span className="mt-[2px] text-[var(--success)]">✔</span> MEI, ME e EPP que querem começar do zero, com CNPJ ativo e regularidade fiscal básica.</li>
            <li className="flex gap-3"><span className="mt-[2px] text-[var(--success)]">✔</span> Quem vende produtos de consumo, serviços gerais, manutenção, papelaria, limpeza, TI básico, alimentação e similares.</li>
            <li className="flex gap-3"><span className="mt-[2px] text-[var(--success)]">✔</span> Quem quer entender a lei e trabalhar com processo formal, documentação e transparência.</li>
            <li className="flex gap-3"><span className="mt-[2px] text-[var(--success)]">✔</span> Quem tem paciência para prospecção e quer construir receita recorrente, mês a mês.</li>
          </ul>
        </div>
        <div className="rounded-[20px] border border-[var(--line)] bg-[var(--paper-2)] p-6 sm:p-8">
          <h3 className="text-[22px]">Para quem não é</h3>
          <ul className="mt-5 space-y-3 text-[14px] leading-[1.5] text-[var(--ink-2)]">
            <li className="flex gap-3"><span className="mt-[2px]">✕</span> Quem busca promessa de renda rápida, garantida ou “burlar licitação” — isso não existe e não ensinamos.</li>
            <li className="flex gap-3"><span className="mt-[2px]">✕</span> Quem não quer emitir nota fiscal, manter certidões ou seguir ritos do órgão público.</li>
            <li className="flex gap-3"><span className="mt-[2px]">✕</span> Quem espera que o governo compre amanhã sem prospecção, cadastro e proposta formal.</li>
          </ul>
          <div className="mt-6 rounded-[12px] bg-[var(--navy)] text-white p-4 text-[12px] leading-[1.5]">Nosso compromisso: linguagem educacional, referências legais e modelos que você adapta à sua realidade — sem prometer resultado que depende de terceiros.</div>
        </div>
      </section>

      {/* CTA 2 - após benefícios */}
      <section className="bg-[var(--paper-2)] border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-[var(--navy)] text-white flex items-center justify-center font-bold text-[14px]">R$97</div>
            <div>
              <div className="font-bold text-[16px] leading-tight">Comece hoje por apenas R$97</div>
              <div className="text-[13px] text-[var(--ink-2)]">De R$197 por R$97 • Economia de R$100 • 12x de R$9,80 • 7 dias garantia</div>
            </div>
          </div>
          <a href={HOTMART_URL} target="_blank" rel="noopener" className="inline-flex h-[52px] px-8 rounded-full bg-[var(--navy)] text-white font-semibold text-[14px] hover:bg-[var(--navy-80)] transition shadow-[0_10px_30px_-12px_rgba(10,25,49,0.4)]">
            Comprar Agora por R$ 97 - Acesso Imediato
          </a>
        </div>
      </section>

      {/* Conteúdo 6 módulos */}
      <section id="conteudo" className="bg-[var(--paper-2)] border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-[760px]">
            <div className="inline-flex rounded-full border border-[var(--line)] bg-white dark:bg-[var(--paper)] px-3 py-1 text-[11px] tracking-[0.12em] uppercase">Conteúdo completo • 18 capítulos em 6 módulos</div>
            <h2 className="mt-4 text-[clamp(28px,4vw,44px)] leading-[0.95]">Do zero ao primeiro empenho — organizado para você não se perder.</h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[var(--ink-2)]">Cada módulo termina com checklist e modelo prático. Todos os exemplos citam fontes oficiais: PNCP, Compras.gov.br, Contrata+Brasil, Lei 14.133/2021 e LC 123/2006.</p>
          </div>

          <div className="mt-10 grid lg:grid-cols-3 gap-4">
            {[
              { m: "Módulo 1", t: "Fundamentos", caps: "Cap 1 a 3", desc: "Como o governo compra, ciclo orçamentário, diferença entre licitação, dispensa e inexigibilidade. Glossário sem juridiquês.", items: ["Estrutura da Lei 14.133/2021", "Quem compra e como decide", "Benefícios MEI/ME/EPP na LC 123/2006"] },
              { m: "Módulo 2", t: "Habilitação", caps: "Cap 4 a 6", desc: "Documentos que travam iniciantes: SICAF, certidões, atestados, cadastro no município. Passo a passo com prints.", items: ["Checklist de regularidade", "SICAF e Compras.gov.br", "Erros comuns que desclassificam"] },
              { m: "Módulo 3", t: "Garimpo de Oportunidades", caps: "Cap 7 a 9", desc: "Onde achar oportunidades todos os dias, como filtrar por valor, localidade e tipo de empresa.", items: ["PNCP na prática", "Contrata+Brasil + Diário Oficial", "Planilha de oportunidades"] },
              { m: "Módulo 4", t: "Dispensa Legal", caps: "Cap 10 a 12", desc: "Quando pode dispensar, dentro do limite legal atual (até R$ 62.725,59, atualizável), com processo formal obrigatório. Base: Art. 75, I e II.", items: ["Art. 75, I e II explicado", "3 orçamentos + ETP simplificado", "Modelos de justificativa e contrato"] },
              { m: "Módulo 5", t: "Licitações e Propostas", caps: "Cap 13 a 15", desc: "Leitura rápida de edital, pregão eletrônico, como precificar sem prejuízo e quando recorrer.", items: ["Anatomia do edital", "Proposta e lances", "Recursos e diligências"] },
              { m: "Módulo 6", t: "Pós-venda Gov", caps: "Cap 16 a 18", desc: "Entrega, fiscalização, recebimento, retenções e rotina mensal para vender sempre.", items: ["Empenho, liquidação e pagamento", "Retenções e NF", "Rotina de prospecção para secretarias"] },
            ].map((mod) => (
              <div key={mod.m} className="rounded-[18px] border border-[var(--line)] bg-white dark:bg-[var(--paper)] p-6 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.14em] uppercase font-bold text-[var(--gold-dark)]">{mod.m} • {mod.caps}</span>
                  <span className="h-6 w-6 rounded-full bg-[var(--navy)] text-white flex items-center justify-center text-[10px]">↗</span>
                </div>
                <h3 className="mt-3 text-[20px]">{mod.t}</h3>
                <p className="mt-2 text-[13px] leading-[1.5] text-[var(--ink-2)]">{mod.desc}</p>
                <ul className="mt-4 space-y-2 text-[12px]">
                  {mod.items.map((it) => (
                    <li key={it} className="flex gap-2"><span className="text-[var(--gold-dark)]">•</span><span>{it}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(28px,4vw,42px)] leading-[0.95] max-w-[560px]">5 bônus práticos para acelerar sua implementação</h2>
          <div className="text-[12px] px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--paper-2)]">Valor educacional — não são promessas de contratação</div>
        </div>
        <div className="mt-8 grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { n: "Bônus 1", t: "Pacote de Modelos de Dispensa", d: "Minutas de ETP simplificado, justificativa, mapa de preços e contrato dentro do limite legal. Editável em Word." },
            { n: "Bônus 2", t: "Checklist de Habilitação", d: "Lista de 27 itens para não ser desclassificado por falta de documento. Com prazos de validade." },
            { n: "Bônus 3", t: "Planilha Garimpo Diário", d: "Planilha para registrar oportunidades do PNCP e Contrata+Brasil com filtro por órgão e status." },
            { n: "Bônus 4", t: "Roteiro de Prospecção", d: "Modelo de e-mail e WhatsApp institucional para apresentar sua empresa a secretarias — sem spam, com base legal." },
            { n: "Bônus 5", t: "Calculadora de Preço Gov", d: "Calcule retenções, frete, impostos e margem para não vender no prejuízo. Explicação passo a passo." },
          ].map((b) => (
            <div key={b.n} className="rounded-[16px] border border-[var(--line)] bg-white dark:bg-[var(--paper-2)] p-5">
              <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--gold-dark)]">{b.n}</div>
              <div className="mt-2 font-semibold text-[14px] leading-[1.3]">{b.t}</div>
              <div className="mt-2 text-[12px] leading-[1.5] text-[var(--ink-2)]">{b.d}</div>
              <div className="mt-4 text-[11px] inline-flex rounded-full bg-[var(--navy)] text-white px-2.5 py-1">Incluído</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA 3 - após bônus */}
      <section className="bg-[var(--navy)] text-white border-y border-white/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <div className="inline-flex rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] tracking-[0.12em] uppercase">Oferta única • De R$197 por R$97</div>
            <h3 className="mt-3 text-[22px] sm:text-[26px] leading-[1.1]">E-book completo + 5 bônus por apenas R$97</h3>
            <p className="mt-2 text-[13px] text-white/70 leading-[1.5]">De R$197 por apenas R$97 à vista ou 12x de R$9,80 (exemplo com juros Hotmart). Economia de R$100. Acesso imediato após pagamento.</p>
          </div>
          <a href={HOTMART_URL} target="_blank" rel="noopener" className="inline-flex h-[56px] px-8 rounded-full bg-white text-[var(--navy)] font-bold text-[15px] hover:bg-[var(--paper-2)] transition shrink-0">
            Quero Garantir Meu Acesso por R$ 97
          </a>
        </div>
      </section>

      {/* PREÇO - CONFIGURAÇÃO FINAL SIMPLIFICADA */}
      <section id="preco" className="bg-[var(--navy)] text-white relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: `24px 24px` }} />
        <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[var(--gold)]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-20 relative">
          <div className="text-center max-w-[760px] mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-[11px] tracking-[0.12em] uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Oferta final simplificada • Preço cheio R$97
            </div>
            <h2 className="mt-5 text-[clamp(32px,4.5vw,52px)] leading-[0.9] font-bold">
              De <span className="line-through decoration-[var(--gold)]/60 decoration-2 opacity-60">R$ 197</span> por apenas <span className="text-[var(--gold)]">R$ 97</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-white/70 mx-auto">
              Preço cheio fixo de <strong className="text-white">R$ 97,00</strong> — economia de <strong className="text-[var(--gold)]">R$ 100</strong> sobre o valor original de R$197. Pague à vista ou parcele em até <strong className="text-white">12x de R$ 9,80</strong> (exemplo com juros da Hotmart).
            </p>
          </div>

          <div className="mt-10 max-w-[680px] mx-auto">
            <div className="relative rounded-[28px] bg-white text-[var(--navy)] p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] border border-[var(--line)] overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[4px] bg-[var(--gold)]" />
              
              <div className="flex flex-wrap gap-2">
                <div className="rounded-full bg-[var(--navy)] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5">PREÇO CHEIO FIXO</div>
                <div className="rounded-full bg-[var(--gold)] text-[var(--navy)] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5">ECONOMIA R$100</div>
              </div>

              <div className="mt-6">
                <div className="text-[11px] tracking-[0.12em] uppercase font-bold opacity-60">Oferta única e transparente</div>
                <div className="mt-2 flex items-baseline gap-3 flex-wrap">
                  <span className="text-[14px] line-through opacity-50">De R$ 197</span>
                  <span className="text-[52px] leading-[0.9] font-bold tracking-[-0.03em]">R$ 97</span>
                  <span className="text-[12px] leading-[1.2] opacity-60 pb-2">à vista<br/>no Hotmart</span>
                </div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-[var(--paper-2)] border border-[var(--line)] px-3 py-1.5 text-[12px]">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  <span>ou <strong>12x de R$ 9,80</strong> (exemplo com juros da Hotmart) • Acesso imediato</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                <div className="rounded-[12px] bg-[var(--paper-2)] border border-[var(--line)] p-3 text-center">
                  <div className="text-[10px] font-bold tracking-wide">À VISTA</div>
                  <div className="text-[13px] font-bold mt-1">R$ 97</div>
                  <div className="text-[11px] opacity-60">Economia R$100</div>
                </div>
                <div className="rounded-[12px] bg-[var(--navy)] text-white p-3 text-center">
                  <div className="text-[10px] font-bold tracking-wide">12x</div>
                  <div className="text-[13px] font-bold mt-1">R$ 9,80</div>
                  <div className="text-[11px] opacity-70">com juros Hotmart</div>
                </div>
                <div className="rounded-[12px] bg-[var(--gold)]/20 border border-[var(--gold)]/30 p-3 text-center">
                  <div className="text-[10px] font-bold tracking-wide text-[var(--gold-dark)]">GARANTIA</div>
                  <div className="text-[13px] font-bold mt-1">7 dias</div>
                  <div className="text-[11px] opacity-70">reembolso</div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 text-[12px]">
                <div className="flex gap-2"><span className="text-[var(--navy)]">✔</span><span><strong>E-book completo</strong> 18 capítulos em 6 módulos (PDF)</span></div>
                <div className="flex gap-2"><span className="text-[var(--navy)]">✔</span><span><strong>5 bônus práticos:</strong> modelos, checklists, planilhas e calculadora</span></div>
                <div className="flex gap-2"><span className="text-[var(--navy)]">✔</span><span><strong>Acesso imediato</strong> após confirmação • Atualizações edição 2026</span></div>
                <div className="flex gap-2"><span className="text-[var(--navy)]">✔</span><span><strong>7 dias garantia</strong> • Reembolso via Hotmart</span></div>
              </div>

              <div className="mt-7">
                <a href={HOTMART_URL} target="_blank" rel="noopener" className="flex h-[56px] w-full items-center justify-center rounded-full bg-[var(--navy)] text-white text-[15px] font-bold hover:bg-[var(--navy-80)] transition shadow-[0_12px_30px_-12px_rgba(10,25,49,0.7)]">
                  Comprar Agora por R$ 97 - Acesso Imediato
                </a>
                <div className="mt-3 text-center text-[11px] opacity-60">Checkout seguro Hotmart • De R$197 por R$97 • 12x de R$9,80 • Nota fiscal automática</div>
              </div>

              <div className="absolute -top-2 -right-2 sm:top-4 sm:right-4">
                <div className="h-[68px] w-[68px] rounded-full bg-[var(--navy)] text-white flex flex-col items-center justify-center shadow-[0_10px_30px_-10px_rgba(10,25,49,0.8)] rotate-[10deg] border-[3px] border-white">
                  <span className="text-[8px] font-bold tracking-widest uppercase leading-none">ECONOMIA</span>
                  <span className="text-[15px] font-bold leading-none mt-1">R$100</span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-[14px] bg-white/5 border border-white/10 p-4 flex gap-3 items-center text-[12px] text-white/70">
              <span className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">🔒</span>
              <span>Pagamento processado pela Hotmart. Valor exemplificativo 12x R$9,80 considera juros da plataforma. À vista R$97 com economia de R$100 sobre R$197.</span>
            </div>
          </div>
        </div>
      </section>

      {/* AFILIADOS 50% - SIMPLIFICADA */}
      <section id="afiliados" className="bg-[var(--paper-2)] border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-[640px]">
              <div className="inline-flex rounded-full bg-[var(--navy)] text-white px-3 py-1 text-[11px] tracking-[0.12em] uppercase font-bold">Programa de Afiliados</div>
              <h2 className="mt-4 text-[clamp(28px,4vw,44px)] leading-[0.95]">Seja Afiliado - 50% de Comissão</h2>
              <p className="mt-4 text-[14px] leading-[1.6] text-[var(--ink-2)]">
                Produto com alta demanda: governo lançou <strong>Contrata+Brasil</strong> para facilitar compras de MPEs + PNCP obrigatório por lei. Nicho B2B com ticket fixo de <strong>R$ 97</strong> e parcelamento em até 12x — público MEI/ME/EPP com dor clara e oferta simples.
              </p>
            </div>
            <div className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-[11px] font-semibold">Comissão 50% • Ticket R$97 • Materiais prontos</div>
          </div>

          <div className="mt-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
            <div className="rounded-[22px] border border-[var(--line)] bg-white dark:bg-[var(--paper)] p-6 sm:p-8">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="h-9 w-9 rounded-full bg-[var(--navy)] text-white flex items-center justify-center text-[13px] font-bold">50%</div>
                    <div>
                      <div className="text-[14px] font-bold">Comissão de 50%</div>
                      <div className="text-[12px] text-[var(--ink-2)] leading-[1.4]">Sobre valor líquido (após taxas Hotmart). Pagamento via Hotmart. Ticket fixo R$97 facilita conversão.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-9 w-9 rounded-full bg-[var(--paper-2)] border border-[var(--line)] flex items-center justify-center text-[13px]">📈</div>
                    <div>
                      <div className="text-[14px] font-bold">Alta demanda</div>
                      <div className="text-[12px] text-[var(--ink-2)] leading-[1.4]">Contrata+Brasil + PNCP em evidência. Oferta única R$97 com economia R$100 clara.</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-9 w-9 rounded-full bg-[var(--paper-2)] border border-[var(--line)] flex items-center justify-center text-[13px]">🎯</div>
                    <div>
                      <div className="text-[14px] font-bold">Conversão B2B</div>
                      <div className="text-[12px] text-[var(--ink-2)] leading-[1.4]">Público CNPJ, ticket baixo R$97 ou 12x R$9,80, decisão rápida e baixa objeção.</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[16px] bg-[var(--paper-2)] border border-[var(--line)] p-5">
                  <div className="text-[11px] font-bold tracking-[0.12em] uppercase">Materiais prontos</div>
                  <ul className="mt-4 space-y-3 text-[12px] leading-[1.5]">
                    <li className="flex gap-2"><span className="text-[var(--gold-dark)]">•</span><span><strong>Mockup 3D azul marinho</strong> — capa em alta</span></li>
                    <li className="flex gap-2"><span className="text-[var(--gold-dark)]">•</span><span><strong>Copy compliance</strong> — De R$197 por R$97, 12x R$9,80, sem promessa de renda</span></li>
                    <li className="flex gap-2"><span className="text-[var(--gold-dark)]">•</span><span><strong>Página de vendas</strong> — compliance total + fontes oficiais</span></li>
                  </ul>
                  <div className="mt-5 rounded-[10px] bg-white border border-[var(--line)] p-3 flex gap-3 items-center">
                    <img src={coverUrl} alt="Mockup 3D afiliados" className="h-12 w-12 rounded-[8px] border border-[var(--line)] object-cover" />
                    <div className="text-[11px] leading-[1.3]"><strong>Kit afiliado incluso</strong><br /><span className="text-[var(--ink-2)]">Mockups disponíveis após aprovação na Hotmart.</span></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[12px] bg-[var(--navy)] text-white p-4 text-[11px] leading-[1.5]">
                <strong>Transparência para afiliados:</strong> Comunique oferta única: De R$197 por apenas R$97 à vista ou 12x de R$9,80 (exemplo com juros Hotmart). Economia de R$100. Não prometa renda ou contratos garantidos. Base legal Art. 75 Lei 14.133/2021.
              </div>
            </div>

            <div className="rounded-[22px] bg-[var(--navy)] text-white p-6 sm:p-8 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[var(--gold)]/10 rounded-full blur-[40px]" />
              <div className="relative">
                <div className="text-[11px] tracking-[0.12em] uppercase font-bold text-[var(--gold)]">Cálculo de comissão 50%</div>
                <h3 className="mt-3 text-[24px] leading-[1.1]">Quanto você ganha</h3>
                <p className="mt-2 text-[13px] leading-[1.5] text-white/70">Valores líquidos estimados após taxas (aprox. 10%). Comissão 50% sobre líquido. Ticket único R$97.</p>

                <div className="mt-6 space-y-3">
                  <div className="rounded-[14px] bg-white text-[var(--navy)] p-5 flex justify-between items-center">
                    <div>
                      <div className="text-[11px] uppercase font-bold opacity-60">Venda R$ 97 fixo</div>
                      <div className="text-[12px] text-[var(--ink-2)]">De R$197 por R$97 • 12x R$9,80</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] opacity-60">Você ganha</div>
                      <div className="text-[20px] font-bold">~R$ 43,65</div>
                    </div>
                  </div>
                  <div className="rounded-[14px] bg-white/5 border border-white/10 p-4 text-[11px] leading-[1.5] text-white/70">
                    Exemplo: R$97 - 10% taxas = R$87,30 líquido → 50% = R$43,65 por venda. Valor ilustrativo — confirme taxas exatas na Hotmart.
                  </div>
                </div>

                <div className="mt-6 rounded-[12px] bg-white/5 border border-white/10 p-4 text-[11px] leading-[1.5] text-white/60">
                  <strong className="text-white">Como se afiliar:</strong> Solicite afiliação em {HOTMART_URL} na Hotmart. Após aprovação, receba link rastreável e mockups 3D para anúncios dentro das políticas da plataforma.
                </div>

                <a href={HOTMART_URL} target="_blank" rel="noopener" className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-white text-[var(--navy)] text-[14px] font-bold hover:bg-[var(--paper-2)] transition">
                  Ver página de pagamento Hotmart
                </a>
                <div className="mt-3 text-center text-[11px] text-white/50">Link direto: {HOTMART_URL}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Autor */}
      <section className="bg-[var(--navy)] text-white">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
          <div className="rounded-[20px] bg-white/5 border border-white/10 p-6">
            <div className="h-[88px] w-[88px] rounded-full bg-[var(--gold)] text-[var(--navy)] flex items-center justify-center text-[36px] font-bold">E</div>
            <h3 className="mt-6 text-[24px] leading-[1.1]">Autor — Especialista em Compras Públicas com foco educacional</h3>
            <p className="mt-3 text-[13px] leading-[1.6] text-white/70">Atuação com orientação para MEI, ME e EPP, com base em processos formais, leitura de editais e acompanhamento de contratações no PNCP e Compras.gov.br. Este e-book não é consultoria jurídica e não substitui advogado.</p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-[11px]">
              <div className="rounded-[10px] bg-white/5 border border-white/10 p-2.5 sm:p-3 text-center [overflow-wrap:anywhere]"><div className="font-bold text-[13px] sm:text-[14px]">+7 anos</div><div className="text-white/60 leading-tight mt-1">estudando licitações</div></div>
              <div className="rounded-[10px] bg-white/5 border border-white/10 p-2.5 sm:p-3 text-center [overflow-wrap:anywhere]"><div className="font-bold text-[11px] sm:text-[14px] leading-tight">MEI/ME/EPP</div><div className="text-white/60 leading-tight mt-1">foco do método</div></div>
              <div className="rounded-[10px] bg-white/5 border border-white/10 p-2.5 sm:p-3 text-center [overflow-wrap:anywhere]"><div className="font-bold text-[13px] sm:text-[14px]">Lei 14.133</div><div className="text-white/60 leading-tight mt-1">base legal</div></div>
            </div>
          </div>
          <div>
            <div className="inline-flex rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] tracking-[0.12em] uppercase">Metodologia transparente</div>
            <h2 className="mt-4 text-[clamp(28px,3.8vw,40px)] leading-[0.95]">Sem truques. Processo formal, documentação e constância.</h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[1.7] text-white/75">
              <p>“Quando comecei, também achei que era impossível competir. Entendi que o governo precisa comprar de tudo — de material de escritório a serviços de manutenção — e que existe um rito. Aprendi a ler editais, organizar certidões e conversar com secretarias de forma profissional.”</p>
              <p>“Este guia reúne o que eu gostaria de ter recebido no início: explicação direta da lei, modelos editáveis e rotina diária para não depender de sorte. Não prometo contrato, mas mostro o caminho correto, dentro da lei, para você participar.”</p>
            </div>
            <div className="mt-8 rounded-[14px] border border-white/10 bg-white/5 p-4 text-[12px] leading-[1.5] text-white/60">Importante: Resultados variam conforme seu segmento, cidade, regularidade fiscal e dedicação à prospecção. Nenhum material pode garantir contratação pública.</div>
          </div>
        </div>
      </section>

      {/* Garantia + Selos */}
      <section className="mx-auto max-w-[1180px] px-4 sm:px-6 py-12 sm:py-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <div className="rounded-[22px] border border-[var(--line)] bg-white dark:bg-[var(--paper-2)] p-7 sm:p-9 flex gap-6">
          <div className="hidden sm:flex h-16 w-16 rounded-full bg-[var(--paper-2)] border border-[var(--line)] items-center justify-center text-[20px] font-bold shrink-0">7d</div>
          <div>
            <h3 className="text-[22px]">Garantia de 7 dias — sem burocracia</h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[var(--ink-2)]">Se em até 7 dias você achar que o material não é para você, solicite reembolso pela Hotmart conforme política da plataforma. Acesso educacional, imediato e conforme art. 49 do CDC. Válido para compra à vista R$97 ou parcelada em até 12x.</p>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px]">
              <span className="rounded-full border border-[var(--line)] px-3 py-1.5 bg-[var(--paper)]">De R$197 por R$97</span>
              <span className="rounded-full border border-[var(--line)] px-3 py-1.5">12x de R$9,80</span>
              <span className="rounded-full bg-[var(--navy)] text-white px-3 py-1.5">Economia R$100</span>
            </div>
          </div>
        </div>
        <div className="rounded-[22px] border border-[var(--line)] bg-[var(--paper-2)] p-7">
          <div className="text-[11px] tracking-[0.14em] uppercase font-bold">Selos de confiança</div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              { t: "De R$197 por R$97", d: "Economia de R$100" },
              { t: "12x de R$9,80", d: "Exemplo juros Hotmart" },
              { t: "Checkout Hotmart", d: "Pagamento seguro" },
              { t: "Material atualizado 2026", d: "Base Lei 14.133/2021" },
            ].map((s) => (
              <div key={s.t} className="rounded-[14px] bg-white dark:bg-[var(--paper)] border border-[var(--line)] p-4">
                <div className="text-[13px] font-semibold">{s.t}</div>
                <div className="text-[11px] text-[var(--ink-2)] mt-1">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[var(--paper-2)] border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
          <div>
            <h2 className="text-[clamp(28px,4vw,42px)] leading-[0.95]">Dúvidas frequentes — respostas honestas</h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[var(--ink-2)]">Transparência é exigência de compliance para Hotmart, Kiwify e Meta Ads. Não escondemos limitações.</p>
            <div className="mt-6 rounded-[14px] border border-[var(--line)] bg-white dark:bg-[var(--paper)] p-4 text-[12px] leading-[1.5]">Todas as respostas citam base legal e não prometem contratação. Preço: De R$197 por R$97, 12x de R$9,80.</div>
          </div>
          <div className="space-y-3">
            {[
              {
                q: "Qual o preço final? Tem taxa escondida?",
                a: "Preço cheio fixo de R$97. De R$197 por apenas R$97 à vista, ou 12x de R$9,80 (exemplo com juros da Hotmart). Economia de R$100 sobre o valor original. Sem taxas escondidas — o que você vê é o que você paga no checkout da Hotmart."
              },
              {
                q: "Preciso ter experiência para vender para prefeitura?",
                a: "Não. O e-book foi feito para quem está começando do zero. Você vai aprender a se cadastrar, encontrar oportunidades e montar processo formal. Experiência ajuda, mas o método começa do básico, com foco em MEI/ME/EPP."
              },
              {
                q: "O que significa 'dispensa de licitação' de forma legal?",
                a: "A Lei 14.133/2021, art. 75, incisos I e II, permite que a Administração deixe de licitar em compras de pequeno valor, dentro do limite legal (atualmente até R$ 62.725,59 para compras e outros serviços, valor atualizável por Decreto). Isso não é 'burlar' a lei: exige processo formal, com justificativa, pesquisa de preços (geralmente 3 orçamentos), ETP simplificado quando exigido, contrato e publicação no PNCP."
              },
              {
                q: "Esse e-book garante que vou vender?",
                a: "Não. Nenhum material sério pode garantir contratação pública, pois depende de fatores externos: órgão, edital, concorrência, preço e habilitação. O que entregamos é método educacional, modelos e rotina para você participar corretamente e aumentar suas chances de forma legal."
              },
              {
                q: "Como funciona o parcelamento em 12x?",
                a: "Você pode pagar à vista por R$97 ou parcelar em até 12x de R$9,80 (valor exemplificativo com juros da Hotmart). O parcelamento é processado pela Hotmart. Exemplo: 12x de R$9,80 totaliza cerca de R$117,60 com juros da plataforma. À vista R$97 com economia máxima."
              },
              {
                q: "MEI pode vender para o governo?",
                a: "Sim, desde que o objeto seja compatível com o CNAE e o MEI mantenha regularidade fiscal. A LC 123/2006 garante tratamento favorecido para MEI, ME e EPP em licitações. Explicamos como comprovar enquadramento e quais cuidados tomar."
              },
              {
                q: "Como funciona para afiliados? Quanto ganho?",
                a: "Afiliados ganham 50% de comissão sobre valor líquido. Com ticket fixo R$97, ganho estimado ~R$43,65 por venda (após taxas). Produto tem alta demanda por conta do Contrata+Brasil + PNCP, oferta simples De R$197 por R$97 com economia R$100."
              },
              {
                q: "É consultoria jurídica?",
                a: "Não é consultoria jurídica, é material educacional. Não substitui advogado, contador ou consultor licitatório. Sempre confira valores atualizados de limites de dispensa e consulte fontes oficiais como PNCP e Compras.gov.br."
              },
            ].map((faq, i) => (
              <div key={i} className="rounded-[16px] border border-[var(--line)] bg-white dark:bg-[var(--paper)] overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-5 py-4 flex items-center justify-between gap-4">
                  <span className="text-[14px] font-semibold leading-[1.3]">{faq.q}</span>
                  <span className={`h-7 w-7 rounded-full border border-[var(--line)] flex items-center justify-center text-[14px] transition ${openFaq === i ? "bg-[var(--navy)] text-white" : ""}`}>{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="px-5 pb-5 text-[13px] leading-[1.6] text-[var(--ink-2)]">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout FINAL - CTA 4 */}
      <section id="checkout" className="mx-auto max-w-[1180px] px-4 sm:px-6 py-14 sm:py-20">
        <div className="rounded-[28px] bg-[var(--navy)] text-white overflow-hidden grid lg:grid-cols-[1.1fr_0.9fr] border border-white/10">
          <div className="p-8 sm:p-10">
            <div className="inline-flex rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] tracking-[0.12em] uppercase">Oferta final • De R$197 por R$97 • Economia R$100</div>
            <h2 className="mt-5 text-[clamp(28px,4vw,44px)] leading-[0.9]">Garanta hoje por apenas R$97 — preço cheio fixo</h2>
            <ul className="mt-6 space-y-2 text-[13px] text-white/80">
              <li className="flex gap-2"><span className="text-[var(--gold)]">✔</span> E-book completo: 18 capítulos em 6 módulos (PDF) + capa 3D</li>
              <li className="flex gap-2"><span className="text-[var(--gold)]">✔</span> 5 bônus práticos: modelos, checklists, planilhas e calculadora</li>
              <li className="flex gap-2"><span className="text-[var(--gold)]">✔</span> Acesso imediato + atualizações da edição 2026</li>
              <li className="flex gap-2"><span className="text-[var(--gold)]">✔</span> De R$197 por R$97 • Economia R$100 • 12x de R$9,80</li>
            </ul>
            
            <div className="mt-8 rounded-[20px] bg-white text-[var(--navy)] p-5 sm:p-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="text-[11px] tracking-[0.12em] uppercase font-bold opacity-60">Oferta única • De R$197 por R$97</div>
                <div className="flex gap-2">
                  <span className="rounded-full bg-[var(--navy)] text-white px-2.5 py-1 text-[10px] font-bold">ECONOMIA R$100</span>
                  <span className="rounded-full bg-[var(--gold)]/20 border border-[var(--gold)]/30 text-[var(--gold-dark)] px-2.5 py-1 text-[10px] font-bold">12x R$9,80</span>
                </div>
              </div>
              
              <div className="mt-5 rounded-[16px] border border-[var(--line)] bg-[var(--paper-2)] p-5">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-[11px] font-bold opacity-60 uppercase line-through">De R$ 197</div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-[36px] font-bold leading-none">R$ 97</span>
                      <span className="text-[12px] opacity-60">à vista</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-bold opacity-60 uppercase">ou 12x de</div>
                    <div className="text-[18px] font-bold">R$ 9,80*</div>
                    <div className="text-[10px] opacity-60">*exemplo c/ juros Hotmart</div>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <a href={HOTMART_URL} target="_blank" rel="noopener" className="flex h-[56px] w-full items-center justify-center rounded-full bg-[var(--navy)] text-white text-[15px] font-bold hover:bg-[var(--navy-80)] transition shadow-[0_10px_30px_-12px_rgba(10,25,49,0.6)]">
                  Comprar Agora por R$ 97 - Acesso Imediato
                </a>
              </div>

              <div className="mt-4 rounded-[10px] bg-[var(--paper-2)] border border-[var(--line)] p-3 text-[11px] leading-[1.5]">
                <strong>Preço cheio fixo R$97:</strong> De R$197 por apenas R$97 à vista com economia de R$100, ou 12x de R$9,80 (exemplo com juros da Hotmart). Checkout seguro via Hotmart.
              </div>

              <div className="mt-3 text-[11px] text-center opacity-60">Link direto: {HOTMART_URL}</div>
            </div>
          </div>
          <div className="bg-[var(--paper-2)] text-[var(--ink)] p-8 sm:p-10">
            <div className="rounded-[16px] border border-[var(--line)] bg-white dark:bg-[var(--paper)] p-5">
              <img src={coverUrl} alt="Capa 3D mockup Como Vender do Zero para o Governo - livro azul marinho" className="w-full rounded-[12px] border border-[var(--line)] aspect-[3/4.2] object-cover" />
              <div className="mt-4">
                <div className="text-[13px] font-bold">Como Vender do Zero para o Governo</div>
                <div className="text-[12px] text-[var(--ink-2)]">O Guia Prático Para Vender Todos os Meses Para Prefeituras</div>
                <div className="mt-3 flex gap-2 flex-wrap">
                  <span className="text-[11px] rounded-full bg-[var(--navy)] text-white px-2.5 py-1 font-bold">De R$197 por R$97</span>
                  <span className="text-[11px] rounded-full border border-[var(--line)] px-2.5 py-1">12x R$9,80</span>
                  <span className="text-[11px] rounded-full bg-[var(--gold)] text-[var(--navy)] px-2.5 py-1 font-bold">Economia R$100</span>
                </div>
              </div>
            </div>
            <div className="mt-5 rounded-[14px] border border-[var(--line)] bg-white dark:bg-[var(--paper)] p-4 text-[11px] leading-[1.5] text-[var(--ink-2)]">
              <strong className="text-[var(--ink)]">Transparência:</strong> Preço cheio fixo R$97. De R$197 por R$97 com economia de R$100. 12x de R$9,80 é exemplo com juros da Hotmart (total ~R$117,60). Finalidade educacional, sem promessa de renda.
            </div>
            <a href={HOTMART_URL} target="_blank" rel="noopener" className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-[var(--navy)] text-white text-[14px] font-bold hover:bg-[var(--navy-80)] transition">
              Quero Garantir Meu Acesso por R$ 97
            </a>
          </div>
        </div>
      </section>

      {/* Aviso legal */}
      <section className="bg-white dark:bg-[var(--paper)] border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-12">
          <h3 className="text-[18px] font-bold">Aviso Legal, Transparência e Fontes Oficiais</h3>
          <div className="mt-6 grid lg:grid-cols-2 gap-8 text-[12px] leading-[1.7] text-[var(--ink-2)]">
            <div className="space-y-4">
              <p><strong className="text-[var(--ink)]">Preço cheio fixo R$97:</strong> Oferta única e simplificada: De R$197 por apenas R$97 à vista, com economia de R$100. Parcelamento em até 12x de R$9,80 (valor exemplificativo com juros da Hotmart, total aproximado R$117,60 com juros). Sem taxas escondidas — valor final apresentado no checkout da Hotmart.</p>
              <p><strong className="text-[var(--ink)]">Finalidade educacional:</strong> Este e-book e seus bônus têm caráter exclusivamente educacional e informativo. Não constituem consultoria jurídica, contábil ou promessa de resultado. A contratação pública depende de fatores alheios ao produtor, como: existência de demanda do órgão, orçamento disponível, regularidade fiscal do fornecedor, preço, concorrência e análise do agente público.</p>
              <p><strong className="text-[var(--ink)]">Sem garantia de renda:</strong> Não prometemos faturamento, lucro, renda fixa ou “venda garantida”. Evitamos expressões como “ganhe X por mês”, “governo vai te pagar amanhã” ou “última vaga”. Qualquer resultado mencionado em exemplos é ilustrativo e não representa garantia.</p>
            </div>
            <div className="space-y-4">
              <p><strong className="text-[var(--ink)]">Dispensa de licitação explicada corretamente:</strong> A dispensa é hipótese legal prevista no art. 75 da Lei 14.133/2021. Para compras e outros serviços, o inciso II prevê limite atualmente de até R$ 62.725,59 (valor de referência atualizado pelo Decreto 11.871/2023 e atualizável por decreto — confira o valor vigente no PNCP). Mesmo dispensável, o processo exige: Documento de Formalização de Demanda, ETP quando couber, pesquisa de preços, razão da escolha, comprovação de regularidade e publicação no PNCP. Não ensinamos nem incentivamos fracionamento ilegal ou burla à licitação.</p>
              <p><strong className="text-[var(--ink)]">Afiliados:</strong> Comissão de 50% sobre valor líquido. Ticket fixo R$97 → ganho estimado ~R$43,65 (líquido após taxas). Pagamento via Hotmart conforme regras. Produto com alta demanda (Contrata+Brasil + PNCP), nicho B2B com materiais prontos.</p>
              <p><strong className="text-[var(--ink)]">Fontes oficiais:</strong> PNCP pncp.gov.br, Compras.gov.br, Contrata+Brasil, Lei 14.133/2021, LC 123/2006. Compliance Hotmart, Kiwify, Meta Ads.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--navy)] text-white/70 border-t border-white/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-12 grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-[10px] bg-white text-[var(--navy)] flex items-center justify-center font-bold">G</div>
              <div className="text-white font-bold tracking-wide">Como Vender do Zero para o Governo</div>
            </div>
            <p className="mt-4 text-[12px] leading-[1.6] max-w-[420px]">Material educacional para MEI, ME e EPP que desejam aprender o processo formal de vendas para prefeituras e órgãos públicos, com base na Lei 14.133/2021 e LC 123/2006. Não somos órgão público e não temos vínculo com governo. Oferta única: De R$197 por R$97 • 12x R$9,80.</p>
            <div className="mt-6 flex flex-wrap gap-2 text-[11px]">
              <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1">CNPJ: 00.000.000/0001-00 — Razão Social Placeholder</span>
              <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1">contato@seudominio.com.br</span>
            </div>
          </div>
          <div>
            <div className="text-white text-[12px] font-bold tracking-[0.12em] uppercase">Legal</div>
            <ul className="mt-4 space-y-2 text-[12px]">
              <li><a href="#" className="hover:text-white underline-offset-4 hover:underline">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white underline-offset-4 hover:underline">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white underline-offset-4 hover:underline">Política de Reembolso (7 dias via Hotmart)</a></li>
              <li><a href="#" className="hover:text-white underline-offset-4 hover:underline">Aviso Legal Completo</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white text-[12px] font-bold tracking-[0.12em] uppercase">Checkout</div>
            <ul className="mt-4 space-y-2 text-[12px]">
              <li>Suporte por e-mail em até 24h úteis</li>
              <li>Acesso via Hotmart após confirmação</li>
              <li className="pt-2">
                <a href={HOTMART_URL} target="_blank" rel="noopener" className="inline-flex rounded-full bg-white text-[var(--navy)] px-4 py-2 text-[12px] font-bold hover:bg-[var(--paper-2)] transition">Comprar Agora por R$ 97 - Acesso Imediato</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between gap-3 text-[11px]">
            <span>© {new Date().getFullYear()} GovVendas Educacional. Todos os direitos reservados. De R$197 por R$97.</span>
            <span>12x de R$9,80 (exemplo c/ juros Hotmart) • Economia R$100 • Consulte PNCP.</span>
          </div>
        </div>
      </footer>

      {/* Floating CTA mobile */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-xl p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <div className="text-[11px] leading-[1.2]"><div className="font-bold">De R$197 por R$97</div><div className="text-[var(--ink-2)] text-[10px]">12x R$9,80 • Economia R$100</div></div>
          <a href={HOTMART_URL} target="_blank" rel="noopener" className="h-10 px-4 rounded-full bg-[var(--navy)] text-white text-[12px] font-bold flex items-center">Garantir por R$97</a>
        </div>
      </div>
    </div>
  );
}
