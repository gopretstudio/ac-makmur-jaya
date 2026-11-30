import { ADDRESS, MAPS_URL, PHONE_DISPLAY, WA_URL } from '../../lib/site'
import { BreadcrumbBar } from '../sections/BreadcrumbBar'
import { GalleryGrid, GalleryStrip } from '../sections/Gallery'
import { MapSection } from '../sections/MapSection'
import { PageHero } from '../sections/PageHero'
import { Services } from '../sections/Services'
import { Icon } from '../ui/Sprite'

export function TentangKamiPage() {
  return (
    <main>
      <PageHero />
      <BreadcrumbBar label="Tentang" />
      <section className="py-[80px]">
        <div className="pw grid grid-cols-2 items-center gap-x-[3.2%] max-[680px]:grid-cols-1 max-[680px]:gap-y-[30px]">
          <div className="p-[10px]">
            <img
              src="/images/profil.png"
              alt="AC Makmur Jaya Profil"
              width={725}
              height={764}
              className="block w-full"
            />
          </div>
          <div>
            <div className="flex items-center">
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
              <p>
                AC Makmur Jaya merupakan usaha yang bergerak di bidang jual beli AC bekas dan barang elektronik bekas
                yang melayani wilayah Tangerang dan Jakarta.
              </p>
              <p>
                Kami menerima AC bekas dalam segala kondisi, mulai dari unit yang masih berfungsi hingga AC rusak atau
                mati total. Selain itu, kami juga melayani jual beli berbagai alat elektronik bekas lainnya. Setiap
                transaksi dilakukan secara profesional dengan penawaran harga yang wajar dan sesuai kondisi barang.
              </p>
              <p>
                Dengan mengutamakan kecepatan dan kemudahan transaksi, dan pengambilan langsung ke lokasi, AC Makmur
                Jaya berkomitmen memberikan layanan terbaik bagi pelanggan.
              </p>
            </div>
            <div className="pt-[15px]">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn max-[680px]:py-[12.5px]">
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export function LayananPage() {
  return (
    <main>
      <PageHero />
      <BreadcrumbBar label="Layanan" />
      <Services headingLevel="h1" />
      <GalleryStrip />
      <section className="py-[65px]">
        <div className="pw">
          <GalleryGrid />
        </div>
      </section>
    </main>
  )
}

function ContactRow({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  return (
    <div className="mt-[10px] grid grid-cols-[56.6094px_1fr] items-start">
      <div>
        <div className="inline-flex items-start">
          <em className="mt-[5.333px] flex h-12 w-12 items-center justify-center rounded-full p-3 text-[24px] text-accent max-[680px]:mt-0">
            <Icon name={icon} />
          </em>
        </div>
      </div>
      <div className="text-[16px] leading-[24px] text-[#7a7670]">
        <p className="m-0">{label}</p>
        <p className="m-0">
          {href ? (
            <a href={href} className="text-black">
              {value}
            </a>
          ) : (
            <span className="text-black">{value}</span>
          )}
        </p>
      </div>
    </div>
  )
}

export function KontakPage() {
  return (
    <main>
      <PageHero />
      <BreadcrumbBar label="Kontak" />
      <section className="pt-[60px] pb-[80px]">
        <div className="pw grid grid-cols-2 items-start gap-x-[3.2%] max-[680px]:grid-cols-1 max-[680px]:gap-y-[30px] max-[680px]:px-[9px]">
          <div className="px-[50px] pt-[50px] pb-[26.7px] max-[680px]:p-0">
            <div>
              <h1 className="mb-[17.5px] font-display text-[35px] leading-[49px] font-semibold text-[#303030] max-[680px]:mb-[15px] max-[680px]:text-[25px] max-[680px]:leading-[35px]">
                Hubungi Kami!
              </h1>
            </div>
            <div className="mt-[17.5px] text-[16px] leading-[23px]">
              Untuk informasi lebih lanjut mengenai layanan kami, Anda dapat segera menghubungi melalui kontak yang
              tertera berikut.
            </div>
            <div className="pt-[30px] pb-[10px]">
              <h6 className="m-0 font-display text-[20px] leading-[25px] font-normal tracking-[-0.4px] text-black">
                Kontak :
              </h6>
            </div>
            <ContactRow
              icon="tf-la-phone-volume-solid"
              label="Telephone"
              value={PHONE_DISPLAY}
              href="tel:+6283152828047"
            />
            <ContactRow icon="tf-la-whatsapp" label="Whatsapp" value={PHONE_DISPLAY} href={WA_URL} />
            <ContactRow
              icon="tf-la-envelope"
              label="Email"
              value="acmakmurjaya.official@gmail.com"
              href="mailto:acmakmurjaya.official@gmail.com"
            />
            <div className="pt-[30px] pb-[10px] max-[680px]:mt-[14px] max-[680px]:pt-[20px]">
              <h6 className="m-0 font-display text-[20px] leading-[25px] font-normal tracking-[-0.4px] text-black">
                Alamat :
              </h6>
            </div>
            <div className="pt-[10px]">
              <div className="grid grid-cols-[56.6094px_1fr] items-start">
                <div>
                  <div className="inline-flex items-start">
                    <em className="mt-[5.333px] flex h-12 w-12 items-center justify-center rounded-full p-3 text-[24px] text-accent max-[680px]:mt-0">
                      <Icon name="tf-la-map-marked-alt-solid" />
                    </em>
                  </div>
                </div>
                <div className="text-[16px] leading-[24px] text-[#7a7670]">
                  <p className="m-0">Alamat</p>
                  <p className="m-0">
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-black">
                      {ADDRESS}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[15px] bg-white p-[50px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.15)] max-[680px]:p-[20px]">
            <div>
              <h4 className="mb-[17.5px] font-display text-[35px] leading-[49px] font-semibold text-[#303030] max-[680px]:mb-[15px] max-[680px]:text-[25px] max-[680px]:leading-[35px]">
                Tinggalkan Pesan Disini!
              </h4>
            </div>
            <div className="-mt-[10px] text-[16px] leading-[28.8px]">Pesan Anda akan terkirim ke email kami</div>
            <form className="pt-[15px]" onSubmit={(e) => e.preventDefault()}>
              <p className="m-0 flex flex-wrap p-[10.4px] max-[680px]:block">
                <span className="block flex-1 p-0">
                  <input
                    type="text"
                    name="your-name"
                    placeholder="Nama"
                    maxLength={400}
                    required
                    className="h-[43px] w-full rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-[20px] py-[12px] text-[13px] text-[#222] outline-none"
                  />
                </span>
                <span className="ml-[10.4px] block flex-1 p-0 max-[680px]:mt-[10px] max-[680px]:ml-0">
                  <input
                    type="email"
                    name="your-email"
                    placeholder="E-mail"
                    maxLength={400}
                    required
                    className="h-[43px] w-full rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-[20px] py-[12px] text-[13px] text-[#222] outline-none"
                  />
                </span>
              </p>
              <p className="m-0 p-[10.4px]">
                <input
                  type="text"
                  name="telpon"
                  placeholder="Nomor HP"
                  maxLength={400}
                  required
                  className="h-[43px] w-full rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-[20px] py-[12px] text-[13px] text-[#222] outline-none"
                />
              </p>
              <p className="m-0 p-[10.4px]">
                <textarea
                  name="your-message"
                  placeholder="Pesan"
                  rows={10}
                  maxLength={2000}
                  className="mb-[7.8px] block h-[196px] w-full resize-y rounded-[7px] border border-[rgba(71,83,85,0.23)] bg-white px-[20px] py-[12px] text-[13px] text-[#222] outline-none"
                />
              </p>
              <p className="m-0 p-[10.4px]">
                <input
                  type="submit"
                  value="Kirim"
                  className="cursor-pointer rounded-full border border-[#c0c0c0] bg-navy-deep px-[30px] py-[12px] text-center font-display text-[12px] text-white"
                />
              </p>
            </form>
          </div>
        </div>
      </section>
      <MapSection />
    </main>
  )
}
