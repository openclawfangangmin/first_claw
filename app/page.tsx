import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 via-black to-blue-900">
      <main className="flex flex-col items-center justify-center gap-8 px-8 text-center">
        <div className="relative w-48 h-48 mb-4">
          <Image
            src="/openclaw-logo.svg"
            alt="OpenClaw Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
        
        <h1 className="text-6xl font-bold text-white tracking-tight">
          OpenClaw
        </h1>
        
        <p className="text-xl text-gray-300 max-w-2xl">
          Your AI Assistant with Superpowers 🦞
        </p>
        
        <div className="flex gap-4 mt-4">
          <a
            className="flex h-12 items-center justify-center rounded-full bg-white px-8 text-black font-medium transition-colors hover:bg-gray-200"
            href="https://github.com/openclaw/openclaw"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="flex h-12 items-center justify-center rounded-full border border-white/30 px-8 text-white font-medium transition-colors hover:bg-white/10"
            href="https://docs.openclaw.ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
        
        <div className="mt-8 text-sm text-gray-500">
          Built with Next.js + Tailwind CSS
        </div>
      </main>
    </div>
  );
}
