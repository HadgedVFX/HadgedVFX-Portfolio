"use client";

import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";

const longformVideos = [
  {
    id: "riiKwkdlAWo",
    title: "Escape the Box Win $1,000",
    views: "430k views",
    description: "Intense gaming highlights with cinematic editing",
  },
  {
    id: "pA5xIRPGfdo",
    title: "Who Is The BEST Fortnite Player In PWR?",
    views: "400K views",
    description: "Comprehensive player analysis with dynamic editing",
  },
  {
    id: "7yLcKqXXl1o",
    title: "MEME STRATS in FNCS!",
    views: "150k views",
    description: "Creative tournament highlights compilation",
  },
  {
    id: "QVioYZ8QmgM",
    title: "Don't Tell Fortnite About This",
    views: "100k views",
    description: "Strategic gameplay with engaging narrative",
  },
  {
    id: "0AfU_rkMaoQ",
    title: "GODZILLA BOSS vs EVERY MYTHIC!",
    views: "80k views",
    description: "Epic boss battle compilation",
  },
  {
    id: "835UlOLMK2k",
    title: "I RACED PWR WINTER TO UNREAL!",
    views: "60K views",
    description: "Competitive racing content with professional editing",
  },
];

const shortsVideos = [
  {
    id: "qoN0-b6Pq_g",
    title: "this should end the \u{1F410} debate",
    views: "3.3M views",
    description: "Viral short-form content",
  },
  {
    id: "tAWxqxsV_lo",
    title: "I CHANGED MY NAME!",
    views: "820k views",
    description: "Announcement content with impact",
  },
  {
    id: "OGtWPG6kCuA",
    title: "How Fast is Godzilla?",
    views: "350k views",
    description: "Quick-paced analysis content",
  },
  {
    id: "NhlgFTqSNVg",
    title: "The End of an Era.",
    views: "365k views",
    description: "Emotional storytelling short",
  },
  {
    id: "6FtPDgJCfAA",
    title: "I Quit.",
    views: "250k views",
    description: "Dramatic reveal content",
  },
  {
    id: "-VIm1peOIx8",
    title: "PWR Blind Rank Loadouts!",
    views: "230k views",
    description: "Challenge content with quick editing",
  },
];

type Tab = "longform" | "shorts";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<Tab>("longform");
  const videos = activeTab === "longform" ? longformVideos : shortsVideos;

  return (
    <section id="portfolio" className="py-20 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Recent Work
          </h2>
          <p className="text-gray-400 mb-8">
            A showcase of my latest video editing projects
          </p>

          <div className="inline-flex bg-gray-800 rounded-lg p-1 gap-1">
            <button
              onClick={() => setActiveTab("longform")}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "longform"
                  ? "bg-purple-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Longform
            </button>
            <button
              onClick={() => setActiveTab("shorts")}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "shorts"
                  ? "bg-purple-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Shorts
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group bg-gray-800/80 border border-gray-700/50 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all"
            >
              <div className="relative aspect-video overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <a
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    Watch
                  </a>
                </div>
              </div>
              <div className="p-4">
                <p className="text-purple-400 text-xs font-medium mb-1">
                  {video.views}
                </p>
                <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-xs">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.youtube.com/@HadgedVFX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white rounded-lg font-medium transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Full Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}
