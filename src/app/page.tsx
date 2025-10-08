import Image from "next/image";
import Login from "./Login/page";

export default function Home() {
  return (
   <div
  className="min-h-screen hero-gradient flex items-center justify-center p-4 relative overflow-hidden"
  style={{
    backgroundImage: "url('/images/modelo-masculino-e-f.png')",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
  }}
>
  {/* Overlay escuro e ofuscado */}
  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

  {/* Conteúdo por cima */}
  <div className="relative z-10 w-full">
    <Login />
  </div>
</div>
  );
}
