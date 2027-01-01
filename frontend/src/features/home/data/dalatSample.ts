import type {
  ItineraryDay,
  MemberAvatar,
  PlaceItem,
  SettlementItem,
} from '../types'

export const MEMBER_AVATARS: MemberAvatar[] = [
  {
    name: 'Linh Chi',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3fo-kBL7OB8BPOu6A50ovGlrBiLUY3_jw5nn8vitFWM7sLWCEh0dTizji4uyZpzVgGe3dbNtxmr5ZWh-SNTNGj6aHUYHTp7PexyroqNptGtLYr1rMLXk2jXnqWZ-sAUbs-0iSQIml1jzBXjR-tu8XDnluqTBTU5POiXkwu1F9462vfNINYoLegIgEEaYAEkVCSlSfpCqB9vcyms1Yn3dtP6Oj5u43-PL3-NpC3aKvd8PBHt4EcruZ6k-hx-e45fE',
  },
  {
    name: 'Tuấn Kiệt',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFIUSTjgr5WI9LeGZq4u13yXJ_iqJ9AsrDAjUwtaYNfHz13Us8RUtTgtbJ2FZBV7XMjwKmpnN4UmMKENjo7BuJgIFgzNkBTE4FgsAniWukgO-uj-YtjdoZrfSy455b6MTR35ETU7keEwuJAHkKfCCmtZZkAgdRNB0EIIKFuImCnEbxVXp3CS_cwxeb7f1PZYKLrrNIPpfGchAXL-7xl4xIE1o4UTvvKP5rlYn0oaegHaWsVyLdqTuJsfEujCvRUkk',
  },
  {
    name: 'Hà My',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfd4FOsJ6wwobmYagTdgqRiHP0a95qI_iZnB7Z-aL4bIHvkA7FLsA1jDKdSLeH5RlKf-hWH9FQehKI-h2y3y_QNlQqA-7k3J9W0-mPCCQGC6mDyrm2Ocmsy_zznqFhHkm1wokMW3f4Tx0xBoxsPlH4cOg6_A7qxR5Xkxn5EDQHLIBn7MVlqcs057J5bFx94GvjLVKEMqSCdAIqfz4snoRT_Ztx4eiC-N6e1qkKWRMMKVUjlLzqURTx0YQ-xSKednc',
  },
]

export const ROUTE_FILTERS = [
  'Tất cả',
  'Trung tâm – Hồ Xuân Hương',
  'Đồi Chè Cầu Đất – Trại Mát',
  'Hồ Tuyền Lâm – Đèo Prenn',
  'Tà Nung – Thác Voi',
  'Làng Cù Lần – Langbiang',
] as const

export const SAMPLE_PLACES: PlaceItem[] = [
  {
    id: 'tui-mo-to',
    name: 'Tiệm Cà Phê Túi Mơ To',
    route: 'Đồi Chè Cầu Đất – Trại Mát',
    routeLabel: 'Đồi Chè Cầu Đất – Trại Mát',
    category: 'Cà phê',
    hours: '07:00 – 21:30',
    description:
      'Không gian nhà kính ngập nắng, view thung lũng đèn lồng và vườn cúc họa mi đặc trưng phố núi.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFcteMw1GVKLllNKFyUwjaa8pL0VsdyXZHHOhz7N5ym0qeoAaad9mBQbDeSvbdjp4dVtbYfuZJMHXS6yi0S4YsrIeWFGlC7otskVVnclRtrEiiaUnSbch1jwqEtCfvLQjxtHGZ0I1h4HpoNHTDBbLBp_cYLuY6c1MQ1vf3vCvG84tp2OYeb0Bt6y3WDth_8BYYnEvCp0PKqPmqW7-cEPZnxkFHqohRNDZ03cqC07KBYLXu0Sgl8ViYoSCLXuCZWo',
    alt: 'Tiệm Cà Phê Túi Mơ To giữa đồi thông Đà Lạt',
  },
  {
    id: 'lau-ga-la-e',
    name: 'Lẩu Gà Lá É Tao Ngộ',
    route: 'Trung tâm – Hồ Xuân Hương',
    routeLabel: 'Trung tâm – Hồ Xuân Hương',
    category: 'Ẩm thực',
    hours: '09:00 – 22:00',
    description:
      'Nồi lẩu nóng hổi thơm mùi lá é, măng tươi và ớt xiêm xanh cực hợp tiết trời se lạnh buổi tối.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwGW4yJGNR3N0wVECBlzDBcBAKCNHOe3PpjXOVSURD16S85uUpwsp-c3gND4cAjnsysJLONmeotuA2fSDau6RNOv1YhCd-E7HFay8BvRs4RII3HEBjzDJTFQaKlZdvjlPoIJNfFipjdk55CsnAg7qalW-e6STMxYgvRQiEnIKUcFHeMbnu8H2Ylqy3KcoomQsbkmYyeqN9d6hGJCyYw1R30yL3T50VMVCsWDGy3cHfhtqPhTrJO1Oj16CMEwSLBmI',
    alt: 'Nồi lẩu gà lá é nóng hổi tại Đà Lạt',
  },
  {
    id: 'doi-da-phu',
    name: 'Đồi Đa Phú',
    route: 'Làng Cù Lần – Langbiang',
    routeLabel: 'Săn mây sáng sớm',
    category: 'Săn mây',
    hours: '05:00 – 07:30',
    description:
      'Điểm đón bình minh và biển mây lý tưởng cách trung tâm 20 phút, đường dễ đi cho nhóm bạn.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDrX-CyqamOwbtfyIkWM3PnGgbjj3g-HyK_B3vDVygqzuer6TQkWeRj0mh-_Ma-BoxdKxPiKm1IfyOjw0R8dymd0NuVyCuo8JtmF41zHO_n_Ps810vEZCU_Hsxg-hr2hz7qeWD6VLhg-IFqO9EP0lXlrxzn3IOB89kpSwMSUvjAaSjb0CClG2-1kePZYqhGrnad_euZV7xAcpVQxWqr5LC2l0CIdu7FuYTeL43JxTzf2O1PPaFSgw--UclPZb-DcaI',
    alt: 'Biển mây bình minh trên Đồi Đa Phú Đà Lạt',
  },
]

export const SAMPLE_ITINERARY: ItineraryDay[] = [
  {
    id: 'day-1',
    title: 'Ngày 1: Phố núi & Hồ Xuân Hương',
    weekday: 'Thứ 6',
    activities: [
      {
        id: 'act-1',
        time: '08:30',
        tag: 'Trung tâm',
        title: 'Check-in Homestay & Bánh mì xíu mại',
      },
      {
        id: 'act-2',
        time: '19:00',
        tag: 'Hồ Xuân Hương',
        title: 'Lẩu Gà Lá É Tao Ngộ & Dạo chợ đêm',
      },
    ],
  },
  {
    id: 'day-2',
    title: 'Ngày 2: Săn mây Cầu Đất & Đồi thông',
    weekday: 'Thứ 7',
    activities: [
      {
        id: 'act-3',
        time: '05:30',
        tag: 'Cầu Đất',
        title: 'Đồi Đa Phú săn mây sáng sớm',
      },
      {
        id: 'act-4',
        time: '14:00',
        tag: 'Trại Mát',
        title: 'Tiệm Cà Phê Túi Mơ To',
      },
    ],
  },
]

export const SAMPLE_MAP_PREVIEW =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBGMQ7s7GWVe3GGES4k8Xg4zGJ5ipqTExvNiyfeIWQauFVPOTBDs4XohMaqSEalMEarGlvagczUhG2xoseYcgNdG_GEl-m5KMW834sqJtpYlE0e6n7_x-DF82emTp1d86CF8oO16Mc3JEpRYhCdNdHfqR4FqM2OvJaIXc-GnfK6afnpwknHurGkNWpmaVt4FZhbe_OLUIXCUKxFYWt2i8Oo52dt4LZi37-9loVI0jlUscVKbQ_qj2leaI5DVBmXGQg'

export const SAMPLE_SETTLEMENTS: SettlementItem[] = [
  { id: 's-1', from: 'Minh Anh', to: 'Tuấn Kiệt', amount: '320.000đ' },
  { id: 's-2', from: 'Hà My', to: 'Linh Chi', amount: '185.000đ' },
]

export const SAMPLE_JOURNAL = {
  title: 'Buổi sáng 5h30 trên Đồi Đa Phú',
  author: 'Linh Chi',
  meta: 'Đăng 2 giờ trước • Ngày 2',
  avatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA-E447Q7Of8E1X6ifnWuYJZKbVgzqzpVaCaOQ8rq2OGVuznwG3CvF_zj7Ifla_7D3COmwryBTt5iI6Ld3yVjZEnj3_A7L74mE5Npkq_o-tkRd_mZk9Ziu0gArQG-PIv5jYrWGnf8t3Tb16360asZb4H7ML9QJymp1HSAWX2GFcBE-2Z3iwnGj0RAY77QJSJCV7G3cQhMDQ9WHyVvMadJqMawP6Qf6TxZ2HA0VsyCyTxxl9cwvqpNxIZcojKnIE0v8',
  excerpt:
    'Cả nhóm dậy từ 4h30 chạy xe máy xuyên màn sương lạnh 14°C. Lúc mặt trời vừa ló rạng sau rặng thông, biển mây trắng xóa trôi ngay dưới chân khiến ai cũng lặng người. Ly cà phê nóng mang theo ấm hẳn cả buổi sáng.',
  placeThumb:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCiYATBFJX5NT1yusT0g9M9hXHqbGhmhLQFpHtrgmwDcIomM6iNF1v0PdxvbxlA6LuHqCGr0b0fpSxPntai6nwjhQeaUrtnLPxF0xInn4WjOITE3N42YQLUf_le3zAon-55c-pb5jJj_FF2zX02P9RIQ6u7xeBTlXaj5AHLuTAr0SsrzdtAmpYYZMb955gVt9RQzpc2_F_wDHKvjAmYUEOOFSgLKbND-Yy7zvisQFei3GxB9Xpioiy8s4oJZSXm4GM',
  placeName: 'Đồi Đa Phú • Săn mây',
}

export const SAMPLE_MEMORIES = [
  {
    id: 'm-1',
    alt: 'Nhóm 5 người bạn chụp ảnh giữa rừng thông Đà Lạt',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAehXa2k91cX85lHDpQW4PvDyUwQwungArR9F4ZQF0Je1YQQf0RphwZH338UeU2VjpWlXL200i_46zYbGSAp4Kv1yDvVjK4jaEVl1_FtKN-HBA44L-dMen-UHzp_jXO-aLj_rUx_dFt7MUmkMc0ULP-4jASWJM_PouY9kBIhfv9mrsOrsxHnA8oulGypEPDQigs9W_VUS6Hm1qih0FiVuMQkBQXss2Uecx_54O-ngAqOIG0BePxNGqInWK4BlOoGU',
  },
  {
    id: 'm-2',
    alt: 'Hai ly cà phê nóng buổi sáng ngắm đồi sương Đà Lạt',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC__ujY2I5txQZOe_hCgCd63H-sTXVhzp70IOlzFIKlKx-KNbaLrHCSknMI-Cokil51S30rRzVdP2WT4xxiM-u_CvqpVfNLqiNJaVJXTSKYUydtgWLoDWO9JULXAE_vhkhBAzjNkNS0ewwh-G_ySDnaESKC5F9zZJTOSeRWSNJS-Mx3fYt9Q_R65bFLeX-wu0-H8x5Bvt9HqkHEWmZK7X0mxtTA0QLC4uRx7UZX012jWEY7aSyI0N4WwmIVTld_ZGQ',
  },
  {
    id: 'm-3',
    alt: 'Hoàng hôn dịu nhẹ bên Hồ Xuân Hương',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXADXG0lmf_-RvakTKSd9u0g6Elg6SJfoGK09SVKOKqqwdtGpZgoa7IRQCzS10RmkbFGK-X6OosKszfW6ttE_LdmU6oSvgSqosOOrH3uWGvPAi7WF_mNXFrlUnRZDK3E-KWs961RzoIhNQHbI9izfmrAx_RFm2lNbgAYzQNLbTsVkvc1XFBwXBlZhc-UCWj-cd6ejWPdBORsxUcZCgzNxtlzOKP-TxMlOCkX0UZo-vEAZ4NBeM8SRGK8_5eoceQvI',
  },
  {
    id: 'm-4',
    alt: 'Không khí ấm áp tại chợ đêm Đà Lạt',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2Vpv_SjJnKfEeGV0yf2q1_WSQrKlZ2kD9tLvM9A0t1e8Qimi1Tq8xlqw9S__gCZBepfTopXegEWJoiyG2B2JYCgR1wLCY9NWasZK3WT18J3_u4rNAWCjcMi2hTPinYiurxcxIt6gyWFYYx7Xykm_xXSvII43nEXBiJ5hKiLnjCKjYRWUZgMaUVwSEkpx5daTkAcfPWau2Mrr7Y5pihZ8SxmONXnn8sVxSkPWOmeVz0w9kfnwdGqOmsNt2uJJH9YA',
  },
]
