import { ReactNode } from "react";

export type SectionKey = "privacy" | "terms";

 export type SectionItem = {
  title: string;
  paragraphs?: string[]; // blocos de texto
  bullets?: (string | ReactNode)[]; // itens em lista
  note?: string; // observação em destaque
  jsx?: ReactNode; // bloco customizado quando necessário
};
