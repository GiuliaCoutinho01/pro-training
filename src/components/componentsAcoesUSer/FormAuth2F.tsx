"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ArrowLeft, RefreshCw, Smartphone } from "lucide-react";
import { completeTwoFactorAuth } from "@/actions/User/loginEmailSenha";
import { clearAuthCode } from "@/actions/User/verifyAuthCode";

type FormAuth2FProps = {
  showVerification: boolean;
  setShowVerification: () => void;
  userEmail: string;
  onVerificationSuccess: () => void;
  onResendCode: (email: string) => Promise<void>;
  isSendingEmail: boolean;
};

export default function FormAuth2F({
  showVerification,
  setShowVerification,
  userEmail,
  onVerificationSuccess,
  onResendCode,
  isSendingEmail,
}: FormAuth2FProps) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutos
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (showVerification && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setCanResend(true);
      handleTimeExpired();
    }
  }, [timeLeft, showVerification]);

  useEffect(() => {
    if (showVerification) {
      setTimeLeft(300);
      setCanResend(false);
      setError("");
      setCode(["", "", "", "", "", ""]);

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [showVerification]);

  const handleTimeExpired = async () => {
    try {
      await clearAuthCode(userEmail);
      setError("Código expirado. Solicite um novo código.");
    } catch (error) {
      console.error("Erro ao limpar código expirado:", error);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const maskEmail = (email: string) => {
    const [name, domain] = email.split("@");
    const maskedName =
      name.charAt(0) +
      "*".repeat(Math.max(0, name.length - 2)) +
      name.charAt(name.length - 1);
    return `${maskedName}@${domain}`;
  };

  const handleClose = async () => {
    try {
      await clearAuthCode(userEmail);
    } catch (error) {
      console.error("Erro ao limpar código:", error);
    }
    setShowVerification();
  };

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    const newCode = pasteData.split("").concat(Array(6).fill("")).slice(0, 6);
    setCode(newCode);

    const nextIndex = Math.min(pasteData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerify = async () => {
    const codeString = code.join("");
    if (codeString.length !== 6) {
      setError("Por favor, digite o código completo de 6 dígitos");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      console.log(
        "Verificando código 2FA e completando login para:",
        userEmail
      );

      const response = await completeTwoFactorAuth(userEmail, codeString);

      if (response.success) {
        onVerificationSuccess();
      } else {
        if (response.errors?.code) {
          setError(response.errors.code);
        } else {
          setError(
            response.message || "Código inválido. Verifique e tente novamente."
          );
        }

        setCode(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    } catch (error: any) {
      console.error("Erro na verificação 2FA:", error);
      setError("Erro ao verificar código. Tente novamente.");
      setCode(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!canResend || isSendingEmail) return;

    try {
      await onResendCode(userEmail);
      setTimeLeft(300);
      setCanResend(false);
      setCode(["", "", "", "", "", ""]);
      setError("");

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } catch (error) {
      console.error("Erro ao reenviar código:", error);
      setError("Erro ao reenviar código. Tente novamente.");
    }
  };

  if (!showVerification) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
    >
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative w-full max-w-md mx-auto"
        >
          {/* Main Card */}
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-center relative">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft size={20} />
              </motion.button>

              <div className="flex items-center justify-center mb-2">
                <div className="bg-white/20 p-3 rounded-full">
                  <Shield className="text-white" size={24} />
                </div>
              </div>
              <h2 className="text-xl font-semibold text-white">
                Verificação de Segurança
              </h2>
              <p className="text-blue-100 text-sm mt-1">Pro Training</p>
            </div>

            {/* Content */}
            <div className="px-8 py-8">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-blue-50 p-3 rounded-full">
                    <Smartphone className="text-blue-600" size={24} />
                  </div>
                </div>

                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Digite o código de verificação
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-2">
                  Enviamos um código de 6 dígitos para:
                </p>
                <p className="text-blue-600 font-medium text-sm">
                  {maskEmail(userEmail)}
                </p>
              </div>
              <div className="flex justify-center gap-3 mb-6">
                {code.map((digit, index) => (
                  <motion.input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) =>
                      handleInputChange(
                        index,
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className={`w-12 h-14 text-center text-xl font-semibold border-2 rounded-lg transition-all duration-200 ${
                      error
                        ? "border-red-300 bg-red-50 focus:border-red-500"
                        : digit
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-gray-50 focus:border-blue-500 focus:bg-white"
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    whileFocus={{ scale: 1.05 }}
                    disabled={isLoading || timeLeft === 0}
                  />
                ))}
              </div>

              {/* Timer */}
              {!canResend && timeLeft > 0 && (
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-500">
                    Código expira em:{" "}
                    <span
                      className={`font-mono font-semibold ${timeLeft <= 30 ? "text-red-600" : "text-blue-600"}`}
                    >
                      {formatTime(timeLeft)}
                    </span>
                  </p>
                </div>
              )}

              {/* Expired Message */}
              {timeLeft === 0 && (
                <div className="text-center mb-4">
                  <p className="text-sm text-red-600 font-medium">
                    Código expirado - Solicite um novo código
                  </p>
                </div>
              )}

              {/* Error Message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-red-600 text-sm text-center mb-6 bg-red-50 p-3 rounded-lg border border-red-200"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Verify Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleVerify}
                disabled={
                  isLoading || code.join("").length !== 6 || timeLeft === 0
                }
                className={`w-full py-4 px-6 rounded-xl font-medium text-white transition-all duration-200 mb-4 ${
                  isLoading || code.join("").length !== 6 || timeLeft === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <RefreshCw className="animate-spin" size={20} />
                    Verificando...
                  </div>
                ) : timeLeft === 0 ? (
                  "Código Expirado"
                ) : (
                  "Verificar Código"
                )}
              </motion.button>

              <div className="text-center">
                <p className="text-gray-600 text-sm mb-3">
                  Não recebeu o código?
                </p>
                <motion.button
                  whileHover={
                    canResend && !isSendingEmail ? { scale: 1.05 } : {}
                  }
                  whileTap={canResend && !isSendingEmail ? { scale: 0.95 } : {}}
                  onClick={handleResendCode}
                  disabled={!canResend || isSendingEmail}
                  className={`font-medium text-sm transition-colors underline underline-offset-2 ${
                    canResend && !isSendingEmail
                      ? "text-blue-600 hover:text-blue-700 cursor-pointer"
                      : "text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {isSendingEmail ? (
                    <span className="flex items-center gap-2 justify-center">
                      <RefreshCw className="animate-spin" size={14} />
                      Enviando...
                    </span>
                  ) : canResend ? (
                    "Reenviar código"
                  ) : timeLeft > 0 ? (
                    `Reenviar em ${formatTime(timeLeft)}`
                  ) : (
                    "Reenviar código"
                  )}
                </motion.button>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <p className="text-gray-400 text-xs">
              Protegido por criptografia de ponta a ponta
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
