'use client';
 
import { useEffect, useState } from 'react';
import Header from '../componentes/header';
import Conteudo from '../componentes/conteudo';
 
export default function Home() {
  
  return (
    <>
      
      <main className="min-h-screen bg-yellow-100 py-8 px-4 md:py-12 md:px-6 text-yellow-500">
        {/* Hero Banner Section */}
        
        <Header />
        <Conteudo/>
      
      <footer className="max-w-6xl mx-auto mt-16 pt-8 border-t border-black text-center">
        <p className="text-black text-sm font-semibold">
          Copa do Mundo 2026 • Seleção Brasileira
        </p>
        <p className="text-black text-xs mt-2">
          Convocados para a maior competição de futebol do mundo
        </p>
        <p className="text-black text-xs mt-2">
          Lukas Gabriel • 2026
          Senac - TI - 2026
        </p>
      </footer>
    </main>
    </>
  );
}