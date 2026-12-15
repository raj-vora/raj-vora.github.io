export const navItems = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "Align engineering with product goals through open collaboration",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.png",
    spareImg: "",
  },
  {
    id: 2,
    title: "Thrive in async, distributed teams",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Modern, scalable tech stack",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Focused on crafting user-centric solutions",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Multilingual Finance Video Pipeline",
    description: "Currently building",
    href: "https://github.com/raj-vora/social-media-video-claude",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "w-full h-full opacity-40",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/modern-investor-banner.png",
    spareImg: "/modern-investor-watermark.png",
    spareWrapperClassName: "absolute right-4 bottom-4 w-20 h-20 opacity-60 pointer-events-none",
  },
  {
    id: 6,
    title: "Open to full-time roles",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
]
  ;

export const projects = [
  {
    id: 1,
    title: "Invoice Maker",
    des: "A browser-only invoicing app that creates, previews, and exports PDF invoices with all data stored locally in IndexedDB, no backend required. Used in production to issue 30+ invoices and migrate 500+ clients.",
    img: "/invoice.svg",
    iconLists: ["/ts.svg", "/next.svg", "/re.svg"],
    link: "https://invoice.rajvora.tech",
    longDes: [
      '🧾 Browser-only invoicing app for creating, previewing, and exporting invoices as PDF.',
      '💾 All data stored locally in IndexedDB via Dexie, with no backend.',
      '📊 Client management with Excel import and export, including a reviewable import plan.',
      '🚀 Used in production to issue 30+ invoices and migrated 500+ clients into the app.'
    ]
  },
  {
    id: 2,
    title: "Multilingual Finance Video Pipeline",
    des: "A config-driven pipeline that renders and publishes finance videos in 4 languages from JSON specs, with scheduled publishing to YouTube, Instagram, and Facebook.",
    img: "/modern-investor-banner.png",
    iconLists: ["/python.svg", "/ffmpeg.svg", "/openai.svg", "/youtube.svg", "/meta.svg", "/claude.svg", "/cron.svg"],
    link: "https://github.com/raj-vora/social-media-video-claude",
    longDes: [
      '🎙️ Renders and publishes finance videos in 4 languages from JSON specs.',
      '🧩 Shared language registry, GPU/CPU voice workers, and Whisper checks on every voice take.',
      '📅 Scheduled publishing to YouTube, Instagram, and Facebook with retries and daily analytics pulls.',
      '🔁 Incremental re-voicing lets price-based videos refresh daily by regenerating only changed sentences.'
    ]
  },
  {
    id: 3,
    title: "Cache Up",
    des: "Engineered an AI-powered news app that automatically scraped and summarized top Hacker News stories daily using NLP, reducing reading time by 80% with concise 200-word summaries.",
    img: "/cacheup.png",
    iconLists: ["/mcp.png", "/openai.svg", "/next.svg", "/flutter.svg", "/docker.svg", "/vercel.svg", "/fastapi.svg"],
    link: "https://cacheup.rajvora.tech",
    longDes: [
      '📥 Built an AI-powered news app that summarizes top Hacker News stories daily.',
      '🧠 Leveraged NLP models to generate concise 200-word summaries entirely through AI.',
      '🔄 End-to-end automation: from content scraping to summarization and delivery.',
      '⚡ Designed for speed and clarity — stay updated in under a minute per story.',
      '📱 Built with a minimal UI for fast, distraction-free reading experience.',
      '🚀 Eliminated information overload while preserving the core of each tech trend.'
    ]
  },
  {
    id: 4,
    title: "Document Masker",
    des: "A browser-only tool that masks PII in PDFs and scans before they go to LLMs, swapping each value for a reversible token and restoring the real values in the AI’s reply. Nothing is uploaded.",
    img: "/masker.svg",
    iconLists: ["/ts.svg", "/next.svg", "/re.svg"],
    link: "https://masking.rajvora.tech",
    longDes: [
      '🔒 Browser-only tool that masks SSNs, account numbers, and addresses in PDFs and scans before they go to an LLM.',
      '🔁 Swaps each value for a reversible token, truly redacts the underlying text, and restores real values in the AI’s reply.',
      '🔍 In-browser OCR for scanned PDFs and photos, plus drag-to-select area masking.',
      '🛡️ A post-redaction leak check holds back the download if any sensitive text survives.'
    ]
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/raj-vora"
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/rajvora25/"
  },
  {
    id: 3,
    img: "/insta.svg",
    link: "https://instagram.com/rajvora._"
  },
  {
    id: 4,
    img: "/youtube.svg",
    link: "https://www.youtube.com/@modern_investor-1"
  },
  {
    id: 5,
    img: "/facebook.svg",
    link: "https://www.facebook.com/modern.investor"
  },
];
