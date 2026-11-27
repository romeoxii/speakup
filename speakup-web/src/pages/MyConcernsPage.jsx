import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { concernApi } from '../lib/concernApi'
import { useAuth } from '../context/useAuth'
import Layout from '../components/Layout'
import StatusBadge from '../components/StatusBadge'
import Pagination from '../components/Pagination'

export default function MyConcernsPage() {
  const [page, setPage] = useState(1)
  const navigate = useNavigate()
  const { isHr } = useAuth()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['concerns', page],
    queryFn: () => concernApi.getConcerns(page),
  })

  const concerns = data?.data || []
  const meta = data?.meta

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Concerns</h1>
        {!isHr && (
          <Link
            to="/concerns/new"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
          >
            + Submit Concern
          </Link>
        )}
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-16 bg-gray-200 rounded-lg animate-pulse" />
          ))}
        </div>
      )}

      {isError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          Failed to load concerns. Please try again later.
        </div>
      )}

      {!isLoading && !isError && concerns.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No concerns yet.</p>
          {!isHr && (
            <Link to="/concerns/new" className="text-indigo-600 hover:underline text-sm mt-2 inline-block">
              Submit your first concern
            </Link>
          )}
        </div>
      )}

      {!isLoading && !isError && concerns.length > 0 && (
        <>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {concerns.map(concern => (
                  <tr key={concern.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/concerns/${concern.id}`)}>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{concern.title}</td>
                    <td className="px-4 py-3"><StatusBadge status={concern.status} /></td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {new Date(concern.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}
    </Layout>
  )
}
