import { verifyLogin } from "@/actions/User/verifyLogin";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AtualizarMetaClient from "@/components/ComponentsPage/AtualizaMetaContainer/AtualizarMetaClient";

export default async function AtualizarMeta() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  // Se não existe token, redireciona para a raiz
  if (!token) {
    redirect('/');
  }

  const verification = await verifyLogin();

  if (!verification.success) {
    redirect('/');
  }

  return <AtualizarMetaClient />;
}