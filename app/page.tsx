"use client";

import React from "react";

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "training", label: "Pelatihan" },
  { id: "certifications", label: "Sertifikasi" },
  { id: "languages", label: "Bahasa" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const skills = [
  {
    icon: "💻",
    title: "Frontend",
    text: "HTML/CSS, React, Next.js, Tailwind CSS.",
    className: "bg-white",
  },
  {
    icon: "⚙️",
    title: "Backend",
    text: "Laravel, PHP, Node.js.",
    className: "bg-[#00F0FF]",
  },
  {
    icon: "🗄️",
    title: "Data & DB",
    text: "MySQL, Git.",
    className: "bg-[#FF00D6] text-white",
  },
];

const experiences = [
  {
    period: "APR 2025 — JUL 2025",
    role: "MAGANG",
    company: "Universitas Muhammadiyah Riau",
    title: "Fullstack Web Developer",
    website: "https://sisteminformasi.fasilkom.umri.ac.id/sipasi",
    description:
      "Merancang dan mengembangkan aplikasi SiPaSi (Sistem Informasi Pendaftaran Sidang) berbasis web. Serta mendesain dan mengimplementasikan sistem penjadwalan sidang yang memfasilitasi koordinasi otomatis antara mahasiswa, dosen penguji, dan ketua sidang.",
    tags: ["Laravel", "MySQL"],
    accent: "bg-[#B5FF00]",
  },
  {
    period: "SEP 2025 — SEKARANG",
    role: "FREELANCE",
    company: "Remote",
    title: "Visual & Graphic Designer",
    description:
      "Menyediakan layanan desain komersial dan editing foto profesional. Mengerjakan restorasi gambar, penghapusan latar belakang, hingga produksi visual bersih tanpa watermark. Memproduksi aset visual olahraga seperti poster matchday sepak bola/futsal.",
    tags: ["Canva", "Pinterest", "Picsart"],
    accent: "bg-[#00F0FF]",
  },
];

function SectionTitle({
  eyebrow,
  title,
  number,
}: {
  eyebrow: string;
  title: string;
  number: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-2 inline-block bg-black px-3 py-1 text-sm font-black uppercase tracking-wider text-white">
          {eyebrow}
        </div>
        <h2 className="text-4xl font-black uppercase tracking-tighter md:text-6xl">
          {title}
        </h2>
      </div>
      <div className="hidden text-6xl font-black leading-none text-[#FF00D6] md:block">
        {number}
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <main className="min-h-screen scroll-smooth bg-[#FEFAF1] text-black selection:bg-[#FF00D6] selection:text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b-4 border-black bg-white shadow-[0px_4px_0px_rgba(0,0,0,1)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <a
            href="#home"
            className="w-fit text-2xl font-black uppercase tracking-tighter md:text-3xl"
          >
            IMAM<span className="text-[#FF00D6]">KURNIAWAN</span>
          </a>

          <div className="flex max-w-full gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:justify-end">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 border-2 border-black bg-white px-3 py-2 text-xs font-black uppercase tracking-wide transition hover:-translate-y-1 hover:bg-[#B5FF00] md:text-sm"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* HERO */}
        <section id="home" className="scroll-mt-32 py-12 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-6 inline-block border-2 border-black bg-[#00F0FF] px-4 py-2 text-sm font-black uppercase shadow-[5px_5px_0px_rgba(0,0,0,1)]">
                Junior Web Developer • Ready for Work
              </div>

              <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.9] tracking-tighter md:text-7xl xl:text-8xl">
                Build.
                <br />
                <span className="text-[#FF00D6]">Solve.</span>
                <br />
                Create.
              </h1>

              <p className="mt-8 max-w-3xl border-l-8 border-[#B5FF00] pl-5 text-lg font-bold leading-relaxed md:text-2xl">
                Membangun aplikasi web yang efisien, terstruktur, dan mudah
                digunakan dengan perpaduan kemampuan frontend, backend, dan
                pengolahan data.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="border-4 border-black bg-[#FF7A00] px-6 py-4 text-lg font-black uppercase text-white shadow-[7px_7px_0px_rgba(0,0,0,1)] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                >
                  Lihat Karya
                </a>
                <a
                  href="#contact"
                  className="border-4 border-black bg-white px-6 py-4 text-lg font-black uppercase shadow-[7px_7px_0px_rgba(0,0,0,1)] transition hover:translate-x-1 hover:translate-y-1 hover:bg-[#B5FF00] hover:shadow-none"
                >
                  Hubungi Saya
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -right-3 -top-3 border-4 border-black bg-[#FF00D6] px-4 py-2 text-sm font-black uppercase text-white">
                Portfolio 2026
              </div>

              <div className="border-4 border-black bg-white p-4 shadow-[16px_16px_0px_#B5FF00]">
                <div className="flex min-h-[420px] items-center justify-center overflow-hidden border-4 border-black bg-gray-100 p-4 md:min-h-[520px]">
                  <img
                    src="/me.jpeg"
                    alt="Foto Profil"
                    className="max-h-[480px] w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="border-4 border-black bg-white p-4 text-center">
                  <div className="text-3xl font-black">WEB</div>
                  <div className="text-xs font-black uppercase">
                    Development
                  </div>
                </div>
                <div className="border-4 border-black bg-[#B5FF00] p-4 text-center">
                  <div className="text-3xl font-black">VISUAL</div>
                  <div className="text-xs font-black uppercase">Design</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="scroll-mt-32 border-t-4 border-black py-16 md:py-20"
        >
          <SectionTitle eyebrow="01" title="Tentang Saya" number="01" />

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border-4 border-black bg-[#B5FF00] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <h3 className="mb-4 text-3xl font-black uppercase">
                Junior Web Developer
              </h3>
              <p className="text-lg font-bold leading-relaxed">
                Saya adalah Junior Web Developer yang tertarik membangun sistem
                informasi berbasis web, mengembangkan fitur dari sisi frontend
                dan backend.
              </p>
            </div>

            <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <h3 className="mb-4 text-3xl font-black uppercase">
                Fokus Teknologi
              </h3>
              <p className="text-lg font-bold leading-relaxed">
                Berfokus pada pengembangan menggunakan React, Next.js, Tailwind
                CSS, Laravel, PHP, MySQL, dan Git.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="scroll-mt-32 border-t-4 border-black py-16 md:py-20"
        >
          <SectionTitle eyebrow="02" title="Keahlian Utama" number="02" />

          <div className="grid gap-8 md:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className={`border-4 border-black p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)] ${skill.className}`}
              >
                <div className="mb-4 text-5xl">{skill.icon}</div>
                <h3 className="mb-2 text-2xl font-black uppercase">
                  {skill.title}
                </h3>
                <p
                  className={`font-bold ${
                    skill.title === "Data & DB" ? "text-white" : "text-gray-700"
                  }`}
                >
                  {skill.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="scroll-mt-32 border-t-4 border-black py-16 md:py-20"
        >
          <SectionTitle eyebrow="03" title="Pengalaman" number="03" />

          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <article
                key={experience.title}
                className={`overflow-hidden border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] ${experience.accent}`}
              >
                <div className="grid md:grid-cols-[0.8fr_1.8fr]">
                  <div className="border-b-4 border-black bg-white p-6 md:border-b-0 md:border-r-4">
                    <div className="mb-4 inline-block bg-black px-3 py-2 text-xs font-black uppercase text-white">
                      {experience.period}
                    </div>

                    <div className="text-sm font-black uppercase text-[#FF00D6]">
                      {experience.role}
                    </div>

                    <div className="mt-2 font-bold text-gray-600">
                      📍 {experience.company}
                    </div>

                    <div className="mt-8 text-6xl font-black text-[#FF00D6]">
                      0{index + 1}
                    </div>
                  </div>

                  <div className="bg-[#FEFAF1] p-6 md:p-8">
                    <h3 className="mb-4 text-3xl font-black uppercase">
                      {experience.title}
                    </h3>

                    <p className="text-lg font-medium leading-relaxed">
                      {experience.description}
                    </p>

                    {/* Tampilkan tombol hanya jika pengalaman punya website */}
                    {experience.website && (
                      <a
                        href={experience.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-block w-fit border-4 border-black bg-[#FF7A00] px-5 py-3 font-black uppercase text-white shadow-[5px_5px_0px_rgba(0,0,0,1)] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                      >
                        🌐 Lihat Website SiPaSI
                      </a>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {experience.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border-2 border-black bg-white px-3 py-1 text-sm font-bold uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TRAINING & CERTIFICATIONS */}
        <section
          id="training"
          className="scroll-mt-32 border-t-4 border-black py-16 md:py-20"
        >
          <SectionTitle
            eyebrow="04"
            title="Pelatihan & Sertifikasi"
            number="04"
          />

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="border-4 border-black bg-[#B5FF00] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="mb-5 inline-block bg-black px-3 py-2 text-xs font-black uppercase text-white">
                PELATIHAN
              </div>

              <h3 className="text-3xl font-black uppercase">
                Junior Web Development
              </h3>

              <p className="mt-4 font-bold leading-relaxed">
                Materi pengembangan web, pembuatan aplikasi, dan praktik
                pengembangan sebagai Junior Web Developer.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="border-2 border-black bg-white px-3 py-1 text-sm font-bold uppercase">
                  Web Development
                </span>
                <span className="border-2 border-black bg-white px-3 py-1 text-sm font-bold uppercase">
                  Programming
                </span>
              </div>

              <div className="mt-8 border-t-4 border-black pt-5 text-sm font-black uppercase">
                Lembaga Sertifikasi Profesi Teknologi Informasi Bisnis Digital,
                2026.
              </div>
            </div>

            <div className="border-4 border-black bg-[#B5FF00] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="mb-5 inline-block bg-black px-3 py-2 text-xs font-black uppercase text-white">
                PELATIHAN
              </div>

              <h3 className="text-3xl font-black uppercase">Public Speaking</h3>

              <p className="mt-4 font-bold leading-relaxed">
                Pelatihan Public Speaking untuk meningkatkan kemampuan
                komunikasi, penyampaian ide, kepercayaan diri, dan presentasi di
                depan audiens.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="border-2 border-black bg-white px-3 py-1 text-sm font-bold uppercase">
                  Communication
                </span>
                <span className="border-2 border-black bg-white px-3 py-1 text-sm font-bold uppercase">
                  Presentation
                </span>
                <span className="border-2 border-black bg-white px-3 py-1 text-sm font-bold uppercase">
                  Public Speaking
                </span>
              </div>
              <a
                href="/public.JPEG"
                className="mt-6 inline-block border-4 border-black bg-white px-5 py-3 font-black uppercase shadow-[4px_4px_0px_rgba(0,0,0,1)] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                Lihat Sertifikat
              </a>
            </div>

            <div
              id="certifications"
              className="scroll-mt-32 border-4 border-black bg-[#00F0FF] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]"
            >
              <div className="mb-5 inline-block bg-black px-3 py-2 text-xs font-black uppercase text-white">
                SERTIFIKASI
              </div>

              <h3 className="text-3xl font-black uppercase">
                Junior Web Development
              </h3>

              <p className="mt-4 font-bold leading-relaxed">
                Masih dalam proses penerbitan oleh lembaga sertifikasi profesi.
                Sertifikat akan diterbitkan pada tahun 2026.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="border-2 border-black bg-white p-3">
                  <div className="text-xs font-black uppercase text-gray-600">
                    Penerbit
                  </div>
                  <div className="mt-1 font-black">LSPTIBD</div>
                </div>

                <div className="border-2 border-black bg-white p-3">
                  <div className="text-xs font-black uppercase text-gray-600">
                    Tahun
                  </div>
                  <div className="mt-1 font-black">2026</div>
                </div>

                <div className="border-2 border-black bg-white p-3">
                  <div className="text-xs font-black uppercase text-gray-600">
                    No. Sertifikat
                  </div>
                  <div className="mt-1 font-black">-</div>
                </div>
              </div>

              <a
                href="/junior.PNG"
                className="mt-6 inline-block border-4 border-black bg-white px-5 py-3 font-black uppercase shadow-[4px_4px_0px_rgba(0,0,0,1)] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                Lihat Sertifikat
              </a>
            </div>

            <div
              id="certifications"
              className="scroll-mt-32 border-4 border-black bg-[#00F0FF] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]"
            >
              <div className="mb-5 inline-block bg-black px-3 py-2 text-xs font-black uppercase text-white">
                SERTIFIKASI
              </div>

              <h3 className="text-3xl font-black uppercase">TOEFL</h3>

              <p className="mt-4 font-bold leading-relaxed">
                Sertifikasi kemampuan Bahasa Inggris melalui TOEFL sebagai bukti
                kemampuan memahami dan menggunakan Bahasa Inggris dalam konteks
                akademik maupun profesional.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="border-2 border-black bg-white p-3">
                  <div className="text-xs font-black uppercase text-gray-600">
                    Jenis Sertifikasi
                  </div>
                  <div className="mt-1 font-black">TOEFL</div>
                </div>

                <div className="border-2 border-black bg-white p-3">
                  <div className="text-xs font-black uppercase text-gray-600">
                    Tahun
                  </div>
                  <div className="mt-1 font-black">2026</div>
                </div>

                <div className="border-2 border-black bg-white p-3 sm:col-span-2">
                  <div className="text-xs font-black uppercase text-gray-600">
                    Score
                  </div>
                  <div className="mt-1 font-black">483</div>
                </div>
              </div>

              <a
                href="/toefl.PNG"
                className="mt-6 inline-block border-4 border-black bg-white px-5 py-3 font-black uppercase shadow-[4px_4px_0px_rgba(0,0,0,1)] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                Lihat Sertifikat
              </a>
            </div>
          </div>
        </section>

        {/* LANGUAGES */}
        <section
          id="languages"
          className="scroll-mt-32 border-t-4 border-black py-16 md:py-20"
        >
          <SectionTitle eyebrow="05" title="Kemampuan Bahasa" number="05" />

          <div className="grid gap-8 md:grid-cols-3">
            {/* Bahasa Indonesia */}
            <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 text-sm font-black uppercase text-gray-500">
                    Language 01
                  </div>
                  <h3 className="text-3xl font-black uppercase">
                    Bahasa Indonesia
                  </h3>
                </div>

                <span className="border-2 border-black bg-[#B5FF00] px-3 py-1 text-xs font-black uppercase">
                  Native
                </span>
              </div>

              <div className="h-7 border-4 border-black bg-white">
                <div className="h-full w-full bg-[#B5FF00]" />
              </div>

              <p className="mt-3 font-bold">Lancar / Native</p>
            </div>

            {/* Bahasa Inggris */}
            <div className="border-4 border-black bg-[#00F0FF] p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 text-sm font-black uppercase text-gray-600">
                    Language 02
                  </div>
                  <h3 className="text-3xl font-black uppercase">
                    Bahasa Inggris
                  </h3>
                </div>

                <span className="border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase">
                  Menengah
                </span>
              </div>

              <div className="h-7 border-4 border-black bg-white">
                <div className="h-full w-1/2 bg-[#FF7A00]" />
              </div>

              <p className="mt-3 font-bold">Menengah / Intermediate</p>
            </div>

            {/* Bahasa Arab */}
            <div className="border-4 border-black bg-[#FF00D6] p-8 text-white shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 text-sm font-black uppercase text-white/80">
                    Language 03
                  </div>
                  <h3 className="text-3xl font-black uppercase">Bahasa Arab</h3>
                </div>

                <span className="border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase text-black">
                  Mahir
                </span>
              </div>

              <div className="h-7 border-4 border-black bg-white">
                <div className="h-full w-4/5 bg-[#B5FF00]" />
              </div>

              <p className="mt-3 font-bold">Profesional / Mahir</p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="scroll-mt-32 border-t-4 border-black py-16 md:py-20"
        >
          <SectionTitle eyebrow="06" title="Proyek Unggulan" number="06" />

          <div className="grid gap-8 md:grid-cols-2">
            <article className="flex flex-col overflow-hidden border-4 border-black bg-white shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="flex h-56 items-center justify-center border-b-4 border-black bg-gray-100 p-6">
                <img
                  src="/logos.jpg"
                  alt="Logo SiPaSi"
                  className="max-h-full object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 inline-block w-fit border-2 border-black bg-[#B5FF00] px-3 py-1 text-xs font-black uppercase">
                  Web App
                </div>

                <h3 className="mb-2 text-2xl font-black uppercase">
                  SiPaSi Web App
                </h3>

                <p className="font-medium leading-relaxed">
                  Sistem Informasi Pendaftaran Sidang berbasis Laravel.
                  Memfasilitasi koordinasi jadwal ujian antara mahasiswa dan
                  dosen secara otomatis.
                </p>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden border-4 border-black bg-[#FF00D6] text-white shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="flex h-56 items-center justify-center border-b-4 border-black bg-white p-6 text-7xl">
                <img
                  src="/logo.JPEG"
                  alt="Logo Pangeran FC"
                  className="max-h-full object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 inline-block w-fit border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase text-black">
                  Creative
                </div>

                <h3 className="mb-2 text-2xl font-black uppercase">
                  Visual Design
                </h3>

                <p className="font-medium leading-relaxed">
                  Pembuatan poster matchday olahraga, retouching foto HD, dan
                  layout profesional.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-32 border-t-4 border-black py-16 pb-20 md:py-24"
        >
          <SectionTitle eyebrow="07" title="Mari Berkolaborasi" number="07" />

          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div className="border-4 border-black bg-[#00F0FF] p-8 shadow-[10px_10px_0px_rgba(0,0,0,1)] md:p-10">
              <h3 className="text-3xl font-black uppercase md:text-5xl">
                Open to Work
              </h3>

              <p className="mt-4 max-w-2xl text-lg font-bold leading-relaxed">
                Terbuka untuk peluang kerja, kolaborasi, freelance, dan proyek
                pengembangan web yang relevan dengan kemampuan saya.
              </p>

              <div className="mt-8 space-y-4">
                <div className="border-4 border-black bg-white p-4 text-lg font-black md:text-2xl">
                  📧 imamkurniawan2030@email.com
                </div>
                <div className="break-all border-4 border-black bg-white p-4 text-lg font-black md:text-2xl">
                  💻 github.com/Bang-im
                </div>
              </div>
            </div>

            <div className="border-4 border-black bg-[#B5FF00] p-8 shadow-[10px_10px_0px_rgba(0,0,0,1)]">
              <h3 className="text-3xl font-black uppercase">Quick Links</h3>

              <div className="mt-6 flex flex-wrap gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="border-2 border-black bg-white px-4 py-2 text-sm font-black uppercase transition hover:-translate-y-1 hover:bg-[#FF00D6] hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-8 border-t-4 border-black pt-5 text-sm font-black uppercase">
                © 2026 Imam Kurniawan
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
