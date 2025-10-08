import { Form } from "@/UI/Form";
import PrimaryButton from "@/UI/Form/PrimaryButton";
import PrimaryTitle from "@/UI/Form/PrimaryTitle";
import { User } from "firebase/auth";
import { motion } from "framer-motion";
import { useState } from "react";
import MessageErrorAPI from "@/UI/MessageAPI/MessageErrorAPI";
import MessageTrueApi from "@/UI/MessageAPI/MessageTrueApi";
import sendMail from "@/actions/Email/sendMailAuth";

type PropsVerify = {
    user: User | null;
    isSendingEmail?: boolean;
    onSendEmail?: (email: string) => Promise<void>;
}

export default function VerifyCode2FA({ user, isSendingEmail = false, onSendEmail }: PropsVerify) {
    const [verificationCode, setVerificationCode] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);
    const [isSendingEmailLocal, setIsSendingEmailLocal] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSendVerificationEmail = async (email: string) => {
        if (onSendEmail) {
          
            await onSendEmail(email);
        } else {
       
            setIsSendingEmailLocal(true);
            setError("");
            setSuccess("");
            
            try {
           await sendMail(email,"");
                setSuccess("Código reenviado com sucesso!");
            } catch (error: any) {
                console.error("Erro ao reenviar email:", error);
                setError("Erro ao reenviar código de verificação.");
            } finally {
                setIsSendingEmailLocal(false);
            }
        }
    };

    const handleVerifyCode = async () => {
        if (!verificationCode.trim()) {
            setError("Por favor, digite o código de verificação.");
            return;
        }

        if (verificationCode.length !== 6) {
            setError("O código deve ter 6 dígitos.");
            return;
        }

        setIsVerifying(true);
        setError("");
        setSuccess("");

        try {
         
            console.log("Verificando código:", verificationCode);
            console.log("Email do usuário:", user?.email);
        
            await new Promise(resolve => setTimeout(resolve, 1500));
            
      
            
        } catch (error: any) {
            console.error("Erro ao verificar código:", error);
            setError("Erro ao verificar código. Tente novamente.");
        } finally {
            setIsVerifying(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, ''); // Remove não dígitos
        if (value.length <= 6) {
            setVerificationCode(value);
            setError(""); // Limpa erro ao digitar
        }
    };

    // Só renderiza se o usuário estiver logado
    if (!user) {
        return null;
    }

    const isSendingEmailState = isSendingEmail || isSendingEmailLocal;

    return (
        <Form.Root>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-md"
            >
                <PrimaryTitle title="Digite seu Código" />
                
                <div className="mb-4">
                    <p className="text-sm text-gray-600 text-center mb-4">
                        Enviamos um código de 6 dígitos para <strong>{user.email}</strong>
                    </p>
                </div>

                {error && <MessageErrorAPI message={error} />}
                {success && <MessageTrueApi message={success} />}

                <div className="mb-4">
                    <input
                        type="text"
                        value={verificationCode}
                        onChange={handleInputChange}
                        placeholder="000000"
                        className="w-full px-4 py-2 text-center text-2xl font-mono border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        maxLength={6}
                        disabled={isVerifying}
                    />
                    <p className="text-xs text-gray-500 text-center mt-1">
                        Digite o código de 6 dígitos
                    </p>
                </div>

                <div className="space-y-3">
                    <PrimaryButton 
                        text={isVerifying ? "Verificando..." : "Verificar Código"}
                        disabled={isVerifying || !verificationCode || verificationCode.length !== 6}
                        onClick={handleVerifyCode}
                        type="button"
                    />

                    <button
                        type="button"
                        onClick={() => user.email && handleSendVerificationEmail(user.email)}
                        disabled={isSendingEmailState || !user.email}
                        className="w-full px-4 py-2 text-sm text-blue-600 border border-blue-300 rounded-md hover:bg-blue-50 hover:text-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSendingEmailState ? "Enviando código..." : "Reenviar código de verificação"}
                    </button>
                </div>

                <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500">
                        Não recebeu o código? Verifique sua caixa de spam ou clique em reenviar.
                    </p>
                </div>
            </motion.div>
        </Form.Root>
    );
}