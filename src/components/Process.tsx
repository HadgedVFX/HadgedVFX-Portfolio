const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We discuss your vision, goals, and requirements to understand your project needs.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "I create a detailed editing plan and timeline based on your footage and objectives.",
  },
  {
    number: "03",
    title: "Editing",
    description:
      "Professional editing with attention to pacing, transitions, and visual storytelling.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Final review, revisions, and delivery in your preferred format and resolution.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My Process
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A streamlined workflow that ensures your project is delivered on time
            and exceeds expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="bg-gray-800/80 border border-gray-700/50 rounded-xl p-6 hover:border-purple-500/50 transition-colors h-full">
                <div className="text-purple-400 font-bold text-sm mb-3">
                  {step.number}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
