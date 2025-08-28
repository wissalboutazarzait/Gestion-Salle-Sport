"use client";

import { useState } from "react";
import Head from "next/head";

interface AccessLog {
  userProfile: string; 
  checkInDate: string; 
  checkOutDate: string; 
  realTimeSpent: string; 
  sessionDuration: string; 
  accessStatus: "granted" | "denied" | string; 
}

interface Props {
  data?: AccessLog[];
}

export default function AccessLogList({ data }: Props) {
  const [logs, setLogs] = useState<AccessLog[]>(data || []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Head>
        <title>Liste des accès</title>
        <meta name="description" content="Gérer les journaux d'accès" />
      </Head>

      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Liste des accès</h1>

        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 font-semibold text-gray-700">Nom d'utilisateur</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Date d'entrée</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Date de sortie</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Temps réel passé</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Durée de la session</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Statut d'accès</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="py-3 px-4">{log.userProfile || "N/A"}</td>
                  <td className="py-3 px-4">{log.checkInDate || "N/A"}</td>
                  <td className="py-3 px-4">{log.checkOutDate || "N/A"}</td>
                  <td className="py-3 px-4">{log.realTimeSpent || "N/A"}</td>
                  <td className="py-3 px-4">{log.sessionDuration || "N/A"}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        log.accessStatus === "granted"
                          ? "bg-green-100 text-green-800"
                          : log.accessStatus === "denied"
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {log.accessStatus === "granted"
                        ? "Autorisé"
                        : log.accessStatus === "denied"
                        ? "Refusé"
                        : "N/A"}
                    </span>
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-4 px-4 text-center text-gray-500">
                    Aucun journal d'accès disponible.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
