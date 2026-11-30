import { PHONE_DISPLAY, WA_URL } from '../../lib/site'
import { Icon } from '../ui/Sprite'

export function TopBar() {
  return (
    <div className="bg-navy pt-[5px] max-[1023px]:pt-0">
      <div className="pw">
        <div className="grid h-[42.7px] grid-cols-2 items-center max-[1023px]:flex max-[1023px]:justify-start">
          {/* desktop contact items */}
          <div className="hidden items-center py-[3px] text-[12px] leading-[28.8px] text-white lg:flex">
            <a
              href="mailto:acmakmurjaya.official@gmail.com"
              className="inline-flex items-center px-[7px]"
              aria-label="Email"
            >
              <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[2.6px] text-[13px] text-accent">
                <Icon name="tf-far-envelope" />
              </em>
              <span className="mx-[7.2px] block">acmakmurjaya.official@gmail.com</span>
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-[4.8px] inline-flex items-center px-[7px]"
            >
              <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[2.6px] text-[13px] text-accent">
                <Icon name="tf-fab-whatsapp" />
              </em>
              <span className="mx-[7.2px] block">{PHONE_DISPLAY}</span>
            </a>
            <div className="ml-[4.8px] inline-flex items-center px-[7px]">
              <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[2.6px] text-[13px] text-accent">
                <Icon name="tf-fas-book-open" />
              </em>
              <span className="mx-[7.2px] block">Jual Beli AC Bekas</span>
            </div>
          </div>

          {/* compact items (tablet / mobile) */}
          <div className="flex items-center py-[3px] text-[12px] leading-[28.8px] text-white lg:hidden">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-[7px]">
              <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[2.6px] text-[13px] text-accent">
                <Icon name="tf-fab-whatsapp" />
              </em>
              <span className="mx-[7.2px] block">{PHONE_DISPLAY}</span>
            </a>
            <div className="ml-[4.8px] inline-flex items-center px-[7px]">
              <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[2.6px] text-[13px] text-accent">
                <Icon name="tf-fas-book-open" />
              </em>
              <span className="mx-[7.2px] block">Jual Beli AC Bekas</span>
            </div>
          </div>

          {/* socials */}
          <div className="hidden items-center justify-end lg:flex">
            <div className="w-[451.4px] pr-[7.2px] text-right">
              <p className="m-0 py-[5px] text-[12px] leading-[18px] text-white">Follow Us On :</p>
            </div>
            <div className="-mt-[5px] flex text-right">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-0 py-2 text-white"
              >
                <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[6px] text-[12px] text-white">
                  <Icon name="tf-fab-instagram" />
                </em>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-[3.3px] inline-flex items-center px-0 py-2 text-white"
              >
                <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[6px] text-[12px] text-white">
                  <Icon name="tf-fab-facebook" />
                </em>
              </a>
              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-[3.3px] inline-flex items-center px-0 py-2 text-white"
              >
                <em className="flex h-6 min-h-6 w-6 items-center justify-center rounded-full p-[6px] text-[12px] text-white">
                  <Icon name="tf-fab-tiktok" />
                </em>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
