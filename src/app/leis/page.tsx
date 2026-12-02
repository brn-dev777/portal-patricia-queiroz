"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaArrowLeft,
  FaSearch,
  FaTimes,
  FaExternalLinkAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaAward,
  FaFileSignature,
} from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { PROPOSICOES, Proposicao, TipoProposicao } from "@/data/leis";
import Footer from "@/components/Footer";

const ITEMS_PER_PAGE = 6;

type FiltroTipo = "Todas" | TipoProposicao;

function getBadgeStyle(tipo: TipoProposicao) {
  switch (tipo) {
    case "Lei Sancionada":
      return {
        classes: "bg-green-500/20 text-green-300 border-green-400/35",
        icon: <FaCheckCircle className="text-xs" />,
      };
    case "Projeto de Lei":
      return {
        classes: "bg-yellow-400/20 text-yellow-300 border-yellow-400/35",
        icon: <FaFileSignature className="text-xs" />,
      };
    case "Decreto Legislativo":
      return {
        classes: "bg-blue-500/25 text-blue-300 border-blue-400/35",
        icon: <FaAward className="text-xs" />,
      };
  }
}

export default function LeisEPropostasPage() {
  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState<FiltroTipo>("Todas");
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [selecionada, setSelecionada] = useState<Proposicao | null>(null);

  const contadores = useMemo(() => {
    return {
      total: PROPOSICOES.length,
      leis: PROPOSICOES.filter((p) => p.tipo === "Lei Sancionada").length,
      pls: PROPOSICOES.filter((p) => p.tipo === "Projeto de Lei").length,
      decretos: PROPOSICOES.filter((p) => p.tipo === "Decreto Legislativo")
        .length,
    };
  }, []);

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return PROPOSICOES.filter((item) => {
      const bateTipo = filtroTipo === "Todas" || item.tipo === filtroTipo;
      if (!bateTipo) return false;
      if (!termo) return true;
      return (
        item.numero.toLowerCase().includes(termo) ||
        item.titulo.toLowerCase().includes(termo) ||
        item.ementa.toLowerCase().includes(termo) ||
        item.categoria.toLowerCase().includes(termo) ||
        String(item.ano).includes(termo)
      );
    });
  }, [busca, filtroTipo]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(filtradas.length / ITEMS_PER_PAGE)
  );

  const paginaSegura = Math.min(paginaAtual, totalPaginas);

  const itensDaPagina = useMemo(() => {
    const inicio = (paginaSegura - 1) * ITEMS_PER_PAGE;
    return filtradas.slice(inicio, inicio + ITEMS_PER_PAGE);
  }, [filtradas, paginaSegura]);

  const handleTrocarFiltro = (novoFiltro: FiltroTipo) => {
    setFiltroTipo(novoFiltro);
    setPaginaAtual(1);
  };

  const handleTrocarBusca = (valor: string) => {
    setBusca(valor);
    setPaginaAtual(1);
  };

  const handleIrParaPagina = (pagina: number) => {
    setPaginaAtual(pagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelecionada(null);
    };
    if (selecionada) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selecionada]);

  const filtros: { label: string; valor: FiltroTipo; count: number }[] = [
    { label: "Todas", valor: "Todas", count: contadores.total },
    { label: "Leis Sancionadas", valor: "Lei Sancionada", count: contadores.leis },
    { label: "Projetos de Lei", valor: "Projeto de Lei", count: contadores.pls },
    {
      label: "Decretos",
      valor: "Decreto Legislativo",
      count: contadores.decretos,
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col text-white">
      {/* FUNDO FIXO */}
      <div className="fixed inset-0 -z-20">
        <img
          src="/bg-brasil.jpg"
          alt="Fundo Brasil"
          className="w-full h-full object-cover"
        />
      </div>

      {/* OVERLAY ESCURO + DEGRADÊ SUTIL */}
      <div className="fixed inset-0 -z-10 bg-black/72 backdrop-blur-[3px]" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-green-950/30 via-transparent to-blue-950/40 pointer-events-none" />

      {/* BARRA SUPERIOR FIXA */}
      <header className="sticky top-0 z-30 bg-black/55 backdrop-blur-xl border-b border-white/10">
        <div className="h-[3px] w-full bg-gradient-to-r from-green-500 via-yellow-400 to-blue-600" />

        <div className="max-w-5xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-[2px] rounded-full bg-gradient-to-tr from-green-500 via-yellow-400 to-blue-600">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-black">
                <Image
                  src="/bg-perfil.png"
                  alt="Patricia Queiroz"
                  width={40}
                  height={40}
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="leading-tight">
              <p className="text-sm sm:text-base font-bold tracking-tight group-hover:text-yellow-300 transition-colors">
                Patricia Queiroz
              </p>
              <p className="text-[11px] text-yellow-300/85 tracking-wider uppercase">
                Vereadora • Belém/PA
              </p>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white/10 border border-white/15 hover:bg-white/20 hover:border-yellow-400/40 hover:text-yellow-300 transition-all duration-300"
          >
            <FaArrowLeft className="text-xs" />
            <span>Voltar aos links</span>
          </Link>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-5 py-10 sm:py-14">
        {/* CABEÇALHO DA PÁGINA */}
        <section className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-yellow-300/90 mb-2">
                Atuação Legislativa • Câmara Municipal de Belém
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Leis e Propostas
              </h1>
              <p className="text-sm sm:text-base text-white/70 mt-2 max-w-xl">
                Acompanhe as leis sancionadas, decretos legislativos e projetos
                de lei apresentados em defesa das famílias, mulheres, educação e
                cidadania em Belém.
              </p>
            </div>

            {/* MINI CONTADORES DE IMPACTO */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-green-400/25 rounded-2xl px-4 py-3 text-center">
                <p className="text-xl sm:text-2xl font-extrabold text-green-300">
                  {contadores.leis}
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/70 uppercase tracking-wider mt-0.5">
                  Leis
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-yellow-400/25 rounded-2xl px-4 py-3 text-center">
                <p className="text-xl sm:text-2xl font-extrabold text-yellow-300">
                  {contadores.pls}
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/70 uppercase tracking-wider mt-0.5">
                  Projetos
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-blue-400/25 rounded-2xl px-4 py-3 text-center">
                <p className="text-xl sm:text-2xl font-extrabold text-blue-300">
                  {contadores.decretos}
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/70 uppercase tracking-wider mt-0.5">
                  Decreto
                </p>
              </div>
            </div>
          </div>

          {/* BARRA DE BUSCA + FILTROS */}
          <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex flex-col gap-4 shadow-[0_10px_35px_rgba(0,0,0,0.35)]">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 text-sm" />
              <input
                type="text"
                value={busca}
                onChange={(e) => handleTrocarBusca(e.target.value)}
                placeholder="Pesquisar por número, tema ou palavra-chave (ex: família, mulher, 10.343)..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-black/35 border border-white/10 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-yellow-400/60 focus:ring-2 focus:ring-yellow-400/15 transition-all"
              />
              {busca && (
                <button
                  type="button"
                  onClick={() => handleTrocarBusca("")}
                  aria-label="Limpar busca"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {filtros.map((f) => {
                const ativo = filtroTipo === f.valor;
                return (
                  <button
                    key={f.valor}
                    type="button"
                    onClick={() => handleTrocarFiltro(f.valor)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                      ativo
                        ? "bg-yellow-400/20 border-yellow-400/60 text-yellow-300 shadow-[0_0_15px_rgba(250,204,21,0.2)]"
                        : "bg-white/5 border-white/10 text-white/70 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {f.label}{" "}
                    <span className="opacity-70 ml-1">({f.count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* GRADE DE CARDS EM 2 COLUNAS */}
        {itensDaPagina.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-12 text-center">
            <p className="text-lg font-semibold text-white/90">
              Nenhuma proposição encontrada
            </p>
            <p className="text-sm text-white/60 mt-1">
              Tente buscar por outro termo ou limpar os filtros selecionados.
            </p>
            <button
              type="button"
              onClick={() => {
                handleTrocarBusca("");
                handleTrocarFiltro("Todas");
              }}
              className="mt-5 px-5 py-2 rounded-full text-xs font-medium bg-green-500/25 border border-green-400/40 hover:bg-green-500/35 transition-all cursor-pointer"
            >
              Mostrar todas as proposições
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {itensDaPagina.map((item) => {
              const badge = getBadgeStyle(item.tipo);
              return (
                <article
                  key={item.id}
                  onClick={() => setSelecionada(item)}
                  className="group relative flex flex-col h-full bg-white/10 backdrop-blur-xl border border-white/12 rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:bg-white/[0.14] hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(0,0,0,0.55)] transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${badge.classes}`}
                    >
                      {badge.icon}
                      {item.tipo}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[11px] text-white/60">
                      <FaCalendarAlt className="text-[10px] text-yellow-300/75" />
                      {item.data}
                    </span>
                  </div>

                  <h2 className="text-2xl font-extrabold tracking-tight text-white group-hover:text-yellow-300 transition-colors">
                    {item.numero}
                  </h2>

                  <p className="text-sm font-semibold text-yellow-300/90 mt-1 mb-3">
                    {item.titulo}
                  </p>

                  <p className="text-sm text-white/80 leading-relaxed line-clamp-3 mb-6">
                    {item.ementa}
                  </p>

                  <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-white/55 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                      {item.categoria}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-300 group-hover:translate-x-1 transition-transform">
                      Ver detalhes
                      <FiChevronRight size={15} />
                    </span>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* PAGINAÇÃO CIRCULAR */}
        {totalPaginas > 1 && (
          <nav
            aria-label="Paginação"
            className="mt-12 mb-6 flex items-center justify-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => handleIrParaPagina(Math.max(1, paginaSegura - 1))}
              disabled={paginaSegura === 1}
              aria-label="Página anterior"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/15 text-white/80 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <FiChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map(
              (num) => {
                const ativa = num === paginaSegura;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleIrParaPagina(num)}
                    className={`w-11 h-11 rounded-full text-sm font-bold flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      ativa
                        ? "bg-gradient-to-tr from-green-500 via-yellow-400 to-blue-600 text-black scale-110 shadow-[0_0_22px_rgba(250,204,21,0.4)]"
                        : "bg-white/10 border border-white/15 text-white/80 hover:bg-white/20 hover:border-white/30"
                    }`}
                  >
                    {num}
                  </button>
                );
              }
            )}

            <button
              type="button"
              onClick={() =>
                handleIrParaPagina(Math.min(totalPaginas, paginaSegura + 1))
              }
              disabled={paginaSegura === totalPaginas}
              aria-label="Próxima página"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/15 text-white/80 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <FiChevronRight size={18} />
            </button>
          </nav>
        )}
      </main>

      {/* RODAPÉ PADRONIZADO */}
      <Footer />

      {/* MODAL DE DETALHES DA LEI / PROPOSTA */}
      {selecionada && (
        <div
          onClick={() => setSelecionada(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0b1220]/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.75)]"
          >
            <button
              type="button"
              onClick={() => setSelecionada(null)}
              aria-label="Fechar detalhes"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white/75 hover:bg-white/20 hover:text-white transition-all cursor-pointer"
            >
              <FaTimes />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10 mb-4">
              {(() => {
                const badge = getBadgeStyle(selecionada.tipo);
                return (
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badge.classes}`}
                  >
                    {badge.icon}
                    {selecionada.tipo}
                  </span>
                );
              })()}
              <span className="text-xs text-white/60 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                {selecionada.categoria}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {selecionada.numero}
            </h2>
            <p className="text-base font-semibold text-yellow-300 mt-1">
              {selecionada.titulo}
            </p>
            <p className="text-xs text-white/55 mt-1">
              Data: {selecionada.data} • {selecionada.publicacao}
            </p>

            <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-yellow-300/80 mb-1.5">
                Ementa
              </p>
              <p className="text-sm text-white/90 leading-relaxed">
                {selecionada.ementa}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-white/55 mb-3">
                Texto Principal
              </p>
              <div className="space-y-3">
                {selecionada.artigos.map((artigo, index) => (
                  <p
                    key={index}
                    className="text-sm text-white/80 leading-relaxed pl-3.5 border-l-2 border-green-400/40"
                  >
                    {artigo}
                  </p>
                ))}
              </div>
            </div>

            {selecionada.justificativa && (
              <div className="mt-6 p-4 rounded-2xl bg-yellow-400/10 border border-yellow-400/25">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-yellow-300 mb-1.5">
                  Justificativa
                </p>
                <p className="text-sm text-white/85 leading-relaxed">
                  {selecionada.justificativa}
                </p>
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              {selecionada.linkOficial ? (
                <a
                  href={selecionada.linkOficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-green-500/25 border border-green-400/45 text-white hover:bg-green-500/35 hover:scale-[1.02] transition-all"
                >
                  <span>Consultar publicação oficial</span>
                  <FaExternalLinkAlt className="text-xs" />
                </a>
              ) : (
                <span className="text-xs text-white/50">
                  Documento oficial • Câmara Municipal de Belém
                </span>
              )}

              <button
                type="button"
                onClick={() => setSelecionada(null)}
                className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-white/10 border border-white/15 hover:bg-white/20 transition-all cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}