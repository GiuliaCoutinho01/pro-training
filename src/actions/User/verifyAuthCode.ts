'use server'

import { prisma } from '@/lib/prisma'


export async function verifyAuthCode(email: string, code: string) {
  try {

    const usuario = await prisma.usuario.findUnique({
      where: { email: email.toLowerCase().trim() }
    })

    if (!usuario) {
      return {
        success: false,
        error: 'Usuário não encontrado'
      }
    }

    if (!usuario.resetToken) {
      return {
        success: false,
        error: 'Nenhum código de verificação ativo encontrado'
      }
    }

    if (!usuario.resetTokenExpiresAt || usuario.resetTokenExpiresAt < new Date()) {
     
      await clearAuthCode(email)
      return {
        success: false,
        error: 'Código de verificação expirado. Solicite um novo código.'
      }
    }

    if (usuario.resetToken !== code) {
      return {
        success: false,
        error: 'Código de verificação inválido'
      }
    }

    await clearAuthCode(email)

    return {
      success: true,
      data: {
        id: usuario.id,
        email: usuario.email,
        nome: usuario.nome,
        auth2F: usuario.auth2F
      }
    }

  } catch (error) {
    console.error('Erro ao verificar código de autenticação:', error)
    return {
      success: false,
      error: 'Erro interno do servidor'
    }
  }
}

/**
 * Limpa o código de autenticação do usuário
 * @param email - Email do usuário
 * @returns Object com sucesso/erro
 */
export async function clearAuthCode(email: string) {
  try {
    await prisma.usuario.update({
      where: { email: email.toLowerCase().trim() },
      data: {
        resetToken: null,
        resetTokenExpiresAt: null,
        resetTokenRequestedAt: null,
      }
    })

    return {
      success: true,
      message: 'Código de autenticação removido com sucesso'
    }

  } catch (error) {
    console.error('Erro ao limpar código de autenticação:', error)
    return {
      success: false,
      error: 'Erro ao limpar código de autenticação'
    }
  }
}


export async function cleanupExpiredCodes(email?: string) {
  try {
    const whereClause = {
      resetTokenExpiresAt: {
        lt: new Date()
      },
      ...(email && { email: email.toLowerCase().trim() })
    }

    const result = await prisma.usuario.updateMany({
      where: whereClause,
      data: {
        resetToken: null,
        resetTokenExpiresAt: null,
        resetTokenRequestedAt: null,
      }
    })

    return {
      success: true,
      message: `${result.count} código(s) expirado(s) removido(s)`
    }

  } catch (error) {
    console.error('Erro ao limpar códigos expirados:', error)
    return {
      success: false,
      error: 'Erro ao limpar códigos expirados'
    }
  }
}


export async function generateAuthCode(email: string, expirationMinutes: number = 5) {
  try {
   
    const code = Math.floor(100000 + Math.random() * 900000).toString()
 
    const expiresAt = new Date()
    expiresAt.setMinutes(expiresAt.getMinutes() + expirationMinutes)

    const usuario = await prisma.usuario.update({
      where: { email: email.toLowerCase().trim() },
      data: {
        resetToken: code,
        resetTokenExpiresAt: expiresAt,
        resetTokenRequestedAt: new Date(),
      }
    })

    return {
      success: true,
      data: {
        code,
        expiresAt,
        email: usuario.email
      }
    }

  } catch (error) {
    console.error('Erro ao gerar código de autenticação:', error)
    return {
      success: false,
      error: 'Erro ao gerar código de autenticação'
    }
  }

  
}
