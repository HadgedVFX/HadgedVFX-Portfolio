import { Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let&apos;s Create Together
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ready to bring your vision to life? Get in touch and let&apos;s
            discuss your next project.
          </p>
        </div>

        <div className="max-w-lg mx-auto text-center">
          <div className="bg-gray-800/80 border border-gray-700/50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-white mb-3">
              Ready to Start?
            </h3>
            <p className="text-gray-400 mb-6">
              Let&apos;s discuss your project and create something amazing
              together.
            </p>
            <a
              href="https://x.com/HadgedVFX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
            >
              <Twitter className="w-5 h-5" />
              Contact Me on X
            </a>
            <p className="text-gray-500 text-sm mt-4">
              Follow me @HadgedVFX for updates and behind-the-scenes content
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
