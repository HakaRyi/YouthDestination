export interface PlaceItem {
  id: string
  name: string
  route: string
  routeLabel: string
  category: string
  hours: string
  description: string
  image: string
  alt: string
}

export interface ItineraryActivity {
  id: string
  time: string
  tag: string
  title: string
}

export interface ItineraryDay {
  id: string
  title: string
  weekday: string
  activities: ItineraryActivity[]
}

export interface SettlementItem {
  id: string
  from: string
  to: string
  amount: string
}

export interface MemberAvatar {
  name: string
  src: string
}
