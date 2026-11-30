import { WA_URL } from '../../lib/site'
import { Icon } from '../ui/Sprite'

export function WelcomeBand() {
  return (
    <section className="relative py-[24px] shadow-[0_1px_25px_rgba(0,0,0,0.1)] max-[680px]:py-0">
      <div className="pw grid grid-cols-[317.766fr_386.906fr_381.109fr] items-center gap-x-[3.2%] max-[680px]:grid-cols-[108.328fr_125.672fr_117fr]">
        <div className="pt-[20px] pr-[40px] pb-[10px] text-right max-[680px]:pr-0 max-[680px]:pb-[7.4px]">
          <h3 className="mb-[1px] font-display text-[27px] leading-[33px] font-light tracking-[-0.5px] text-[#1a1a1a] max-[680px]:text-[20px]">
            Welcome
          </h3>
          <p className="mb-[16.9px] text-[13px] leading-[19.5px] text-ink-soft max-[680px]:text-[11px] max-[680px]:leading-[16.5px]">
            To Our Website
          </p>
        </div>
        <div className="max-[680px]:pl-[15px]">
          <h5 className="mb-[10.4px] font-display text-[20.8px] leading-[35.36px] text-navy-title max-[680px]:hidden">
            AC Makmur Jaya
          </h5>
          <div className="-mt-[15px] flex items-center">
            <em className="flex h-[26px] w-[26px] items-center justify-center rounded-full p-[6.5px] text-[13px] text-navy-deep max-[680px]:h-6 max-[680px]:w-6 max-[680px]:p-[6px] max-[680px]:text-[12px]">
              <Icon name="tf-fas-globe" />
            </em>
            <span className="mx-[7.8px] text-[13px] leading-[28.8px] max-[680px]:text-[12px]">
              www.acmakmurjaya.com
            </span>
          </div>
        </div>
        <div className="hidden text-right lg:block">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn">
            Hubungi Kami
          </a>
        </div>
      </div>
    </section>
  )
}
