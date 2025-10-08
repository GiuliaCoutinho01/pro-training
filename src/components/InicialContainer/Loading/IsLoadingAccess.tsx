import { Loader2 } from "lucide-react";

export default function IsLoadingAccess(){
     return (
      <div className="min-h-screen flex flex-col justify-center items-center  px-4">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Já vamos começar...
          </h2>
          <p className="text-gray-600">
            Aguarde um momento.
          </p>
        </div>
      </div>
    );
}