'use client';

import React from 'react';

const zendeskConfig = {
  clientId: process.env.NEXT_PUBLIC_TU_CLIENT_ID, 
  subdomain:  process.env.NEXT_PUBLIC_TU_SUBDOMINIO, 
  redirectUri: process.env.NEXT_PUBLIC_REDIRECT_URI || 'http://localhost:3001/auth/callback', // Asegúrate de que esta URI esté registrada en tu app de Zendesk
};

export default function LoginCard() {
  const handleLogin = () => {
  
    const authUrl = `https://${zendeskConfig.subdomain}.zendesk.com/oauth/authorizations/new?response_type=code&redirect_uri=${encodeURIComponent(zendeskConfig.redirectUri)}&client_id=${zendeskConfig.clientId}&scope=read%20write`;
 
    // Redirige al usuario
    window.location.href = authUrl;
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-sm w-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">Transcription Call-Chat</h2>
        <p className="mt-2 text-sm text-gray-600">
          Por favor, inicia sesión con tu cuenta de Zendesk para continuar.
        </p>
      </div>
      <div className="mt-6">
        <button 
          onClick={handleLogin}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Iniciar sesión con Zendesk
        </button>
      </div>
    </div>
  );
}