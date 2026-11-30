export const ADDRESS =
  'Jl. Perum Taman Walet Blk. SN 23 No.2, RT.007/RW.010, Sindangsari, Kec. Ps. Kemis, Kabupaten Tangerang, Banten 15560'

export const PHONE_DISPLAY = '083152828047'

export const WA_URL = 'https://api.whatsapp.com/send?phone=6283152828047'

const ADDRESS_QUERY = encodeURIComponent(ADDRESS)

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${ADDRESS_QUERY}`

export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${ADDRESS_QUERY}&z=16&output=embed`
