import fs from "fs";
import path from "path";

const dir = "public/books";

const covers = [
  { file: "mathematics-9.svg", title: "Mathematics", subtitle: "Class 9", color: "#1E3A8A", accent: "#F59E0B" },
  { file: "science-8.svg", title: "General Science", subtitle: "Class 8", color: "#0F766E", accent: "#F59E0B" },
  { file: "english-10.svg", title: "English Grammar", subtitle: "Class 10", color: "#7C2D12", accent: "#FBBF24" },
  { file: "pakistan-studies-9.svg", title: "Pakistan Studies", subtitle: "Class 9", color: "#14532D", accent: "#F59E0B" },
  { file: "computer-9.svg", title: "Computer Science", subtitle: "Class 9", color: "#1E40AF", accent: "#38BDF8" },
  { file: "physics-10.svg", title: "Physics", subtitle: "Class 10", color: "#312E81", accent: "#F59E0B" },
  { file: "chemistry-11.svg", title: "Chemistry", subtitle: "Class 11", color: "#9A3412", accent: "#FCD34D" },
  { file: "biology-10.svg", title: "Biology", subtitle: "Class 10", color: "#065F46", accent: "#86EFAC" },
  { file: "computer-studies-9.svg", title: "Computer Studies", subtitle: "Class 9", color: "#1D4ED8", accent: "#93C5FD" },
  { file: "islamiyat-10.svg", title: "Islamiyat", subtitle: "Class 10", color: "#172554", accent: "#F59E0B" },
  { file: "physics-10-free.svg", title: "Physics PDF", subtitle: "Free · Class 10", color: "#1E3A8A", accent: "#22C55E" },
  { file: "urdu-9-free.svg", title: "Urdu PDF", subtitle: "Free · Class 9", color: "#4C1D95", accent: "#22C55E" },
  { file: "mathematics-8-free.svg", title: "Mathematics PDF", subtitle: "Free · Class 8", color: "#0E7490", accent: "#22C55E" },
  { file: "science-5-free.svg", title: "General Science", subtitle: "Free · Class 5", color: "#166534", accent: "#22C55E" },
];

for (const c of covers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="560" viewBox="0 0 400 560" role="img" aria-label="${c.title} book cover">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c.color}"/>
      <stop offset="100%" stop-color="#0B1220"/>
    </linearGradient>
  </defs>
  <rect width="400" height="560" fill="url(#g)"/>
  <rect x="24" y="24" width="352" height="512" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
  <rect x="0" y="0" width="18" height="560" fill="rgba(0,0,0,0.25)"/>
  <circle cx="320" cy="90" r="36" fill="${c.accent}" opacity="0.9"/>
  <text x="48" y="210" fill="#EFF6FF" font-family="Georgia, serif" font-size="18" letter-spacing="2">STUDENT BOOK AGENCY</text>
  <text x="48" y="280" fill="#FFFFFF" font-family="Georgia, serif" font-size="34" font-weight="700">${c.title}</text>
  <text x="48" y="330" fill="#E2E8F0" font-family="Arial, sans-serif" font-size="22">${c.subtitle}</text>
  <rect x="48" y="370" width="80" height="4" fill="${c.accent}"/>
  <text x="48" y="500" fill="rgba(255,255,255,0.7)" font-family="Arial, sans-serif" font-size="14">Educational Series</text>
</svg>`;
  fs.writeFileSync(path.join(dir, c.file), svg);
}

console.log(`Created ${covers.length} covers`);
