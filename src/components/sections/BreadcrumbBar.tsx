import { Icon } from '../ui/Sprite'

export function BreadcrumbBar({ label }: { label: string }) {
  return (
    <div className="bg-[#f0f0f0] py-[25px] max-[680px]:py-[12px]">
      <div className="pw grid grid-cols-2 items-center gap-x-[3.2%]">
        <div className="relative flex h-[38.8px] items-center justify-end pr-[30.6px]">
          <p className="m-0 text-[14px] leading-[28.8px]">
            Home <span className="px-[3px] text-[11px]">▸</span> {label}
          </p>
          <span className="absolute top-1/2 right-0 h-[45px] w-px -translate-y-1/2 bg-[#d0d0d0]" />
        </div>
        <div className="flex items-center pl-[37.5px] max-[680px]:pl-[12px]">
          <em className="flex h-[26px] w-[26px] items-center justify-center rounded-full p-[6.5px] text-[13px] text-accent">
            <Icon name="tf-fas-globe" />
          </em>
          <span className="mx-[7.8px] text-[13px] leading-[28.8px]">www.acmakmurjaya.com</span>
        </div>
      </div>
    </div>
  )
}

export function ArtikelStrip() {
  return <BreadcrumbBar label="Artikel" />
}
