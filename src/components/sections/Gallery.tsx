import { useEffect, useState } from 'react'
import { GALLERY } from '../../content/gallery'

export function GalleryStrip() {
  return (
    <div className="bg-[#f0f0f0]">
      <div className="pw">
        <div className="pt-[30px] pb-[7px]">
          <p className="mb-[26px] text-center text-[20px] leading-[30px] font-medium text-navy-deep">Galeri Kami</p>
        </div>
      </div>
    </div>
  )
}

export function GalleryGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null)
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i === null ? i : (i + 1) % GALLERY.length))
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length))
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openIndex])

  return (
    <>
      <div className="grid grid-cols-4 gap-[15px] max-[680px]:grid-cols-2 max-[680px]:gap-[8px]">
        {GALLERY.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            className="gallery-cell aspect-square"
            onClick={() => setOpenIndex(idx)}
            aria-label={`Buka ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} width={500} height={500} loading="lazy" />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div className="lb-backdrop" role="dialog" aria-modal="true" aria-label="Galeri">
          <button
            type="button"
            aria-label="Tutup galeri"
            className="absolute inset-0 cursor-default"
            onClick={() => setOpenIndex(null)}
          />
          <button type="button" className="lb-close" aria-label="Close" onClick={() => setOpenIndex(null)}>
            ×
          </button>
          <button
            type="button"
            className="lb-btn left-4"
            aria-label="Previous"
            onClick={() => setOpenIndex((i) => (i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length))}
          >
            ‹
          </button>
          <img src={GALLERY[openIndex].src} alt={GALLERY[openIndex].alt} className="lb-img" />
          <button
            type="button"
            className="lb-btn right-4"
            aria-label="Next"
            onClick={() => setOpenIndex((i) => (i === null ? i : (i + 1) % GALLERY.length))}
          >
            ›
          </button>
        </div>
      )}
    </>
  )
}

export function Gallery() {
  return (
    <>
      <GalleryStrip />
      <section className="py-[65px]">
        <div className="pw">
          <p className="m-0 text-[16px] leading-[24px] text-navy-deep">{'//Galeri Barang Bekas Kami'}</p>
          <div className="mt-[20.8px]">
            <GalleryGrid />
          </div>
        </div>
      </section>
    </>
  )
}
