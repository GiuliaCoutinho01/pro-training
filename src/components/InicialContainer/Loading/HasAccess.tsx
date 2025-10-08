import { Heart, Loader2 } from "lucide-react";

export default function HasAccess(){
      return (
      <div className="min-h-screen flex flex-col justify-center items-center  px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
           Obrigado por aguardar
          </h2>
          <p className="text-gray-600 mb-4">
            Já vamos começar.
          </p>
          <div className="text-blue-600">
            <Loader2 className="w-5 h-5 animate-spin mx-auto" />
          </div>
        </div>
      </div>
    );
}