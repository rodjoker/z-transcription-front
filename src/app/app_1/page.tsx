// src/app/app_1/page.tsx
'use client';

import TopBar from '@/components/TopBar';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function App1Page() {
  const router = useRouter();

  useEffect(() => {
    const accessToken = localStorage.getItem('zendesk_access_token');
    if (!accessToken) {
      // Si no hay token, redirigir al login
      router.push('/');
    }
  }, [router]);

  // Aquí puedes usar el token para hacer llamadas a la API de Zendesk.
  // Por ejemplo:
  // const fetchZendeskData = async () => {
  //   const response = await fetch('https://{subdomain}.zendesk.com/api/v2/tickets.json', {
  //     headers: {
  //       'Authorization': `Bearer ${accessToken}`,
  //     },
  //   });
  //   const data = await response.json();
  //   console.log(data);
  // };
  // fetchZendeskData();

  return (
    <div className="flex flex-col min-h-screen">
      <TopBar />
      <div className="flex flex-grow justify-center items-center">
      <h1 className="text-4xl text-gray-500 ">Página de la App 1</h1>
      <p>Bienvenido. Estás autenticado.</p>
      </div>
      {/* Contenido de la aplicación */}
    </div>
  );
}