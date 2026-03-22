import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#010201] text-white pt-10 pb-10 border-t border-[#1a1a1a] mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
          <div className="flex flex-col gap-5 max-w-sm">
            <h3 className="text-xl font-bold tracking-tight">
              Character Finder
            </h3>
            <p className="text-[#a1a1a1] text-base leading-relaxed">
              Wubba Lubba Dub Dub!
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="text-xl font-bold tracking-tight">Links</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="https://rickandmortyapi.com/"
                  target="_blank"
                  className="text-[#a1a1a1] text-base hover:text-[#B3FFB8] transition-colors"
                >
                  Rick and Morty API
                </a>
              </li>
              <li>
                <a
                  href="https://rickandmortyapi.com/documentation"
                  className="text-[#a1a1a1] text-base hover:text-[#B3FFB8] transition-colors"
                >
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="text-xl font-bold tracking-tight">Tecnologias</h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-1.5 bg-[#0a0a0a] border border-[#222] rounded-full text-[13px] text-gray-400 font-medium">
                Next.js
              </span>
              <span className="px-4 py-1.5 bg-[#0a0a0a] border border-[#222] rounded-full text-[13px] text-gray-400 font-medium">
                TypeScript
              </span>
              <span className="px-4 py-1.5 bg-[#0a0a0a] border border-[#222] rounded-full text-[13px] text-gray-400 font-medium">
                Tailwind
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[#555] text-sm">
          <div className="font-medium text-[#444]">
            © 2026 Character Finder. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
