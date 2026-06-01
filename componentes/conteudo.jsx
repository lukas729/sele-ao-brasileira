'use client';

import { useEffect, useState } from 'react';

const players = [
  {
    name: 'Gabriel Magalhães',
    age: 28,
    team: 'Arsenal FC',
    position: 'Zagueiro',
    image: 'https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2026/05/gabriel-magalhaes-selecao-brasileira-e1778529634189.jpg?w=1200&h=630&crop=1',
  },
  {
    name: 'Neymar',
    age: 34,
    team: 'Santos FC',
    position: 'Atacante',
    image: 'https://tse3.mm.bing.net/th/id/OIP.mqgBkKyIYSI3agYURF08AgHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Endrick',
    age: 19,
    team: 'Real Madrid FC',
    position: 'Atacante',
    image: 'https://tse1.mm.bing.net/th/id/OIP.I5ucVgh_P8h34pxGIXwM7QHaEi?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Gabriel Martinelli',
    age: 24,
    team: 'Arsenal FC',
    position: 'Atacante',
    image: 'https://wallpapers.com/images/featured-full/gabriel-martinelli-9zgi3dw5jesg5j5w.jpg',
  },
  {
    name: 'Léo Pereira',
    age: 30,
    team: 'Flamengo FC',
    position: 'Zagueiro',
    image: 'https://tse1.mm.bing.net/th/id/OIP.wwZImNADJy63-rDCYqaHwAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Lucas Paquetá',
    age: 28,
    team: 'Flamengo FC',
    position: 'Meia',
    image: 'https://tse2.mm.bing.net/th/id/OIP.6PWGpjyxBiPNNwynNCNZ7QHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Alisson Becker',
    age: 33,
    team: 'Liverpool FC',
    position: 'Goleiro',
    image: 'https://tse4.mm.bing.net/th/id/OIP.5Am-g0brNTp7bE8kIL25zgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Luiz Henrique',
    age: 25,
    team: 'Zenit',
    position: 'Atacante',
    image: 'https://tse3.mm.bing.net/th/id/OIP.f76QdtFSv1SOV44RfeFREwHaE-?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Carlos Casemiro',
    age: 34,
    team: 'Manchester United',
    position: 'Meia',
    image: 'https://tse1.mm.bing.net/th/id/OIP.-1Ud6314FdUusNq6Rj28kgHaEc?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Raphinha',
    age: 29,
    team: 'Barcelona FC',
    position: 'Atacante',
    image: 'https://tse3.mm.bing.net/th/id/OIP.vRrhP7Kyb5dGSwaGxWwGGwHaFu?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
];

export default function Conteudo() {
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const timers = players.map((_, index) =>
      window.setTimeout(() => {
        setVisibleCards((prev) => [...prev, index]);
      }, index * 60)
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {players.map((player, index) => (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-2xl bg-green-500 border-2 border-blue-500
            p-6 shadow-lg transition-all duration-300 transform hover:shadow-2xl hover:scale-105 cursor-pointer ${
              visibleCards.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionDelay: `${index * 60}ms`,
            }}
          >
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(139,90,0,.1)_25%,rgba(139,90,0,.1)_50%,transparent_50%,transparent_75%,rgba(139,90,0,.1)_75%,rgba(139,90,0,.1))]" />
            </div>

            <div className="relative z-10">
              <div className="mb-6 overflow-hidden rounded-xl bg-gradient from-amber-100 to-amber-50 border-2 border-amber-400 shadow-md">
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-black text-black line-clamp-2">{player.name}</h2>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-black">Idade:</span>
                    <span className="text-black font-semibold">{player.age} anos</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-black">Time:</span>
                    <span className="text-black font-semibold text-right text-xs">{player.team}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-black">Posição:</span>
                    <span className="text-black font-semibold">{player.position}</span>
                  </div>
                </div>

                <div className="pt-3 border-t-2 border-black">
                  <span className="inline-block bg-blue-400 text-black px-3 py-1 rounded-full text-xs font-bold">
                    {player.position}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
    