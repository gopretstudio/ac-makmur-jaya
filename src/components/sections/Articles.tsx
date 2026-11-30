import { Link } from '@tanstack/react-router'
import { ARTICLES } from '../../content/articles'
import { Icon } from '../ui/Sprite'

export function Artikel() {
  return (
    <section className="pt-[65px] pb-[100px]">
      <div className="pw grid grid-cols-[280px_1fr] items-stretch gap-x-[3.2%] max-[680px]:grid-cols-1 max-[680px]:gap-y-[50px]">
        <aside className="flex flex-col justify-center rounded-[5px] bg-[#f7f7f7] p-[30px]">
          <p className="m-0 text-[9px] leading-[28.8px] tracking-[2px] uppercase">UPDATE</p>
          <p className="m-0 font-inter text-[35px] leading-[37px] text-[#2986ff]">Artikel</p>
          <p className="mt-[20px] mb-0 text-[15px] leading-[20px]">
            Dapatkan informasi menarik seputar Jual Beli Barang Bekas yang akan kami update disini!
          </p>
          <div className="mt-[30px]">
            <span className="flex h-11 w-11 items-center justify-center border border-[#dedede] text-[16px] text-[#555]">
              <Icon name="tf-ti-angle-down" />
            </span>
          </div>
        </aside>

        <div className="grid grid-cols-2 content-start gap-x-[26.9px] pb-[22px] max-[680px]:grid-cols-1 max-[680px]:gap-y-[22px]">
          {ARTICLES.map((post) => (
            <article
              key={post.href}
              className="rounded-[5px] border border-[#ddd] bg-white pb-[30px] shadow-[0_0_50px_rgba(0,0,0,0.08)]"
            >
              <Link to={post.href} className="mb-[11px] block">
                <img
                  src={post.image}
                  alt={post.title}
                  width={1000}
                  height={512}
                  loading="lazy"
                  className="block w-full rounded-t-[5px]"
                />
              </Link>
              <div className="px-[28.4px] pt-[2.2px] pb-[4.4px] max-[680px]:px-[24.42px]">
                <time className="block text-[8px] leading-[28.8px] tracking-[0.32px] text-[#696969] uppercase">
                  {post.date}
                </time>
                <h2 className="mt-[3.1px] mb-0 font-sans text-[20px] leading-[22px] font-medium capitalize">
                  <Link to={post.href}>{post.title}</Link>
                </h2>
                <div className="mt-[8px]">
                  <p className="text-[12px] leading-[18px]">{post.excerpt}</p>
                </div>
                <div className="relative h-5">
                  <Link
                    to={post.href}
                    className="absolute -top-2 left-0 inline-flex items-center gap-[6px] rounded-[5px] bg-accent px-[15px] py-[10px] font-albert text-[13px] leading-[19px] font-medium text-white"
                  >
                    More
                    <svg
                      width="7"
                      height="11"
                      viewBox="0 0 7 11"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M1 1l4.5 4.5L1 10" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
