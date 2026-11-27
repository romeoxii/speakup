import { Link } from 'react-router-dom'

export default function NotAllowedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <p className="text-6xl font-bold text-gray-300">403</p>
        <h1 className="text-2xl font-semibold text-gray-800 mt-4">Not Allowed</h1>
        <p className="text-gray-500 mt-2">You don't have permission to access this page.</p>
        <Link to="/" className="inline-block mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
          Go to My Concerns
        </Link>
      </div>
    </div>
  )
}
