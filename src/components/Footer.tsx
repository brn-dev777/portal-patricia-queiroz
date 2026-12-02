import React from "react";
import Link from "next/link";
import {
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaFileAlt,
  FaInstagram,
} from "react-icons/fa";

// Centralizado aqui: altere uma única vez e atualiza o rodapé e o formulário /demanda
export const EMAIL_GABINETE = "gabinetepatriciaqueiroz@gmail.com";

export default function Footer() {
  return (
    <footer className="mt-auto bg-black/60 backdrop-blur-xl border-t border-white/10 text-white">
      <div className="h-[2px] w-full bg-gradient-to-r from-green-500/70 via-yellow-400/70 to-blue-600/70" />

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {/* Coluna 1: Canal / WhatsApp */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-green-500/15 border border-green-400/30 flex items-center justify-center text-green-400 text-xl mb-3">
              <FaWhatsapp />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-1">
              Fale com o Mandato
            </h3>
            {/* Substitua o link abaixo pelo WhatsApp oficial do gabinete quando desejar */}
            <a
              href="https://www.portalcr2.com.br/detalhes-parlamentar/cm-belem-patricia-queiroz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-yellow-300 hover:underline"
            >
              Canal de Atendimento
            </a>
            <p className="text-xs text-white/60 mt-1">
              Atendimento à população
            </p>
            <div className="flex gap-1.5 mt-3">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
            </div>
          </div>

          {/* Coluna 2: Endereço Gabinete */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300 text-xl mb-3">
              <FaMapMarkerAlt />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-1">
              Câmara Municipal de Belém
            </h3>
            <p className="text-xs text-white/75 leading-relaxed max-w-[220px]">
              Gabinete Vereadora Patricia Queiroz
              <br />
              3ª Vice-Presidente • Tv. Curuzu, nº 1755
              <br />
              Bairro do Marco • CEP 66093-802
            </p>
            <div className="flex gap-1.5 mt-3">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
            </div>
          </div>

          {/* Coluna 3: E-mail Oficial */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400/15 border border-yellow-400/30 flex items-center justify-center text-yellow-300 text-xl mb-3">
              <FaEnvelope />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-1">
              E-mail do Gabinete
            </h3>
            <a
              href={`mailto:${EMAIL_GABINETE}`}
              className="text-sm font-semibold text-yellow-300 hover:underline break-all"
            >
              {EMAIL_GABINETE}
            </a>
            <p className="text-xs text-white/60 mt-1">Belém – Pará</p>
            <div className="flex gap-1.5 mt-3">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
            </div>
          </div>

          {/* Coluna 4: Demandas e Redes */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white text-xl mb-3">
              <FaFileAlt />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-1">
              Participe do Mandato
            </h3>
            <Link
              href="/demanda"
              className="text-sm font-semibold text-green-300 hover:underline"
            >
              Enviar sua Demanda
            </Link>
            {/* Atualize o href abaixo com o link do Instagram oficial */}
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-xs text-white/65 hover:text-yellow-300 mt-1.5 transition-colors"
            >
              <FaInstagram />
              Acompanhe no Instagram
            </a>
            <div className="flex gap-1.5 mt-3">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
            </div>
          </div>
        </div>

        {/* Linha final de créditos */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/45 tracking-wider uppercase text-center">
          <span>Patricia Queiroz • Gente como a gente, sempre presente</span>
          <span>© 2026 Brayan Oliveira</span>
        </div>
      </div>
    </footer>
  );
}