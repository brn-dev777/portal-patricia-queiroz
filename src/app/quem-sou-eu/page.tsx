"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaArrowLeft,
  FaHeart,
  FaUsers,
  FaHandsHelping,
  FaLandmark,
  FaQuoteLeft,
  FaChartLine,
  FaFileAlt,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaAward,
} from "react-icons/fa";
import Footer from "@/components/Footer";

const MARCOS = [
  {
    ano: "2020",
    titulo: "Candidatura à Vice-Prefeitura de Belém",
    descricao:
      "Início de maior visibilidade na vida pública ao concorrer como vice-prefeita de Belém, compondo a chapa de José Priante pelo MDB — experiência que fortaleceu o compromisso com as necessidades da cidade.",
    cor: "border-blue-400/35 text-blue-300 bg-blue-500/15",
  },
  {
    ano: "2024",
    titulo: "Eleita Vereadora com 8.330 votos",
    descricao:
      "Conquistou 8.330 votos pelo Progressistas (PP) em sua primeira candidatura ao Legislativo Municipal, consolidando uma campanha construída junto às famílias de Belém.",
    cor: "border-yellow-400/35 text-yellow-300 bg-yellow-400/15",
  },
  {
    ano: "2025–2028",
    titulo: "3ª Vice-Presidente da Câmara Municipal",
    descricao:
      "Desde janeiro de 2025, integra a Mesa Diretora da Câmara Municipal de Belém, atuando com responsabilidade, sensibilidade e compromisso na legislatura 2025–2028.",
    cor: "border-green-400/35 text-green-300 bg-green-500/15",
  },
];

const PILARES = [
  {
    titulo: "Fé Cristã",
    descricao:
      "Serva de Jesus, pauta suas escolhas, valores e missão de servir nos princípios cristãos.",
    icone: <FaHeart />,
    estilo: "bg-yellow-400/15 border-yellow-400/30 text-yellow-300",
  },
  {
    titulo: "Família",
    descricao:
      "Esposa e mãe, defende políticas públicas que protejam, fortaleçam e valorizem as famílias.",
    icone: <FaUsers />,
    estilo: "bg-green-500/15 border-green-400/30 text-green-300",
  },
  {
    titulo: "Compromisso Social",
    descricao:
      "Atuação voltada ao bem-estar coletivo, ao cuidado com o próximo e a uma sociedade mais justa.",
    icone: <FaHandsHelping />,
    estilo: "bg-blue-500/15 border-blue-400/30 text-blue-300",
  },
  {
    titulo: "Dedicação a Belém",
    descricao:
      "Trabalho constante pela qualidade de vida e pelo desenvolvimento de uma Belém mais acolhedora.",
    icone: <FaLandmark />,
    estilo: "bg-white/10 border-white/25 text-white",
  },
];

export default function QuemSouEuPage() {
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
      <main className="flex-1 w-full max-w-5xl mx-auto px-5 py-10 sm:py-14 space-y-10">
        {/* BLOCO 1: HERO / APRESENTAÇÃO COM FOTO */}
        <section className="relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-7 sm:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.55)]">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-yellow-400 to-blue-600" />

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* FOTO EM DESTAQUE */}
            <div className="shrink-0 flex flex-col items-center">
              <div className="p-[4px] rounded-full bg-gradient-to-tr from-green-500 via-yellow-400 to-blue-600 shadow-[0_0_35px_rgba(250,204,21,0.2)]">
                <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-black">
                  <Image
                    src="/bg-perfil.png"
                    alt="Patrícia Queiroz"
                    width={208}
                    height={208}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-green-500/20 border border-green-400/35 text-green-300">
                <FaAward className="text-xs" />
                Progressistas (PP)
              </span>
            </div>

            {/* TEXTO DE APRESENTAÇÃO */}
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-yellow-300/90 mb-2">
                Quem Sou Eu • Biografia
              </span>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Patricia Queiroz
              </h1>

              <p className="text-sm sm:text-base text-yellow-300/90 font-medium mt-1.5">
                Patrícia Luila Queiroz Capra • Serva de Jesus
              </p>

              {/* METADADOS RÁPIDOS */}
              <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-xs text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <FaCalendarAlt className="text-yellow-300/80" />
                  29 de julho de 1981
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaMapMarkerAlt className="text-blue-300" />
                  Natural de Rio Branco/AC • Reside em Belém/PA
                </span>
              </div>

              {/* MINI CARDS DE DESTAQUE */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-black/30 border border-green-400/25 rounded-2xl px-4 py-3 text-center md:text-left">
                  <p className="text-xl font-extrabold text-green-300">8.330</p>
                  <p className="text-[11px] text-white/65 uppercase tracking-wider">
                    Votos em 2024
                  </p>
                </div>
                <div className="bg-black/30 border border-yellow-400/25 rounded-2xl px-4 py-3 text-center md:text-left">
                  <p className="text-xl font-extrabold text-yellow-300">
                    3ª Vice
                  </p>
                  <p className="text-[11px] text-white/65 uppercase tracking-wider">
                    Mesa Diretora CMB
                  </p>
                </div>
                <div className="bg-black/30 border border-blue-400/25 rounded-2xl px-4 py-3 text-center md:text-left">
                  <p className="text-xl font-extrabold text-blue-300">
                    2025–2028
                  </p>
                  <p className="text-[11px] text-white/65 uppercase tracking-wider">
                    Legislatura Atual
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 2: MINHA TRAJETÓRIA (TEXTO COMPLETO) */}
        <section className="bg-white/10 backdrop-blur-xl border border-white/12 rounded-3xl p-7 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-7 rounded-full bg-gradient-to-b from-green-400 via-yellow-400 to-blue-500" />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Minha Trajetória
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-white/85 leading-relaxed">
            <p>
              Meu nome é <strong className="text-white">Patrícia Luila Queiroz Capra</strong>,
              sou conhecida publicamente como <strong className="text-yellow-300">Patrícia Queiroz</strong>.
              Nasci em 29 de julho de 1981, em Rio Branco, no Acre, e atualmente
              resido em Belém, no Pará, cidade onde construí minha história
              pessoal, familiar e profissional. Sou esposa, mãe e uma mulher
              cuja trajetória é marcada pela fé cristã, pelo compromisso social
              e pela dedicação ao próximo.
            </p>

            <p>
              Em 2024, fui eleita vereadora de Belém pelo partido{" "}
              <strong className="text-white">Progressistas (PP)</strong>,
              conquistando <strong className="text-green-300">8.330 votos</strong>{" "}
              em minha primeira candidatura ao Legislativo Municipal. Desde
              janeiro de 2025, integro a Mesa Diretora da Câmara Municipal de
              Belém, exercendo a função de{" "}
              <strong className="text-white">3ª vice-presidente</strong> durante
              a legislatura 2025–2028.
            </p>

            <p>
              Minha atuação pública é pautada pelo engajamento em causas
              sociais, pela defesa dos valores cristãos e pela busca constante
              de melhorias para a qualidade de vida da população. Apresento-me
              em minhas redes sociais como{" "}
              <strong className="text-yellow-300">serva de Jesus</strong>, pois
              acredito que a fé é um dos principais fundamentos que orientam
              minhas escolhas, meus valores e minha missão de servir.
            </p>

            <p>
              Minha caminhada na política começou a ganhar maior visibilidade em
              2020, quando concorri ao cargo de vice-prefeita de Belém, compondo
              a chapa de José Priante, pelo MDB. Essa experiência fortaleceu meu
              compromisso com a vida pública e ampliou minha dedicação às
              necessidades da nossa cidade.
            </p>

            <p>
              Hoje, sigo desempenhando meu papel na política com
              responsabilidade, sensibilidade e compromisso com a população de
              Belém. Acredito na importância de construir políticas públicas que
              promovam o bem-estar coletivo, valorizem as famílias e contribuam
              para uma sociedade mais justa e acolhedora.
            </p>
          </div>

          {/* CITAÇÃO DE ENCERRAMENTO */}
          <blockquote className="mt-8 p-5 sm:p-6 rounded-2xl bg-black/30 border border-yellow-400/25 flex items-start gap-4">
            <FaQuoteLeft className="text-yellow-300/70 text-xl shrink-0 mt-1" />
            <p className="text-sm sm:text-base text-white/90 italic leading-relaxed">
              &ldquo;Minha trajetória é construída sobre pilares que considero
              essenciais: fé, família, compromisso social e dedicação ao povo de
              Belém. É com esses princípios que sigo trabalhando e buscando
              fazer a diferença na vida das pessoas.&rdquo;
            </p>
          </blockquote>
        </section>

        {/* BLOCO 3: LINHA DO TEMPO NA VIDA PÚBLICA */}
        <section>
          <div className="mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-yellow-300/90">
              Caminhada Política
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Marcos da Vida Pública
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MARCOS.map((marco) => (
              <div
                key={marco.ano}
                className="flex flex-col h-full bg-white/10 backdrop-blur-xl border border-white/12 rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:border-yellow-400/35 hover:-translate-y-1 transition-all duration-300"
              >
                <span
                  className={`self-start px-3 py-1 rounded-full text-xs font-bold border mb-4 ${marco.cor}`}
                >
                  {marco.ano}
                </span>
                <h3 className="text-lg font-bold tracking-tight text-white mb-2">
                  {marco.titulo}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {marco.descricao}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BLOCO 4: OS 4 PILARES */}
        <section>
          <div className="mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-yellow-300/90">
              Valores e Propósito
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Pilares do Nosso Mandato
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILARES.map((pilar) => (
              <div
                key={pilar.titulo}
                className="flex flex-col items-center text-center bg-white/10 backdrop-blur-xl border border-white/12 rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:bg-white/[0.14] transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-xl mb-4 ${pilar.estilo}`}
                >
                  {pilar.icone}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {pilar.titulo}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  {pilar.descricao}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BLOCO 5: CHAMADA PARA AS OUTRAS TELAS */}
        <section className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_12px_35px_rgba(0,0,0,0.45)]">
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Acompanhe e participe do mandato
            </h2>
            <p className="text-sm text-white/70 mt-1">
              Conheça as leis aprovadas em Belém ou envie sua demanda direto
              para o nosso gabinete.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/leis"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 border border-white/20 hover:bg-white/20 hover:border-yellow-400/50 hover:text-yellow-300 transition-all"
            >
              <FaChartLine />
              <span>Leis e Propostas</span>
            </Link>

            <Link
              href="/demanda"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-green-500/85 to-blue-600/85 border border-white/20 hover:brightness-110 hover:scale-[1.02] transition-all"
            >
              <FaFileAlt />
              <span>Envie sua demanda</span>
            </Link>
          </div>
        </section>
      </main>

      {/* RODAPÉ PADRONIZADO */}
      <Footer />
    </div>
  );
}