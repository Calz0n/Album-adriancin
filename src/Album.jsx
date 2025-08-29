import React, { useState } from "react";
import { items } from "./items";

export default function Album() {
  const [index, setIndex] = useState(0);

  const prevItem = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const nextItem = () => setIndex((i) => (i + 1) % items.length);
  const current = items[index] ?? null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-[#0b1020] text-[#e6ecff]">
      <header className="w-full max-w-3xl text-center py-8">
        <h1 className="text-3xl font-bold">La vida de Adriancin</h1>
        <p className="text-[#b8c0e0] mt-2">Esta es una colección de momentos de la vida de Adrian</p>
      </header>

      <div className="w-[90%] max-w-3xl bg-[#111a35] rounded-2xl shadow-xl overflow-hidden text-center mb-6">
        <div className="relative">
          <button
            className="absolute top-1/2 -translate-y-1/2 left-3 text-white text-2xl bg-transparent"
            aria-label="Anterior"
            onClick={prevItem}
          >
            ←
          </button>

          {current ? (
            current.type === "video" ? (
              <video
                src={current.src}
                autoPlay
                loop
                muted
                controls
                playsInline
                className="w-full block max-h-96 object-cover"
              />
            ) : (
              <img
                src={current.src}
                alt="Media"
                className="w-full block max-h-96 object-cover"
                draggable={false}
              />
            )
          ) : (
            <div className="w-full h-64 grid place-items-center text-[#b8c0e0]">
              Agrega elementos en <code>src/items.js</code>
            </div>
          )}

          <button
            className="absolute top-1/2 -translate-y-1/2 right-3 text-white text-2xl bg-transparent"
            aria-label="Siguiente"
            onClick={nextItem}
          >
            →
          </button>
        </div>
        <div className="p-6 text-lg text-[#b8c0e0]">{current?.desc}</div>
      </div>

      <footer className="w-full max-w-3xl bg-[#111a35] rounded-2xl shadow-md p-6 text-[#b8c0e0] text-sm mb-6">
        <h2 className="text-lg font-bold text-white mb-4">Contacto</h2>
        <div className="flex flex-col gap-3">
          <p>Email: <a href="mailto:carloscarmona4554@gmail.com">carloscarmona4554@gmail.com</a></p>
          <p>Instagram: <a href="https://instagram.com/calz0nfuerte" target="_blank">@calz0nfuerte</a></p>
          <p>GitHub: <a href="https://github.com/Calz0n" target="_blank">GitHub</a></p>
        </div>
      </footer>
    </div>
  );
}
