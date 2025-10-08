"use server";
import nodemailer from "nodemailer";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function sendMail(email: string, code: string) {
  const emailRecebido = email.toLowerCase().trim();


  try {
    const usuario = await prisma.usuario.findUnique({
      where: { email: emailRecebido },
      select: {
        id: true,
        email: true,
        nome: true,
        deletado: true,
        status: true,
      },
    });

    if (!usuario) {

      return {
        errors: ["Email não encontrado no sistema."],
        msg_success: "",
        success: false,
      };
    }

    if (usuario.deletado) {

      return {
        errors: ["Conta desativada."],
        msg_success: "",
        success: false,
      };
    }

    const expirationTime = new Date();
    expirationTime.setMinutes(expirationTime.getMinutes() + 5);

    try {
      await prisma.usuario.update({
        where: { email: emailRecebido },
        data: {
          resetToken: code.toString(),
          resetTokenExpiresAt: expirationTime,
          resetTokenRequestedAt: new Date(),
        },
      });


    } catch (dbError: any) {
      console.error("Erro ao salvar código no banco:", dbError);

      if (dbError.code === "P2022") {
        console.error(
          "ERRO DE SCHEMA: Verifique se as colunas resetToken, resetTokenExpiresAt e resetTokenRequestedAt existem na tabela Usuario"
        );
        console.error("Execute: npx prisma db push");
      }

      return {
        errors: [
          "Erro interno: problema com banco de dados. Contate o suporte.",
        ],
        msg_success: "",
        success: false,
      };
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: parseInt(process.env.EMAIL_PORT || "465"),
      secure: true,
      auth: {
        user: process.env.EMAIL_FROM,
        pass: process.env.PASS,
      },
    } as nodemailer.TransportOptions);

    const sendNewMail = {
      from: process.env.EMAIL_FROM,
      to: emailRecebido,
      subject: "Código de Verificação - Pro Training",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; text-align: center;">Código de Verificação</h2>
          <p style="color: #666; text-align: center;">Olá, ${usuario.nome}!</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="font-size: 16px; color: #666;">
              Seu código de verificação é:
            </p>
            <div style="font-size: 32px; font-weight: bold; color: #007bff; text-align: center; padding: 20px; background-color: white; border-radius: 4px; letter-spacing: 5px;">
              ${code}
            </div>
            <p style="font-size: 14px; color: #999; margin-top: 20px;">
              ⏰ Este código expira em <strong>5 minutos</strong>
            </p>
            <p style="font-size: 14px; color: #999;">
              Se você não solicitou este código, ignore este email e entre em contato conosco.
            </p>
          </div>
          
          <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 4px; margin-top: 20px;">
            <p style="font-size: 12px; color: #856404; margin: 0;">
              <strong>Aviso de Segurança:</strong> Nunca compartilhe este código com terceiros. 
              Nossa equipe nunca solicitará este código por telefone ou email.
            </p>
          </div>
        </div>
      `,
      text: `Olá, ${usuario.nome}! Seu código de verificação é: ${code}. Este código expira em 5 minutos. Se você não solicitou este código, ignore este email.`,
    };

     await transporter.sendMail(sendNewMail);
 
    return {
      errors: [],
      msg_success: "Código de verificação enviado com sucesso!",
      success: true,
    };
  } catch (error) {
    console.error("Erro ao enviar email 2FA:", error);

    try {
      await prisma.usuario.update({
        where: { email: emailRecebido },
        data: {
          resetToken: null,
          resetTokenExpiresAt: null,
          resetTokenRequestedAt: null,
        },
      });
    } catch (cleanupError) {
      console.error("Erro ao limpar código do banco:", cleanupError);
    }

    return {
      errors: ["Erro ao enviar código de verificação."],
      msg_success: "",
      success: false,
    };
  } finally {
    await prisma.$disconnect();
  }
}
