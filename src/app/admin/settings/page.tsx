"use client";

import { useState, useEffect } from "react";
import { getBusinessHours, updateBusinessHour, OpeningHourDTO } from "@/services/settings";

type TabType = "general" | "opening-hours" | "breaks-holidays";

interface DayData extends OpeningHourDTO {}

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [loading, setLoading] = useState(true);
  const [openingHours, setOpeningHours] = useState<Record<number, DayData>>({});

  const dayNumberToLabel = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

  // La Récupération des horaires depuis l'API
  useEffect(() => {
    const fetchHours = async () => {
      try {
        const hours = await getBusinessHours();
        const mapped: Record<number, DayData> = {};
        hours.forEach((h) => {
          mapped[h.day] = h;
        });
        setOpeningHours(mapped);
        setLoading(false);
      } catch (err) {
        console.error("Erreur lors de la récupération des horaires:", err);
        setLoading(false);
      }
    };
    fetchHours();
  }, []);

  const handleChange = (
    day: number,
    field: keyof DayData,
    value: string | boolean
  ) => {
    setOpeningHours((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const handleSave = async (day: number) => {
    try {
      const data = openingHours[day];
      await updateBusinessHour(day, data);
      alert(`Horaires de ${dayNumberToLabel[day]} mis à jour avec succès !`);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la mise à jour des horaires.");
    }
  };

  if (loading) return <p className="p-4">Chargement...</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-6">Paramètres</h2>

        {/* Navigation par onglets */}
        <div className="flex border-b border-gray-200 mb-6">
          {["general", "opening-hours", "breaks-holidays"].map((tab) => (
            <button
              key={tab}
              className={`py-2 px-4 font-medium ${
                activeTab === tab ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"
              }`}
              onClick={() => setActiveTab(tab as TabType)}
            >
              {tab === "general"
                ? "Général"
                : tab === "opening-hours"
                ? "Horaires d'ouverture"
                : "Pauses et jours fériés"}
            </button>
          ))}
        </div>

        {/* Onglet Général */}
        {activeTab === "general" && (
          <div className="p-4">
            <p className="text-gray-500">Les paramètres généraux s'afficheront ici.</p>
          </div>
        )}

        {/* Onglet Horaires d'ouverture */}
        {activeTab === "opening-hours" && (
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
                {Object.values(openingHours).map((data, index) => (
                  <tr key={data.day} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="py-3 px-4 font-medium">{dayNumberToLabel[data.day]}</td>
                    <td className="py-3 px-4">
                      <label className="flex items-center space-x-2">
                        <span className="text-sm">{data.enabled ? "Ouvert" : "Fermé"}</span>
                        <input
                          type="checkbox"
                          checked={data.enabled}
                          onChange={(e) => handleChange(data.day, "enabled", e.target.checked)}
                          className="h-4 w-4 text-blue-600 rounded"
                        />
                      </label>
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="time"
                        value={data.open}
                        disabled={!data.enabled}
                        onChange={(e) => handleChange(data.day, "open", e.target.value)}
                        className="w-32 border rounded px-3 py-2 text-sm"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="time"
                        value={data.close}
                        disabled={!data.enabled}
                        onChange={(e) => handleChange(data.day, "close", e.target.value)}
                        className="w-32 border rounded px-3 py-2 text-sm"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={data.gender}
                        onChange={(e) => handleChange(data.day, "gender", e.target.value)}
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="">Sélectionner</option>
                        <option value="M">M</option>
                        <option value="F">F</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleSave(data.day)}
                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                      >
                        Enregistrer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Onglet Pauses et jours fériés */}
        {activeTab === "breaks-holidays" && (
          <div>
            <p className="text-gray-500">Gérer les pauses et jours fériés ici.</p>
          </div>
        )}
      </div>
    </div>
  );
}
