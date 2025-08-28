"use client";
import React, { useState } from 'react';
import axios from 'axios';
import { loginUser } from "../../../services/auth";
import { useRouter } from 'next/navigation';


const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    try {
        const { data } = await loginUser(email, password);
console.log(data)

      localStorage.setItem('token', data.token);

      router.push('/admin/dashboard');
    } catch (err) {
        setMessage('Identifiants incorrects');
    }
  }; 

   
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div
        className="bg-white shadow-xl rounded-3xl flex overflow-hidden max-w-7xl w-full mx-auto"
        style={{ minWidth: '900px', minHeight: '700px' }}
      >
        <div
          className="w-1/2 p-16 flex items-center justify-center text-white"
          style={{
            background: 'linear-gradient(135deg, #94e03e 0%, #6b1fc1 100%)',
          }}
        >
          <img
            src="/images/logo-SDSP.png"
            alt="Logo Salle de Sport"
            className="h-52 object-contain"
          />
        </div>

        <div className="w-1/2 p-16 flex flex-col justify-center items-center">
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-3xl font-bold" style={{ color: '#94e03e' }}>
              {forgotPasswordMode ? "Réinitialiser le mot de passe" : "Bienvenue"}
            </h2>
            <p className="text-gray-500 text-sm">
              {forgotPasswordMode
                ? "Entrez votre email pour recevoir un lien de réinitialisation"
                : "Connectez-vous à votre compte"}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col space-y-4 w-full max-w-md"
          >
            <input
              type="email"
              placeholder="Adresse e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-4 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#94e03e]"
              required
            />

            {!forgotPasswordMode && (
              <>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="px-4 py-4 w-full border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#94e03e]"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (

                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a10.05 10.05 0 012.027-3.368m1.362-1.362A9.969 9.969 0 0112 5c4.477 0 8.268 2.943 9.542 7a10.048 10.048 0 01-4.132 5.411M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" />
                      </svg>
                    )}
                  </span>
                </div>

                <div
                  className="text-right text-sm cursor-pointer hover:underline"
                  style={{ color: '#94e03e' }}
                  onClick={() => setForgotPasswordMode(true)}
                >
                  Mot de passe oublié ?
                </div>
              </>
            )}

            <button
              type="submit"
              className="font-bold py-4 rounded-lg hover:bg-green-700 transition"
              style={{ backgroundColor: '#94e03e', color: 'white' }}
            >
              {forgotPasswordMode ? "Envoyer le lien" : "Se connecter"}
            </button>

            {forgotPasswordMode && (
              <div
                className="text-sm text-gray-500 text-center mt-4 cursor-pointer hover:underline"
                onClick={() => setForgotPasswordMode(false)}
              >
                ← Retour à la connexion
              </div>
            )}
          </form>

          {!forgotPasswordMode && (
            <>
              <div className="my-6 flex items-center w-full max-w-md">
                <hr className="flex-grow border-gray-300" />
                <span className="mx-2 text-gray-400 text-sm">Ou se connecter avec</span>
                <hr className="flex-grow border-gray-300" />
              </div>

              <div className="flex gap-4 mb-6 w-full max-w-md">
                <button className="flex-1 border border-gray-300 rounded-lg py-3 flex items-center justify-center gap-2">
                  <img src="/images/google.png" alt="Google" className="h-5" />
                  Google
                </button>
              </div>
            </>
          )}

          {message && (
            <p className="mt-4 text-center" style={{ color: '#6b1fc1' }}>
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
