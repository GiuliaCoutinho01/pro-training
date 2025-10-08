"use client"
import PrimaryTitle from "@/UI/Form/PrimaryTitle";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Eye, EyeOff, Lock, Mail } from "lucide-react";

type FieldErrors = {
  email?: string;
  password?: string;
}

type FormLoginProps = {
  error: string;
  success: string;
  fieldErrors: FieldErrors;
  handleFormSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading: boolean;
  isGoogleLoading: boolean;
  setCadastreSe: React.Dispatch<React.SetStateAction<boolean>>;
  handleGoogleLogin: () => Promise<void>;
}

export default function FormLogin({setCadastreSe,error,success,fieldErrors,handleFormSubmit,show,setShow,isLoading,isGoogleLoading,handleGoogleLogin}:FormLoginProps){
    return(
         <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
      
        <div className="px-4 sm:px-6 pt-6 sm:pt-8 text-center">
          <PrimaryTitle title="Entrar no Pro Training" className="text-xl sm:text-2xl font-bold text-primarycolor"/>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 px-2">
            Acesse sua conta e continue sua jornada fitness
          </p>
        </div>

        {/* Mensagens de erro e sucesso */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-4 sm:mx-6 mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2"
          >
            <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
            <p className="text-sm text-red-700">{error}</p>
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-4 sm:mx-6 mt-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2"
          >
            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
            <p className="text-sm text-green-700">{success}</p>
          </motion.div>
        )}

        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-4 sm:pt-6">
          {/* Form tradicional */}
          <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="text-xs sm:text-sm font-medium text-slate-700">
                E-mail
              </label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400" />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className={`w-full rounded-lg border pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                    fieldErrors.email 
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                      : 'border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="text-xs sm:text-sm font-medium text-slate-700">
                Senha
              </label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400" />
                </span>
                <input
                  id="password"
                  name="password"
                  type={show ? "text" : "password"}
                  required
                  placeholder="Sua senha"
                  className={`w-full rounded-lg border pl-9 sm:pl-10 pr-9 sm:pr-10 py-2.5 sm:py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                    fieldErrors.password 
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                      : 'border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 active:text-slate-700 transition-colors touch-manipulation"
                  aria-label={show ? "Ocultar senha" : "Mostrar senha"}
                >
                  {show ? <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" /> : <Eye className="h-4 w-4 sm:h-5 sm:w-5" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>
              )}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label className="inline-flex items-center gap-1.5 sm:gap-2 select-none text-slate-600 cursor-pointer">
                <input 
                  name="remember"
                  type="checkbox" 
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 touch-manipulation" 
                />
                <span className="touch-manipulation">Lembrar-me</span>
              </label>
              <a 
                href="#" 
                className="text-blue-600 hover:underline active:text-blue-700 transition-colors touch-manipulation"
              >
                Esqueceu a senha?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full rounded-lg bg-blue-600 text-white py-2.5 sm:py-3 font-semibold hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors touch-manipulation ${
                isLoading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Entrando...</span>
                </div>
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-4 sm:my-6">
            <div className="h-px w-full bg-slate-200" />
            <div className="absolute inset-0 -mt-2.5 sm:-mt-3 flex items-center justify-center">
              <span className="bg-white px-2 sm:px-3 text-[9px] sm:text-[10px] font-semibold tracking-wider text-slate-400">
                OU CONTINUE COM
              </span>
            </div>
          </div>

          {/* Google button - FORA do formulário */}
          <button
            type="button"
            disabled={isGoogleLoading}
            aria-label="Entrar com sua conta Google"
            className={`w-full rounded-lg border border-slate-300 py-2.5 sm:py-3 font-medium text-slate-700 hover:bg-slate-50 active:bg-slate-100 flex items-center justify-center gap-2 sm:gap-3 transition-colors touch-manipulation ${
              isGoogleLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={handleGoogleLogin}
          >
            {isGoogleLoading ? (
              <>
                <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                <span className="text-sm sm:text-base">Entrando...</span>
              </>
            ) : (
              <>
                <img
                  alt="Logotipo do Google"
                  src="/images/Google_Favicon_2025.svg.png"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                />
                <span className="text-sm sm:text-base">Entrar com Google</span>
              </>
            )}
          </button>

          {/* Footer */}
          <p className="text-center text-xs sm:text-sm text-slate-600 pt-4 sm:pt-6">
            Não tem uma conta?{' '}
            <span
              onClick={()=>{setCadastreSe(true)}}
              className="font-semibold text-blue-600 hover:underline active:text-blue-700 transition-colors touch-manipulation cursor-pointer"
            >
              Criar conta
            </span>
          </p>
        </div>
      </div>
    </motion.div>
    )
}