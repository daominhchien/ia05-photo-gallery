import { useEffect, useState } from 'react'
import GalleryPage from './pages/GalleryPage'
import PhotoDetailPage from './pages/PhotoDetailPage'

type Page = 'gallery' | 'detail'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('gallery')
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null)

  useEffect(() => {
    const path = window.location.pathname
    if (path.startsWith('/photos/')) {
      const id = path.split('/')[2]
      setSelectedPhotoId(id)
      setCurrentPage('detail')
    } else {
      setCurrentPage('gallery')
    }
  }, [])

  const handlePhotoClick = (id: number) => {
    setSelectedPhotoId(String(id))
    setCurrentPage('detail')
    window.history.pushState({}, '', `/photos/${id}`)
  }

  const handleBackToGallery = () => {
    setCurrentPage('gallery')
    window.history.pushState({}, '', '/')
  }

  return (
    <>
      {currentPage === 'gallery' ? (
        <GalleryPage onPhotoClick={handlePhotoClick} />
      ) : (
        <PhotoDetailPage photoId={selectedPhotoId!} onBack={handleBackToGallery} />
      )}
    </>
  )
}
