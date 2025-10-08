import { verifyLogin } from "@/actions/User/verifyLogin";
import Login from "@/components/componentsAcoesUSer/LoginContainer";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function LoginHome() {

  
  try {
    // Coleta o cookie do token
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token")?.value;

    // Se existe token, verifica se é válido E se o 2FA foi completado
    if (token) {
      const verification = await verifyLogin();

      if (verification.success && verification.data) {
        // Se o usuário já está totalmente autenticado (incluindo 2FA), vai para /Inicial
        redirect("/Inicial");
      }

      if (!verification.success) {
        console.log(
          "Token inválido encontrado, usuário deve fazer login novamente"
        );
      }
    }

    return (
      <section>
        <Login />
      </section>
    );
  } catch (error) {
    console.error("Erro ao verificar autenticação:", error);
    return (
      <section>
        <Login />
      </section>
    );
  }
}
