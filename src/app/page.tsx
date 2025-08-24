'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoginCard from '../components/LoginCard';

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    // Si la URL contiene un token de acceso, significa que el usuario ya se autenticó.
    const urlParams = new URLSearchParams(window.location.search);
    const accessToken = urlParams.get('access_token');
    const refreshToken = urlParams.get('refresh_token');

    if (accessToken) {
      // Guarda los tokens de forma segura
      localStorage.setItem('zendesk_access_token', accessToken);
      if (refreshToken) {
        localStorage.setItem('zendesk_refresh_token', refreshToken);
      }
      
      // Limpia los parámetros de la URL para mayor seguridad y estética
      window.history.replaceState({}, document.title, window.location.pathname);
      
      // Redirige a la página principal de la aplicación, por ejemplo, app_1
      router.push('/app_1');
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <LoginCard />
    </div>
  );
}