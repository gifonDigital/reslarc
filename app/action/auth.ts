'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAdmin(formData: FormData) {
  const email = formData.get('email');
  const password = formData.get('password');

  // Replace with your actual logic (e.g., check against DB or Env variables)
  const isAdmin = email === process.env.ADMIN_EMAIL && 
                  password === process.env.ADMIN_PASSWORD;

  if (isAdmin) {
    const cookieStore = await cookies();
    
    // Set a secure, HttpOnly cookie
    cookieStore.set('admin_session', 'true', {
      httpOnly: true,
      secure: true, // Only over HTTPS (Vercel handles this)
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 hours
    });

    redirect('/admin');
  } else {
    return { error: 'Invalid credentials' };
  }
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
  redirect('/login');
}