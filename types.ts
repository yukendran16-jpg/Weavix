@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
@import "tailwindcss";

@theme {
  --color-brand-navy: #14375A;
  --color-brand-teal: #2D9C9A;
  --color-brand-gold: #D6A84F;
  --color-brand-bg: #F7F8FA;
  
  --color-brand-success: #10B981;
  --color-brand-warning: #F1B44C;
  --color-brand-error: #F25C5C;
  
  --font-sans: "Plus Jakarta Sans", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  
  --animate-glow: glow 3s ease-in-out infinite alternate;
  --animate-float: float 6s ease-in-out infinite;
  --animate-wave: weave-wave 12s linear infinite;
  --animate-pulse-slow: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes glow {
  0% { box-shadow: 0 0 5px rgba(45, 156, 154, 0.2), 0 0 10px rgba(45, 156, 154, 0.1); }
  100% { box-shadow: 0 0 20px rgba(45, 156, 154, 0.6), 0 0 35px rgba(214, 168, 79, 0.4); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes weave-wave {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes pulse-slow {
  0%, 100% { opacity: 0.95; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.02); }
}

/* Base modifications for the Weavix mobile frame feel */
body {
  background-color: #0E1A2B;
  background-image: 
    radial-gradient(at 0% 0%, rgba(20, 55, 90, 0.4) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(45, 156, 154, 0.2) 0px, transparent 50%);
  font-family: var(--font-sans);
  color: #1E293B;
  overflow-x: hidden;
}

/* Beautiful thread-line canvas simulation background */
.weave-pattern-bg {
  background-color: #F7F8FA;
  background-image: 
    linear-gradient(rgba(20, 55, 90, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(20, 55, 90, 0.03) 1px, transparent 1px);
  background-size: 16px 16px;
}

/* Glassmorphism utility */
.glassmorphism {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.6);
}

.dark-glassmorphism {
  background: rgba(20, 55, 90, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Premium smooth custom scrollbar */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
::-webkit-scrollbar-track {
  background: rgba(0,0,0,0.03);
}
::-webkit-scrollbar-thumb {
  background: rgba(45, 156, 154, 0.3);
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(45, 156, 154, 0.6);
}

/* Custom neumorphic inset shadows */
.shadow-lux {
  box-shadow: 0 10px 30px -5px rgba(20, 55, 90, 0.08), 
              0 4px 12px -2px rgba(20, 55, 90, 0.03);
}

.shadow-glow-teal {
  box-shadow: 0 0 15px rgba(45, 156, 154, 0.3);
}

.shadow-glow-gold {
  box-shadow: 0 0 15px rgba(214, 168, 79, 0.3);
}

