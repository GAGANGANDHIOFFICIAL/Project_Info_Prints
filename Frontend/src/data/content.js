import VistingCard from '../assets/landing/Services/VC.jpg'
import BP from '../assets/landing/Services/bookPrinitng.jpeg'
import Brochere from '../assets/landing/Services/brocherandFlyer.jpg'
import Doc from '../assets/landing/Services/documentPrinting.jpg'
import Poster from '../assets/landing/Services/postersBanners.jpg'
import stick from '../assets/landing/Services/Sticker.jpg'

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Track', to: '/track' },
  { label: 'Contact', to: '/contact' },
]

export const highlights = [
  {
    title: 'Pan India Delivery',
    description: 'Free shipping across India on orders above Rs. 500.',
    icon: 'truck',
  },
  {
    title: 'Crisp Outputs',
    description: 'HP Indigo digital presses with calibrated colour profiles.',
    icon: 'printer',
  },
  {
    title: 'Best Prices',
    description: 'Up to 60% cheaper than walk-in print shops.',
    icon: 'savings',
  },
  {
    title: '50+ Paper Types',
    description: 'Bond, Gloss, Matte & more',
    icon: 'express',
  },
]

export const LandingServices = [
  { name: 'Visiting Cards', badge: 'Most Popular', description:'Matte, gloss, textured and spot UV business cards.', image:VistingCard },
  { name: 'Book Printing', badge: 'Best Seller', description: 'Perfect binding, spiral binding and hardcover books.', image:BP},
  { name: 'Sticker Printing', badge: 'Custom Cut', description: 'Matte, gloss & spot UV' ,image:stick},
  { name: 'Posters & Banners', badge: 'Large Format', description: 'Large format prints',image: Poster},
  { name: 'Brochures & Flyers', badge: 'Premium', description: 'Tri-fold & bi-fold',image:Brochere },
  { name: 'Document Printing', badge: 'Most Popular', description: 'Die-cut & roll labels',image: Doc},
]

export const promises = [
  {
    tag: 'PAN-INDIA',
    title: 'Delivered to 19,000+ Pincodes',
    description:
      'Partnered with Delhivery, BlueDart, and India Post for reliable nationwide shipping.',
  },
  {
    tag: 'PREMIUM STOCK',
    title: 'Calibrated Colour Profiles',
    description:
      'HP Indigo & offset presses with ISO-12647 colour management on every job.',
  },
  {
    tag: 'FASTER',
    title: 'Same-Day Acceptance',
    description:
      'Most orders are queued for production within an hour of payment confirmation.',
  },
  {
    tag: 'PRIVATE',
    title: 'End-to-End Encryption',
    description:
      'Your files are TLS-encrypted in transit and auto-purged 30 days post-delivery.',
  },
  {
    tag: 'EXPRESS',
    title: '48-Hr Dispatch',
    description:
      'Need it faster? Opt for express production with priority courier at checkout.',
  },
  {
    tag: 'HUMAN HELP',
    title: 'Real Support, Not Bots',
    description:
      'WhatsApp + email support with a 30-minute first-response SLA on weekdays.',
  },
]

export const steps = [
  {
    step: '01',
    title: 'Upload & Configure',
    description:
      'Drop your PDF, DOCX, or image — pick paper, size, colour, sides, and binding from a clean form built for non-designers.',
  },
  {
    step: '02',
    title: 'Tweak & Quote',
    description:
      'Adjust quantity, toggle a cover page, or apply a coupon code. Price recalculates live — no hidden fees at checkout.',
  },
  {
    step: '03',
    title: 'Print & Dispatch',
    description:
      'We accept, print, and quality-check on calibrated presses. Tracking link drops in your inbox the moment your order ships.',
  },
]

export const testimonials = [
  {
    quote:
      'Got my 280-page thesis printed and spiral-bound — colour pages came out exactly how they looked on screen. Delivery to my hostel took two days flat.',
    name: 'Shivam Garg',
    role: 'M.Tech Student, IIT Delhi',
    initials: 'SG',
  },
  {
    quote:
      'I self-publish on Amazon but order my author copies through InfoPrints. Perfect binding at this price point is genuinely hard to find elsewhere.',
    name: 'Siddharth Pati',
    role: 'Independent Author',
    initials: 'SP',
  },
  {
    quote:
      "We've been ordering brochures and visiting cards for two years. The matte lamination on our cards has held up through courier abuse remarkably well.",
    name: 'Nasir Hussain',
    role: 'Founder, Trika Films',
    initials: 'NH',
  },
  {
    quote:
      'Had 700 pages of study material printed at 2 AM the night before an exam. They dispatched before I woke up. The courier was a miracle too.',
    name: 'Sumit Roux',
    role: 'CSE Undergraduate',
    initials: 'SR',
  },
]

export const footerLinks = {
  Services: [
    'Document Printing',
    'Book Printing',
    'Visiting Cards',
    'Posters & Banners',
    'Brochures & Flyers',
    'Sticker Printing',
  ],
  Support: ['Track Order', 'Price Calculator', 'Contact Us', 'About Us'],
  Company: [
    'Privacy Policy',
    'Terms of Service',
    'Shipping Policy',
    'Returns & Refunds',
  ],
}
