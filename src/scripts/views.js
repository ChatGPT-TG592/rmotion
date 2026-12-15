export const views = {
  home: () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-20 sm:space-y-28">
      <section class="pt-4 sm:pt-8">
        <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full liquid-glass text-xs font-medium text-slate-200">
              <span class="w-2 h-2 rounded-full bg-mint-400 shadow-[0_0_12px_#34D399] animate-pulse"></span>
              <span class="tracking-wide">Athletik <span class="text-white/30 mx-1">•</span> Reha <span class="text-white/30 mx-1">•</span> MedX</span>
            </div>
            <h1 class="font-display font-extrabold text-4xl sm:text-5xl lg:text-[62px] tracking-[-0.03em] leading-[1.06] text-white">
              Bewegung neu gedacht.
              <span class="block text-transparent bg-clip-text bg-gradient-to-r from-mint-300 via-teal-200 to-cyan-300 mt-1">
                Präzise. Evidenzbasiert.
              </span>
            </h1>
            <p class="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-normal">
              Ganzheitliche Sportwissenschaft &amp; Sportphysiotherapie unter der Leitung von <span class="text-white font-medium">Rinor Maxhuni</span>. Maßgeschneiderte Systeme für Sportvereine, zukunftsorientierte Unternehmen und 1:1 Performance.
            </p>
            <div class="flex flex-col sm:flex-row gap-3.5 pt-2">
              <button onclick="navigate('kontakt')" class="glass-btn-primary px-7 py-4 rounded-full font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2">
                <span>Erstgespräch vereinbaren</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <button onclick="document.getElementById('live-assistant').scrollIntoView({behavior: 'smooth'})" class="glass-btn-secondary px-7 py-4 rounded-full font-display font-semibold text-sm sm:text-base text-white flex items-center justify-center gap-2">
                <span>Live-Assistent starten</span>
                <i data-lucide="sparkles" class="w-4 h-4 text-mint-400"></i>
              </button>
            </div>
          </div>
          <div class="lg:col-span-5">
            <div class="liquid-glass rounded-[32px] p-6 sm:p-8 relative overflow-hidden">
              <div class="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-mint-400/15 blur-2xl pointer-events-none"></div>
              <div class="flex items-center justify-between mb-6">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-mint-400/20 to-cyan-400/20 border border-white/20 flex items-center justify-center font-display font-bold text-mint-300 text-sm">RM</div>
                  <div>
                    <div class="font-display font-bold text-white text-base">Rinor Maxhuni</div>
                    <div class="text-xs text-slate-400">Sportwissenschaft &amp; Reha-Spezialist</div>
                  </div>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-mint-400/10 border border-mint-400/25 text-[11px] font-semibold text-mint-300">NRW · RLP · HE</span>
              </div>
              <div class="grid grid-cols-3 gap-2.5 mb-6">
                <div class="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 text-center">
                  <div class="font-display font-extrabold text-xl sm:text-2xl text-white">10+</div>
                  <div class="text-[11px] text-slate-400 mt-0.5 leading-tight">Jahre Praxis</div>
                </div>
                <div class="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 text-center">
                  <div class="font-display font-extrabold text-xl sm:text-2xl text-mint-400">100%</div>
                  <div class="text-[11px] text-slate-400 mt-0.5 leading-tight">Evidenzbasiert</div>
                </div>
                <div class="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 text-center">
                  <div class="font-display font-extrabold text-xl sm:text-2xl text-cyan-300">§20</div>
                  <div class="text-[11px] text-slate-400 mt-0.5 leading-tight">Zertifiziert</div>
                </div>
              </div>
              <div class="space-y-2.5 text-xs text-slate-300">
                <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/10">
                  <span class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-mint-400"></i> Athletik &amp; Leistungsdiagnostik</span>
                  <span class="text-slate-500">Vereine</span>
                </div>
                <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/10">
                  <span class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-cyan-400"></i> MedX Rücken &amp; BGM</span>
                  <span class="text-slate-500">Firmen</span>
                </div>
                <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/10">
                  <span class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-mint-400"></i> Return-to-Play &amp; 1:1 Coaching</span>
                  <span class="text-slate-500">Privat</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="live-assistant" class="liquid-glass rounded-[34px] p-6 sm:p-10 relative overflow-hidden">
        <div class="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>
        <div class="max-w-3xl mb-8 space-y-2">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-cyan-300 text-xs font-semibold">
            <i data-lucide="cpu" class="w-3.5 h-3.5"></i>
            <span>Intelligenter Live-Assistent</span>
          </div>
          <h2 class="font-display font-bold text-2xl sm:text-3xl text-white">Welches Ziel oder Anliegen hast du?</h2>
          <p class="text-sm text-slate-300">Wähle deine Parameter – der Assistent zeigt dir sofort das optimale Rinormotion-Konzept.</p>
        </div>
        <div class="grid lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">1. Dein Fokus</label>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button onclick="setAssistantGoal('athletik')" data-goal="athletik" class="assistant-goal-btn p-3 rounded-2xl border text-xs font-semibold transition-all text-left">
                  <i data-lucide="trophy" class="w-4 h-4 mb-2 text-mint-400"></i>
                  Vereins-Athletik
                </button>
                <button onclick="setAssistantGoal('firma')" data-goal="firma" class="assistant-goal-btn p-3 rounded-2xl border text-xs font-semibold transition-all text-left">
                  <i data-lucide="building-2" class="w-4 h-4 mb-2 text-cyan-400"></i>
                  Firmen &amp; MedX
                </button>
                <button onclick="setAssistantGoal('reha')" data-goal="reha" class="assistant-goal-btn p-3 rounded-2xl border text-xs font-semibold transition-all text-left">
                  <i data-lucide="activity" class="w-4 h-4 mb-2 text-teal-300"></i>
                  1:1 Reha / PT
                </button>
                <button onclick="setAssistantGoal('trainer')" data-goal="trainer" class="assistant-goal-btn p-3 rounded-2xl border text-xs font-semibold transition-all text-left">
                  <i data-lucide="graduation-cap" class="w-4 h-4 mb-2 text-indigo-300"></i>
                  Trainer werden
                </button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">2. Vorerfahrung / Status</label>
              <div class="grid grid-cols-3 gap-2">
                <button onclick="setAssistantLevel('einsteiger')" data-level="einsteiger" class="assistant-level-btn p-2.5 rounded-xl border text-xs font-medium transition-all text-center">Einsteiger / Team</button>
                <button onclick="setAssistantLevel('fortgeschritten')" data-level="fortgeschritten" class="assistant-level-btn p-2.5 rounded-xl border text-xs font-medium transition-all text-center">Ambitioniert</button>
                <button onclick="setAssistantLevel('profi')" data-level="profi" class="assistant-level-btn p-2.5 rounded-xl border text-xs font-medium transition-all text-center">Profi / Business</button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">3. Schmerzen / Einschränkungen</label>
              <div class="grid grid-cols-3 gap-2">
                <button onclick="setAssistantPain('keine')" data-pain="keine" class="assistant-pain-btn p-2.5 rounded-xl border text-xs font-medium transition-all text-center">Keine</button>
                <button onclick="setAssistantPain('leichte')" data-pain="leichte" class="assistant-pain-btn p-2.5 rounded-xl border text-xs font-medium transition-all text-center">Leichte</button>
                <button onclick="setAssistantPain('starke')" data-pain="starke" class="assistant-pain-btn p-2.5 rounded-xl border text-xs font-medium transition-all text-center">Starke</button>
              </div>
            </div>
            <div class="pt-4">
              <button onclick="navigate('kontakt')" class="glass-btn-primary w-full py-4 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2">
                <span>Konzept anfordern</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
          <div class="lg:col-span-5">
            <div class="liquid-glass rounded-[32px] p-6 sm:p-8 relative overflow-hidden">
              <div class="absolute -right-20 -top-20 w-48 h-48 rounded-full bg-mint-400/15 blur-2xl pointer-events-none"></div>
              <div class="flex items-center justify-between mb-6">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-mint-400/20 to-cyan-400/20 border border-white/20 flex items-center justify-center font-display font-bold text-mint-300 text-sm">RM</div>
                  <div>
                    <div class="font-display font-bold text-white text-base">Rinor Maxhuni</div>
                    <div class="text-xs text-slate-400">Sportwissenschaft &amp; Reha-Spezialist</div>
                  </div>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-mint-400/10 border border-mint-400/25 text-[11px] font-semibold text-mint-300">NRW · RLP · HE</span>
              </div>
              <div class="space-y-4 text-slate-300 text-sm">
                <div id="assistant-result">
                  <div class="font-display font-bold text-xl text-white" id="assistant-result-title">Dein individuelles Konzept</div>
                  <p class="text-slate-300 mt-1" id="assistant-result-desc">Wähle deine Parameter – der Assistent zeigt dir das passende Konzept.</p>
                  <div id="assistant-result-action" class="mt-4">
                    <button onclick="navigate('kontakt')" class="glass-btn-primary w-full py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2">
                      <span>Erstgespräch vereinbaren</span>
                      <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="space-y-10 sm:space-y-16">
        <div class="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white">Unsere <span class="text-mint-400">Leistungen</span></h2>
          <p class="text-slate-300 mt-2 max-w-2xl">Maßgeschneiderte Systeme für Sportvereine, Unternehmen und Privatpersonen.</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <article class="liquid-glass rounded-[28px] p-6 sm:p-8 relative overflow-hidden group">
            <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-mint-400/15 blur-3xl pointer-events-none"></div>
            <div class="max-w-xs space-y-4 relative z-10">
              <i data-lucide="trophy" class="w-6 h-6 text-mint-400"></i>
              <h3 class="font-display font-bold text-xl text-white">Vereine &amp; Teams</h3>
              <p class="text-slate-300 text-sm">Athletiktraining, Diagnostik, Prävention für Fußball, Handball, Basketball &amp; Leichtathletik.</              <a href="#" onclick="event.preventDefault(); navigate('vereine')" class="glass-btn-primary inline-flex items-center gap-2 mt-4">
              Zum Vereins-Konzept <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </article>
          <article class="liquid-glass rounded-[28px] p-6 sm:p-8 relative overflow-hidden group">
            <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-cyan-400/15 blur-3xl pointer-events-none"></div>
            <div class="max-w-xs space-y-4 relative z-10">
              <i data-lucide="building-2" class="w-6 h-6 text-cyan-400"></i>
              <h3 class="font-display font-bold text-xl text-white">Firmen &amp; MedX</h3>
              <p class="text-slate-300 text-sm">BGM, MedX-Rückenkonzept, Active Breaks, Ergonomie-Coaching, §20 Prävention.
            <a href="#" onclick="event.preventDefault(); navigate('firmen')" class="glass-btn-primary inline-flex items-center gap-2 mt-4">
              Firmenlösungen ansehen <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </article>
          <article class="liquid-glass rounded-[28px] p-6 sm:p-8 relative overflow-hidden group">
            <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-teal-400/15 blur-3xl pointer-events-none"></div>
            <div class="max-w-xs space-y-4 relative z-10">
              <i data-lucide="activity" class="w-6 h-6 text-teal-300"></i>
              <h3 class="font-display font-bold text-xl text-white">1:1 Personal Training</h3>
              <p class="text-slate-300 text-sm">Return-to-Sport, Maximalkraft, Schmerzfreiheit &amp; Mobility. Kompromisslose Einzelbetreuung.
            <a href="#" onclick="event.preventDefault(); navigate('personal-training')" class="glass-btn-primary inline-flex items-center gap-2 mt-4">
              1:1 Coaching ansehen <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </article>
          <article class="liquid-glass rounded-[28px] p-6 sm:p-8 relative overflow-hidden group">
            <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-indigo-400/15 blur-3xl pointer-events-none"></div>
            <div class="max-w-xs space-y-4 relative z-10">
              <i data-lucide="graduation-cap" class="w-6 h-6 text-indigo-300"></i>
              <h3 class="font-display font-bold text-xl text-white">Trainer werden</h3>
              <p class="text-slate-300 text-sm">Mentoring durch Rinor Maxhuni, Praxiseinsätze bei Vereinen &amp; Firmen, faire Honorare.
            <a href="#" onclick="event.preventDefault(); navigate('trainer-werden')" class="glass-btn-primary inline-flex items-center gap-2 mt-4">
              Karriere entdecken <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </article>
        </div>
      </section>

      <section class="liquid-glass rounded-[34px] p-6 sm:p-10 relative overflow-hidden">
        <div class="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="font-display font-bold text-2xl sm:text-3xl text-white">Bereit für dein Konzept?</h2>
          <p class="text-slate-300 mt-2 max-w-xl mx-auto">Der Live-Assistent zeigt dir in 30 Sekunden dein optimales Rinormotion-Konzept.</p>
          <div class="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <button onclick="document.getElementById('live-assistant').scrollIntoView({behavior: 'smooth'})" class="glass-btn-primary px-7 py-4 rounded-full font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 mx-auto">
              <span>Live-Assistent starten</span>
              <i data-lucide="sparkles" class="w-4 h-4 text-mint-400"></i>
            </button>
            <button onclick="navigate('kontakt')" class="glass-btn-secondary px-7 py-4 rounded-full font-display font-semibold text-sm sm:text-base text-white flex items-center justify-center gap-2 mx-auto">
              <span>Direkt anfragen</span>
              <i data-lucide="arrow-right" class="w-4 h-4 text-mint-400"></i>
            </button>
          </div>
        </div>
      </section>
    `,

  vereine: () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-mint-400/15 blur-3xl pointer-events-none"></div>
          <div class="max-w-3xl space-y-5 relative z-10">
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-mint-400/10 border border-mint-400/25 text-mint-300 text-xs font-semibold">
              <i data-lucide="trophy" class="w-3.5 h-3.5"></i>
              <span>Für Fußball, Handball, Basketball &amp; Leichtathletik</span>
            </div>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
              Athletik, Diagnostik &amp; Prävention für <span class="text-mint-400">ambitionierte Vereine.</span>
            </h1>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
              Hebe eure Jugend- und Seniorenmannschaften auf ein sportwissenschaftlich fundiertes Niveau – inklusive Krankenkassen-geförderter Motoriktests über unseren Partner Prevento.
            </p>
          </div>
        </div>
      </section>
      <section class="grid md:grid-cols-3 gap-5">
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-mint-400/15 border border-mint-400/30 text-mint-300 flex items-center justify-center"><i data-lucide="zap" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Athletik &amp; Sprint</h3>
          <p class="text-slate-300 text-sm">Schnelligkeit, Explosivität, Agility – datenbasiert &amp; altersgerecht.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-mint-400"></i> Lichtschranken-Sprint &amp; Koordination</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-mint-400"></i> Belastungssteuerung &amp; Re-Tests</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-mint-400"></i> Digitale Anmeldung &amp; Auswertung</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Vereins-Paket anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-400 flex items-center justify-center"><i data-lucide="shield-check" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">MedX Rücken &amp; Prävention</h3>
          <p class="text-slate-300 text-sm">Medizinische Kräftigung der Rumpfmuskulatur – präventiv &amp; rehabilitativ.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-cyan-400"></i> Medizinische Trainingsgeräte (MedX)</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-cyan-400"></i> 1:1 Betreuung durch Sportphysiotherapeuten</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-cyan-400"></i> Krankenkassen-gefördert (§ 20 SGB V)</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Präventions-Konzept anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-teal-400/15 border border-teal-400/30 text-teal-300 flex items-center justify-center"><i data-lucide="activity" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Return-to-Play &amp; Reha</h3>
          <p class="text-slate-300 text-sm">Strukturierter Weg zurück in den Wettkampf nach Verletzung.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Kriterienbasierte Testbatterie</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Psychologische Ready-to-Play Analyse</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Minimaler Aufwand für Jugendleiter</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>RTP-Programm anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-mint-400/15 blur-3xl pointer-events-none"></div>
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
            Vereine, die auf Rinormotion <span class="text-mint-400">vertrauen</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Über 50 Vereine aus NRW, RLP &amp; Hessen nutzen unsere Systeme für nachhaltige Leistungsentwicklung.
          </p>
          <div class="flex flex-wrap gap-3">
            <span class="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300">FC Kreuztal</span>
            <span class="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300">VfL Siegen</span>
            <span class="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300">TuS Betzdorf</span>
            <span class="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300">SV Marburg</span>
          </div>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
            <span class="text-mint-400">Jetzt</span> Vereins-Paket anfragen
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Kostenloses Erstgespräch, Bedarfsanalyse &amp; individuelles Konzept für deinen Verein.
          </p>
          <form onsubmit="event.preventDefault(); navigate('kontakt')" class="space-y-4 max-w-md">
            <input type="hidden" name="topic" value="verein">
            <div class="grid sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Vereinsname *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
              <select class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
                <option>Fußball</option>
                <option>Handball</option>
                <option>Basketball</option>
                <option>Leichtathletik / Sonstiges</option>
              </select>
            </div>
            <input type="text" required placeholder="Ansprechpartner *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <input type="email" required placeholder="E-Mail *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <input type="tel" required placeholder="Telefon / WhatsApp *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <textarea rows="3" placeholder="Kurze Beschreibung deines Bedarfs..." class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"></textarea>
            <button type="submit" class="glass-btn-primary w-full py-3 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2">
              <span>Kostenloses Konzept anfordern</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </form>
        </div>
      </section>
    `,

  firmen: () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-cyan-400/15 blur-3xl pointer-events-none"></div>
          <div class="max-w-3xl space-y-5 relative z-10">
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-cyan-300 text-xs font-semibold">
              <i data-lucide="building-2" class="w-3.5 h-3.5"></i>
              <span>Modernes BGM für Unternehmen im Siegerland, Westerwald &amp; Marburg</span>
            </div>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
              Corporate Health &amp; <span class="text-cyan-400">MedX-Rückenkonzept</span> für <span class="text-cyan-400">gesunde Unternehmen.</span>
            </h1>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
              Modernes Betriebliches Gesundheitsmanagement für Arbeitgeber: Medizinisches MedX-Rückenkonzept direkt vor Ort, Active Breaks, Ergonomie-Coaching &amp; Krankenkassen-finanzierte Präventionskurse.
            </p>
          </div>
        </div>
      </section>
      <section class="grid md:grid-cols-3 gap-5">
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-400 flex items-center justify-center"><i data-lucide="cpu" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">MedX Rückenkonzept</h3>
          <p class="text-slate-300 text-sm">Medizinische Kräftigung der Rumpfmuskulatur – präventiv &amp; rehabilitativ.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-cyan-400"></i> Medizinische Trainingsgeräte (MedX)</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-cyan-400"></i> 1:1 Betreuung durch Sportphysiotherapeuten</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-cyan-400"></i> Krankenkassen-gefördert (§ 20 SGB V)</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>MedX-Konzept anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-teal-400/15 border border-teal-400/30 text-teal-300 flex items-center justify-center"><i data-lucide="activity" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Active Breaks &amp; Ergonomie</h3>
          <p class="text-slate-300 text-sm">Kurze, effektive Bewegungspausen &amp; Arbeitsplatz-Optimierung direkt im Betrieb.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> 10-15 min geführte Bewegungspausen</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Ergonomie-Checks &amp; Schulung</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Digitale Erinnerungen &amp; Tracking</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Active Breaks buchen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center"><i data-lucide="shield-check" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Präventionskurse (§ 20 SGB V)</h3>
          <p class="text-slate-300 text-sm">Zertifizierte Kurse – 100% erstattungsfähig über alle gesetzlichen Krankenkassen.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i> Rückenschule &amp; Haltungstraining</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i> Stressmanagement &amp; Resilienz</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i> Bewegung am Arbeitsplatz</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Kursangebot anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-cyan-400/15 blur-3xl pointer-events-none"></div>
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
            Unternehmen, die auf Rinormotion <span class="text-cyan-400">vertrauen</span>
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Über 30 Unternehmen aus NRW, RLP &amp; Hessen nutzen unsere BGM-Systeme für nachhaltige Gesundheitsförderung.
          </p>
          <div class="flex flex-wrap gap-3">
            <span class="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300">Mittelstand Siegen</span>
            <span class="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300">Industrie Westerwald</span>
            <span class="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-slate-300">Verwaltung Marburg</span>
          </div>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
            <span class="text-cyan-400">BGM</span> für dein Unternehmen starten
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Kostenloses Erstgespräch, Bedarfsanalyse &amp; individuelles BGM-Konzept für dein Unternehmen.
          </p>
          <form onsubmit="event.preventDefault(); navigate('kontakt')" class="space-y-4 max-w-md">
            <input type="hidden" name="topic" value="firma">
            <div class="grid sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Unternehmen *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
              <select class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
                <option>10 – 30 Mitarbeitende</option>
                <option>30 – 100 Mitarbeitende</option>
                <option>100 – 250 Mitarbeitende</option>
                <option>Über 250 Mitarbeitende</option>
              </select>
            </div>
            <input type="text" required placeholder="Ansprechpartner *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <input type="email" required placeholder="E-Mail *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <input type="tel" required placeholder="Telefon / WhatsApp *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <textarea rows="3" placeholder="Kurze Beschreibung deines Bedarfs..." class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"></textarea>
            <button type="submit" class="glass-btn-primary w-full py-3 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2">
              <span>BGM-Konzept anfordern</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </form>
        </div>
      </section>
    `,

  'personal-training': () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-teal-400/15 blur-3xl pointer-events-none"></div>
          <div class="max-w-3xl space-y-5 relative z-10">
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-400/10 border border-teal-400/25 text-teal-300 text-xs font-semibold">
              <i data-lucide="activity" class="w-3.5 h-3.5"></i>
              <span>1:1 Betreuung in Siegen, Kreuztal, Betzdorf &amp; Marburg</span>
            </div>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
              1:1 Personal Training &amp; <span class="text-teal-400">Sportphysiotherapie</span>
            </h1>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
              Kompromisslose Einzelbetreuung für ambitionierte Athleten, Führungskräfte und Klienten nach Verletzungen. Return-to-Sport, Maximalkraft, Schmerzfreiheit &amp; Mobility.
            </p>
          </div>
        </div>
      </section>
      <section class="grid md:grid-cols-3 gap-5">
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-teal-400/15 border border-teal-400/30 text-teal-300 flex items-center justify-center"><i data-lucide="target" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Return-to-Sport</h3>
          <p class="text-slate-300 text-sm">Nach Verletzung oder OP – strukturierter Weg zurück zur vollen Leistung.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Kriterienbasierte Testbatterie</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Psychologische Ready-to-Play Analyse</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-teal-300"></i> Individuelle Belastungssteuerung</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>RTS-Programm anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center"><i data-lucide="dumbbell" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Maximalkraft &amp; Athletik</h3>
          <p class="text-slate-300 text-sm">Periodisierte Kraftentwicklung für Athleten &amp; Führungskräfte.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-300"></i> Periodisierung &amp; Belastungssteuerung</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-300"></i> Velocity-Based Training (VBT)</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-300"></i> Kraftdiagnostik (ISO, DYN, CMJ)</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Kraft-Coaching anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-rose-400/15 border border-rose-400/30 text-rose-300 flex items-center justify-center"><i data-lucide="heart-pulse" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Schmerzfreiheit &amp; Mobility</h3>
          <p class="text-slate-300 text-sm">Ursachenbasierte Therapie statt Symptombehandlung.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-rose-300"></i> Ursachenanalyse (Bewegungsanalyse)</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-rose-300"></i> Manuelle Therapie &amp; Mobilisation</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-rose-300"></i> Neurozentriertes Training</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Therapie anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
            <span class="text-teal-400">Dein</span> Personal Training starten
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Kostenloses Erstgespräch, Bewegungsanalyse &amp; individuelles Trainingskonzept.
          </p>
          <form onsubmit="event.preventDefault(); navigate('kontakt')" class="space-y-4 max-w-md">
            <input type="hidden" name="topic" value="reha">
            <div class="grid sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Name *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
              <input type="email" required placeholder="E-Mail *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            </div>
            <input type="tel" required placeholder="Telefon / WhatsApp *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <select class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
              <option>Return-to-Sport nach Verletzung</option>
              <option>Maximalkraft &amp; Athletik</option>
              <option>Schmerzfreiheit &amp; Mobility</option>
              <option>Gesundheits- &amp; Ausgleichstraining</option>
            </select>
            <input type="tel" required placeholder="Telefon / WhatsApp *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <textarea rows="3" placeholder="Beschreibe kurz dein Ziel oder deine Verletzung..." class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"></textarea>
            <button type="submit" class="glass-btn-primary w-full py-3 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2">
              <span>Erstgespräch vereinbaren</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </form>
        </div>
      </section>
    `,

  'trainer-werden': () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-indigo-400/15 blur-3xl pointer-events-none"></div>
          <div class="max-w-3xl space-y-5 relative z-10">
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-400/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold">
              <i data-lucide="graduation-cap" class="w-3.5 h-3.5"></i>
              <span>Für Sportstudierende, Physiotherapeuten &amp; ambitionierte Coaches</span>
            </div>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
              Trainer werden — <span class="text-indigo-400">Karriere &amp; Academy</span> im Rinormotion Netzwerk
            </h1>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
              Für Sportstudierende, Physiotherapeuten und ambitionierte Coaches: Direktes Mentoring durch Rinor Maxhuni, Praxiseinsätze bei Vereinen &amp; Firmen sowie flexible Honorar- und Minijob-Modelle.
            </p>
          </div>
        </div>
      </section>
      <section class="grid md:grid-cols-3 gap-5">
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-indigo-400/15 border border-indigo-400/30 text-indigo-300 flex items-center justify-center"><i data-lucide="user-check" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Mentoring &amp; Academy</h3>
          <p class="text-slate-300 text-sm">Direktes Mentoring durch Rinor Maxhuni mit regelmäßigen Coach-the-Coach Sessions.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-indigo-300"></i> Monatliche Coach-the-Coach Calls</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-indigo-300"></i> Video-Analyse deiner Coachings</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-indigo-300"></i> Individuelle Entwicklungspläne</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Mentoring anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-purple-400/15 border border-purple-400/30 text-purple-300 flex items-center justify-center"><i data-lucide="briefcase" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Praxiseinsätze &amp; Honorar</h3>
          <p class="text-slate-300 text-sm">Einsätze bei Vereinen &amp; Firmen im Netzwerk – fair vergütet, flexibel planbar.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-purple-300"></i> Honorarbasis (freiberuflich)</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-purple-300"></i> Minijob-Option</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-purple-300"></i> Praktikum / Werkstudent</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Einsatz anfragen</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="liquid-glass rounded-[28px] p-7 space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-pink-400/15 border border-pink-400/30 text-pink-300 flex items-center justify-center"><i data-lucide="network" class="w-5 h-5"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Netzwerk &amp; Weiterbildung</h3>
          <p class="text-slate-300 text-sm">Zugang zu Experten-Netzwerk, Fortbildungen &amp; Zertifizierungen.</p>
          <ul class="space-y-2 text-xs text-slate-300">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-pink-300"></i> Quartalsweise Fortbildungen</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-pink-300"></i> Zertifizierung Rinormotion Coach</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-pink-300"></i> Austausch mit anderen Coaches</li>
          </ul>
          <a href="#" onclick="event.preventDefault(); navigate('kontakt')" class="glass-btn-primary inline-flex items-center gap-2 mt-4 w-full text-center">
            <span>Netzwerk beitreten</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
            <span class="text-indigo-400">Jetzt</span> Teil des Netzwerks werden
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Bewirb dich für Mentoring, Praxiseinsätze oder das Trainer-Netzwerk.
          </p>
          <form onsubmit="event.preventDefault(); navigate('kontakt')" class="space-y-4 max-w-md">
            <input type="hidden" name="topic" value="trainer">
            <div class="grid sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Name *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
              <input type="email" required placeholder="E-Mail *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            </div>
            <input type="text" required placeholder="Qualifikation / Studium *" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
            <select class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm">
              <option>Honorarbasis (Freiberuflich)</option>
              <option>Minijob</option>
              <option>Praktikum / Werkstudent</option>
            </select>
            <textarea rows="3" placeholder="Warum Rinormotion? Was sind deine Ziele?" class="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"></textarea>
            <button type="submit" class="glass-btn-primary w-full py-3 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2">
              <span>Bewerbung absenden</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </form>
        </div>
      </section>
    `,

  kontakt: () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none"></div>
          <div class="max-w-3xl space-y-5 relative z-10">
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
              Kontakt &amp; <span class="text-emerald-400">Projektanfrage</span>
            </h1>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
              Direkter Kontakt zu Rinor Maxhuni. Wähle dein Thema – das Formular passt sich automatisch an. WhatsApp, Telefon, E-Mail oder Projektanfrage.
            </p>
          </div>
        </div>
      </section>
      <section>
        <form id="glass-inquiry-form" onsubmit="submitInquiryForm(event)" class="space-y-4" novalidate>
          <div id="form-status" class="sr-only" aria-live="polite" aria-atomic="true"></div>
          <div class="flex flex-wrap gap-2 mb-4" role="radiogroup" aria-label="Anfragethema">
            <button type="button" onclick="selectContextPill('verein')" data-ctx="verein" class="ctx-pill py-2.5 px-3 rounded-xl text-xs font-semibold transition-all text-center">Verein</button>
            <button type="button" onclick="selectContextPill('firma')" data-ctx="firma" class="ctx-pill py-2.5 px-3 rounded-xl text-xs font-semibold transition-all text-center">Firma &amp; MedX</button>
            <button type="button" onclick="selectContextPill('reha')" data-ctx="reha" class="ctx-pill py-2.5 px-3 rounded-xl text-xs font-semibold transition-all text-center">1:1 Coaching</button>
            <button type="button" onclick="selectContextPill('trainer')" data-ctx="trainer" class="ctx-pill py-2.5 px-3 rounded-xl text-xs font-semibold transition-all text-center">Trainer werden</button>
          </div>
          <div id="context-dynamic-fields" class="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4"></div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Name *</label><input type="text" name="name" required placeholder="Vor- und Nachname" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
            <div><label class="block text-xs font-medium text-slate-300 mb-1.5">E-Mail *</label><input type="email" name="email" required placeholder="name@domain.de" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Telefon / WhatsApp *</label><input type="tel" name="phone" required placeholder="0170 1234567" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
            <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Ort / Stadt *</label><input type="text" name="city" required placeholder="z. B. Kreuztal, Siegen" class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></div>
          </div>
          <div><label class="block text-xs font-medium text-slate-300 mb-1.5">Nachricht / Details</label><textarea name="message" id="inquiry-message-box" rows="3" placeholder="Beschreibe kurz dein Ziel oder deinen Wunschzeitraum..." class="glass-input w-full px-4 py-3 rounded-2xl text-sm"></textarea></div>
          <button type="submit" class="glass-btn-primary w-full py-4 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2 mt-2"><span>Anfrage absenden</span><i data-lucide="send" class="w-4 h-4"></i></button>
        </form>
        <div id="inquiry-confirmation" class="hidden p-6 rounded-3xl bg-emerald-400/10 border border-emerald-400/30 space-y-3 text-center">
          <div class="w-12 h-12 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center mx-auto"><i data-lucide="check" class="w-6 h-6"></i></div>
          <h3 class="font-display font-bold text-xl text-white">Anfrage erfolgreich übermittelt</h3>
          <p class="text-sm text-slate-300 max-w-md mx-auto">Vielen Dank! Rinor Maxhuni hat deine Daten erhalten und meldet sich zeitnah persönlich bei dir zurück.</p>
          <button onclick="resetInquiryForm()" class="glass-btn-secondary px-5 py-2.5 rounded-full text-xs font-semibold text-white mt-2">Neue Anfrage starten</button>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none"></div>
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">Direkte <span class="text-emerald-400">Kontaktwege</span></h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">Du erreichst Rinor Maxhuni direkt – keine Callcenter, keine Warteschleifen.</p>
          <div class="grid md:grid-cols-3 gap-6 mt-8">
            <a href="https://wa.me/491788066349" target="_blank" rel="noopener" class="liquid-glass-interactive p-6 text-center group">
              <div class="w-12 h-12 mx-auto mb-3 rounded-2xl bg-green-400/15 border border-green-400/30 text-green-400 flex items-center justify-center"><i data-lucide="message-circle" class="w-5 h-5"></i></div>
              <h3 class="font-display font-bold text-white mb-1">WhatsApp</h3>
              <p class="text-slate-300 text-sm">0178 8066349<br><span class="text-xs text-slate-500">Schnellste Antwort</span></p>
            </a>
            <a href="tel:+491788066349" class="liquid-glass-interactive p-6 text-center group">
              <div class="w-12 h-12 mx-auto mb-3 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center"><i data-lucide="phone" class="w-5 h-5"></i></div>
              <h3 class="font-display font-bold text-white mb-1">Telefon</h3>
              <p class="text-slate-300 text-sm">0178 8066349<br><span class="text-xs text-slate-500">Mo-Fr 9-18 Uhr</span></p>
            </a>
            <a href="mailto:kontakt@rinormotion.de" class="liquid-glass-interactive p-6 text-center group">
              <div class="w-12 h-12 mx-auto mb-3 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center"><i data-lucide="mail" class="w-5 h-5"></i></div>
              <h3 class="font-display font-bold text-white mb-1">E-Mail</h3>
              <p class="text-slate-300 text-sm">kontakt@rinormotion.de<br><span class="text-xs text-slate-500">Antwort innerhalb 24h</span></p>
            </a>
          </div>
        </div>
      </section>
      <section class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
        <div class="max-w-3xl space-y-6 relative z-10">
          <h2 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">
            <span class="text-emerald-400">Standort</span> &amp; Region
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">Aktiv im Siegerland, Westerwald, Marburg &amp; Umgebung. Mobile Betreuung vor Ort.</p>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <i data-lucide="map-pin" class="w-6 h-6 text-emerald-400 shrink-0"></i>
              <div><p class="font-display font-bold text-white">Kreuztal / Siegen</p><p class="text-sm text-slate-400">Hauptstandort &amp; Mobile Betreuung</p></div>
            </div>
            <div class="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <i data-lucide="phone" class="w-6 h-6 text-emerald-400 shrink-0"></i>
              <div><p class="font-display font-bold text-white">0178 8066349</p><p class="text-sm text-slate-400">WhatsApp &amp; Telefon</p></div>
            </div>
            <div class="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <i data-lucide="mail" class="w-6 h-6 text-emerald-400 shrink-0"></i>
              <div><p class="font-display font-bold text-white">kontakt@rinormotion.de</p><p class="text-sm text-slate-400">E-Mail Kontakt</p></div>
            </div>
          </div>
        </div>
      </section>
    `,

  impressum: () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="max-w-3xl space-y-6 relative z-10">
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">Impressum</h1>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">Angaben gemäß § 5 TMG und § 55 RStV:</p>
            <div class="space-y-4 text-slate-300">
              <div><h2 class="font-display font-bold text-lg text-white mb-2">Angaben gemäß § 5 TMG</h2><p>Rinormotion<br>Inhaber: Rinor Maxhuni<br>Region Kreuztal / Siegen / Betzdorf / Marburg</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">Kontakt</h2><p>Telefon &amp; WhatsApp: 0178 8066349<br>E-Mail: kontakt@rinormotion.de</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">Schwerpunkte</h2><p>Athletiktraining, Sportphysiotherapie, Leistungsdiagnostik, Betriebliche Gesundheitsförderung (Prevento &amp; ZS Health Management / MedX) sowie Personal Training.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">Berufsrechtliche Angaben</h2><p>Berufsbezeichnung: Sportwissenschaftler / Sportphysiotherapeut<br>Verliehen in: Deutschland<br>Zuständige Aufsichtsbehörde: Gesundheitsamt des jeweiligen Tätigkeitsortes</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">Haftungsausschluss</h2><p><strong>Haftung für Inhalte:</strong> Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.</p><p><strong>Haftung für Links:</strong> Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">Urheberrecht</h2><p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">Angaben gemäß § 55 RStV</h2><p>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:<br>Rinor Maxhuni<br>Region Kreuztal / Siegen / Betzdorf / Marburg</p></div>
            </div>
          </div>
        </div>
      </section>
    `,

  datenschutz: () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="max-w-3xl space-y-6 relative z-10">
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">Datenschutzerklärung</h1>
            <p class="text-slate-300 text-base sm:text-lg leading-relaxed">Stand: Dezember 2026. Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Nachfolgend informieren wir Sie gemäß DSGVO über Art, Umfang und Zweck der Erhebung und Verwendung personenbezogener Daten.</p>
            <div class="space-y-6 text-slate-300">
              <div><h2 class="font-display font-bold text-lg text-white mb-2">1. Verantwortlicher</h2><p>Rinormotion · Rinor Maxhuni<br>Region Kreuztal / Siegen / Betzdorf / Marburg<br>Telefon: 0178 8066349<br>E-Mail: kontakt@rinormotion.de</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">2. Erhebung und Speicherung personenbezogener Daten</h2><p><strong>a) Beim Besuch der Website:</strong> Beim Aufrufen unserer Website werden durch den auf Ihrem Endgerät zum Einsatz kommenden Browser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sog. Logfile gespeichert. Folgende Informationen werden dabei ohne Ihr Zutun erfasst und bis zur automatisierten Löschung gespeichert: IP-Adresse des anfragenden Rechners, Datum und Uhrzeit des Zugriffs, Name und URL der abgerufenen Datei, Website, von der aus der Zugriff erfolgt (Referrer-URL), verwendeter Browser und ggf. das Betriebssystem Ihres Rechners sowie der Name Ihres Access-Providers.</p><p><strong>b) Bei Nutzung des Kontaktformulars:</strong> Bei Fragen jeglicher Art bieten wir Ihnen die Möglichkeit, mit uns über ein auf der Website bereitgestelltes Formular Kontakt aufzunehmen. Dabei ist die Angabe einer gültigen E-Mail-Adresse, Ihres Namens, Telefonnummer und Ortsangabe erforderlich, damit wir wissen, von wem die Anfrage stammt und um diese beantworten zu können. Weitere Angaben können freiwillig getätigt werden.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">3. Zweck der Datenverarbeitung</h2><p>Die Verarbeitung der personenbezogenen Daten erfolgt zu folgenden Zwecken: Bearbeitung von Kontaktanfragen, Terminvereinbarungen, Angebotserstellung, Vertragsdurchführung, Abrechnung, Qualitätssicherung, Direktmarketing (nur bei Einwilligung), Einhaltung gesetzlicher Aufbewahrungspflichten.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">4. Rechtsgrundlagen der Verarbeitung</h2><p>Die Verarbeitung Ihrer personenbezogenen Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung), Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) sowie Art. 6 Abs. 1 lit. a DSGVO (Einwilligung).</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">5. Datenweitergabe an Dritte</h2><p>Eine Übermittlung Ihrer persönlichen Daten an Dritte findet nicht statt, es sei denn: Sie haben Ihre ausdrückliche Einwilligung dazu erteilt, die Weitergabe ist nach Art. 6 Abs. 1 lit. f DSGVO zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich, für den Fall, dass für die Weitergabe nach Art. 6 Abs. 1 lit. c DSGVO eine gesetzliche Verpflichtung besteht, oder dies gesetzlich zulässig und nach Art. 6 Abs. 1 lit. b DSGVO für die Abwicklung von Vertragsverhältnissen mit Ihnen erforderlich ist.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">6. Cookies und Tracking</h2><p>Diese Website verwendet keine Marketing-Cookies, keine Drittanbieter-Tracking-Tools (Google Analytics, Facebook Pixel etc.) und keine externen Fonts/CDNs, die Nutzerdaten an Dritte übermitteln. Es werden ausschließlich technisch notwendige Cookies (Session, CSRF-Schutz) gesetzt. Die Speicherung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">7. Externe Dienste</h2><p><strong>WhatsApp:</strong> Bei Klick auf den WhatsApp-Link verlassen Sie unsere Website und werden zu WhatsApp (Meta Platforms Inc.) weitergeleitet. Es gelten die Datenschutzbestimmungen von WhatsApp.<br><strong>Instagram/LinkedIn:</strong> Bei Klick auf Social-Media-Links verlassen Sie unsere Website. Es gelten die Datenschutzbestimmungen der jeweiligen Plattformen.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">8. Ihre Rechte</h2><p>Sie haben das Recht: auf Auskunft über Ihre bei uns gespeicherten Daten (Art. 15 DSGVO), auf Berichtigung unrichtiger Daten (Art. 16 DSGVO), auf Löschung Ihrer Daten (Art. 17 DSGVO), auf Einschränkung der Verarbeitung (Art. 18 DSGVO), auf Datenübertragbarkeit (Art. 20 DSGVO), auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO), auf Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO) sowie auf Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO).</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">9. Speicherdauer</h2><p>Ihre Daten werden gelöscht, sobald sie für die Erreichung des Zweckes ihrer Erhebung nicht mehr erforderlich sind. Dies ist in der Regel nach Abschluss des Vertrags und Ablauf der gesetzlichen Aufbewahrungspflichten (6-10 Jahre nach HGB/AO) der Fall.</p></div>
              <div><h2 class="font-display font-bold text-lg text-white mb-2">10. Datensicherheit</h2><p>Wir setzen technische und organisatorische Sicherheitsmaßnahmen ein, um Ihre Daten gegen zufällige oder vorsätzliche Manipulationen, Verlust, Zerstörung oder Zugriff unberechtigter Personen zu schützen. Unsere Sicherheitsmaßnahmen werden entsprechend der technologischen Entwicklung fortlaufend verbessert.</p></div>
            </div>
          </div>
        </div>
      </section>
    `,

  admin: () => `
    <div class="spatial-view max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
      <section class="pt-4 sm:pt-6">
        <div class="liquid-glass rounded-[34px] p-7 sm:p-12 relative overflow-hidden">
          <div class="max-w-3xl space-y-6 relative z-10">
            <div class="flex items-center justify-between">
              <div>
                <h1 class="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1]">Admin <span class="text-mint-400">Dashboard</span></h1>
                <p class="text-slate-300 mt-1">Inhalte verwalten, Formulare einsehen, Einstellungen konfigurieren.</p>
              </div>
              <button onclick="adminLogout()" class="glass-btn-secondary px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1"><i data-lucide="log-out" class="w-3.5 h-3.5"></i> Abmelden</button>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div id="admin-content"></div>
      </section>
    `
  };