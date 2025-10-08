import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyLogin } from '@/actions/User/verifyLogin'; 
import InicialContainer from '@/components/InicialContainer/InicialContainer';

export default async function Inicial() {

    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token')?.value;

    if (!token) {
        redirect('/');
    }


    const verification = await verifyLogin();

    if (!verification.success) {
        redirect('/');
    }

    return (
        <section className="flex items-center gap-4 container-global  justify-center bg-blue-100 ">
           <InicialContainer/>
        </section>
    );
}