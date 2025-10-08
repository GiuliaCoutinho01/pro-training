import { verifyLogin } from "@/actions/User/verifyLogin";
import Header from "@/components/ComponentsPage/Header";
import Main from "@/components/ComponentsPage/Main";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard(){
     // Coleta o cookie do token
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
    
    return(
        <section className="w-full min-h-screen bg-blue-100">
          <Header/>
          <Main/>
        </section>
    )
}