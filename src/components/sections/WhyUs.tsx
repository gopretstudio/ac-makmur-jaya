import { WHY_CARDS } from '../../content/home'
import { Icon } from '../ui/Sprite'

export function WhyUs() {
  return (
    <section className="relative overflow-hidden py-[120px] text-white max-[680px]:py-[80px]">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(45deg, #1e3175 0%, rgba(0,0,0,0.51) 48%, #1e3175 100%)',
        }}
      />
      <div className="pw relative">
        <p className="text-[16px] leading-[24px]">{'//Mengapa Memilih Kami?'}</p>
        <div className="grid grid-cols-4 gap-x-[3.2%] max-[1023px]:grid-cols-2 max-[1023px]:gap-y-[24px] max-[680px]:mt-[55.8px] max-[680px]:grid-cols-1 max-[680px]:gap-y-[20px]">
          {WHY_CARDS.map((card) => (
            <div
              key={card.title}
              className={`${card.light ? 'rounded-[7px] bg-white' : 'rounded-[5px] bg-white/[0.09] max-[680px]:py-[1px]'}`}
              style={{ boxShadow: '15px 15px 30px -15px rgba(0,0,0,0.25)' }}
            >
              <div className="px-[30px] pt-[30px]">
                <em
                  className="flex h-[60px] w-[60px] items-center justify-center rounded-[3px] p-[15px] text-[30px]"
                  style={{ color: card.light ? '#06336a' : '#fff' }}
                >
                  <Icon name={card.icon} />
                </em>
              </div>
              <div className="px-[30px] pt-[10px] pb-[34px] max-[680px]:pb-[32px]">
                <div
                  className="inline-flex items-center rounded-[5px] px-[7px] py-[10px] text-[14px] leading-[20px]"
                  style={{
                    background: card.light ? '#06336a' : '#fff',
                    color: card.light ? '#fff' : '#06336a',
                  }}
                >
                  {card.title}
                </div>
                <p
                  className="mt-[15px] text-[14px] leading-[21px] max-[680px]:text-[15px] max-[680px]:leading-[22.5px]"
                  style={{ color: card.light ? '#3d3d3d' : '#fff' }}
                >
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
