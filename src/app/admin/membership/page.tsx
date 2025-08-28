"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import { X } from "lucide-react";
import {
  getUserOptions,
  getPlans,
  getMembers,
  createMember,
  updateMember,
  deleteMember,
  Member,
  Plan,
  UserOption,
} from "@/services/membership";

const MembershipPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"liste" | "plan">("liste");

  const [userOptions, setUserOptions] = useState<UserOption[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [members, setMembers] = useState<Member[]>([]);

  // Membres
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
    plan: { id: 0, name: "", months: 0, monthlyPrice: 0, discount: 0, ADDEDAYS: 0 },
    planName: "",
    userStatus: "",
    paymentStatus: undefined,
    paymentMethod: "",
  });
  const [showMemberDetails, setShowMemberDetails] = useState<Member | null>(null);

  // Plans
  const [showPlanForm, setShowPlanForm] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState<number | null>(null);
  const [planFormData, setPlanFormData] = useState<Omit<Plan, "id">>({
    name: "",
    months: 1,
    monthlyPrice: 0,
    discount: 0,
    ADDEDAYS: 0,
  });

  //  Charger les données
  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersResp = await getUserOptions();
        const plansResp = await getPlans();
        const membersResp = await getMembers();

        setUserOptions(usersResp.data);
        setPlans(plansResp.data);
        setMembers(membersResp.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  // Handlers Membres
  const handleMemberChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "userId") {
      const selectedUser = userOptions.find((u) => u.id === Number(value));
      setMemberFormData({
        ...memberFormData,
        userId: Number(value),
        userName: selectedUser?.name || "",
        email: selectedUser?.email || "",
      });
    } else if (name === "plan") {
      const selectedPlan = plans.find((p) => p.id === Number(value));
      if (selectedPlan) {
        setMemberFormData({
          ...memberFormData,
          plan: selectedPlan,
          planName: selectedPlan.name,
        });
      }
    } else if (name === "amountToPay" || name === "paidAmount") {
      setMemberFormData({ ...memberFormData, [name]: Number(value) });
    } else {
      setMemberFormData({ ...memberFormData, [name]: value });
    }
  };

  const handleMemberSubmit = async () => {
    try {
      if (editingMemberId !== null) {
        await updateMember(editingMemberId, memberFormData);
      } else {
        await createMember(memberFormData);
      }

      const membersResp = await getMembers();
      setMembers(membersResp.data);

      setMemberFormData({
        userId: 0,
        userName: "",
        email: "",
        startDate: "",
        expiryDate: "",
        amountToPay: 0,
        paidAmount: 0,
        plan: { id: 0, name: "", months: 0, monthlyPrice: 0, discount: 0, ADDEDAYS: 0 },
        planName: "",
        userStatus: "",
        paymentStatus: undefined,
        paymentMethod: "",
      });
      setEditingMemberId(null);
      setShowMemberForm(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleMemberDelete = async (id: number) => {
    try {
      await deleteMember(id);
      const membersResp = await getMembers();
      setMembers(membersResp.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleViewDetails = (member: Member) => setShowMemberDetails(member);

  // Handlers Plans
  const handlePlanChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPlanFormData({
      ...planFormData,
      [name]: ["months", "monthlyPrice", "discount", "ADDEDAYS"].includes(name) ? Number(value) : value,
    });
  };

  const handlePlanSubmit = () => {
    if (editingPlanId !== null) {
      setPlans(plans.map((p) => (p.id === editingPlanId ? { id: p.id, ...planFormData } : p)));
    } else {
      const newPlan: Plan = {
        id: plans.length ? Math.max(...plans.map((p) => p.id)) + 1 : 1,
        ...planFormData,
      };
      setPlans([...plans, newPlan]);
    }
    setPlanFormData({ name: "", months: 1, monthlyPrice: 0, discount: 0, ADDEDAYS: 0 });
    setEditingPlanId(null);
    setShowPlanForm(false);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Gestion des Membres</h1>

      {/* Onglets */}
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

      {/* Liste Membres */}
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
              {members.map((member) => (
                <tr key={member.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                  <td className="p-3">{member.userName}<br /><span className="text-gray-400 text-xs">{member.email}</span></td>
                  <td className="p-3">{member.startDate} → {member.expiryDate}</td>
                  <td className="p-3">{member.amountToPay} DH</td>
                  <td className="p-3">{member.paidAmount} DH</td>
                  <td className="p-3">{member.plan.name}</td>
                  <td className="p-3">{member.userStatus}</td>
                  <td className="p-3">{member.paymentStatus || "—"}</td>
                  <td className="p-3 flex justify-center gap-2">
                    <button className="text-blue-500 hover:scale-110 transition" onClick={() => handleViewDetails(member)}>👁️</button>
                    <button className="text-red-500 hover:scale-110 transition" onClick={() => handleMemberDelete(member.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Liste Plans */}
      {activeTab === "plan" && (
        <div className="bg-white shadow-lg rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Plans Disponibles</h2>
            <button
              onClick={() => setShowPlanForm(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              + Ajouter un Plan
            </button>
          </div>

          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600">
                <th className="p-3">Nom</th>
                <th className="p-3">Durée (mois)</th>
                <th className="p-3">Prix mensuel</th>
                <th className="p-3">Remise</th>
                <th className="p-3">Jours ajoutés</th>
                <th className="p-3 text-center">Actions</th>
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
                  <td className="p-3 flex justify-center gap-2">
                    <button
                      className="text-blue-500 hover:scale-110 transition"
                      onClick={() => { setEditingPlanId(plan.id); setPlanFormData({ name: plan.name, months: plan.months, monthlyPrice: plan.monthlyPrice, discount: plan.discount, ADDEDAYS: plan.ADDEDAYS }); setShowPlanForm(true); }}
                    >
                      ✏️
                    </button>
                    <button
                      className="text-red-500 hover:scale-110 transition"
                      onClick={() => setPlans(plans.filter(p => p.id !== plan.id))}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Plan */}
      {showPlanForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
            <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-800" onClick={() => setShowPlanForm(false)}><X size={24} /></button>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">{editingPlanId ? "Modifier un Plan" : "Ajouter un Plan"}</h2>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-1">Nom du Plan</label>
                <input type="text" name="name" value={planFormData.name} onChange={handlePlanChange} className="border p-2 rounded w-full"/>
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-1">Durée (mois)</label>
                <input type="number" name="months" value={planFormData.months} onChange={handlePlanChange} className="border p-2 rounded w-full"/>
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-1">Prix Mensuel</label>
                <input type="number" name="monthlyPrice" value={planFormData.monthlyPrice} onChange={handlePlanChange} className="border p-2 rounded w-full"/>
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-1">Remise (%)</label>
                <input type="number" name="discount" value={planFormData.discount} onChange={handlePlanChange} className="border p-2 rounded w-full"/>
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-1">Jours ajoutés</label>
                <input type="number" name="ADDEDAYS" value={planFormData.ADDEDAYS} onChange={handlePlanChange} className="border p-2 rounded w-full"/>
              </div>

              <button onClick={handlePlanSubmit} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                {editingPlanId ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Ajouter/Modifier Membre Intégré */}
      {showMemberForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative">
            <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-800" onClick={() => setShowMemberForm(false)}>
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              {editingMemberId ? "Modifier un Membre" : "Ajouter un Membre"}
            </h2>

            {/* 🔹 Membership Details */}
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
                  <select name="plan" value={memberFormData.plan.id} onChange={handleMemberChange} className="border p-2 rounded w-full">
                    <option value={0}>Sélectionner un plan</option>
                    {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-gray-700 font-medium mb-1">Date de début</label>
                    <input type="date" name="startDate" value={memberFormData.startDate} onChange={handleMemberChange} className="border p-2 rounded w-full"/>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-gray-700 font-medium mb-1">Date de fin</label>
                    <input type="date" name="expiryDate" value={memberFormData.expiryDate} onChange={handleMemberChange} className="border p-2 rounded w-full"/>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-gray-700 font-medium mb-1">Montant à payer</label>
                    <input type="number" name="amountToPay" value={memberFormData.amountToPay} onChange={handleMemberChange} className="border p-2 rounded w-full"/>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-gray-700 font-medium mb-1">Montant payé</label>
                    <input type="number" name="paidAmount" value={memberFormData.paidAmount} onChange={handleMemberChange} className="border p-2 rounded w-full"/>
                  </div>
                </div>
              </div>
            </div>

            {/* 🔹 Payment Details */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Payment Details</h3>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-1">Méthode de paiement</label>
                  <input type="text" name="paymentMethod" value={memberFormData.paymentMethod || ""} onChange={handleMemberChange} className="border p-2 rounded w-full"/>
                </div>
              </div>
            </div>

            <button onClick={handleMemberSubmit} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 w-full">
              {editingMemberId ? "Modifier" : "Ajouter"}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default MembershipPage;
