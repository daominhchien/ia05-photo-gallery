interface Photo {
  id: number
  author: string
  width: number
  height: number
  url: string
  download_url: string
}

interface PhotoGridProps {
  photos: Photo[]
  onPhotoClick: (id: number) => void
}

export default function PhotoGrid({ photos, onPhotoClick }: PhotoGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {photos.map((photo) => (
        <div
          key={photo.id}
          onClick={() => onPhotoClick(photo.id)}
          className="group relative overflow-hidden rounded-lg bg-muted aspect-square cursor-pointer transition-transform hover:scale-105"
        >
          <img
            src={photo.download_url || "/placeholder.svg"}
            alt={`Photo by ${photo.author}`}
            className="w-full h-full object-cover transition-opacity group-hover:opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
            <div className="p-4 w-full">
              <p className="text-white text-sm font-medium truncate">{photo.author}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
