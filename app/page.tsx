export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Discord-native incident response
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Instant incident response<br />
          <span className="text-[#58a6ff]">playbooks in Discord</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          One slash command triggers your entire incident workflow — role pings, escalation paths, and runbook steps — without leaving Discord.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get RunbookBot — $29/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Instant setup.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 gap-4 mb-20 sm:grid-cols-3">
        {[
          { title: '/incident trigger', desc: 'One command spins up a full incident channel with pinged responders.' },
          { title: 'Role escalation', desc: 'Auto-escalate to on-call leads if no acknowledgement within your SLA.' },
          { title: 'Runbook steps', desc: 'Checklist messages guide your team through every response step.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <p className="text-[#58a6ff] font-mono text-sm font-semibold mb-2">{f.title}</p>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#8b949e] text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited runbook templates',
              'Up to 10 Discord servers',
              'Custom escalation paths',
              'Role & mention automation',
              'Slash command deployment',
              'Email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How do I add the bot to my Discord server?',
              a: 'After subscribing, you authenticate with Discord OAuth and invite the bot to your server in under two minutes. No coding required.'
            },
            {
              q: 'Can I customize the runbook steps and roles?',
              a: 'Yes. The web dashboard lets you define any number of runbook templates, assign Discord roles to each step, and set escalation timeouts.'
            },
            {
              q: 'What happens if I cancel?',
              a: 'The bot stops responding to slash commands at the end of your billing period. Your configurations are saved for 30 days if you resubscribe.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} RunbookBot. Built for DevOps teams.
      </footer>
    </main>
  )
}
