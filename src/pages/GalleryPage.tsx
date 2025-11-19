import { useState, useCallback, useEffect, useRef } from 'react'
import PhotoGrid from '../components/PhotoGrid'

interface Photo {
  id: number
  author: string
  width: number
  height: number
  url: string
  download_url: string
}

interface GalleryPageProps {
  onPhotoClick: (id: number) => void
}

export default function GalleryPage({ onPhotoClick }: GalleryPageProps) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const observerTarget = useRef<HTMLDivElement>(null)

  const fetchPhotos = useCallback(async (pageNum: number) => {
    if (isLoading || !hasMore) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${pageNum}&limit=12`
      )

      if (!response.ok) {
        throw new Error('Failed to fetch photos')
      }

      const data: Photo[] = await response.json()

      if (data.length === 0) {
        setHasMore(false)
      } else {
        setPhotos((prev) => [...prev, ...data])
        setPage(pageNum + 1)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, hasMore])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          fetchPhotos(page)
        }
      },
      { threshold: 0.1 }
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => observer.disconnect()
  }, [fetchPhotos, page, hasMore, isLoading])

  useEffect(() => {
    if (photos.length === 0) {
      fetchPhotos(1)
    }
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-foreground">Photo Gallery</h1>
          <p className="text-muted-foreground mt-2">Explore beautiful photos from Lorem Picsum</p>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 mt-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-800 dark:text-red-200">Error: {error}</p>
        </div>
      )}

      {/* Photo Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {photos.length > 0 ? (
          <PhotoGrid photos={photos} onPhotoClick={onPhotoClick} />
        ) : (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full border-4 border-muted border-t-primary animate-spin-custom mx-auto mb-4" />
              <p className="text-muted-foreground">Loading photos...</p>
            </div>
          </div>
        )}

        {/* Loading indicator at bottom */}
        {isLoading && photos.length > 0 && (
          <div className="flex justify-center mt-12">
            <div className="w-8 h-8 rounded-full border-4 border-muted border-t-primary animate-spin-custom" />
          </div>
        )}

        {/* Infinite scroll trigger */}
        <div ref={observerTarget} className="mt-12 h-10" />

        {/* End of list message */}
        {!hasMore && photos.length > 0 && (
          <div className="text-center mt-12">
            <p className="text-muted-foreground text-lg">No more photos to load</p>
          </div>
        )}
      </div>
    </main>
  )
}
