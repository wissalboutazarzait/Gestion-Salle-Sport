"use client";
import { Home, Users, CreditCard, Dumbbell, Settings, FileText, Lock, LogIn } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Sidebar = () => {
  const menu = [
    { name: "Dashboard", icon: Home, path: "/admin/dashboard" },
    { name: "Users", icon: Users, path: "/admin/users" },
    { name: "Membership", icon: CreditCard, path: "/admin/membership" }, 
    { name: "Access Log List", icon: LogIn, path: "/admin/Access-log" },
    { name: "Session Exceptions", icon: FileText, path: "/admin/SessionExceptions" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-black shadow-md flex flex-col p-4 overflow-y-auto">
      <div className="mb-10 mt-4 flex justify-center">
        <Image
          src="/images/logo-SDSP.png"
          alt="Gym Logo"
          width={120}
          height={120}
        />
      </div>

      <nav className="flex-1">
        {menu.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className="flex items-center gap-3 text-white hover:bg-gray-900 p-2 rounded-lg transition mb-3"
          >
            <item.icon size={20} />
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;