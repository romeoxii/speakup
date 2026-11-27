export default function Pagination({ meta, onPageChange }) {
  if (!meta || meta.last_page <= 1) return null

  const pages = meta.links.filter(link => link.label !== '&laquo; Previous' && link.label !== 'Next &raquo;')

  return (
    <nav className="flex items-center justify-between mt-6">
      <button
        disabled={!meta.links[0]?.url}
        onClick={() => onPageChange(meta.current_page - 1)}
        className="px-3 py-1.5 text-sm rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
      >
        Previous
      </button>
      <div className="flex gap-1">
        {pages.map((link, i) => (
          <button
            key={i}
            onClick={() => onPageChange(Number(link.label))}
            className={`px-3 py-1.5 text-sm rounded ${link.active ? 'bg-indigo-600 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}
            dangerouslySetInnerHTML={{ __html: link.label }}
          />
        ))}
      </div>
      <button
        disabled={!meta.links[meta.links.length - 1]?.url}
        onClick={() => onPageChange(meta.current_page + 1)}
        className="px-3 py-1.5 text-sm rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
      >
        Next
      </button>
    </nav>
  )
}
