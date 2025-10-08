"use client";
import { motion } from "framer-motion";

import { logout } from "@/actions/User/LogOff";
import PrimaryButton from "@/UI/Form/PrimaryButton";
import { Menu, X, Dumbbell, Target } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full py-4 bg-blue-600 shadow-md container-global">
      
      <div className="flex justify-between items-center">
   <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col p-2"
          >
          <h1 className="text-2xl font-bold text-white pl-2">Pro Training</h1>
          <p className="text-white pl-2">Bem-vindo de volta! 💪</p>
          </motion.div>

        <div className="hidden md:flex w-full justify-center text-white">
          <nav className="flex justify-center w-full gap-8">
            <a href="/ControleTreino" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
              <Dumbbell size={20} />
              <span>Controle de treinos</span>
            </a>
            <a href="/AtualizarMeta" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
              <Target size={20} />
              <span>Meta e objetivo</span>
            </a>
          </nav>
        </div>

        <div className="hidden md:block pr-2">
          <form action={logout}>
            <PrimaryButton text="Sair" type="submit" />
          </form>
        </div>

        {/* Botão Hamburger Mobile */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-white p-2 hover:bg-blue-700 rounded-md transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 border-t border-blue-500 pt-4">
          <nav className="flex flex-col space-y-4">
            <a  href="/ControleTreino" className="flex items-center gap-3 text-white hover:text-blue-200 transition-colors p-2">
              <Dumbbell size={20} />
              <span>Controle de treinos</span>
            </a>
            <a href="/AtualizarMeta" className="flex items-center gap-3 text-white hover:text-blue-200 transition-colors p-2">
              <Target size={20} />
              <span>Meta e objetivo</span>
            </a>
            <div className="pt-2 border-t border-blue-500">
              <form action={logout} className="pl-2 pr-2">
                <PrimaryButton text="Sair" type="submit" className="w-full " />
              </form>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}