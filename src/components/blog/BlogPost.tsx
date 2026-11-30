import { Link } from '@tanstack/react-router'
import { RECENT_POSTS } from '../../content/articles'
import { Icon } from '../ui/Sprite'

type Block = { type: 'p' | 'h3'; text: string }

const SOCIAL = [
  { name: 'Instagram', icon: 'tf-ti-instagram', href: 'https://www.instagram.com/' },
  { name: 'Tiktok', icon: 'tf-fab-tiktok', href: 'https://www.tiktok.com/' },
  { name: 'Facebook', icon: 'tf-fab-facebook', href: 'https://www.facebook.com/' },
  { name: 'YouTube', icon: 'tf-fab-youtube', href: 'https://www.youtube.com/' },
]

const DAYS = ['S', 'S', 'R', 'K', 'J', 'S', 'M']

function Sidebar() {
  return (
    <aside className="pb-[116px] max-[1023px]:pt-[40px]">
      <div className="mb-[17px] bg-[#f7f7f7] p-3">
        <form aria-label="Pencarian" className="block" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="sidebar-search" className="mb-[4px] block text-[15.2px] leading-[28.8px]">
            Cari
          </label>
          <div className="flex">
            <input
              id="sidebar-search"
              type="search"
              placeholder=""
              className="h-[54.8px] w-[171.8px] flex-1 rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-5 py-3 text-[13px] text-[#222] outline-none"
            />
            <button
              type="submit"
              className="ml-[10px] rounded-[5px] bg-navy-deep px-[22.26px] py-[12.14px] text-[15.2px] leading-[28.8px] text-white"
            >
              Cari
            </button>
          </div>
        </form>
      </div>

      <div className="mb-[17px] bg-[#f7f7f7] p-3">
        <h4 className="mb-[19px] font-display text-[19px] leading-[24.7px] font-medium">Recent Posts</h4>
        <ul className="m-0 list-none p-0">
          {RECENT_POSTS.map((post) => (
            <li key={post.href} className="mb-[15.2px] last:mb-0">
              <Link
                to={post.href}
                className="mb-[6.08px] flex items-start text-[15.2px] leading-[19.76px] text-navy-deep"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  width={50}
                  height={50}
                  loading="lazy"
                  className="mr-[15.2px] block h-[50px] w-[50px] shrink-0 object-cover"
                />
                <span>{post.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-[17px] bg-[#f7f7f7] p-3">
        <ul className="m-0 flex list-none p-0">
          {SOCIAL.map((item) => (
            <li key={item.icon} className="mr-[5px] mb-[5px] inline-block">
              <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name}>
                <em className="-mr-[2px] inline-flex items-center justify-center rounded-full bg-accent p-[6px] text-[10px] text-white">
                  <Icon name={item.icon} />
                </em>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-[17px] bg-[#f7f7f7] p-3">
        <table className="w-full border-collapse text-center text-[13px]">
          <caption className="pb-2 text-center font-display text-[15px] font-medium">Oktober 2026</caption>
          <thead>
            <tr>
              {DAYS.map((d, i) => (
                <th key={i} className="pb-1 font-normal text-[#666]">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              [null, null, null, 1, 2, 3, 4],
              [5, 6, 7, 8, 9, 10, 11],
              [12, 13, 14, 15, 16, 17, 18],
              [19, 20, 21, 22, 23, 24, 25],
              [26, 27, 28, 29, 30, 31, null],
            ].map((week, wi) => (
              <tr key={wi}>
                {week.map((day, di) => (
                  <td key={di} className="h-[31px] border border-[#ececec] p-0 text-[12px] text-[#333]">
                    {day ?? <span className="text-[#bbb]"> </span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={7} className="pt-2 text-left text-[12px] text-[#555]">
                « Jan
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </aside>
  )
}

export function BlogPost({
  image,
  date,
  title,
  blocks,
  nextTitle,
  nextHref,
  relatedTitle,
  relatedHref,
  relatedImage,
}: {
  image: string
  date: string
  title: string
  blocks: Block[]
  nextTitle: string
  nextHref: string
  relatedTitle: string
  relatedHref: string
  relatedImage: string
}) {
  return (
    <main className="pw grid grid-cols-[823.6fr_278.4fr] gap-x-[58px] pt-[66.6px] pb-[86.7px] max-[1023px]:grid-cols-1 max-[1023px]:pb-[40px]">
      <div>
        <article className="mb-[32px]">
          <figure className="mb-[16px] text-center">
            <img src={image} alt={title} width={1000} height={512} className="block w-full" />
          </figure>
          <div>
            <div className="mb-[5.12px] text-center text-[12.8px] leading-[28.8px] tracking-[0.512px] uppercase">
              {date}
            </div>
            <h1 className="mb-[12px] text-center font-display text-[30px] leading-[35px] font-medium">{title}</h1>
            <p className="mb-[14.4px] text-center text-[14.4px] leading-[23.04px]">
              <span className="pr-[6px] text-[12.96px] tracking-[0.648px]">
                <span className="text-navy-deep">admin</span>
              </span>
              <span className="px-[6px] text-[14.4px]">
                <span className="text-navy-deep">Artikel</span>
              </span>
              <span className="pl-[6px] text-[14.4px]">
                <a href="#comments" className="text-navy-deep">
                  0
                </a>
                <Icon name="tf-fas-comment" className="ml-2 align-middle text-[11.52px]" />
              </span>
            </p>
            <div className="pb-[20.8px] text-[#222] [&>p:last-child]:mb-0">
              {blocks.map((block, idx) =>
                block.type === 'h3' ? (
                  <h3
                    key={idx}
                    className="mb-[13.5px] font-display text-[27px] leading-[33px] font-medium tracking-[-0.5px]"
                  >
                    {block.text}
                  </h3>
                ) : (
                  <p key={idx}>{block.text}</p>
                ),
              )}
            </div>
          </div>
        </article>

        <div className="mb-[56px] text-right text-[18.4px] leading-[28.8px] tracking-[-0.092px]">
          <Link to={nextHref} className="inline-flex items-center">
            {nextTitle}
            <span className="ml-[18.4px] inline-block align-middle text-navy-deep">
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M6 4l8 8-8 8M14 4l8 8-8 8" />
              </svg>
            </span>
          </Link>
        </div>

        <div className="mb-[25.6px]">
          <h3 className="mb-[45.6px] pt-[30.4px] font-display text-[30.4px] leading-[33px] font-medium tracking-[-0.5px]">
            Related Posts
          </h3>
          <article className="mb-[24.7px] w-[263.5px] max-w-full">
            <figure className="mb-[12.8px]">
              <Link to={relatedHref}>
                <img
                  src={relatedImage}
                  alt={relatedTitle}
                  width={394}
                  height={330}
                  className="block aspect-[394/330] w-full object-cover"
                />
              </Link>
            </figure>
            <div>
              <p className="mb-[6px] text-[12px] leading-[19.2px] tracking-[0.24px]">
                <span className="pl-[8px]">
                  <span className="text-navy-deep">Artikel</span>
                </span>
              </p>
              <h4 className="font-display text-[16px] leading-[25px] font-semibold">
                <Link to={relatedHref} className="pl-[16px]">
                  {relatedTitle}
                </Link>
              </h4>
            </div>
          </article>
        </div>

        <div id="comments" className="mt-[32px] mb-[20px] pb-2">
          <h3 className="mb-[7.2px] font-display text-[24px] leading-[33px] font-normal tracking-[-0.5px]">
            Tinggalkan Balasan
          </h3>
          <form className="block" onSubmit={(e) => e.preventDefault()}>
            <p className="mb-[16px] text-[16px] leading-[24px]">
              Alamat email Anda tidak akan dipublikasikan. Ruas yang wajib ditandai <span>*</span>
            </p>
            <p className="m-0">
              <label htmlFor="comment" className="mb-1 block text-[14.4px] leading-[21.6px] tracking-[0.576px]">
                Komentar <span>*</span>
              </label>
              <textarea
                id="comment"
                name="comment"
                rows={8}
                className="mb-[7.8px] block h-[175.5px] w-full resize-y rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-5 py-[12px] text-[13px] text-[#222] outline-none"
              />
            </p>
            <div className="flex max-[680px]:block">
              <p className="m-0 w-1/2 pr-[16.47px] max-[680px]:w-full max-[680px]:pr-0">
                <label htmlFor="author" className="mb-1 block text-[14.4px] leading-[21.6px] tracking-[0.576px]">
                  Nama <span>*</span>
                </label>
                <input
                  id="author"
                  name="author"
                  type="text"
                  className="h-[43px] w-full rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-5 py-[12px] text-[13px] text-[#222] outline-none"
                />
              </p>
              <p className="m-0 w-1/2 pl-[16.47px] max-[680px]:w-full max-[680px]:pl-0">
                <label htmlFor="email" className="mb-1 block text-[14.4px] leading-[21.6px] tracking-[0.576px]">
                  Email <span>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="h-[43px] w-full rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-5 py-[12px] text-[13px] text-[#222] outline-none"
                />
              </p>
            </div>
            <p className="m-0">
              <label htmlFor="url" className="mb-1 block text-[14.4px] leading-[21.6px] tracking-[0.576px]">
                Situs Web
              </label>
              <input
                id="url"
                name="url"
                type="url"
                className="h-[43px] w-full rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-5 py-[12px] text-[13px] text-[#222] outline-none"
              />
            </p>
            <p className="mt-[16px] flex items-start text-[16px] leading-[24px]">
              <input
                id="wp-comment-cookies-consent"
                type="checkbox"
                className="mr-2 mt-[3px] h-[22.8px] w-[22.8px] rounded-[8px] border border-[#c0c0c0]"
              />
              <label htmlFor="wp-comment-cookies-consent" className="text-[15.2px] leading-[22.8px]">
                Simpan nama, email, dan situs web saya pada peramban ini untuk komentar saya berikutnya.
              </label>
            </p>
            <p className="mt-[22.4px]">
              <input
                type="submit"
                value="Kirim komentar"
                className="cursor-pointer rounded-full border border-[#c0c0c0] bg-navy-deep px-[30px] py-[12px] text-center font-display text-[12px] text-white"
              />
            </p>
          </form>
        </div>
      </div>

      <Sidebar />
    </main>
  )
}
