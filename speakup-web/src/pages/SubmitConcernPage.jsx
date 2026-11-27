import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { ApiError } from '../lib/api'
import { concernApi } from '../lib/concernApi'
import Layout from '../components/Layout'

export default function SubmitConcernPage() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState('')

  const mutation = useMutation({
    mutationFn: () => concernApi.createConcern(title.trim(), body.trim()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['concerns'] })
      setTitle('')
      setBody('')
      setErrors({})
      setSuccess('Concern submitted successfully.')
      setTimeout(() => setSuccess(''), 3000)
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        setErrors(err.errors)
        setMessage(err.message)
      } else {
        setMessage('Unable to submit concern')
      }
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrors({})
    setMessage('')
    setSuccess('')

    const validationErrors = {}
    if (!title.trim()) validationErrors.title = ['Title is required.']
    if (!body.trim()) validationErrors.body = ['Description is required.']

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setMessage('Please fill in the required fields.')
      return
    }

    mutation.mutate()
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link to="/" className="text-sm text-indigo-600 hover:underline">&larr; Back to concerns</Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Submit a Concern</h1>
        <p className="text-sm text-gray-500 mt-1">Your concern is private and only visible to you and HR.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="bg-white rounded-lg border border-gray-200 p-6 space-y-5">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }))
            }}
            maxLength={150}
            required
            placeholder="Brief summary of your concern"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
          <div className="flex justify-between mt-1">
            {errors.title && <p className="text-sm text-red-600">{errors.title[0]}</p>}
            <span className="text-xs text-gray-400 ml-auto">{title.length}/150</span>
          </div>
        </div>

        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => {
              setBody(e.target.value)
              if (errors.body) setErrors((prev) => ({ ...prev, body: undefined }))
            }}
            maxLength={5000}
            required
            placeholder="Describe your concern in detail..."
            className="w-full h-48 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
          />
          <div className="flex justify-between mt-1">
            {errors.body && <p className="text-sm text-red-600">{errors.body[0]}</p>}
            <span className="text-xs text-gray-400 ml-auto">{body.length}/5000</span>
          </div>
        </div>

        {message && (
          <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">{message}</div>
        )}
        {success && (
          <div className="text-sm text-green-700 bg-green-50 px-3 py-2 rounded border border-green-200">{success}</div>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {mutation.isPending ? 'Submitting...' : 'Submit Concern'}
          </button>
          <Link
            to="/"
            className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
      </div>
    </Layout>
  )
}
