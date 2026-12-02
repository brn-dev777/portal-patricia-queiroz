"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import Footer, { EMAIL_GABINETE } from "@/components/Footer";

function formatarTelefone(valor: string) {
  const numeros = valor.replace(/\D/g, "").slice(0, 11);
  if (numeros.length === 0) return "";
  if (numeros.length <= 2) return `(${numeros}`;
  if (numeros.length <= 6)
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  if (numeros.length <= 10)
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

export default function EnvieSuaDemandaPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const gerarLinkMailto = () => {
    const assunto = encodeURIComponent(
      `Nova demanda pelo site - ${nome || "Cidadão"}`
    );
    const corpo = encodeURIComponent(
      `Nome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone}\n\nMensagem:\n${mensagem}`
    );
    return `mailto:${EMAIL_GABINETE}?subject=${assunto}&body=${corpo}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErro(null);
    setEnviando(true);

    try {
      const resposta = await fetch(
        `https://formsubmit.co/ajax/${EMAIL_GABINETE}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Nome: nome,
            Email: email,
            Telefone: telefone,
            Mensagem: mensagem,
            _subject: `Nova demanda no site - ${nome}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!resposta.ok) {
        throw new Error("Falha ao enviar");
      }

      setEnviado(true);
    } catch {
      setErro(
        "Não foi possível concluir o envio automático agora. Você pode tentar novamente ou enviar diretamente pelo seu aplicativo de e-mail."
      );
    } finally {
      setEnviando(false);
    }
  };

  const handleNovaMensagem = () => {
    setNome("");
    setEmail("");
    setTelefone("");
    setMensagem("");
    setErro(null);
    setEnviado(false);
  };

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
      <div className="fixed inset-0 -z-10 bg-black/68 backdrop-blur-[3px]" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-green-950/30 via-transparent to-blue-950/40 pointer-events-none" />

      {/* BARRA SUPERIOR FIXA */}
      <header className="sticky top-0 z-30 bg-black/55 backdrop-blur-xl border-b border-white/10">
        <div className="h-[3px] w-full bg-gradient-to-r from-green-500 via-yellow-400 to-blue-600" />

        <div className="max-w-4xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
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
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 py-10 sm:py-14 flex items-center justify-center">
        <div className="w-full bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-7 sm:p-11 shadow-[0_15px_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-yellow-400 to-blue-600" />

          {enviado ? (
            /* TELA DE CONFIRMAÇÃO */
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-400/40 flex items-center justify-center text-green-300 text-3xl mb-5 shadow-[0_0_25px_rgba(34,197,94,0.3)]">
                <FaCheckCircle />
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Demanda enviada!
              </h1>

              <p className="text-sm sm:text-base text-white/75 mt-3 max-w-md leading-relaxed">
                Obrigado,{" "}
                <span className="text-yellow-300 font-semibold">{nome}</span>.
                Sua mensagem foi encaminhada para o gabinete da Vereadora
                Patricia Queiroz e nossa equipe retornará em breve.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleNovaMensagem}
                  className="px-6 py-3 rounded-xl text-sm font-semibold bg-white/10 border border-white/15 hover:bg-white/20 transition-all cursor-pointer"
                >
                  Enviar outra demanda
                </button>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-green-500/80 to-blue-600/80 border border-white/20 hover:brightness-110 transition-all"
                >
                  <FaArrowLeft className="text-xs" />
                  <span>Voltar ao início</span>
                </Link>
              </div>
            </div>
          ) : (
            /* FORMULÁRIO */
            <>
              <div className="mb-8">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-yellow-300/90 mb-2">
                  Gabinete Participativo
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Fale com a <br className="hidden sm:block" />
                  Vereadora
                </h1>
                <p className="text-sm text-white/70 mt-2.5 leading-relaxed">
                  Envie sua demanda, sugestão ou pedido diretamente para a nossa
                  equipe em Belém.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="nome"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75 mb-2"
                  >
                    Nome
                  </label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Digite seu nome completo"
                    className="w-full px-4 py-3.5 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400/70 focus:ring-2 focus:ring-yellow-400/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75 mb-2"
                  >
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seuemail@exemplo.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400/70 focus:ring-2 focus:ring-yellow-400/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="telefone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75 mb-2"
                  >
                    Telefone / WhatsApp
                  </label>
                  <input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    required
                    value={telefone}
                    onChange={(e) =>
                      setTelefone(formatarTelefone(e.target.value))
                    }
                    placeholder="(91) 99999-9999"
                    className="w-full px-4 py-3.5 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400/70 focus:ring-2 focus:ring-yellow-400/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mensagem"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75 mb-2"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={5}
                    required
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                    placeholder="Descreva sua demanda, bairro ou sugestão..."
                    className="w-full px-4 py-3.5 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400/70 focus:ring-2 focus:ring-yellow-400/15 transition-all resize-y min-h-[130px]"
                  />
                </div>

                {erro && (
                  <div className="p-4 rounded-xl bg-red-500/15 border border-red-400/35 text-xs sm:text-sm text-red-200 flex flex-col gap-2">
                    <div className="flex items-start gap-2">
                      <FaExclamationCircle className="mt-0.5 shrink-0 text-red-300" />
                      <span>{erro}</span>
                    </div>
                    <a
                      href={gerarLinkMailto()}
                      className="self-start underline font-semibold text-yellow-300 hover:text-yellow-200"
                    >
                      Abrir no meu aplicativo de e-mail →
                    </a>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-[11px] text-white/50">
                    Envio direto para{" "}
                    <span className="text-white/75">{EMAIL_GABINETE}</span>
                  </p>

                  <button
                    type="submit"
                    disabled={enviando}
                    className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 via-blue-500 to-green-500 border border-white/20 shadow-[0_8px_25px_rgba(37,99,235,0.4)] hover:brightness-110 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(250,204,21,0.25)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
                  >
                    <span>{enviando ? "Enviando..." : "Enviar"}</span>
                    {!enviando && (
                      <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>

      {/* RODAPÉ PADRONIZADO */}
      <Footer />
    </div>
  );
}