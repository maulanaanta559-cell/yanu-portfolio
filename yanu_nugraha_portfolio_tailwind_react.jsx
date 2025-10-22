import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Multi-page React Portfolio for Yanu Nugraha using Tailwind CSS

function Home() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-indigo-600 font-medium">Hello — I’m Yanu</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight">Crafting bold visuals & thoughtful words that move people.</h2>
          <p className="mt-6 max-w-xl text-slate-700">
            I’m a freelance graphic designer and writer from Indonesia. I blend strategic concepting, clean aesthetics, and narrative-driven copy to help brands express personality and connect with audiences.
          </p>
          <div className="mt-6 flex gap-4">
            <Link to="/work" className="px-5 py-3 bg-pink-500 text-white rounded-2xl font-semibold shadow">See my work</Link>
            <Link to="/contact" className="px-5 py-3 border border-slate-300 rounded-2xl text-slate-800">Get a quote</Link>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <img src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1200&q=80" alt="hero" className="w-full h-80 object-cover" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h3 className="text-2xl font-bold mb-4">About Me</h3>
      <p className="text-slate-700 max-w-3xl">
        I’m a storyteller who thinks in pixels and paragraphs. My approach combines visual systems with narrative clarity so that projects don’t just look good — they communicate. I specialize in brand identity, packaging, and social campaigns, as well as feature writing and editorial storytelling.
      </p>
      <ul className="mt-6 space-y-2 text-slate-700 text-sm">
        <li>• 3+ years of experience with clients across Indonesia</li>
        <li>• Tools: Figma, Illustrator, Photoshop, Notion</li>
        <li>• Fluent in English and Indonesian</li>
      </ul>
    </section>
  );
}

function Work() {
  const projects = [
    {
      title: "Brand Identity for KopiKita",
      role: "Graphic Design — Visual Identity",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
      description: "Logo, packaging, and rollout assets for a coffee startup.",
    },
    {
      title: "Social Campaign: Clean Water",
      role: "Graphic Design & Copywriting",
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80",
      description: "Campaign visuals and copywriting for an NGO.",
    },
    {
      title: "Feature Article: Urban Creators",
      role: "Writer — Editorial",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80",
      description: "Longform writing on creative entrepreneurs in Indonesia.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h3 className="text-2xl font-bold mb-6">Selected Work</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
            <div className="p-4">
              <div className="text-xs text-slate-500">{p.role}</div>
              <h4 className="mt-2 font-semibold">{p.title}</h4>
              <p className="mt-2 text-sm text-slate-600">{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <h3 className="text-2xl font-bold mb-4">Let’s Build Something Together</h3>
      <p className="text-slate-700 max-w-2xl mb-6">If you have a project, a brief, or just want to say hi — I’d love to hear from you. Typical turnaround 1–2 weeks depending on scope.</p>
      <form className="bg-white p-6 rounded-2xl shadow-sm">
        <label className="block text-xs text-slate-600">Your name</label>
        <input className="mt-1 w-full border rounded px-3 py-2 text-sm" placeholder="e.g. Lina" />
        <label className="block text-xs text-slate-600 mt-3">Email</label>
        <input className="mt-1 w-full border rounded px-3 py-2 text-sm" placeholder="you@company.com" />
        <label className="block text-xs text-slate-600 mt-3">Message</label>
        <textarea className="mt-1 w-full border rounded px-3 py-2 text-sm" rows={4} placeholder="Project details, budget, timeline..." />
        <div className="mt-4 flex justify-end">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-2xl text-sm">Send message</button>
        </div>
      </form>
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
        <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">YN</div>
            <div>
              <h1 className="text-lg font-semibold">Yanu Nugraha</h1>
              <p className="text-sm text-slate-600">Graphic Designer & Writer</p>
            </div>
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-700">
            <Link to="/about" className="hover:text-slate-900">About</Link>
            <Link to="/work" className="hover:text-slate-900">Work</Link>
            <Link to="/contact" className="hover:text-slate-900">Contact</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <footer className="mt-16 py-8 text-sm text-slate-600 text-center">
          <div>© {new Date().getFullYear()} Yanu Nugraha — Graphic Designer & Writer</div>
          <div className="mt-2">Built with ♥ — Available for freelance projects worldwide</div>
        </footer>
      </div>
    </Router>
  );
}
