"use client";
import { useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from "firebase/auth";
import { auth } from "../../../firebaseConfig";
import sendMail from "@/actions/Email/sendMailAuth";
import loginEmailSenha from "@/actions/User/loginEmailSenha";
import registerUser from "@/actions/User/registerUser";
import FormLogin from "./FormLogin";
import FormCadastroUser from "./FormCadastroUser";
import FormAuth2F from "./FormAuth2F";
import { generateAuthCode } from "@/actions/User/verifyAuthCode";
import LoginGoogle from "@/actions/google/registerGoogle";


export default function Login() {
  const [show, setShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [showVerification, setShowVerification] = useState<boolean>(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [userEmailFor2FA, setUserEmailFor2FA] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<{
    nome?: string;
    email?: string;
    password?: string;
    senha?: string;
    confirmarSenha?: string;
  }>({});
  const [cadastrese, setCadastreSe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [pendingGoogleUser, setPendingGoogleUser] = useState<User | null>(null);
  const [is2FAStep, setIs2FAStep] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && !is2FAStep) {
        console.log(
          "Firebase user detectado, mas aguardando 2FA:",
          currentUser.email
        );
      }
    });

    return () => unsubscribe();
  }, [is2FAStep]);

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setError("");
    setSuccess("");
    setFieldErrors({});

    try {
      if (!auth) {
        throw new Error("Firebase auth não está configurado");
      }

      const provider = new GoogleAuthProvider();
      provider.addScope("profile");
      provider.addScope("email");
      provider.setCustomParameters({
        prompt: "select_account",
      });

      const result = await signInWithPopup(auth, provider);
      LoginGoogle(
        result.user.email || "",
        result.user.displayName || "Usuário Google"
      );

      if (result.user && result.user.email) {
        console.log(
          "Google auth realizado, mas pendente 2FA para:",
          result.user.email
        );
        setPendingGoogleUser(result.user);
        setUserEmailFor2FA(result.user.email);
        setIs2FAStep(true);

        console.log("Enviando código 2FA obrigatório");
        await handleSendVerificationEmail(result.user.email);
        setShowVerification(true);
        setSuccess("Autenticação Google realizada. Complete com o código 2FA.");
      } else {
        throw new Error("Nenhum usuário ou email retornado do Google");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error("Erro ao fazer login:", error);

      setPendingGoogleUser(null);
      setIs2FAStep(false);

      if (error.code === "auth/popup-closed-by-user") {
        setError("Login cancelado pelo usuário.");
      } else if (error.code === "auth/popup-blocked") {
        setError(
          "Pop-up bloqueado. Verifique as configurações do seu navegador."
        );
      } else if (error.code === "auth/network-request-failed") {
        setError("Erro de conexão. Verifique sua internet.");
      } else {
        setError(error.message || "Erro ao realizar login. Tente novamente.");
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleSendVerificationEmail = async (email: string) => {
    setIsSendingEmail(true);
    setError("");

    try {
      const code = await generateAuthCode(email);

      const response = await sendMail(email, String(code.data?.code));

      if (!response.success) {
        setError("Erro ao enviar código de verificação.");
      } else {
        console.log("Código 2FA enviado com sucesso!");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error("Erro ao enviar email:", error);
      setError("Erro ao enviar código de verificação.");
    } finally {
      setIsSendingEmail(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setFieldErrors({});
    setIsLoading(true);

    try {
      const formData = new FormData(e.currentTarget);

      if (cadastrese) {
        const nome = formData.get("nome") as string;
        const email = formData.get("email") as string;
        const senha = formData.get("senha") as string;
        const confirmarSenha = formData.get("confirmarSenha") as string;

        const resultado = await registerUser(
          nome,
          email,
          senha,
          confirmarSenha
        );

        if (resultado.success && resultado.user) {
          setSuccess("Cadastro realizado! Agora faça login.");
          setTimeout(() => {
            setCadastreSe(false);
          }, 2000);
        } else {
          if (resultado.errors) {
            setFieldErrors(resultado.errors);
            if (resultado.errors.general) {
              setError(resultado.errors.general);
            }
          } else {
            setError(resultado.message);
          }
        }
      } else {
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        const resultado = await loginEmailSenha(email, password);

        if (resultado.success && resultado.requiresTwoFA) {
          setSuccess("Credenciais válidas! Complete com a verificação 2FA.");
          setUserEmailFor2FA(email);
          setIs2FAStep(true);
          setShowVerification(true);
        } else {
          if (resultado.errors) {
            if (resultado.errors.email) {
              setFieldErrors((prev) => ({
                ...prev,
                email: resultado.errors!.email,
              }));
            }
            if (resultado.errors.senha) {
              setFieldErrors((prev) => ({
                ...prev,
                password: resultado.errors!.senha,
              }));
            }
            if (resultado.errors.general) {
              setError(resultado.errors.general);
            }
          } else {
            setError(resultado.message);
          }
        }
      }
    } catch (error: any) {// eslint-disable-next-line @typescript-eslint/no-explicit-any
      console.error("Erro no formulário:", error);
      setError("Erro inesperado. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handle2FASuccess = async () => {
    try {


      setShowVerification(false);
      setIs2FAStep(false);
      setPendingGoogleUser(null);

      setSuccess("Login completo realizado com sucesso!");

      setTimeout(() => {
        window.location.href = "/Inicial";
      }, 1000);
    } catch (error) {
      console.error("Erro ao completar 2FA:", error);
      setError("Erro ao completar autenticação. Tente novamente.");
    }
  };

  const handleResendCode = async (email: string) => {
    return await handleSendVerificationEmail(email);
  };

  const handleClose2FA = async () => {
    setShowVerification(false);
    setIs2FAStep(false);
    setPendingGoogleUser(null);
    setUserEmailFor2FA("");

    if (pendingGoogleUser && auth.currentUser) {
      try {
        await signOut(auth);
        console.log("Logout do Google realizado após cancelar 2FA");
      } catch (error) {
        console.error("Erro ao fazer logout do Google:", error);
      }
    }
  };

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess("");
        setError("");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [success, error]);

  return (
    <>
      {!cadastrese ? (
        <FormLogin
          setCadastreSe={setCadastreSe}
          error={error}
          success={success}
          fieldErrors={fieldErrors}
          handleFormSubmit={handleFormSubmit}
          show={show}
          setShow={setShow}
          isLoading={isLoading}
          isGoogleLoading={isGoogleLoading}
          handleGoogleLogin={handleGoogleLogin}
        />
      ) : (
        <FormCadastroUser
          setCadastreSe={setCadastreSe}
          error={error}
          success={success}
          fieldErrors={fieldErrors}
          handleFormSubmit={handleFormSubmit}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
          isLoading={isLoading}
          isGoogleLoading={isGoogleLoading}
          handleGoogleRegister={handleGoogleLogin}
        />
      )}

      {/* Modal 2FA - SEMPRE OBRIGATÓRIO */}
      <FormAuth2F
        showVerification={showVerification}
        setShowVerification={handleClose2FA}
        userEmail={userEmailFor2FA}
        onVerificationSuccess={handle2FASuccess}
        onResendCode={handleResendCode}
        isSendingEmail={isSendingEmail}
      />
    </>
  );
}
