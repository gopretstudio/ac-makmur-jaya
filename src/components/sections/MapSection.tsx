import { MAPS_EMBED_URL } from '../../lib/site'

export function MapSection() {
  return (
    <div className="w-full pb-[9.8px]">
      <iframe
        title="Lokasi AC Makmur Jaya"
        src={MAPS_EMBED_URL}
        className="block h-[300px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
