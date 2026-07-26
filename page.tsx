<div className="absolute -inset-7 rounded-full bg-[#48b594]/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#171e1d]/80 p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div className="absolute -inset-7 rounded-full bg-[#e4d45c]/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#2a1a13]/80 p-6 shadow-2xl shadow-black/30 sm:p-8">
            <div className="flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#69c3a7]/40 bg-[#69c3a7]/10 text-[#75cbb0]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#dccc5a]/40 bg-[#dccc5a]/10 text-[#f4e887]">
                <ShieldCheck size={27} />
              </div>
              <span className="rounded-full bg-[#69c3a7]/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#75cbb0]">
              <span className="rounded-full bg-[#dccc5a]/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#f4e887]">
                SOC MODE: ON
              </span>
            </div>
            <div className="mt-14">
              <p className="font-mono text-xs tracking-[0.16em] text-[#9e9f98]">OPERATIONAL FOCUS</p>
              <h2 className="mt-3 font-serif text-4xl leading-none tracking-tight text-[#f3eee4]">
                Defend. Detect. <em className="font-normal text-[#e7ba69]">Respond.</em>
              </h2>
            </div>
            <div className="mt-10 space-y-5 border-t border-white/10 pt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#b6b5ad]">Alert triage</span>
                <span className="font-mono text-[#75cbb0]">01 / 03</span>
                <span className="font-mono text-[#f4e887]">01 / 03</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#51b799] to-[#9ce2b9]" />
                <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#c9b748] to-[#f8ed93]" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#b6b5ad]">Threat research</span>
                <span className="font-mono text-[#e7ba69]">ACTIVE</span>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/15 px-4 py-3">
              <Radar className="text-[#e7ba69]" size={19} />
              <p className="font-mono text-xs text-[#cac7bd]">Monitoring what matters most.</p>
            </div>
          </div>
        </aside>
      </section>

      <section className="border-y border-white/10 bg-black/10" id="about">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-3 lg:px-10">
          {[
            ["01", "Observe", "Collecting context across alerts, endpoints, and logs."],
            ["02", "Investigate", "Connecting evidence to understand the real risk."],
            ["03", "Improve", "Turning every investigation into a stronger defense."],
          ].map(([number, title, copy]) => (
            <div className="flex gap-4" key={number}>
              <span className="font-mono text-xs text-[#e7ba69]">{number}</span>
              <div>
                <h2 className="font-serif text-2xl text-[#eeeadf]">{title}</h2>
                <p className="mt-1.5 max-w-xs text-sm leading-6 text-[#a9aaa3]">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10" id="work">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#e7ba69]">SELECTED WORK</p>
            <h2 className="mt-3 max-w-xl font-serif text-5xl leading-none tracking-tight sm:text-6xl">
              Learning in public, defending with purpose.
            </h2>
          </div>
          <a className="inline-flex items-center gap-2 text-sm text-[#75cbb0] hover:text-[#a7ead0]" href="mailto:hello@mohameddiirie.com">
          <a className="inline-flex items-center gap-2 text-sm text-[#f4e887] hover:text-[#fff5ab]" href="mailto:eng.mohamettabdinuur@gmail.com">
            Request my resume <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <article className="group rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#e7ba69]/45 hover:bg-[#e7ba69]/[0.045]" key={project.number}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#e7ba69]">{project.number}</span>
                <ArrowUpRight className="text-[#777a73] transition group-hover:text-[#e7ba69]" size={19} />
              </div>
              <h3 className="mt-16 font-serif text-3xl leading-tight text-[#f0ece2]">{project.title}</h3>
              <p className="mt-4 min-h-20 text-sm leading-6 text-[#b3b2aa]">{project.description}</p>
              <p className="mt-7 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.12em] text-[#75cbb0]">{project.label}</p>
              <p className="mt-7 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.12em] text-[#f4e887]">{project.label}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10" id="contact">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between lg:px-10">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#e7ba69]">LET&apos;S CONNECT</p>
            <a className="mt-3 inline-block font-serif text-3xl text-[#f1ede3] transition hover:text-[#75cbb0] sm:text-4xl" href="mailto:hello@mohameddiirie.com">
              hello@mohameddiirie.com
            <a className="mt-3 inline-block font-serif text-3xl text-[#f1ede3] transition hover:text-[#f4e887] sm:text-4xl" href="mailto:eng.mohamettabdinuur@gmail.com">
              eng.mohamettabdinuur@gmail.com
            </a>
          </div>
          <div className="flex gap-4">
            <a aria-label="LinkedIn" className="rounded-full border border-white/15 p-3 text-[#d8d4c9] transition hover:border-[#75cbb0] hover:text-[#75cbb0]" href="#">
            <a aria-label="LinkedIn" className="rounded-full border border-white/15 p-3 text-[#d8d4c9] transition hover:border-[#f4e887] hover:text-[#f4e887]" href="#">
              <Linkedin size={18} />
            </a>
            <a aria-label="GitHub" className="rounded-full border border-white/15 p-3 text-[#d8d4c9] transition hover:border-[#75cbb0] hover:text-[#75cbb0]" href="#">
            <a aria-label="GitHub" className="rounded-full border border-white/15 p-3 text-[#d8d4c9] transition hover:border-[#f4e887] hover:text-[#f4e887]" href="#">
              <Github size={18} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
