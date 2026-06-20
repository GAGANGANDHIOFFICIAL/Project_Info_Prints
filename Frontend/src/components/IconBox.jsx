import {
  Award,
  BookOpen,
  Building2,
  Calendar,
  Camera,
  CreditCard,
  FileText,
  Frame,
  IndianRupee,
  LayoutTemplate,
  Mail,
  Package,
  Palette,
  Printer,
  Shirt,
  Sticker,
  Truck,
  Zap,
} from 'lucide-react'

export const icons = {
  truck: Truck,
  printer: Printer,
  savings: IndianRupee,
  express: Zap,
  document: FileText,
  book: BookOpen,
  card: CreditCard,
  poster: Frame,
  brochure: LayoutTemplate,
  sticker: Sticker,
  letterhead: Mail,
  envelope: Mail,
  certificate: Award,
  calendar: Calendar,
  photo: Camera,
  canvas: Palette,
  tshirt: Shirt,
  packaging: Package,
  corporate: Building2,
}

export function IconBox({ name, size = 'md', className = '' }) {
  const Icon = icons[name]
  if (!Icon) return null

  const sizes = {
    sm: { box: 'h-10 w-10', icon: 20 },
    md: { box: 'h-11 w-11', icon: 22 },
    lg: { box: 'h-12 w-12', icon: 24 },
  }

  const { box, icon } = sizes[size] || sizes.md

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-100 group-hover:text-brand-700 ${box} ${className}`}
    >
      <Icon size={icon} strokeWidth={1.75} aria-hidden="true" />
    </div>
  )
}
