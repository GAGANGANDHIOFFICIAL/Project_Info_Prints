import { highlights } from '../../data/content'
import { IconBox } from '../IconBox'

export default function Highlights() {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-xl bg-white p-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                <IconBox name={item.icon} size="md" />
              </div>

              <div>
                <h3 className="text-ls font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}