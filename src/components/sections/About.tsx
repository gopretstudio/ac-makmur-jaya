import { Link } from '@tanstack/react-router'
import { Icon } from '../ui/Sprite'

export function AboutBlock({
  paragraphs,
  cta,
  ctaHref,
  imagePadding = 20,
  externalCta = false,
}: {
  paragraphs: string[]
  cta: string
  ctaHref: string
  imagePadding?: number
  externalCta?: boolean
}) {
  return (
    <section className="py-[80px]">
      <div className="pw grid grid-cols-2 items-center gap-x-[3.2%] max-[680px]:grid-cols-1 max-[680px]:gap-y-[30px]">
        <div style={{ padding: imagePadding }}>
          <img
            src="/images/profil.png"
            alt="AC Makmur Jaya Profil"
            width={725}
            height={764}
            loading="lazy"
            className="block w-full"
          />
        </div>
        <div>
          <div className="flex items-center max-[680px]:pb-[1.8px]">
            <em className="flex h-8 w-[30px] items-center justify-center rounded-full p-2 text-[16px] text-accent">
              <Icon name="tf-fas-minus" />
            </em>
            <span className="mx-[9.6px] text-[16px] leading-[28.8px]">About Us</span>
          </div>
          <div className="mb-[30px] pt-[10px] pr-[120px] max-[680px]:pr-0">
            <h1 className="font-display text-[36px] leading-[47px] font-semibold tracking-[-0.72px] max-[680px]:text-[30px] max-[680px]:leading-[36px]">
              AC Makmur Jaya
            </h1>
          </div>
          <div>
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
          <div className="pt-[15px]">
            {externalCta ? (
              <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="btn max-[680px]:py-[12.5px]">
                {cta}
              </a>
            ) : (
              <Link to={ctaHref} className="btn max-[680px]:py-[12.5px]">
                {cta}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <AboutBlock
      paragraphs={[
        'AC Makmur Jaya merupakan usaha yang bergerak di bidang jual beli AC bekas dan barang elektronik bekas yang melayani wilayah Tangerang dan Jakarta.',
        'Kami menerima AC bekas dalam segala kondisi, mulai dari unit yang masih berfungsi hingga AC rusak atau mati total. Selain itu, kami juga melayani jual beli berbagai alat elektronik bekas lainnya. Setiap transaksi dilakukan secara profesional dengan penawaran harga yang wajar dan sesuai kondisi barang.',
      ]}
      cta="Selengkapnya"
      ctaHref="/tentang-kami"
    />
  )
}
