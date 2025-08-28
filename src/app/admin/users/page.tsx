"use client";

import { useState, useEffect } from "react";
import { Eye, Edit, Trash2, Plus, X } from "lucide-react";
import { getUsers, createUser, updateUser, deleteUser, User } from "@/services/users";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [newUser, setNewUser] = useState<Omit<User, "id">>({
    name: "",
    email: "",
    rfidCardNumber: "",
    phoneNumber: "",
    gender: "MALE",
    accountStatus: "ACTIVATED",
    joinDate: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  // Récupérer les utilisateurs
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await getUsers();
      setUsers(response.data); // ✅ utilisation de .data
    } catch (error) {
      console.error("Erreur lors de la récupération des utilisateurs :", error);
    } finally {
      setLoading(false);
    }
  };

  // Ajouter ou Modifier un utilisateur
  const handleSaveUser = async () => {
    try {
      if (editUser) {
        // Modification
        const response = await updateUser(editUser.id, editUser);
        const updated = response.data; // ✅ .data
        setUsers(users.map(u => (u.id === updated.id ? updated : u)));
        setEditUser(null);
      } else {
        // Création
        const response = await createUser(newUser);
        const created = response.data; // ✅ .data
        setUsers([...users, created]);
      }

      setNewUser({
        name: "",
        email: "",
        rfidCardNumber: "",
        phoneNumber: "",
        gender: "MALE",
        accountStatus: "ACTIVATED",
        joinDate: "",
      });
      setShowForm(false);
    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
    }
  };

  // Supprimer un utilisateur
  const handleDeleteUser = async (id: number) => {
    if (!confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) return;
    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  };

  // Ouvrir modal édition
  const handleEditUser = (user: User) => {
    setEditUser(user);
    setShowForm(true);
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Liste des utilisateurs</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg shadow"
          onClick={() => {
            setShowForm(true);
            setEditUser(null);
          }}
        >
          <Plus size={16} /> Ajouter un utilisateur
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
        {loading ? (
          <p className="p-4 text-gray-500 text-center">Chargement des utilisateurs...</p>
        ) : (
          <table className="w-full text-sm text-left text-gray-700">
            <thead className="bg-gray-100 text-gray-800 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Nom & Email</th>
                <th className="px-4 py-3">Carte RFID</th>
                <th className="px-4 py-3">Téléphone</th>
                <th className="px-4 py-3">Genre</th>
                <th className="px-4 py-3">Statut du compte</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-t hover:bg-gray-50 transition">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-gray-500 text-xs">{user.email}</p>
                  </td>
                  <td className="px-4 py-3">{user.rfidCardNumber}</td>
                  <td className="px-4 py-3">{user.phoneNumber}</td>
                  <td className="px-4 py-3">{user.gender === "MALE" ? "Homme" : "Femme"}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.accountStatus === "ACTIVATED"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.accountStatus === "ACTIVATED" ? "Activé" : "Désactivé"}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex justify-center gap-3">
                    <button
                      className="text-gray-600 hover:text-blue-600 transition"
                      onClick={() => setSelectedUser(user)}
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      className="text-gray-600 hover:text-green-600 transition"
                      onClick={() => handleEditUser(user)}
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      className="text-gray-600 hover:text-red-600 transition"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-8 relative">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
              onClick={() => setShowForm(false)}
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              {editUser ? "Modifier l'utilisateur" : "Ajouter un nouvel utilisateur"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["name","email","rfidCardNumber","phoneNumber"].map(key => (
                <div key={key} className="flex flex-col">
                  <label className="mb-1 font-medium text-gray-700">{key}</label>
                  <input
                    type={key==="email"?"email":"text"}
                    className="border px-3 py-2 rounded-lg w-full shadow-sm focus:ring-2 focus:ring-green-500"
                    value={(editUser ? editUser[key as keyof User] : newUser[key as keyof Omit<User,"id">]) || ""}
                    onChange={e => {
                      if (editUser) setEditUser({ ...editUser, [key]: e.target.value } as User);
                      else setNewUser({ ...newUser, [key]: e.target.value });
                    }}
                  />
                </div>
              ))}

              {/* Gender */}
              <div className="flex flex-col">
                <label className="mb-1 font-medium text-gray-700">Genre</label>
                <select
                  className="border px-3 py-2 rounded-lg w-full shadow-sm focus:ring-2 focus:ring-green-500"
                  value={(editUser ? editUser.gender : newUser.gender) || "MALE"}
                  onChange={e => {
                    if (editUser) setEditUser({ ...editUser, gender: e.target.value as "MALE" | "FEMALE" });
                    else setNewUser({ ...newUser, gender: e.target.value as "MALE" | "FEMALE" });
                  }}
                >
                  <option value="MALE">Homme</option>
                  <option value="FEMALE">Femme</option>
                </select>
              </div>

              {/* Account Status */}
              <div className="flex flex-col">
                <label className="mb-1 font-medium text-gray-700">Statut du compte</label>
                <select
                  className="border px-3 py-2 rounded-lg w-full shadow-sm focus:ring-2 focus:ring-green-500"
                  value={(editUser ? editUser.accountStatus : newUser.accountStatus) || "ACTIVATED"}
                  onChange={e => {
                    if (editUser) setEditUser({ ...editUser, accountStatus: e.target.value as "ACTIVATED" | "DEACTIVATED" });
                    else setNewUser({ ...newUser, accountStatus: e.target.value as "ACTIVATED" | "DEACTIVATED" });
                  }}
                >
                  <option value="ACTIVATED">Activé</option>
                  <option value="DEACTIVATED">Désactivé</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditUser(null);
                }}
                className="bg-gray-200 px-5 py-2 rounded-xl hover:bg-gray-300 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveUser}
                className="bg-green-600 text-white px-5 py-2 rounded-xl shadow hover:bg-green-700 transition"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Détails */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-8 relative">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
              onClick={() => setSelectedUser(null)}
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              Profil de l'utilisateur
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
                <h4 className="text-md font-semibold text-gray-700 mb-3">Informations personnelles</h4>
                <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-600">
                  <p className="font-medium">Nom :</p><p>{selectedUser.name}</p>
                  <p className="font-medium">Genre :</p><p>{selectedUser.gender==="MALE"?"Homme":"Femme"}</p>
                  <p className="font-medium">Téléphone :</p><p>{selectedUser.phoneNumber}</p>
                  <p className="font-medium">Email :</p><p>{selectedUser.email}</p>
                  <p className="font-medium">RFID :</p><p>{selectedUser.rfidCardNumber}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-5 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
