import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '../lib/api'
import { concernApi } from '../lib/concernApi'
import Layout from '../components/Layout'
import StatusBadge from '../components/StatusBadge'

export default function ConcernDetailPage() {
  const { id } = useParams()
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['concern', id],
    queryFn: () => concernApi.getConcern(id),
  })

  if (isLoading) {
    return <Layout><div className="max-w-3xl mx-auto h-64 bg-gray-200 rounded-lg animate-pulse" /></Layout>
  }

  if (error instanceof ApiError && error.status === 403) {
    return <Layout><div className="max-w-3xl mx-auto text-center py-12 text-red-600">You don't have permission to view this concern.</div></Layout>
  }

  if (isError) {
    return <Layout><div className="max-w-3xl mx-auto text-center py-12 text-red-600">Failed to load concern.</div></Layout>
  }

  const concern = data?.data

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
      <div className="mb-4">
        <Link to="/" className="text-sm text-indigo-600 hover:underline">&larr; Back to concerns</Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{concern.title}</h1>
          <StatusBadge status={concern.status} />
        </div>

        <div className="flex gap-6 text-sm text-gray-500 mb-6 pb-4 border-b border-gray-100">
          <span>Submitted by <strong className="text-gray-700">{concern.user?.name}</strong></span>
          <span>On {new Date(concern.created_at).toLocaleString()}</span>
        </div>

        <div className="prose max-w-none">
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{concern.body}</p>
        </div>

        {concern.reviewed_at && (
          <div className="mt-6 pt-4 border-t border-gray-100 text-sm text-gray-500">
            Reviewed by <strong className="text-gray-700">{concern.reviewer?.name}</strong>
            {' '}on {new Date(concern.reviewed_at).toLocaleString()}
          </div>
        )}
      </div>
      </div>
    </Layout>
  )
}
