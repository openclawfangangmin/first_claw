"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Left Sidebar */}
      <div className="fixed left-0 top-0 bottom-0 w-16 flex flex-col items-center py-4 border-r border-white/10">
        {/* Gemini Logo */}
        <div className="w-10 h-10 mb-8">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="url(#gemini-gradient)"/>
            <defs>
              <linearGradient id="gemini-gradient" x1="12" y1="2" x2="12" y2="22">
                <stop stopColor="#4facfe"/>
                <stop offset="1" stopColor="#00f2fe"/>
                <stop offset="0.5" stopColor="#a18cd1"/>
                <stop offset="0.5" stopColor="#fbc2eb"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Nav Items */}
        <nav className="flex flex-col gap-4 flex-1">
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
            </svg>
          </button>
        </nav>
        
        {/* User Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-sm font-medium">
          岗
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-16 min-h-screen flex flex-col">
        {/* Header */}
        <header className="px-8 py-6">
          <h1 className="text-2xl font-normal">gangmin，你好</h1>
        </header>

        {/* Center Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-8">
          {/* Main Question */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-normal text-white mb-2">
              需要我为你做些什么？
            </h2>
          </div>

          {/* Input Box */}
          <div className="w-full max-w-3xl">
            <div className="relative bg-[#1E1E1E] rounded-3xl overflow-hidden">
              {/* Top: Placeholder text */}
              <div className="px-6 pt-4 pb-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="问问 Gemini 3"
                  className="w-full bg-transparent text-white text-lg placeholder-gray-400 focus:outline-none"
                />
              </div>
              
              {/* Bottom: Icons row */}
              <div className="flex items-center justify-between px-4 pb-3">
                {/* Left Icons */}
                <div className="flex items-center gap-3">
                  <button className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
                    </svg>
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 rounded-full hover:bg-white/10 transition-colors">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
                    </svg>
                    <span className="text-xs text-gray-400">工具</span>
                  </button>
                </div>

                {/* Right Icons */}
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1 px-2 py-1 rounded-full hover:bg-white/10 transition-colors">
                    <span className="text-xs text-white font-medium">Pro</span>
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  <button className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1E1E] text-sm text-gray-300 hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                制作图片
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1E1E] text-sm text-gray-300 hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                </svg>
                创作视频
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1E1E] text-sm text-gray-300 hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
                随便写点什么
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1E1E] text-sm text-gray-300 hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
                帮我学习
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1E1E] text-sm text-gray-300 hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
                给我的一天注入活力
              </button>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="px-8 py-4 text-center">
          <p className="text-xs text-gray-500">
            可能会显示不准确的信息，请核实重要内容。
          </p>
        </footer>
      </div>
    </div>
  );
}
