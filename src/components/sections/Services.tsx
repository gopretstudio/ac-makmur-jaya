import { SERVICE_CARDS } from '../../content/home'
import { WA_URL } from '../../lib/site'
import { Icon } from '../ui/Sprite'

export function Services({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' } = {}) {
  const Heading = headingLevel
  return (
    <section className="bg-navy py-[70px] max-[1023px]:pt-[50px] max-[1023px]:pb-[70px]">
      <div className="pw grid grid-cols-[361.922fr_760.969fr] items-center gap-x-[3.2%] max-[1023px]:grid-cols-1 max-[1023px]:gap-y-[30px]">
        <div className="border border-white/25 px-[50px] max-[680px]:pt-[50px] max-[680px]:pb-[50px] lg:self-start lg:pt-[37.5px]">
          <div className="inline-flex items-center rounded-[5px] bg-white px-[7px] py-[10px] text-[13px] leading-[18px] capitalize text-navy-deep">
            Layanan Kami
          </div>
          <div className="pt-[10px] pb-[16px]">
            <Heading className="font-albert text-[32px] leading-[35px] font-semibold tracking-[-0.64px] text-white">
              Solusi Jual Beli AC dan Elektronik Bekas
            </Heading>
          </div>
          <div className="pt-[30px]">
            {['Terima AC Bekas Segala Kondisi', 'Sertakan Foto dan Lokasinya', 'Harga Cocok Siap Ambil Ke Lokasi'].map(
              (item, idx) => (
                <div key={item} className="mb-[10px] flex items-center bg-navy-pill px-[15px] py-[10px] last:mb-0">
                  <em
                    className="flex h-9 w-9 items-center justify-center rounded-full p-[9px] text-[18px]"
                    style={{ color: idx === 1 ? '#21a0d3' : '#39a6eb' }}
                  >
                    <Icon name="tf-fas-circle-check" />
                  </em>
                  <span className="ml-[9.6px] text-[16px] leading-[20px] tracking-[0.1px] text-white capitalize">
                    {item}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-[3.2%] max-[680px]:grid-cols-1 max-[680px]:gap-y-[30px]">
          {SERVICE_CARDS.map((card) => (
            <div key={card.title} className="border border-white/29 p-[30px] shadow-[0_10px_20px_rgba(0,0,0,0.11)]">
              <img src={card.image} alt={card.alt} width={600} height={400} loading="lazy" className="block w-full" />
              <div className="pt-[30px]">
                <h6 className="font-display text-[15px] leading-[25.5px] font-normal tracking-[-0.3px] text-[#39a6eb] uppercase">
                  {card.eyebrow}
                </h6>
                <h4 className="mb-[10px] font-display text-[20px] leading-[28px] font-medium text-white">
                  {card.title}
                </h4>
                <p className="text-[14px] leading-[21px] text-white/[0.84]">{card.text}</p>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn max-[680px]:py-[12.5px]">
                  Hubungi Kami
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
