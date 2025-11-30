export default function Testimonials() {

  const testimonials = [
    {
      name: "Rahul Verma",
      text: "The UI quality is outstanding. Clean, fast, and very professional.",
    },
    {
      name: "Sneha Sharma",
      text: "Super responsive layout, works smoothly on every device!",
    },
    {
      name: "Amit Singh",
      text: "Excellent use of Next.js & Tailwind. Highly recommended!",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#1e1e2f] via-[#2c2857] to-[#3b1c5a]">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
      What People Say
    </h2>

    <div className="grid gap-8 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="bg-white/10 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-xl hover:shadow-2xl hover:bg-white/20 transition-all duration-300"
        >
          <p className="text-gray-200 italic mb-4">{t.text}</p>
          <p className="font-semibold text-white">- {t.name}</p>
        </div>
      ))}
    </div>
  </div>
</section>

  );
}
