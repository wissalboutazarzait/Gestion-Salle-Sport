"use client";

import { useState, useEffect } from "react";
import Head from "next/head";

interface SessionException {
  userProfile: string;
  date: string;
  allowedBy: string;
  reason: string;
  status: "resolved" | "unresolved" | "in progress" | string;
}

interface Props {
  data?: SessionException[]; 
}

export default function SessionExceptions({ data }: Props) {
  const [exceptions, setExceptions] = useState<SessionException[]>(data || []);

  return (
    <div className="min-h-screen ">
      <Head>
        <title>Session Exceptions</title>
        <meta name="description" content="Manage session exceptions" />
      </Head>

      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Session Exceptions</h1>

        {/* Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 font-semibold text-gray-700">User Profile</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Allowed By</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Reason</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {exceptions.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="py-3 px-4">{item.userProfile || "N/A"}</td>
                  <td className="py-3 px-4">{item.date || "N/A"}</td>
                  <td className="py-3 px-4">{item.allowedBy || "N/A"}</td>
                  <td className="py-3 px-4">{item.reason || "N/A"}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.status === "unresolved"
                          ? "bg-red-100 text-red-800"
                          : item.status === "resolved"
                          ? "bg-green-100 text-green-800"
                          : item.status === "in progress"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {item.status || "N/A"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
