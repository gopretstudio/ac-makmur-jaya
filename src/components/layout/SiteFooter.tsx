import { Link } from '@tanstack/react-router'
import { RECENT_POSTS } from '../../content/articles'
import { FOOTER_NAV, SOCIAL_LINKS } from '../../content/nav'
import { ADDRESS, MAPS_URL, PHONE_DISPLAY, WA_URL } from '../../lib/site'
import { Icon } from '../ui/Sprite'

export function SiteFooter() {
  return (
    <footer className="bg-navy pt-[54px] pb-[33px] max-[680px]:pb-[32px] max-[680px]:pt-[36px]">
      <div className="pw">
        <div className="h-[37.6px]" aria-hidden="true" />
        <div className="grid grid-cols-[354.969fr_767.922fr] gap-x-[3.2%] pb-[30px] max-[680px]:grid-cols-1 max-[680px]:gap-y-[15px] max-[680px]:pt-[21px] max-[680px]:pb-0">
          <div>
            <img
              src="/images/logo.png"
              alt="AC Makmur Jaya"
              width={1057}
              height={236}
              className="block h-[66.8px] w-auto brightness-0 invert max-[680px]:h-[45.7px]"
            />
            <div className="pt-[20px] pr-[50px] max-[680px]:pt-[12.1px] max-[680px]:pb-[19.5px]">
              <p className="m-0 text-[15px] leading-[22.5px] text-white/[0.82]">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-white opacity-100">
                  {ADDRESS}
                </a>
              </p>
            </div>
            <div className="flex items-center">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.icon}
                  className="mr-[9.6px] inline-flex items-center justify-center rounded-[30px] border border-white/70 p-[10px] last:mr-0"
                >
                  <em className="flex items-center justify-center rounded-full text-[13px] text-accent">
                    <Icon name={social.icon} />
                  </em>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[159.078fr_342.156fr_217.562fr] gap-x-[3.2%] max-[680px]:grid-cols-1 max-[680px]:gap-y-0">
            <div>
              <div className="pb-[19px]">
                <p className="m-0 font-albert text-[20px] leading-[25px] font-semibold text-white uppercase">
                  Navigasi
                </p>
              </div>
              <div className="max-[680px]:mt-[5px] max-[680px]:mb-[9px]">
                {FOOTER_NAV.map((item) => (
                  <div key={item.href} className="flex items-center py-[4px] pb-[4.5px]">
                    <Link to={item.href} className="flex items-center text-[14px] leading-[19px] text-white capitalize">
                      <em className="mr-[8px] flex h-6 w-[21px] items-center justify-center rounded-full py-[6px] pr-[3px] pl-[6px] text-[12px] text-accent">
                        <Icon name="tf-la-arrow-right-solid" />
                      </em>
                      {item.label}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="max-[680px]:pt-[15px]">
              <div className="pb-[19px]">
                <p className="m-0 font-albert text-[20px] leading-[25px] font-semibold text-white uppercase">KOntak</p>
              </div>
              <div className="-ml-[3px]">
                <div className="flex items-center">
                  <a href="tel:+6283152828047" className="flex items-center text-[14px] leading-[19px] text-white">
                    <em className="mr-[13.4px] flex h-6 w-6 items-center justify-center rounded-full text-[20px] text-accent">
                      <Icon name="tf-la-phone-volume-solid" />
                    </em>
                    Telp : {PHONE_DISPLAY}
                  </a>
                </div>
                <div className="mt-[7.7px] flex items-center max-[680px]:mt-[6.5px]">
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-[14px] leading-[19px] text-white"
                  >
                    <em className="mr-[13.4px] flex h-6 w-6 items-center justify-center rounded-full text-[20px] text-accent">
                      <Icon name="tf-la-whatsapp" />
                    </em>
                    Whatsapp : {PHONE_DISPLAY}
                  </a>
                </div>
                <div className="mt-[7.7px] flex items-center max-[680px]:mt-[6.5px]">
                  <a
                    href="mailto:acmakmurjaya.official@gmail.com"
                    className="flex items-center text-[14px] leading-[19px] text-white"
                  >
                    <em className="mr-[13.4px] flex h-6 w-6 items-center justify-center rounded-full text-[20px] text-accent">
                      <Icon name="tf-la-envelope" />
                    </em>
                    Email : acmakmurjaya.official@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="max-[680px]:pt-[15px]">
              <div className="pb-[19px]">
                <p className="m-0 font-albert text-[20px] leading-[25px] font-semibold text-white uppercase">BLOG</p>
              </div>
              <ul className="m-0 list-none pt-[5px] pb-[26px] pl-0">
                {RECENT_POSTS.map((post) => (
                  <li key={post.href} className="mb-[13px] flex items-start gap-[13px] pb-[6.5px] last:mb-0">
                    <Link to={post.href} className="shrink-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        width={50}
                        height={50}
                        loading="lazy"
                        className="block h-[50px] w-[50px] object-cover"
                      />
                    </Link>
                    <Link to={post.href} className="block text-[13px] leading-[16.9px] text-white">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.22] pt-[25px] pb-[30px] text-center text-[13px] leading-[22px] text-white max-[680px]:pt-[30px] max-[680px]:pb-[50px]">
          <div className="pt-[6px]">©2026 AC Makmur Jaya. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  )
}
