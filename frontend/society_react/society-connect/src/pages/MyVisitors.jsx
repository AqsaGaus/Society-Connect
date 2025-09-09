import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

export default function MyVisitors() {
  const role = (localStorage.getItem("role") || "").toUpperCase();
  const [flatNo, setFlatNo] = useState("");
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(false);

  if (role !== "RESIDENT" && role !== "ADMIN") {
    return (
      <DashboardLayout>
        <p className="text-red-600">Only Residents/Admin can view visitors by flat.</p>
      </DashboardLayout>
    );
  }

  const fetchByFlat = async () => {
    if (!flatNo) {
      alert("Enter your Flat No");
      return;
    }
    setLoading(true);
    try {
      const res = await api.get(`/visitors/flat/${encodeURIComponent(flatNo)}`);
      setVisitors(res.data || []);
    } catch (err) {
      console.error("Load by flat failed:", err);
      alert(`Failed: ${err?.response?.data?.message || err?.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // If you can preload user's flatNo from profile, set it here and auto-fetch.
  }, []);

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold text-purple-700 mb-4">My Flat Visitors</h2>

      <div className="flex items-center gap-2 mb-4">
        <input
          value={flatNo}
          onChange={(e) => setFlatNo(e.target.value)}
          placeholder="Enter Flat No (e.g., A-101)"
          className="border p-2 rounded"
        />
        <button onClick={fetchByFlat} className="bg-purple-600 text-white px-3 py-2 rounded">
          Load
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : visitors.length === 0 ? (
        <p>No visitors found for this flat.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Contact</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">In Time</th>
              <th className="border p-2">Out Time</th>
            </tr>
          </thead>
          <tbody>
            {visitors.map((v) => (
              <tr key={v.id}>
                <td className="border p-2">{v.id}</td>
                <td className="border p-2">{v.name}</td>
                <td className="border p-2">{v.contact}</td>
                <td className="border p-2">{v.purpose}</td>
                <td className="border p-2">{v.inTime ? new Date(v.inTime).toLocaleString() : "-"}</td>
                <td className="border p-2">{v.outTime ? new Date(v.outTime).toLocaleString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
