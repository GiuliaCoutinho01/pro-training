
const weakPasswords = new Set([
  '123456',
  '123456789',
  '12345678',
  '12345',
  'qwerty',
  'abc123',
  'password',
  'senha',
  '111111',
  '123123',
  'iloveyou',
  'admin',
  'welcome',
  'monkey',
  'dragon',
  'football',
  'letmein',
  'starwars',
  'google',
  'princess',
  '1234abcd',
  'abcd1234',
  'qwerty123',
  '1q2w3e4r',
  'zaq12wsx',
  'qazwsx',
  'passw0rd',
  'default',
  'test123',
]);

export type PasswordStrength = 'weak' | 'medium' | 'strong';

export interface PasswordValidationResult {
  strength: PasswordStrength;
  isValid: boolean;
  errors: string[];
  suggestions: string[];
}

/**
 * Valida e classifica a força da senha
 */
export function getPasswordStrength(password: string): PasswordStrength {
  const minLength = 8;
  const strongRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/;
  const mediumRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

 
  if (weakPasswords.has(password.toLowerCase())) {
    return 'weak';
  }

  if (strongRegex.test(password)) {
    return 'strong';
  }

  if (mediumRegex.test(password) && password.length >= minLength) {
    return 'medium';
  }

  return 'weak';
}

/**
 * Valida
 *  senha com detalhes completos sobre problemas encontrados
 */

export function validatePassword(password: string): PasswordValidationResult {
  const errors: string[] = [];
  const suggestions: string[] = [];
  

  if (password.length < 8) {
    errors.push('A senha deve ter no mínimo 8 caracteres');
    suggestions.push('Use pelo menos 8 caracteres');
  }

  if (weakPasswords.has(password.toLowerCase())) {
    errors.push('Esta senha é muito comum e fácil de adivinhar');
    suggestions.push('Evite senhas comuns como "123456", "password", etc.');
  }
  

  if (!/[a-z]/.test(password)) {
    errors.push('A senha deve conter pelo menos uma letra minúscula');
    suggestions.push('Inclua letras minúsculas (a-z)');
  }
  

  if (!/[A-Z]/.test(password)) {
    errors.push('A senha deve conter pelo menos uma letra maiúscula');
    suggestions.push('Inclua letras maiúsculas (A-Z)');
  }

  if (!/\d/.test(password)) {
    errors.push('A senha deve conter pelo menos um número');
    suggestions.push('Inclua números (0-9)');
  }
  

  if (!/[@$!%*?&]/.test(password)) {
    errors.push('A senha deve conter pelo menos um caractere especial');
    suggestions.push('Inclua caracteres especiais (@$!%*?&)');
  }
  
 
  if (/(.)\1{2,}/.test(password)) {
    errors.push('A senha não deve conter caracteres repetidos em sequência');
    suggestions.push('Evite repetir o mesmo caractere várias vezes seguidas');
  }
  
  // Verifica sequências numéricas
  if (/012|123|234|345|456|567|678|789/.test(password) || 
      /987|876|765|654|543|432|321|210/.test(password)) {
    errors.push('A senha não deve conter sequências numéricas');
    suggestions.push('Evite sequências como "123" ou "987"');
  }
  
  const strength = getPasswordStrength(password);
  const isValid = errors.length === 0 && strength !== 'weak';
  
  return {
    strength,
    isValid,
    errors,
    suggestions
  };
}

/**
 * Função simplificada que retorna apenas se a senha é válida
 */


export function isPasswordValid(password: string): boolean {
  return validatePassword(password).isValid;
}

