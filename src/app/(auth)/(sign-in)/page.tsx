"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { loginUser, forgotPassword } from "../../../services/auth"; 
import { loginSuccess } from "@/store/authSlice";

const Login = () => {
  const router = useRouter();
  const dispatch = useDispatch(); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await loginUser(email, password);
      localStorage.setItem("token", data.token);

      dispatch(
        loginSuccess({
          token: data.token,
          email: data.email,
        })
      );

      router.push("/admin/dashboard");
    } catch (err) {
      setMessage("Identifiants incorrects");
      setSuccessMessage("");
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await forgotPassword(email); 
      setSuccessMessage(data.message || "Lien envoyé sur votre email");
      setMessage("");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Erreur lors de l'envoi du lien");
      setSuccessMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div
        className="bg-white shadow-xl rounded-3xl flex overflow-hidden max-w-7xl w-full mx-auto"
        style={{ minWidth: "900px", minHeight: "700px" }}
      >
        <div
          className="w-1/2 p-16 flex items-center justify-center text-white"
          style={{
            background: "linear-gradient(135deg, #94e03e 0%, #6b1fc1 100%)",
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
            <h2 className="text-3xl font-bold" style={{ color: "#94e03e" }}>
              {forgotPasswordMode ? "Réinitialiser le mot de passe" : "Bienvenue"}
            </h2>
            <p className="text-gray-500 text-sm">
              {forgotPasswordMode
                ? "Entrez votre email pour recevoir un lien de réinitialisation"
                : "Connectez-vous à votre compte"}
            </p>
          </div>

          <form
            onSubmit={forgotPasswordMode ? handleForgotPassword : handleSubmit}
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
                    {showPassword ? "🙈" : "👁️"}
                  </span>
                </div>

                <div
                  className="text-right text-sm cursor-pointer hover:underline"
                  style={{ color: "#94e03e" }}
                  onClick={() => setForgotPasswordMode(true)}
                >
                  Mot de passe oublié ?
                </div>
              </>
            )}

            <button
              type="submit"
              className="font-bold py-4 rounded-lg hover:bg-green-700 transition"
              style={{ backgroundColor: "#94e03e", color: "white" }}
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

          {message && <p className="mt-4 text-center text-red-600">{message}</p>}
          {successMessage && <p className="mt-4 text-center text-green-600">{successMessage}</p>}
        </div>
      </div>
    </div>
  );
};

export default Login;
