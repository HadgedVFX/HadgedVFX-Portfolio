"use client";

const creators = [
  { name: "Lachlan", subscribers: "15.3M subscribers", avatar: "https://ik.imagekit.io/9avimvetq/channels4_profile.jpg?updatedAt=1751985561626" },
  { name: "MrTop5", subscribers: "4.53M subscribers", avatar: "https://ik.imagekit.io/9avimvetq/image.png?updatedAt=1751985696123" },
  { name: "PWR", subscribers: "2.85M subscribers", avatar: "https://ik.imagekit.io/9avimvetq/image.png?updatedAt=1751985733185" },
  { name: "Mau", subscribers: "2.28M subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751985796.jpg?updatedAt=1751985804181" },
  { name: "Slayyzie", subscribers: "277k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/image.png?updatedAt=1751985861675" },
  { name: "Worthy", subscribers: "227k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751985927.jpg?updatedAt=1751985933956" },
  { name: "Xamy", subscribers: "115k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751985976.jpg?updatedAt=1751985984683" },
  { name: "Coppa", subscribers: "50k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986044.jpg?updatedAt=1751986052040" },
  { name: "Chirpy", subscribers: "20k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986095.jpg?updatedAt=1751986104258" },
  { name: "Goobzy", subscribers: "15k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986150.jpg?updatedAt=1751986156689" },
  { name: "Hadged", subscribers: "15k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986196.jpg?updatedAt=1751986204927" },
  { name: "Darkaroo", subscribers: "3k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986253.jpg?updatedAt=1751986260942" },
  { name: "Milad Mirghahari", subscribers: "3k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986313.jpg?updatedAt=1751986321143" },
  { name: "Peely Inc.", subscribers: "3k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986384.jpg?updatedAt=1751986425406" },
  { name: "XamyMC", subscribers: "1k subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986479.jpg?updatedAt=1751986487555" },
  { name: "RatedPG", subscribers: "500 subscribers", avatar: "https://ik.imagekit.io/9avimvetq/high-1751986531.jpg?updatedAt=1751986540266" },
];

function CreatorCard({ creator }: { creator: (typeof creators)[0] }) {
  return (
    <div className="flex items-center gap-3 bg-gray-800/50 rounded-xl px-4 py-3 min-w-[220px] lg:min-w-[250px] border border-gray-700/50">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={creator.avatar}
        alt={creator.name}
        className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover flex-shrink-0"
      />
      <div>
        <h3 className="text-white font-semibold text-sm">{creator.name}</h3>
        <p className="text-gray-400 text-xs">{creator.subscribers}</p>
      </div>
    </div>
  );
}

export default function Creators() {
  return (
    <section className="py-16 bg-gray-900 overflow-hidden">
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Creators I&apos;ve Worked With
        </h2>
        <p className="text-gray-400">
          Trusted by top content creators across the globe
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee w-max gap-4">
          {creators.map((creator, i) => (
            <CreatorCard key={`a-${i}`} creator={creator} />
          ))}
          {creators.map((creator, i) => (
            <CreatorCard key={`b-${i}`} creator={creator} />
          ))}
        </div>
      </div>
    </section>
  );
}
