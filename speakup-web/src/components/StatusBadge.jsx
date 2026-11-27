const STYLES = {
  pending: 'bg-amber-100 text-amber-800 ring-amber-600/20',
  reviewed: 'bg-green-100 text-green-800 ring-green-600/20',
  dismissed: 'bg-gray-100 text-gray-800 ring-gray-600/20',
}

export default function StatusBadge({ status }) {
  const style = STYLES[status] || STYLES.dismissed
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset capitalize ${style}`}>
      {status}
    </span>
  )
}
