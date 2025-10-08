"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

export async function logout() {
  try {
    const cookieStore = await cookies(); // em Next 14 pode ser só cookies()
    const token = cookieStore.get("auth-token")?.value;

    // (Opcional) limpar token no banco se você usa tokenLogin
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
        await prisma.usuario.update({
          where: { id: decoded.id },
          data: {
            tokenLogin: null,
            tokenLoginExpiresAt: null,
            tokenLoginCreatedAt: null,
          },
        });
      } catch {
        // token inválido/expirado — apenas prosseguir
      }

      // Remover cookie
      cookieStore.delete("auth-token");
    }
  } catch (e) {
    console.error("Erro ao efetuar logout:", e);
  }

  // Redirecionar para login (ou "/")
  redirect("/");
}
