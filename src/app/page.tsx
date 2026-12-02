"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  FaUser,
  FaChartLine,
  FaFileAlt,
} from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import Footer from "@/components/Footer";

interface LinkItem {
  title: string;
  url: string;
  icon: React.ReactNode;
  internal?: boolean;
}

export default function LinksPage() {
  const links: LinkItem[] = [
    {
      title: "Quem sou eu",
      url: "/quem-sou-eu",
      icon: <FaUser />,
      internal: true,
    },
    {
      title: "Leis e Propostas",
      url: "/leis",
      icon: <FaChartLine />,
      internal: true,
    },
    {
      title: "Acompanhe no Instagram",
      url: "https://www.instagram.com/patriciaqueiroz/",
      icon: <FaInstagram />,
    },
    {
      title: "Envie sua demanda",
      url: "/demanda",
      icon: <FaFileAlt />,
      internal: true,
    },
  ];

  const cardClasses = `
    group flex items-center justify-between w-full p-4 rounded-xl border
    bg-white/10 border-white/10 backdrop-blur-md
    hover:bg-white/20 hover:border-white/20
    hover:scale-[1.02]
    hover:shadow-[0_0_20px_rgba(255,215,0,0.2)]
    transition-all duration-300
  `;

  return (
    <div className="relative min-h-screen flex flex-col text-white">
      {/* FUNDO FIXO */}
      <div className="fixed inset-0 -z-20">
        <img
          src="/bg-brasil.jpg"
          alt="Brasil background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* OVERLAY */}
      <div className="fixed inset-0 -z-10 bg-black/60 backdrop-blur-[2px]" />

      {/* CONTEÚDO CENTRALIZADO */}
      <main className="flex-1 flex items-center justify-center px-6 py-14">
        <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex flex-col items-center">
          {/* FOTO PERFIL */}
          <div className="relative p-[3px] mb-6 rounded-full bg-gradient-to-tr from-green-500 via-yellow-400 to-blue-600">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-black">
              <Image
                src="/bg-perfil.png"
                alt="Foto de perfil"
                width={112}
                height={112}
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* NOME */}
          <h1 className="text-2xl font-bold mb-1 tracking-tight">
            Patricia Queiroz
          </h1>

          {/* SUBTÍTULO */}
          <p className="text-yellow-300/90 text-xs tracking-[0.2em] mb-4 text-center">
            Gente como a gente, sempre presente
          </p>

          {/* PROVA SOCIAL */}
          <div className="flex gap-4 text-xs text-white/70 mb-8">
            <span>✔ 8.330 votos</span>
            <span>✔ Projetos ativos</span>
            <span>✔ Mandato presente</span>
          </div>

          {/* LINKS */}
          <div className="w-full space-y-3">
            {links.map((link, i) => {
              const content = (
                <>
                  <div className="text-white/80 text-lg group-hover:text-yellow-300 transition-all duration-300">
                    {link.icon}
                  </div>
                  <span className="flex-1 text-center text-sm font-medium tracking-tight">
                    {link.title}
                  </span>
                  <div className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-white/60">
                    <FiChevronRight size={18} />
                  </div>
                </>
              );

              if (link.internal) {
                return (
                  <Link key={i} href={link.url} className={cardClasses}>
                    {content}
                  </Link>
                );
              }

              return (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  {content}
                </a>
              );
            })}
          </div>

          {/* BOTÃO FINAL DESTACADO */}
          <button className="mt-10 px-8 py-3 rounded-full border border-green-400/40 bg-green-500/20 text-white text-sm font-medium tracking-wide hover:bg-green-500/30 hover:scale-105 transition-all cursor-pointer">
            PARTICIPE DO NOSSO <br /> CANAL DE COMUNICAÇÃO
          </button>
        </div>
      </main>

      {/* RODAPÉ PADRONIZADO */}
      <Footer />
    </div>
  );
}