import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react'

export default function Contact() {
    return (
    <section className="bg-gray-50 py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
            <h2 className="text-5xl mt-3 font-bold text-gray-900">
            Get in Touch
            </h2>

            <p className="mt-3 text-lg text-gray-600">
            Have a custom requirement or bulk order? Our team
            responds within 2 business hours.
            </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">

          {/* Left Side */}
            <div className="space-y-6">
                <div className="rounded-3xl bg-[#17345f] p-8 text-white">
                <h3 className="mb-8 text-3xl font-bold">
                Contact Information
                </h3>

                <div className="space-y-8">
                <InfoItem
                icon={<MapPin size={18} />}
                title="Address"
                value="Kiran Garden, Nawada, Dehi, India – 110059"
                />

                <InfoItem
                icon={<Phone size={18} />}
                  title="Phone"
                  value="+91 00123 43210"
                />

                <InfoItem
                  icon={<Mail size={18} />}
                  title="Email"
                  value="hello@infoprints.in"
                />

                <InfoItem
                  icon={<Clock size={18} />}
                  title="Hours"
                  value="Mon–Sat: 10AM – 8PM IST"
                />
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h4 className="mb-4 text-xl font-bold text-gray-900">
                Store Locations
              </h4>

              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                <MapPin size={16} className="text-orange-500" />
                Nawada, Delhi
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <form className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    placeholder="Anushka Sharma"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium">
                    Phone
                  </label>

                  <input
                    type="tel"
                    placeholder="+91 26171 12223"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Email Address *
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Message *
                </label>

                <textarea
                  rows="6"
                  placeholder="Describe your print requirement, quantity, paper type, and deadline..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#17345f] py-4 text-lg font-semibold text-white transition hover:bg-[#0f2749]"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

function InfoItem({ icon, title, value }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-orange-400">
        {icon}
      </div>

      <div>
        <p className="text-sm text-blue-200">
          {title}
        </p>

        <p className="font-semibold text-white">
          {value}
        </p>
      </div>
    </div>
  )
}
