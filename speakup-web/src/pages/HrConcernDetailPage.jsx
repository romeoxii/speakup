import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '../lib/api'
import { concernApi } from '../lib/concernApi'
import Layout from '../components/Layout'
import StatusBadge from '../components/StatusBadge'

export default function HrConcernDetailPage() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const [actionError, setActionError] = useState('')
  const [actionSuccess, setActionSuccess] = useState('')

  useEffect(() => {
    if (!actionSuccess && !actionError) return
    const timer = setTimeout(() => {
      setActionSuccess('')
      setActionError('')
    }, 3000)
    return () => clearTimeout(timer)
  }, [actionSuccess, actionError])

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['concern', id],
    queryFn: () => concernApi.getConcern(id),
  })

  const mutation = useMutation({
    mutationFn: (status) => concernApi.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['concern', id] })
      queryClient.invalidateQueries({ queryKey: ['hr-concerns'] })
      queryClient.invalidateQueries({ queryKey: ['hr-stats'] })
      queryClient.invalidateQueries({ queryKey: ['concerns'] })
      setActionSuccess('Status updated successfully.')
      setActionError('')
    },
    onError: (err) => {
      setActionSuccess('')
      setActionError(err instanceof ApiError ? err.message : 'Failed to update status')
    },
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
  const isPending = concern.status === 'pending'

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
      <div className="mb-4">
        <Link to="/hr" className="text-sm text-indigo-600 hover:underline">&larr; Back to dashboard</Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{concern.title}</h1>
          <StatusBadge status={concern.status} />
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-6 pb-4 border-b border-gray-100">
          <span>Submitted by <strong className="text-gray-700">{concern.user?.name}</strong></span>
          <span>{concern.user?.email}</span>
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

        <div className="mt-6 pt-6 border-t border-gray-200">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Actions</h2>
          {actionError && <div className="mb-3 text-sm text-red-600 bg-red-50 px-3 py-2 rounded">{actionError}</div>}
          {actionSuccess && <div className="mb-3 text-sm text-green-600 bg-green-50 px-3 py-2 rounded">{actionSuccess}</div>}
          <div className="flex flex-wrap gap-3">
            {isPending && (
              <>
                <button
                  onClick={() => { setActionSuccess(''); mutation.mutate('reviewed') }}
                  disabled={mutation.isPending}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50"
                >
                  Mark Reviewed
                </button>
                <button
                  onClick={() => { setActionSuccess(''); mutation.mutate('dismissed') }}
                  disabled={mutation.isPending}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-50"
                >
                  Dismiss
                </button>
              </>
            )}
            {!isPending && (
              <button
                onClick={() => { setActionSuccess(''); mutation.mutate('pending') }}
                disabled={mutation.isPending}
                className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 disabled:opacity-50"
              >
                Reopen
              </button>
            )}
          </div>
        </div>
      </div>
      </div>
    </Layout>
  )
}
