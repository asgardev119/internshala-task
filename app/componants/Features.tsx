export default function Features() {
  const items = [
    {
      title: "Fast Performance",
      desc: "Optimized for blazing fast load times and top-tier UX.",
    },
    {
      title: "Fully Responsive",
      desc: "Looks perfect on all screens — mobile, tablet, and desktop.",
    },
    {
      title: "Modern UI",
      desc: "Clean, minimal, and modern interface built with Tailwind CSS.",
    },
    {
      title: "Modern UI",
      desc: "Clean, minimal, and modern interface built with Tailwind CSS.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
          Powerful Features
        </h2>

        <div className="grid gap-8 md:grid-cols-2 p-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 p-6 rounded-xl shadow-xl hover:shadow-2xl hover:bg-white/20 transition-all duration-300 border border-white/20 text-center"
            >
              <h3 className="text-2xl font-semibold mb-3 text-white">
                {item.title}
              </h3>
              <p className="text-gray-200">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
