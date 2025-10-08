"use client";

import PrimaryButton from "@/UI/Form/PrimaryButton";
import { redirect } from "next/navigation";
import { useState, ReactNode } from "react";
import { privacySections, termsSections } from "./dataTermo";
import { SectionItem, SectionKey } from "./types";


function TabButton({
  active,
  onClick,
  children,
  controls,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  controls: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      aria-controls={controls}
      onClick={onClick}
      className={`px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
        active
          ? "bg-blue-600 text-white shadow-lg scale-105"
          : "bg-gray-100 text-blue-600 hover:bg-blue-50"
      }`}
    >
      {children}
    </button>
  );
}

function ContainerCard({ children }: { children: ReactNode }) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-8 border-l-4 border-blue-600">
      {children}
    </div>
  );
}

function BulletList({ items }: { items: (string | ReactNode)[] }) {
  return (
    <ul className="space-y-2 text-gray-700">
      {items.map((it, i) => (
        <li key={i} className="flex items-start">
          <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionBlock({ item }: { item: SectionItem }) {
  return (
    <section className="space-y-4">
      <h3 className="text-2xl font-semibold text-blue-700 mb-1">{item.title}</h3>
      {item.paragraphs?.map((p, i) => (
        <p key={i} className="text-gray-700 leading-relaxed">
          {p}
        </p>
      ))}
      {item.bullets && <BulletList items={item.bullets} />}
      {item.note && <p className="text-gray-700 font-semibold">{item.note}</p>}
      {item.jsx}
    </section>
  );
}

export default function PoliticasTermos() {
  const [activeSection, setActiveSection] = useState<SectionKey>("privacy");
  const showSection = (sectionId: SectionKey) => {
    setActiveSection(sectionId);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // --- Dados (PRIVACIDADE) ---
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600">
      <div className="max-w-4xl mx-auto px-5 py-10">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <header className="text-center px-8 py-12 border-b-4 border-blue-600">
            <h1 className="text-5xl font-bold text-blue-600 mb-4">Pro Training</h1>
            <p className="text-xl text-gray-600">Políticas de Privacidade e Termos de Uso</p>
          </header>

          {/* Navigation */}
          <div
            className="flex justify-center gap-5 p-8 flex-wrap"
            role="tablist"
            aria-label="Seções de políticas"
          >
            <TabButton
              active={activeSection === "privacy"}
              onClick={() => showSection("privacy")}
              controls="sec-privacy"
            >
              Política de Privacidade
            </TabButton>
            <TabButton
              active={activeSection === "terms"}
              onClick={() => showSection("terms")}
              controls="sec-terms"
            >
              Termos de Uso
            </TabButton>
          </div>

          {/* Content */}
          <main className="px-8 pb-12">
            {activeSection === "privacy" && (
              <div id="sec-privacy" role="tabpanel" className="animate-fade-in space-y-8">
                <h2 className="text-4xl font-bold text-blue-600 mb-2 pb-4 border-b-2 border-gray-200">
                  Política de Privacidade
                </h2>
                <ContainerCard>
                  <p className="font-semibold text-gray-800">
                    Esta Política de Privacidade está em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD - Lei 13.709/2018) e descreve como coletamos, usamos, armazenamos e protegemos seus dados pessoais.
                  </p>
                </ContainerCard>

                {privacySections.map((item, idx) => (
                  <SectionBlock key={idx} item={item} />
                ))}
              </div>
            )}

            {activeSection === "terms" && (
              <div id="sec-terms" role="tabpanel" className="animate-fade-in space-y-8">
                <h2 className="text-4xl font-bold text-blue-600 mb-2 pb-4 border-b-2 border-gray-200">
                  Termos de Uso
                </h2>
                <ContainerCard>
                  <p className="font-semibold text-gray-800">
                    Ao usar o Pro Training, você concorda com estes Termos de Uso. Leia atentamente antes de utilizar nossa plataforma.
                  </p>
                </ContainerCard>

                {termsSections.map((item, idx) => (
                  <SectionBlock key={idx} item={item} />
                ))}
              </div>
            )}
          <PrimaryButton text="voltar"  onClick={()=>{redirect("/")}}/>
          </main>
        </div>
      </div>
    </div>
  );
}
