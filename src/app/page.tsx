"use client";

import React from "react";
import Image from "next/image";
import { 
  FaInstagram, 
  FaUser, 
  FaChartLine, 
  FaFileAlt 
} from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";

export default function LinksPage() {
  const links = [
    { title: "Quem sou eu", url: "https://drive.google.com/file/d/1PMzfTWQBq30OLUq79dWTxTk_9kY59zgg/view?usp=sharing", icon: <FaUser /> },
    { title: "Minhas ações", url: "#", icon: <FaChartLine /> },
    { title: "Acompanhe no Instagram", url: "#", icon: <FaInstagram /> },
    { title: "Transparência do mandato", url: "https://www.portalcr2.com.br/detalhes-parlamentar/cm-belem-patricia-queiroz", icon: <FaFileAlt /> },
  ];

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 py-12 overflow-hidden text-white">

      {/* FUNDO */}
      <div className="absolute inset-0">
        <img
          src="/bg-brasil.jpg"
          alt="Brasil background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      {/* CARD */}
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

        {/* SUBTÍTULO MELHORADO */}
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
          {links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group flex items-center justify-between w-full p-4 rounded-xl border
                bg-white/10 border-white/10 backdrop-blur-md
                hover:bg-white/20 hover:border-white/20
                hover:scale-[1.02]
                hover:shadow-[0_0_20px_rgba(255,215,0,0.2)]
                transition-all duration-300
              "
            >
              {/* ÍCONE */}
              <div className="text-white/80 text-lg group-hover:text-yellow-300 transition-all duration-300">
                {link.icon}
              </div>

              {/* TEXTO */}
              <span className="flex-1 text-center text-sm font-medium tracking-tight">
                {link.title}
              </span>

              {/* SETA */}
              <div className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-white/60">
                <FiChevronRight size={18} />
              </div>
            </a>
          ))}
        </div>

        {/* BOTÃO FINAL DESTACADO */}
        <button className="
          mt-10 px-8 py-3 rounded-full 
          border border-green-400/40 
          bg-green-500/20 
          text-white text-sm font-medium tracking-wide 
          hover:bg-green-500/30 hover:scale-105 
          transition-all
        ">
          📲 ENVIE SUA DEMANDA
        </button>

        {/* FOOTER */}
        <p className="text-[10px] text-white/40 tracking-widest mt-6 uppercase">
          © 2026 Creative Lab
        </p>
      </div>
    </main>
  );
}