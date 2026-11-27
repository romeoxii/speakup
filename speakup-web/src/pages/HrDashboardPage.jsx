import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { concernApi } from "../lib/concernApi";
import Layout from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import Pagination from "../components/Pagination";

const FILTERS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "reviewed", label: "Reviewed" },
  { value: "dismissed", label: "Dismissed" },
];

function StatCard({ label, value, color }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value ?? "-"}</p>
    </div>
  );
}

export default function HrDashboardPage() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const { data: stats } = useQuery({
    queryKey: ["hr-stats"],
    queryFn: concernApi.getHrStats,
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["hr-concerns", status, page],
    queryFn: () => concernApi.getHrConcerns(status, page),
  });

  const concerns = data?.data || [];
  const meta = data?.meta;

  const handleFilter = (value) => {
    setStatus(value);
    setPage(1);
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">HR Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Pending"
          value={stats?.pending}
          color="text-amber-600"
        />
        <StatCard
          label="Reviewed"
          value={stats?.reviewed}
          color="text-green-600"
        />
        <StatCard
          label="Dismissed"
          value={stats?.dismissed}
          color="text-gray-600"
        />
        <StatCard label="Total" value={stats?.total} color="text-indigo-600" />
      </div>

      <div className="flex gap-2 mb-2 border-b border-gray-200">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            onClick={() => handleFilter(filter.value)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
              status === filter.value
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-14 bg-gray-200 rounded-lg animate-pulse"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          Failed to load concerns.
        </div>
      )}

      {!isLoading && !isError && concerns.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No {status || ""} concerns found.</p>
        </div>
      )}

      {!isLoading && !isError && concerns.length > 0 && (
        <>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submitter
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submitted
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {concerns.map((concern) => (
                    <tr
                      key={concern.id}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => navigate(`/hr/concerns/${concern.id}`)}
                    >
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        {concern.title}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {concern.user?.name}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={concern.status} />
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {new Date(concern.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}
    </Layout>
  );
}
