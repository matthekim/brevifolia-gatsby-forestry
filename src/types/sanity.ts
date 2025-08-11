export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
}

export interface Group {
  _id: string
  _type: 'group'
  title: string
  slug: {
    current: string
  }
}

export interface Person {
  _id: string
  _type: 'people'
  name: string
  slug: {
    current: string
  }
  text?: string
  image?: SanityImage
  group?: Group
  position?: string
  company?: string
  companyUrl?: string
  linkedin?: string
  email?: string
}
