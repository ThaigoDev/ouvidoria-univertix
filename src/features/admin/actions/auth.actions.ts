'use server';

import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { createSessionToken, SESSION_COOKIE_NAME, SESSION_MAX_AGE } from '@/lib/auth';

export async function loginAction(username: string, password: string) {
  try {
    const validUsername = process.env.ADMIN_USERNAME;
    const validPasswordHash = process.env.ADMIN_PASSWORD_HASH;

    if (!validUsername || !validPasswordHash) {
      return { success: false, error: 'Credenciais de administrador não configuradas no servidor.' };
    }

    if (username !== validUsername) {
      return { success: false, error: 'Usuário ou senha inválidos.' };
    }

    const senhaValida = await bcrypt.compare(password, validPasswordHash);
    if (!senhaValida) {
      return { success: false, error: 'Usuário ou senha inválidos.' };
    }

    const token = await createSessionToken(username);
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: SESSION_MAX_AGE,
      path: '/',
    });

    return { success: true };
  } catch (error) {
    console.error('[LOGIN_ACTION_ERROR]', error);
    return { success: false, error: 'Erro interno ao processar o login.' };
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}