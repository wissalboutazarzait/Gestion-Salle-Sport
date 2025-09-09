"use client";

import { useEffect, useState, ChangeEvent } from "react";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import {
  fetchMembers,
  addMember,
  editMember,
  removeMember,
  fetchPlans,
  fetchUserOptions,
} from "@/store/membershipSlice";
import { Member, Plan, UserOption } from "@/services/membership";

export default function MembershipPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { members, plans, userOptions, loading, error } = useSelector(
    (state: RootState) => state.membership
  );

  const [activeTab, setActiveTab] = useState<"liste" | "plan">("liste");
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<number | null>(null);

  const [memberFormData, setMemberFormData] = useState<Omit<Member, "id">>({
    userId: 0,
    userName: "",
    email: "",
    startDate: "",
    expiryDate: "",
    amountToPay: 0,
    paidAmount: 0,
    plan: { name: "", months: 0 },
    userStatus: "",
    paymentStatus: undefined,
    paymentMethod: "",
  });

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const paginatedMembers = members.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.ceil(members.length / pageSize);

  useEffect(() => {
    dispatch(fetchUserOptions());
    dispatch(fetchPlans());
    dispatch(fetchMembers());
  }, [dispatch]);

  useEffect(() => {
    if (memberFormData.plan.name && memberFormData.startDate && memberFormData.expiryDate) {
      const start = new Date(memberFormData.startDate);
      const end = new Date(memberFormData.expiryDate);
      const monthsDiff = ((end.getFullYear() - start.getFullYear()) * 12) + (end.getMonth() - start.getMonth()) + 1;
      
      const fullPlan = plans.find(p => p.name === memberFormData.plan.name);
      if (fullPlan) {
        const total = monthsDiff * fullPlan.monthlyPrice * (1 - fullPlan.discount / 100);
        setMemberFormData(prev => ({ ...prev, amountToPay: total }));
      }
    }
  }, [memberFormData.plan, memberFormData.startDate, memberFormData.expiryDate, plans]);

  const handleMemberChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "userId") {
      const u = userOptions.find((u) => u.id === Number(value));
      setMemberFormData({ ...memberFormData, userId: Number(value), email: u?.email || "" });
    } else if (name === "plan") {
      const p = plans.find((p) => p.id === Number(value));
      if (p) setMemberFormData({ ...memberFormData, plan: { name: p.name, months: p.months } });
    } else if (name === "paidAmount") {
      setMemberFormData({ ...memberFormData, [name]: Number(value) });
    } else {
      setMemberFormData({ ...memberFormData, [name]: value });
    }
  };

  const validateForm = (): string | null => {
    const { startDate, expiryDate, paidAmount, amountToPay, userId, plan } = memberFormData;
    if (userId === 0) return "Veuillez sélectionner un utilisateur.";
    if (!plan.name) return "Veuillez sélectionner un plan.";
    if (!startDate || !expiryDate) return "Veuillez renseigner les dates.";
    if (new Date(expiryDate) <= new Date(startDate)) return "La date d'expiration doit être après la date de début.";
    if (paidAmount < 0 || paidAmount > amountToPay) return "Le montant payé est invalide.";
    return null;
  };

  const handleMemberSubmit = async () => {
    const errorMsg = validateForm();
    if (errorMsg) {
      setFormError(errorMsg);
      return;
    }

    setFormError(null);

    try {
      if (editingMemberId !== null) {
        await dispatch(editMember({ id: editingMemberId, ...memberFormData })).unwrap();
        setSuccessMessage("Membre modifié avec succès !");
      } else {
        await dispatch(addMember(memberFormData)).unwrap();
        setSuccessMessage("Membre ajouté avec succès !");
      }

      setTimeout(() => setSuccessMessage(null), 3000);
      setMemberFormData({
        userId: 0,
        userName: "",
        email: "",
        startDate: "",
        expiryDate: "",
        amountToPay: 0,
        paidAmount: 0,
        plan: { name: "", months: 0 },
        userStatus: "",
        paymentStatus: undefined,
        paymentMethod: "",
      });
      setEditingMemberId(null);
      setShowMemberForm(false);
    } catch {
      setFormError("Erreur lors de l'enregistrement.");
    }
  };

  const handleMemberDelete = async (id: number) => {
    try {
      await dispatch(removeMember(id)).unwrap();
      setSuccessMessage("Membre supprimé avec succès !");
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch {
      setFormError("Erreur lors de la suppression.");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Gestion des Membres</h1>

      {error && <div className="bg-red-500 text-white px-4 py-2 rounded mb-4">{error}</div>}
      {formError && <div className="bg-red-500 text-white px-4 py-2 rounded mb-4">{formError}</div>}
      {successMessage && <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded">{successMessage}</div>}

      <div className="flex gap-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("liste")}
          className={`px-4 py-2 font-medium ${activeTab === "liste" ? "border-b-2 border-green-600 text-green-600" : "text-gray-500 hover:text-green-500"}`}
        >
          Liste des Membres
        </button>
        <button
          onClick={() => setActiveTab("plan")}
          className={`px-4 py-2 font-medium ${activeTab === "plan" ? "border-b-2 border-green-600 text-green-600" : "text-gray-500 hover:text-green-500"}`}
        >
          Plans
        </button>
      </div>

      {loading && <p>Chargement...</p>}

      {activeTab === "liste" && (
        <div className="bg-white shadow-lg rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Liste des Membres</h2>
            <button
              onClick={() => setShowMemberForm(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              + Ajouter un Membre
            </button>
          </div>

          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600">
                <th className="p-3">Utilisateur</th>
                <th className="p-3">Période</th>
                <th className="p-3">Montant à payer</th>
                <th className="p-3">Montant payé</th>
                <th className="p-3">Plan</th>
                <th className="p-3">Statut utilisateur</th>
                <th className="p-3">Statut paiement</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedMembers.map((member) => (
                <tr key={member.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                  <td className="p-3">{userOptions.find(u => u.id === member.userId)?.name}<br/><span className="text-gray-400 text-xs">{member.email}</span></td>
                  <td className="p-3">{member.startDate} → {member.expiryDate}</td>
                  <td className="p-3">{member.amountToPay} DH</td>
                  <td className="p-3">{member.paidAmount} DH</td>
                  <td className="p-3">{member.plan.name} ({member.plan.months} mois)</td>
                  <td className="p-3">{member.userStatus}</td>
                  <td className="p-3">{member.paymentStatus || "—"}</td>
                  <td className="p-3 flex justify-center gap-2">
                    <button
                      className="text-blue-500 hover:scale-110 transition"
                      onClick={() => { setEditingMemberId(member.id); setMemberFormData({ ...member }); setShowMemberForm(true); }}
                    >
                      ✏️
                    </button>
                    <button
                      className="text-red-500 hover:scale-110 transition"
                      onClick={() => handleMemberDelete(member.id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-end gap-2 mt-4">
              <button disabled={currentPage===1} onClick={() => setCurrentPage(prev => Math.max(prev-1,1))} className="px-2 py-1 border rounded">Précédent</button>
              <span className="px-2 py-1">{currentPage}/{totalPages}</span>
              <button disabled={currentPage===totalPages} onClick={() => setCurrentPage(prev => Math.min(prev+1,totalPages))} className="px-2 py-1 border rounded">Suivant</button>
            </div>
          )}
        </div>
      )}

      {activeTab === "plan" && (
        <div className="bg-white shadow-lg rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Plans Disponibles</h2>
          </div>

          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600">
                <th className="p-3">Nom</th>
                <th className="p-3">Durée (mois)</th>
                <th className="p-3">Prix mensuel</th>
                <th className="p-3">Remise</th>
                <th className="p-3">Jours ajoutés</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr key={plan.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                  <td className="p-3">{plan.name}</td>
                  <td className="p-3">{plan.months}</td>
                  <td className="p-3">{plan.monthlyPrice} DH</td>
                  <td className="p-3">{plan.discount} %</td>
                  <td className="p-3">{plan.ADDEDAYS}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showMemberForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative">
            <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-800" onClick={() => setShowMemberForm(false)}>
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              {editingMemberId ? "Modifier un Membre" : "Ajouter un Membre"}
            </h2>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Membership Details</h3>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-1">Utilisateur</label>
                  <select name="userId" value={memberFormData.userId} onChange={handleMemberChange} className="border p-2 rounded w-full">
                    <option value={0}>Sélectionner un utilisateur</option>
                    {userOptions.map(u => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
                  </select>
                </div>

                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-1">Plan</label>
                  <select name="plan" value={memberFormData.plan.name} onChange={handleMemberChange} className="border p-2 rounded w-full">
                    <option value="">Sélectionner un plan</option>
                    {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1 flex flex-col">
                    <label className="text-gray-700 font-medium mb-1">Date de début</label>
                    <input type="date" name="startDate" value={memberFormData.startDate} onChange={handleMemberChange} className="border p-2 rounded"/>
                  </div>
                  <div className="flex-1 flex flex-col">
                    <label className="text-gray-700 font-medium mb-1">Date d'expiration</label>
                    <input type="date" name="expiryDate" value={memberFormData.expiryDate} onChange={handleMemberChange} className="border p-2 rounded"/>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Payment Details</h3>
              <div className="flex gap-4">
                <div className="flex-1 flex flex-col">
                  <label className="text-gray-700 font-medium mb-1">Montant payé</label>
                  <input type="number" name="paidAmount" value={memberFormData.paidAmount} onChange={handleMemberChange} className="border p-2 rounded"/>
                </div>
                <div className="flex-1 flex flex-col">
                  <label className="text-gray-700 font-medium mb-1">Méthode de paiement</label>
                  <input type="text" name="paymentMethod" value={memberFormData.paymentMethod} onChange={handleMemberChange} className="border p-2 rounded"/>
                </div>
              </div>
            </div>

            <button 
              onClick={handleMemberSubmit} 
              className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:opacity-50" 
              disabled={loading}
            >
              {editingMemberId ? "Modifier" : "Ajouter"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
