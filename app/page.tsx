import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#F3F3F3] text-[#191A23] font-sans">
      {/* Navbar */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">★ Positivus</h1>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#" className="hover:underline">About us</a>
          <a href="#" className="hover:underline">Services</a>
          <a href="#" className="hover:underline">Use Cases</a>
          <a href="#" className="hover:underline">Pricing</a>
          <a href="#" className="hover:underline">Blog</a>
        </nav>
        <button className="border border-black px-4 py-2 rounded-full text-sm">
          Request a quote
        </button>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-6 leading-tight">
            Navigating the digital landscape for success
          </h2>
          <p className="mb-6 max-w-md">
            Our digital marketing agency helps businesses grow and succeed online through a range of services.
          </p>
          <button className="bg-[#191A23] text-white px-6 py-3 rounded-full">
            Book a consultation
          </button>
        </div>
        <div className="relative w-full h-80">
          <Image
            src="/hero-illustration.png"
            alt="Digital marketing illustration"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      {/* Logos */}
      <section className="max-w-7xl mx-auto px-6 py-10 flex flex-wrap items-center justify-between gap-10 opacity-70">
  {[
    { name: "Amazon", src: "/logos/amazon.svg", scale: "scale-400" },
    { name: "Dribbble", src: "/logos/dribbble.svg", scale: "scale-110" },
    { name: "HubSpot", src: "/logos/hubspot.svg", scale: "scale-400" },
    { name: "Notion", src: "/logos/notion.svg", scale: "scale-180" },
    { name: "Netflix", src: "/logos/netflix.svg", scale: "scale-150" },
    { name: "Zoom", src: "/logos/zoom.svg", scale: "scale-110" },
  ].map((logo) => (
    <div key={logo.name} className="relative h-8 w-32">
      <Image
        src={logo.src}
        alt={logo.name}
        fill
        className={`object-contain ${logo.scale}`}
      />
    </div>
  ))}
</section>


      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="bg-[#B9FF66] px-3 py-1 rounded-full text-sm font-semibold">Services</span>
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {[
            'Search engine optimization',
            'Pay-per-click advertising',
            'Social Media Marketing',
            'Email Marketing',
            'Content Creation',
            'Analytics and Tracking',
          ].map((title, i) => (
            <div
              key={title}
              className={`p-6 rounded-2xl border ${i % 2 === 1 ? 'bg-[#B9FF66]' : 'bg-white'}`}
            >
              <h3 className="text-xl font-semibold mb-4">{title}</h3>
              <button className="flex items-center gap-2 text-sm font-medium">
                Learn more →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="bg-[#B9FF66] px-3 py-1 rounded-full text-sm font-semibold">Case Studies</span>
        <div className="bg-[#191A23] text-white rounded-3xl mt-10 grid md:grid-cols-3 gap-6 p-8">
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <p className="mb-4 text-sm opacity-80">
                For a local restaurant, we implemented a targeted PPC campaign that increased traffic and conversions.
              </p>
              <a href="#" className="text-[#B9FF66]">Learn more →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="bg-[#B9FF66] px-3 py-1 rounded-full text-sm font-semibold">Our Working Process</span>
        <div className="mt-8 space-y-4">
          {[
            'Consultation',
            'Research and Strategy Development',
            'Implementation',
            'Monitoring and Optimization',
            'Reporting and Communication',
            'Continual Improvement',
          ].map((step, i) => (
            <div
              key={step}
              className={`p-6 rounded-2xl border flex justify-between items-center ${i === 0 ? 'bg-[#B9FF66]' : 'bg-white'}`}
            >
              <span className="font-semibold">
                {String(i + 1).padStart(2, '0')} {step}
              </span>
              <span className="text-xl">{i === 0 ? '−' : '+'}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="bg-[#B9FF66] px-3 py-1 rounded-full text-sm font-semibold">Team</span>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border">
              <div className="h-20 w-20 rounded-full bg-[#B9FF66] mb-4" />
              <h4 className="font-semibold">Team Member</h4>
              <p className="text-sm opacity-70">Marketing Specialist</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="bg-[#B9FF66] px-3 py-1 rounded-full text-sm font-semibold">Testimonials</span>
        <div className="bg-[#191A23] text-white rounded-3xl p-10 mt-10 text-center">
          <p className="max-w-2xl mx-auto">
            “We have been working with Positivus for the past year and have seen incredible growth in traffic and leads.”
          </p>
          <p className="mt-4 text-[#B9FF66]">John Smith</p>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="bg-[#B9FF66] px-3 py-1 rounded-full text-sm font-semibold">Contact Us</span>
        <div className="bg-white rounded-3xl p-10 mt-10 max-w-3xl">
          <input type="text" placeholder="Name" className="w-full border p-3 rounded mb-4" />
          <input type="email" placeholder="Email" className="w-full border p-3 rounded mb-4" />
          <textarea placeholder="Message" className="w-full border p-3 rounded mb-4" />
          <button className="bg-[#191A23] text-white px-6 py-3 rounded-full">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#191A23] text-white px-6 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Brand + Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">★ Positivus</h3>
            <span className="inline-block bg-[#B9FF66] text-black px-3 py-1 rounded-md text-xs font-semibold mb-4">
              Contact us:
            </span>
            <p className="text-sm">Email: info@positivus.com</p>
            <p className="text-sm">Phone: 555-567-8901</p>
            <p className="text-sm mt-2">
              Address: 1234 Main St<br />
              Moonstone City, Stardust State 12345
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex gap-6 text-sm justify-center md:justify-start">
            <a href="#" className="hover:underline">About us</a>
            <a href="#" className="hover:underline">Services</a>
            <a href="#" className="hover:underline">Use Cases</a>
            <a href="#" className="hover:underline">Pricing</a>
            <a href="#" className="hover:underline">Blog</a>
          </nav>

          {/* Subscribe */}
          <div className="bg-[#2A2B32] rounded-2xl p-6 flex items-center gap-4 max-w-md mx-auto">
  <input
    type="email"
    placeholder="Email"
    className="w-56 px-4 py-2 rounded-lg bg-transparent border border-white text-white placeholder-white/60 outline-none"
  />
  <button className="bg-[#B9FF66] text-black px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap">
    Subscribe to news
  </button>
</div>

        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/20 flex flex-col md:flex-row justify-between text-xs gap-4">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <a href="#" className="underline">Privacy Policy</a>
        </div>
      </footer>
    </main>
  );
}
