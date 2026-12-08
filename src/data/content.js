import {
  Globe, PackageCheck, Truck, ShieldCheck, Gem, Network, Handshake, Search, Ship, MapPinned,
  Scale, Users, Phone, Mail, Clock, MapPin, Target, Eye, Facebook, Linkedin, Instagram,
} from 'lucide-react'

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export const company = {
  name: 'FABRICO Textiles Ltd.',
  heroText: 'Bringing quality fabrics from trusted international sources to businesses across Bangladesh through reliable sourcing and distribution.',
  short: 'FABRICO Textiles Ltd. is a fabric sourcing, importing and distribution company based in Bangladesh, connecting international manufacturers with local businesses.',
  intro: [
    'FABRICO Textiles Ltd. is a Bangladesh-based fabric sourcing, importing and distribution company. We work with trusted manufacturers and suppliers in China and other international markets to bring quality fabrics to the local industry.',
    'From selection to delivery, we focus on dependable supply and lasting relationships, helping businesses and customers across Bangladesh find the right materials with confidence.',
  ],
  who: [
    'FABRICO plays a focused role in the textile supply chain: we find reliable international fabric suppliers, select materials with care, manage importation into Bangladesh, and distribute them to local businesses and customers.',
    'Our business is built around being a dependable link between global manufacturers and the people who need quality fabric on the ground in Bangladesh.',
  ],
  story: [
    'FABRICO was created with a clear purpose: to make quality fabric easier to reach for businesses in Bangladesh. International sourcing can be complex, so we take on the work of finding suppliers, selecting materials and managing supply.',
    'Our approach is simple. We choose partners carefully, communicate openly, and treat every order as the start of a long-term relationship rather than a single transaction.',
    'Our commitment to customers is dependability: fabrics that match expectations, supply that is managed with care, and a team that is easy to reach.',
  ],
}

export const services = [
  { icon: Globe, title: 'Global Fabric Sourcing', text: 'Connecting with trusted international fabric manufacturers and suppliers.' },
  { icon: PackageCheck, title: 'Fabric Importation', text: 'Sourcing and importing fabrics from China and other international markets.' },
  { icon: Truck, title: 'Local Distribution', text: 'Supplying quality fabrics to businesses and customers across Bangladesh.' },
]

// Demo categories: edit or remove freely. `image` is a key in images.js
export const gallery = [
  { title: 'Knit Fabrics', image: 'galleryKnit' },
  { title: 'Woven Fabrics', image: 'galleryWoven' },
  { title: 'Denim Fabrics', image: 'galleryDenim' },
  { title: 'Cotton Fabrics', image: 'galleryCotton' },
  { title: 'Printed Fabrics', image: 'galleryPrinted' },
  { title: 'Premium Textile Materials', image: 'galleryPremium' },
]

export const why = [
  { icon: ShieldCheck, title: 'Reliable Sourcing', text: 'Consistent, well-managed supply from vetted sources.' },
  { icon: Gem, title: 'Quality-Focused Selection', text: 'Fabrics chosen with attention to quality and suitability.' },
  { icon: Network, title: 'International Supplier Network', text: 'Established connections with manufacturers abroad.' },
  { icon: Truck, title: 'Dependable Distribution', text: 'Dependable delivery to businesses across Bangladesh.' },
]

export const mission = [
  { icon: Target, title: 'Our Mission', text: 'To connect businesses with quality fabrics through dependable international sourcing and distribution.' },
  { icon: Eye, title: 'Our Vision', text: 'To build trusted textile partnerships and contribute to a stronger fabric supply network in Bangladesh.' },
]

export const process = [
  { icon: Network, title: 'International Supplier Network', text: 'We build and maintain relationships with trusted manufacturers.' },
  { icon: Search, title: 'Fabric Sourcing & Selection', text: 'We source and select fabrics that meet quality expectations.' },
  { icon: Ship, title: 'Importation & Supply Management', text: 'We manage importation and keep supply steady.' },
  { icon: MapPinned, title: 'Distribution Across Bangladesh', text: 'We deliver fabrics to businesses and customers nationwide.' },
]

export const values = [
  { icon: Gem, title: 'Quality', text: 'Careful selection in every fabric we supply.' },
  { icon: Handshake, title: 'Trust', text: 'Relationships built on clear, honest dealings.' },
  { icon: Scale, title: 'Integrity', text: 'Doing what we say, the right way.' },
  { icon: Users, title: 'Partnership', text: 'Growing together with suppliers and customers.' },
]

// Placeholder contact details: replace with real information
export const contact = [
  { icon: MapPin, label: 'Office Address', value: 'House: 39(Level 0), Road: 20, Nikunja 2, Khilkhet, Dhaka-1229' },
  { icon: Phone, label: 'Phone Number', value: '+88 01711368404' },
  { icon: Mail, label: 'Email Address', value: ' khokon.ceo@fabricotextile.com' },
  { icon: Clock, label: 'Business Hours', value: '24 Hours' },
]

export const socials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
]
