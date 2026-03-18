import { Lightbulb, Monitor, Clock, Users } from "lucide-react";

const stats = [
  { value: "100+", label: "Videos Edited" },
  { value: "8+", label: "Years Experience" },
  { value: "10M+", label: "Total Views" },
];

const features = [
  {
    icon: Lightbulb,
    title: "Creative Vision",
    description:
      "I don't just edit footage—I craft stories that resonate with your audience and achieve your goals.",
  },
  {
    icon: Monitor,
    title: "Technical Excellence",
    description:
      "Proficient in industry-standard software with attention to detail in every frame.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description:
      "Quick delivery without compromising quality, meeting your deadlines consistently.",
  },
  {
    icon: Users,
    title: "Client-Focused",
    description:
      "Your vision is my priority. I work closely with you to exceed expectations.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* My Story */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            My Story
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Passionate about visual storytelling, I transform raw footage into
            compelling narratives that captivate audiences. With years of
            experience in gaming content, I bring both technical expertise and
            creative vision to every project.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-purple-400 mb-1">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Why Choose Me */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Why Choose Me?
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-gray-800/80 border border-gray-700/50 rounded-xl p-6 hover:border-purple-500/50 transition-colors"
              >
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
