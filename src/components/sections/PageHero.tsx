export function SubBanner() {
  return (
    <div>
      <img
        src="/images/hero-kontak.jpg"
        alt="Jual Beli Barang Bekas"
        width={3802}
        height={1088}
        loading="lazy"
        className="block w-full"
      />
    </div>
  )
}

export function PageHero({
  src = '/images/hero-kontak.jpg',
  alt = 'Jual Beli Barang Bekas',
  width = 3802,
  height = 1088,
}: {
  src?: string
  alt?: string
  width?: number
  height?: number
}) {
  return (
    <div>
      <img src={src} alt={alt} width={width} height={height} fetchPriority="high" className="block w-full" />
    </div>
  )
}
