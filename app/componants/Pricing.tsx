export default function Pricing() {
  return (
   <section className="py-20 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white">
      Simple & Transparent Pricing
    </h2>

    <div className="grid md:grid-cols-3 gap-10">

      {/* Basic */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-8 shadow-xl hover:shadow-2xl hover:bg-white/20 transition-all duration-300">
        <h3 className="text-2xl font-bold mb-4 text-white">Basic</h3>
        <p className="text-4xl font-bold mb-6 text-white">
          ₹199<span className="text-lg text-gray-300">/mo</span>
        </p>
        <ul className="text-gray-200 space-y-2">
          <li>✔ Responsive Layout</li>
          <li>✔ Basic Components</li>
          <li>✔ Email Support</li>
        </ul>
        <button className="mt-6 px-6 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition">
          Choose Plan
        </button>
      </div>

      {/* Pro (Highlighted) */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-8 shadow-2xl transform scale-105 hover:scale-110 transition-all duration-300">
        <h3 className="text-2xl font-bold mb-4 text-white">Pro</h3>
        <p className="text-4xl font-bold mb-6 text-white">
          ₹399<span className="text-lg text-blue-200">/mo</span>
        </p>
        <ul className="text-blue-100 space-y-2">
          <li>✔ Everything in Basic</li>
          <li>✔ Premium UI Components</li>
          <li>✔ Priority Support</li>
        </ul>
        <button className="mt-6 px-6 py-2 bg-white text-blue-700 rounded-lg font-semibold hover:bg-gray-200 transition">
          Choose Plan
        </button>
      </div>

      {/* Enterprise */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-8 shadow-xl hover:shadow-2xl hover:bg-white/20 transition-all duration-300">
        <h3 className="text-2xl font-bold mb-4 text-white">Enterprise</h3>
        <p className="text-4xl font-bold mb-6 text-white">
          ₹899<span className="text-lg text-gray-300">/mo</span>
        </p>
        <ul className="text-gray-200 space-y-2">
          <li>✔ Custom Layouts</li>
          <li>✔ Full Project Support</li>
          <li>✔ Dedicated Manager</li>
        </ul>
        <button className="mt-6 px-6 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition">
          Choose Plan
        </button>
      </div>

    </div>
  </div>
</section>

  );
}
