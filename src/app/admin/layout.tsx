"use client";
import React, { useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import { Provider } from "react-redux";
import { store } from "@/store";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token"); 
    if (!token) {
      router.push("/auth"); 
    }
  }, []);

  return (
    <Provider store={store}>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          {children}
        </main>
      </div>
    </Provider>
  );
}
