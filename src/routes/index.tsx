import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: PhoenixPetHospital,
})

const PHONE = '+918885149333'
const PHONE_DISPLAY = '+91 888 51 49 333'
const WHATSAPP_URL = 'https://wa.me/918885149333'
const MAPS_URL = 'https://maps.google.com/?q=Phoenix+Pet+Hospital'

function PhoenixPetHospital() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md border-b border-teal-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.jpeg" alt="Phoenix Pet Hospital" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-bold text-teal-700 text-lg leading-tight">
              Phoenix Pet Hospital
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-1 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-3 py-2 rounded-full transition-colors"
              aria-label="Call us"
            >
              <span>📞</span>
              <span className="hidden sm:inline">Call</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-3 py-2 rounded-full transition-colors"
              aria-label="WhatsApp us"
            >
              <span>💬</span>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <img src="/logo.jpeg" alt="Phoenix Pet Hospital" className="h-24 w-24 rounded-full object-cover mx-auto mb-4 shadow-lg border-4 border-white/30" />
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Phoenix Pet Hospital
          </h1>
          <p className="text-xl sm:text-2xl text-teal-100 mb-8">
            Caring for your beloved pets with expertise & compassion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center justify-center gap-2 bg-white text-teal-700 font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-teal-50 transition-colors"
            >
              📞 Call Now
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transition-colors"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Timings */}
      <section className="bg-teal-50 py-10 px-4">
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl shadow px-8 py-5 border border-teal-100">
            <span className="text-4xl">🕗</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-teal-600 uppercase tracking-wide">
                Clinic Hours
              </p>
              <p className="text-2xl font-extrabold text-gray-800">
                8 AM – 10 PM
              </p>
              <p className="text-sm text-gray-500">Open all days · Every day</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Doctors */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-teal-700 mb-10">
            Our Doctors
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                name: 'Dr. Karthik',
                qualification: 'B.V.Sc & A.H',
                photo: '/dr-karthik.jpeg',
                desc: 'Experienced veterinary surgeon specializing in small animal care and surgery.',
              },
              {
                name: 'Dr. Malleswari',
                qualification: 'M.V.Sc (Medicine)',
                photo: '/dr-malleswari.jpeg',
                desc: 'Specialist in veterinary medicine with expertise in diagnostics and internal medicine.',
              },
            ].map((doc) => (
              <div
                key={doc.name}
                className="bg-white border border-teal-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow text-center"
              >
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-teal-100 shadow-md"
                />
                <h3 className="text-xl font-bold text-gray-800">{doc.name}</h3>
                <p className="text-teal-600 font-semibold text-sm mb-3">
                  {doc.qualification}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {doc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section className="py-16 px-4 bg-teal-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-teal-700 mb-10">
            Contact & Location
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            <a
              href={`tel:${PHONE}`}
              className="flex flex-col items-center gap-3 bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-shadow border border-teal-100 hover:border-teal-300"
            >
              <span className="text-4xl">📞</span>
              <span className="font-bold text-gray-700 text-center">
                {PHONE_DISPLAY}
              </span>
              <span className="text-sm text-teal-600 font-semibold">
                Click to Call
              </span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-shadow border border-green-100 hover:border-green-300"
            >
              <span className="text-4xl">💬</span>
              <span className="font-bold text-gray-700 text-center">
                WhatsApp
              </span>
              <span className="text-sm text-green-600 font-semibold">
                Chat Now
              </span>
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-shadow border border-blue-100 hover:border-blue-300"
            >
              <span className="text-4xl">📍</span>
              <span className="font-bold text-gray-700 text-center">
                Get Directions
              </span>
              <span className="text-sm text-blue-600 font-semibold">
                Open in Maps
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Pet Care Information */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-teal-700 mb-3">
            Pet Care Information
          </h2>
          <p className="text-center text-gray-500 mb-10">
            Essential health guidance for happy, healthy pets
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: '💉',
                title: 'Vaccination',
                points: [
                  'Follow your vet-recommended schedule',
                  'Puppy & kitten core vaccines at 6–8 weeks',
                  'Annual boosters keep immunity strong',
                  'Prevents rabies, distemper & more',
                ],
              },
              {
                icon: '🪱',
                title: 'Deworming',
                points: [
                  'Deworm every 3 months for adult pets',
                  'Puppies & kittens: every 2–3 weeks initially',
                  'Protects against roundworms, tapeworms',
                  'Essential before & after vaccination',
                ],
              },
              {
                icon: '🐕',
                title: 'General Care',
                points: [
                  'Balanced nutrition tailored to age & breed',
                  'Regular grooming & coat care',
                  'Annual wellness check-ups',
                  'Dental hygiene prevents disease',
                ],
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-teal-50 border border-teal-100 rounded-2xl p-6 shadow hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3 text-center">{card.icon}</div>
                <h3 className="text-lg font-bold text-teal-700 mb-4 text-center">
                  {card.title}
                </h3>
                <ul className="space-y-2">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-teal-500 mt-0.5">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-800 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-xl font-bold">
            <img src="/logo.jpeg" alt="Phoenix Pet Hospital" className="h-8 w-8 rounded-full object-cover" />
            <span>Phoenix Pet Hospital</span>
          </div>
          <p className="text-teal-200 text-sm">
            📞{' '}
            <a href={`tel:${PHONE}`} className="underline hover:text-white">
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="text-teal-200 text-sm">🕗 Open daily · 8 AM – 10 PM</p>
          <p className="text-teal-400 text-xs mt-4">
            © {new Date().getFullYear()} Phoenix Pet Hospital. All rights
            reserved.
          </p>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <a
        href={`tel:${PHONE}`}
        className="fixed bottom-6 left-4 z-50 flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-4 rounded-full shadow-2xl transition-colors text-sm"
        aria-label="Call now"
      >
        📞 <span>Call</span>
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-4 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-4 rounded-full shadow-2xl transition-colors text-sm"
        aria-label="WhatsApp"
      >
        💬 <span>WhatsApp</span>
      </a>
    </div>
  )
}
