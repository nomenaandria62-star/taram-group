import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineCalendar } from "react-icons/hi";
import { HiArrowDown } from "react-icons/hi";

export default function Test() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 px-6">
      <section className="max-w-4xl text-center">
        {/* Bulle */}
        <span className="inline-flex items-center gap-2 mb-6 rounded-full bg-white px-4 py-2 text-sm font-medium text-black shadow-sm">
            <img
                src="/logo.png"
                alt="Icône création site"
                className="w-7 h-7"
            />
            CRÉER UN SITE WEB <span className="underline">VRAIMENT</span>  UNIQUE
        </span>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
          Votre <span className="text-emerald-400">site</span> doit <span className="text-emerald-400">donner envie</span> de 
          <span className="text-emerald-400"> rester</span>,
          pas de  <span className="text-emerald-400 line-through decoration-black">revenir</span> en 
          <br className="hidden md:block" />
          <span className="text-emerald-400 line-through decoration-black"> arrière</span>.
           
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-slate-300 mb-10">
          Design moderne, SEO solide, Suivi complet : 
          <br/>
          on construit un site qui
          retient vos visiteurs et vous apporte des résultats.
        </p>

    {/* Buttons */}
    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
    {/* Bloc Prendre RDV + image */}
    <div className="flex flex-col items-center gap-2">
        <Link
        href="/contact"
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-black font-semibold hover:bg-emerald-500 transition"
        >
        <HiOutlineCalendar className="text-lg" />
        Prendre RDV
        </Link>

        {/* Image seulement visible sur sm et plus */}
        <Image
        src="/unpetitclick.png"
        alt="un petit click"
        width={140}
        height={140}
        className="rounded-xl shadow-md -translate-x-[35%] -translate-y-[35%] hidden sm:block"
        />
    </div>

    {/* Bouton Découvrir nos projets */}
    <Link
        href="/projets"
        className="group inline-flex items-center gap-2 rounded-xl border border-emerald-400 px-6 py-3 text-emerald-400 font-semibold transition hover:bg-emerald-400 hover:text-black self-auto sm:self-start"
    >
        Découvrir nos projets
        <HiArrowDown className="text-base transition-transform group-hover:translate-y-1" />
    </Link>
    </div>

      </section>
    </main>
  );
}
