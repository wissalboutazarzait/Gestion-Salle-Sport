"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import { fetchBusinessHours, saveBusinessHour, updateLocalHour } from "@/store/settingsSlice";

const dayNumberToLabel = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];

export default function Settings() {
  const dispatch = useDispatch<AppDispatch>();
  const { openingHours, loading } = useSelector((state: RootState) => state.settings);
  const [activeTab, setActiveTab] = React.useState<"general"|"opening-hours"|"breaks-holidays">("general");

  useEffect(() => { dispatch(fetchBusinessHours()); }, [dispatch]);

  if (loading) return <p className="p-4">Chargement...</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-6">Paramètres</h2>

        {/* Navigation onglets */}
        <div className="flex border-b border-gray-200 mb-6">
          {["general","opening-hours","breaks-holidays"].map(tab => (
            <button key={tab} className={`py-2 px-4 font-medium ${activeTab===tab ? "text-blue-600 border-b-2 border-blue-600":"text-gray-500"}`} onClick={()=>setActiveTab(tab as any)}>
              {tab==="general" ? "Général" : tab==="opening-hours" ? "Horaires d'ouverture" : "Pauses et jours fériés"}
            </button>
          ))}
        </div>

        {activeTab==="general" && <div className="p-4 text-gray-500">Les paramètres généraux s'afficheront ici.</div>}

        {activeTab==="opening-hours" && (
          <div className="overflow-x-auto">
            <table className="min-w-full mb-6">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-3 px-4 text-left font-semibold text-gray-700">Jour</th>
                  <th className="py-3 px-4 text-left font-semibold text-gray-700">Statut</th>
                  <th className="py-3 px-4 text-left font-semibold text-gray-700">Ouverture</th>
                  <th className="py-3 px-4 text-left font-semibold text-gray-700">Fermeture</th>
                  <th className="py-3 px-4 text-left font-semibold text-gray-700">Genre</th>
                  <th className="py-3 px-4 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(openingHours).map(data => (
                  <tr key={data.day} className="bg-white hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{dayNumberToLabel[data.day]}</td>
                    <td className="py-3 px-4">
                      <label className="flex items-center space-x-2">
                        <span className="text-sm">{data.enabled ? "Ouvert":"Fermé"}</span>
                        <input type="checkbox" checked={data.enabled} onChange={e=>dispatch(updateLocalHour({day:data.day,field:"enabled",value:e.target.checked}))} className="h-4 w-4 text-blue-600 rounded"/>
                      </label>
                    </td>
                    <td className="py-3 px-4">
                      <input type="time" value={data.open} disabled={!data.enabled} onChange={e=>dispatch(updateLocalHour({day:data.day,field:"open",value:e.target.value}))} className="w-32 border rounded px-3 py-2 text-sm"/>
                    </td>
                    <td className="py-3 px-4">
                      <input type="time" value={data.close} disabled={!data.enabled} onChange={e=>dispatch(updateLocalHour({day:data.day,field:"close",value:e.target.value}))} className="w-32 border rounded px-3 py-2 text-sm"/>
                    </td>
                    <td className="py-3 px-4">
                      <select value={data.gender} onChange={e=>dispatch(updateLocalHour({day:data.day,field:"gender",value:e.target.value}))} className="border rounded px-2 py-1 text-sm">
                        <option value="">Sélectionner</option>
                        <option value="M">M</option>
                        <option value="F">F</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <button onClick={()=>dispatch(saveBusinessHour({day:data.day,data}))} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">Enregistrer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab==="breaks-holidays" && <div className="text-gray-500">Gérer les pauses et jours fériés ici.</div>}
      </div>
    </div>
  );
}
