"use client"
import { Form } from "@/UI/Form";
import PrimaryButton from "@/UI/Form/PrimaryButton";
import PrimaryTitle from "@/UI/Form/PrimaryTitle";
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User } from "firebase/auth";
import { useState, useEffect } from "react";
import { auth } from "../../../firebaseConfig";
import LoadingAuth from "./LoadingAuth";
import MessageTrueApi from "@/UI/MessageAPI/MessageTrueApi";
import MessageErrorAPI from "@/UI/MessageAPI/MessageErrorAPI";
import sendMail from "@/actions/Email/sendMailAuth";
import { motion } from "framer-motion";
import VerifyCode2FA from "./VerifyCode2FA";

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [urlImage, setUrlImage] = useState("");
  const [showVerification, setShowVerification] = useState<boolean>(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  // Verificar se o usuário está logado
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser?.photoURL) {
        setUrlImage(currentUser.photoURL);
      }
      setIsAuthLoading(false);
      
      if (currentUser) {

        setError("");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError("");
    setSuccess("");
    
    try {
      const provider = new GoogleAuthProvider();
      provider.addScope('profile');
      provider.addScope('email');
      
      const result = await signInWithPopup(auth, provider);
      
      setSuccess("Login realizado com sucesso!");
      
      // Enviar email de verificação e mostrar tela de 2FA
      if (result.user?.email) {
        await handleSendVerificationEmail(result.user.email);
        setShowVerification(true);
      }
      
    } catch (error: any) {
      console.error("Erro ao fazer login:", error);
      
      if (error.code === 'auth/popup-closed-by-user') {
        setError("Login cancelado pelo usuário.");
      } else if (error.code === 'auth/popup-blocked') {
        setError("Pop-up bloqueado. Verifique as configurações do seu navegador.");
      } else if (error.code === 'auth/network-request-failed') {
        setError("Erro de conexão. Verifique sua internet.");
      } else {
        setError("Erro ao realizar login. Tente novamente.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendVerificationEmail = async (email: string) => {
    setIsSendingEmail(true);
    setError("");
    
    try {
       await sendMail(email,"");
      
    } catch (error: any) {
      console.error("Erro ao enviar email:", error);
      setError("Erro ao enviar código de verificação.");
    } finally {
      setIsSendingEmail(false);
    }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setError("");
    setSuccess("");
    setShowVerification(false); // Esconde verificação no logout
    
    try {
      await signOut(auth);
      setSuccess("Logout realizado com sucesso!");
      console.log("Usuário deslogado com sucesso");
      
    } catch (error: any) {
      console.error("Erro ao fazer logout:", error);
      setError("Erro ao fazer logout. Tente novamente.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Limpar mensagens após alguns segundos
  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess("");
        setError("");
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  // Loading inicial enquanto verifica autenticação
  if (isAuthLoading) {
    return <LoadingAuth />;
  }

  // Se o usuário está logado mas precisa verificar o 2FA
  if (user && showVerification) {
    return (
      <VerifyCode2FA 
        user={user}
        isSendingEmail={isSendingEmail}
        onSendEmail={handleSendVerificationEmail}
      />
    );
  }

  return (
    <Form.Root>
      <PrimaryTitle title="Login" />
      {error && <MessageErrorAPI message={error} />}
      {success && <MessageTrueApi message={success} />}
      
      {!user ? (
        // Usuário não está logado - mostrar botão de login
        <PrimaryButton 
          text={isLoading ? "Entrando..." : "Entrar com Google"}
          disabled={isLoading}
          onClick={handleGoogleLogin}
          type="button"
        />
      ) : (
        // Usuário está logado e verificado - mostrar perfil
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md"
        >
          <div className="text-center space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-center space-x-3 mb-2">
                {user.photoURL && (
                  <img 
                    height={100}
                    width={100}
                    src={urlImage}
                    alt="Foto do usuário" 
                    className="w-10 h-10 rounded-full"
                  />
                )}
                <div>
                  <p className="font-medium text-gray-900">
                    Olá, {user.displayName || 'Usuário'}!
                  </p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              </div>
            </div>
            
            <button 
              type="button" 
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full px-4 py-2 text-sm text-red-600 border border-red-300 rounded-md hover:bg-red-50 hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoggingOut ? "Saindo..." : "Fazer Logout"}
            </button>
          </div>
        </motion.div>
      )}
    </Form.Root>
  );
}