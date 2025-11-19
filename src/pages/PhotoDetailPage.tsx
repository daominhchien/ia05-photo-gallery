import { ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'

interface PhotoData {
  id: number
  author: string
  width: number
  height: number
  url: string
  download_url: string
}

interface PhotoDetailPageProps {
  photoId: string
  onBack: () => void
}

export default function PhotoDetailPage({ photoId, onBack }: PhotoDetailPageProps) {
  const [photo, setPhoto] = useState<PhotoData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPhoto = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://picsum.photos/id/${photoId}/info`
        )

        if (!response.ok) {
          throw new Error('Photo not found')
        }

        const photo = await response.json()
        setPhoto(photo)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setIsLoading(false)
      }
    }

    fetchPhoto()
  }, [photoId])

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-muted border-t-primary animate-spin-custom mx-auto mb-4" />
          <p className="text-muted-foreground">Loading photo...</p>
        </div>
      </main>
    )
  }

  if (error || !photo) {
    return (
      <main className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            {error ? `Error: ${error}` : 'Photo not found'}
          </h1>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Gallery
          </button>
        </div>
      </main>
    )
  }

  const photoTitle = `Photo by ${photo.author} #${photo.id}`
  const photoDescription = `A beautiful photograph captured by ${photo.author}. This image showcases stunning visual composition and is part of the Lorem Picsum collection. Resolution: ${photo.width}px × ${photo.height}px.`

  return (
    <main className="min-h-screen bg-background">
      {/* Header with back button */}
      <div className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Gallery
          </button>
        </div>
      </div>

      {/* Photo Details */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col gap-8">
          {/* Image Section */}
          <div>
            <div className="relative w-full rounded-lg overflow-hidden bg-muted">
              <img
                src={photo.download_url || "/placeholder.svg"}
                alt={photoTitle}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-card rounded-lg p-6 border border-border">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Title
              </h2>
              <p className="text-base text-foreground">{photoTitle}</p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Author
              </h2>
              <p className="text-base text-foreground">{photo.author}</p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Dimensions
              </h2>
              <p className="text-base text-foreground">
                {photo.width}px × {photo.height}px
              </p>
            </div>


          </div>
        </div>

        {/* Description Section */}
        <div className="mt-8 bg-card rounded-lg p-6 border border-border">
          <h3 className="text-xl font-bold text-foreground mb-4">Mô tả</h3>
          <p className="text-gray-700 leading-7">
            {photoDescription}
          </p>
        </div>
      </div>
    </main>
  )
}
