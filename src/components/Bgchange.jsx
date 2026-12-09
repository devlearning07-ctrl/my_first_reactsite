import { useState } from 'react'

const categories = [
  {
    name: 'Nature',
    color: 'bg-green-600',
    photos: Array.from({ length: 9 }, (_, index) => index),
  },
  {
    name: 'Ocean',
    color: 'bg-blue-600',
    photos: Array.from({ length: 9 }, (_, index) => index),
  },
  {
    name: 'Beach',
    color: 'bg-amber-500',
    photos: Array.from({ length: 9 }, (_, index) => index),
  },
  {
    name: 'Mountain',
    color: 'bg-slate-800',
    photos: Array.from({ length: 9 }, (_, index) => index),
  },
  {
    name: 'Desert',
    color: 'bg-yellow-700',
    photos: Array.from({ length: 9 }, (_, index) => index),
  },
]

const imageUrl = (category, index, size = '200') =>
  `https://picsum.photos/seed/${category.toLowerCase()}-${index + 1}/${size}`

export default function Bgchange() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [preview, setPreview] = useState(null)
  const [downloadError, setDownloadError] = useState('')

  const downloadPreview = async () => {
    if (!preview) return

    try {
      const response = await fetch(imageUrl(preview.category, preview.index, '1200/800'))
      if (!response.ok) throw new Error('Image download failed')

      const imageBlob = await response.blob()
      const objectUrl = URL.createObjectURL(imageBlob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = `${preview.category.toLowerCase()}-${preview.index + 1}.jpg`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
      setDownloadError('')
    } catch {
      setDownloadError('Could not download this image. Please try again.')
    }
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-8rem)] w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-700">Image gallery</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Explore {activeCategory.name}</h1>
          <p className="mt-1 text-slate-600">Choose a collection to browse nine photos. Select any thumbnail to preview it.</p>
        </div>
        <span className="text-sm font-medium text-slate-500">{activeCategory.photos.length} photos</span>
      </header>

      <nav aria-label="Image categories" className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = category.name === activeCategory.name
          return (
            <button
              key={category.name}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${
                isActive
                  ? `${category.color} text-white shadow-sm`
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {category.name}
            </button>
          )
        })}
      </nav>

      <section aria-label={`${activeCategory.name} thumbnails`} className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {activeCategory.photos.map((index) => (
          <button
            key={`${activeCategory.name}-${index}`}
            type="button"
            onClick={() => {
              setDownloadError('')
              setPreview({ index, category: activeCategory.name })
            }}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-200 text-left shadow-sm ring-offset-2 transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            aria-label={`Preview ${activeCategory.name} photo ${index + 1}`}
          >
            <img
              src={imageUrl(activeCategory.name, index)}
              alt={`${activeCategory.name} landscape ${index + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-8 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              View photo {index + 1}
            </span>
          </button>
        ))}
      </section>

      {preview && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.category} photo preview`}
          onClick={() => setPreview(null)}
        >
          <div className="absolute right-4 top-4 flex items-center gap-2">
            <button
              type="button"
              onClick={downloadPreview}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white"
            >
              Download
            </button>
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/25 focus:outline-none focus:ring-2 focus:ring-white"
            >
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          {downloadError && (
            <p role="alert" className="absolute top-16 rounded-lg bg-white px-4 py-2 text-sm text-red-700">
              {downloadError}
            </p>
          )}
          <img
            src={imageUrl(preview.category, preview.index, '1200/800')}
            alt={`${preview.category} landscape ${preview.index + 1}`}
            className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}
