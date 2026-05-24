"use client";

import axios from "axios";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.get("/api/logout");

      router.push("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-10">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-5 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}