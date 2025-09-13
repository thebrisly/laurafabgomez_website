"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [hoveredTheme, setHoveredTheme] = useState(null);

  const themes = [
    { name: "Sport", icon: "🏃" },
    { name: "Finances", icon: "💰" },
    { name: "Voyages", icon: "✈️" },
    { name: "Tech", icon: "💻" },
    { name: "Healthy Habits", icon: "🌱" },
    { name: "Créations", icon: "🎨" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Éléments décoratifs en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-slate-300/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-16">
      

        {/* Titre avec animation typographique */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-light text-slate-800 leading-tight tracking-tight">
            Chaque projet a une histoire.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-light max-w-2xl leading-relaxed">
            Explore les miennes pour créer les tiennes.
          </p>
        </div>


        {/* Photo de profil avec effet moderne */}
        <div className="mb-12 relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-400 to-slate-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
          <div className="relative w-32 h-32 rounded-2xl overflow-hidden border border-slate-200/50 backdrop-blur-sm bg-white/80 shadow-2xl transform group-hover:scale-105 transition-transform duration-300">
            <Image
              src="/moi.jpg"
              alt="Photo de profil"
              width={128}
              height={128}
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Thématiques avec design moderne */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl w-full">
          {themes.map((theme, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setHoveredTheme(index)}
              onMouseLeave={() => setHoveredTheme(null)}
            >
              <div className={`
                relative p-6 md:p-8 
                bg-white/70 backdrop-blur-md 
                border border-slate-200/50 
                rounded-2xl 
                shadow-lg hover:shadow-2xl 
                cursor-pointer 
                transition-all duration-300 
                hover:-translate-y-2 
                ${hoveredTheme === index ? 'bg-white/90' : ''}
              `}>
                {/* Effet de lueur au hover */}
                <div className={`
                  absolute inset-0 
                  bg-gradient-to-r from-slate-300/20 to-slate-400/20 
                  rounded-2xl 
                  opacity-0 group-hover:opacity-100 
                  transition-opacity duration-300
                `}></div>
                
                <div className="relative z-10 text-center">
                  <div className="text-2xl mb-3 transform group-hover:scale-110 transition-transform duration-200">
                    {theme.icon}
                  </div>
                  <h3 className="text-slate-800 font-medium text-lg tracking-wide">
                    {theme.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA subtil en bas */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 text-slate-500 text-sm">
            <div className="w-8 h-px bg-slate-300"></div>
            <span className="font-light tracking-widest uppercase">Découvrir</span>
            <div className="w-8 h-px bg-slate-300"></div>
          </div>
        </div>

      </div>
    </div>
  );
}