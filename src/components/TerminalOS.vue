<template>
  <div class="terminal-os" data-screen-label="Andrea OS terminal" @click="focusInput">
    <div class="scanlines"></div>

    <div class="os-titlebar">
      <span class="dot"></span><span class="dot"></span><span class="dot"></span>
      <span class="os-title">andrea_os v2.0 - tty1</span>
      <div class="os-controls">
        <button type="button" class="chip mode-chip" @click.stop="toggleMode">{{ modeLabel }}</button>
        <div class="lang-switch">
          <span :class="{ active: lang === 'en' }" @click.stop="setLang('en')">EN</span>
          <span class="sep">|</span>
          <span :class="{ active: lang === 'it' }" @click.stop="setLang('it')">IT</span>
        </div>
      </div>
    </div>

    <!-- GUI / simple view -->
    <div v-if="mode === 'gui'" class="gui-view scrollarea">
      <div class="gui-inner">
        <section class="gui-block fade-in">
          <h1 class="gui-name">Andrea D'Auria</h1>
          <div class="gui-tagline">{{ t.tagline }}</div>
          <p class="gui-bio">{{ t.bio1 }}</p>
          <p class="gui-bio">{{ t.bio2 }}</p>
          <div class="gui-stats">
            <span><b>4+</b> {{ t.statYears }}</span>
            <span><b>100+</b> {{ t.statClients }}</span>
            <span><b>15+</b> {{ t.statTech }}</span>
          </div>
          <div class="aka-line">aka: {{ t.akaRoles.join(' · ') }}</div>
        </section>

        <section class="gui-block fade-in delay-1">
          <h2 class="gui-heading"># {{ t.guiExp }}</h2>
          <div v-for="(j, i) in t.jobs" :key="i" class="job">
            <div class="job-title">
              <span class="period">{{ j.period }}</span>
              <span class="role">{{ j.role }} @ {{ j.company }}</span>
              <span class="meta">· {{ j.meta }}</span>
            </div>
            <div v-for="(b, bi) in j.bullets" :key="bi" class="bullet">– {{ b }}</div>
          </div>
          <div v-for="(ed, edi) in t.education" :key="edi" class="job edu">
            <span class="edu-title">{{ ed.title }}</span> <span class="meta">· {{ ed.type }} · {{ ed.institution }}</span>
            <div v-if="ed.location" class="bullet">{{ ed.location }}</div>
          </div>
        </section>

        <section class="gui-block fade-in delay-2">
          <h2 class="gui-heading"># {{ t.guiProjects }}</h2>
          <div class="projects-list">
            <div v-for="(p, i) in t.projects" :key="i" class="project-card">
              <div class="project-head">
                <span class="project-name">{{ p.name }}</span>
                <span class="project-stack">{{ p.stack }}</span>
                <a :href="p.url" target="_blank" rel="noopener" class="project-link">{{ p.linkLabel }} ↗</a>
              </div>
              <div class="project-desc">{{ p.desc }}</div>
            </div>
          </div>
        </section>

        <section class="gui-block fade-in delay-3">
          <h2 class="gui-heading"># {{ t.guiSkills }}</h2>
          <div class="skill-bars">
            <div v-for="(s, i) in skillBars" :key="i" class="skill-row">
              <span class="skill-label">{{ s.label }}</span>
              <span class="bar"><span class="bar-on" :style="{ color: s.color }">{{ s.bar }}</span><span class="bar-off">{{ s.rest }}</span></span>
              <span class="skill-items">{{ s.items }}</span>
            </div>
          </div>
        </section>

        <section class="gui-block fade-in delay-4">
          <h2 class="gui-heading"># {{ t.guiContact }}</h2>
          <p class="contact-intro">{{ t.contactIntro }}</p>
          <div class="contact-head">{{ t.contactHead }}</div>
          <div>email&nbsp;&nbsp;&nbsp;&nbsp;→ <a href="mailto:dauriaandrea99@gmail.com">dauriaandrea99@gmail.com</a></div>
          <div>github&nbsp;&nbsp;&nbsp;→ <a href="https://github.com/andreadau" target="_blank" rel="noopener">@andreadau</a></div>
          <div>linkedin&nbsp;→ <a href="https://www.linkedin.com/in/andrea-d-auria-b22260208/" target="_blank" rel="noopener">Andrea D'Auria</a></div>
          <a :href="cvUrl" download="Andrea-DAuria-CV.pdf" class="chip cv-chip">⤓ {{ t.guiCv }}</a>
        </section>
      </div>
    </div>

    <!-- Terminal view -->
    <template v-else>
      <div class="term-view scrollarea" ref="scrollAreaRef">
        <div class="term-inner">
          <div class="boot-log">
            <div class="boot-line delay-1">[ 0.001s ] booting andrea_os v2.0 ..................... <span class="ok">[ OK ]</span></div>
            <div class="boot-line delay-2">[ 0.412s ] mounting /experience (4+ years) ............ <span class="ok">[ OK ]</span></div>
            <div class="boot-line delay-3">[ 0.633s ] loading stack: ts, vue, node, php, aws ..... <span class="ok">[ OK ]</span></div>
            <div class="boot-line delay-4">[ 0.891s ] starting session for: <span class="visitor">{{ visitorLabel }}</span> ............ <span class="ok">[ OK ]</span></div>
          </div>

          <div class="hero-block delay-5">
            <div class="ascii-name">
              <span class="typein">ANDREA&nbsp;D'AURIA</span>
              <span class="cursor-block"></span>
            </div>
            <div class="tagline">{{ t.tagline }}</div>
            <div class="intro">{{ t.intro }}</div>
          </div>

          <div v-for="(e, i) in history" :key="i" class="history-entry">
            <div class="cmd-line">
              <span class="prompt"><span class="prompt-user">{{ promptName }}@andrea</span><span class="prompt-sep">:</span><span class="prompt-path">~</span><span class="prompt-sep">$</span></span>
              <span class="cmd-text">{{ e.cmd }}</span>
            </div>

            <div v-if="e.whoami" class="out out-whoami">
              <div class="whoami-title">Andrea D'Auria <span class="meta">· {{ t.role }} · Milan, IT</span></div>
              <p class="bio">{{ t.bio1 }}</p>
              <p class="bio">{{ t.bio2 }}</p>
              <div class="gui-stats">
                <span><b>4+</b> {{ t.statYears }}</span>
                <span><b>100+</b> {{ t.statClients }}</span>
                <span><b>15+</b> {{ t.statTech }}</span>
              </div>
              <div class="lang-line">languages: {"it": "{{ t.native }}", "en": "C1"}</div>
              <div class="aka-line">aka: {{ t.akaRoles.join(' · ') }}</div>
            </div>

            <div v-if="e.projects" class="out out-projects">
              <div class="ls-header">total 3 · drwxr-xr-x</div>
              <div v-for="(p, pi) in t.projects" :key="pi" class="project-card">
                <div class="project-head">
                  <span class="project-name">{{ p.name }}</span>
                  <span class="project-stack">{{ p.stack }}</span>
                  <a :href="p.url" target="_blank" rel="noopener" class="project-link">{{ p.linkLabel }} ↗</a>
                </div>
                <div class="project-desc">{{ p.desc }}</div>
              </div>
            </div>

            <div v-if="e.exp" class="out out-exp">
              <div v-for="(j, ji) in t.jobs" :key="ji" class="job">
                <div class="job-title">
                  <span class="period">{{ j.period }}</span>
                  <span class="role">{{ j.role }} @ {{ j.company }}</span>
                  <span class="meta">· {{ j.meta }}</span>
                </div>
                <div v-for="(b, bi) in j.bullets" :key="bi" class="bullet">└ {{ b }}</div>
              </div>
              <div v-for="(ed, edi) in t.education" :key="edi">
                <div class="origin-line"><span class="origin">origin</span> <span class="edu-title">{{ ed.title }}</span> <span class="meta">· {{ ed.type }} · {{ ed.institution }}</span></div>
                <div v-if="ed.location" class="bullet">└ {{ ed.location }}</div>
              </div>
            </div>

            <div v-if="e.skills" class="out out-skills">
              <div v-for="(s, si) in skillBars" :key="si" class="skill-row">
                <span class="skill-label">{{ s.label }}</span>
                <span class="bar"><span class="bar-on" :style="{ color: s.color }">{{ s.bar }}</span><span class="bar-off">{{ s.rest }}</span></span>
                <span class="skill-items">{{ s.items }}</span>
              </div>
            </div>

            <div v-if="e.contact" class="out out-contact">
              <p class="contact-intro">{{ t.contactIntro }}</p>
              <div class="contact-head">{{ t.contactHead }}</div>
              <div class="contact-row">email&nbsp;&nbsp;&nbsp;&nbsp;→ <a href="mailto:dauriaandrea99@gmail.com">dauriaandrea99@gmail.com</a></div>
              <div>github&nbsp;&nbsp;&nbsp;→ <a href="https://github.com/andreadau" target="_blank" rel="noopener">@andreadau</a></div>
              <div>linkedin&nbsp;→ <a href="https://www.linkedin.com/in/andrea-d-auria-b22260208/" target="_blank" rel="noopener">Andrea D'Auria</a></div>
            </div>

            <div v-if="e.cv" class="out out-cv">
              <div class="cv-resolving">{{ t.cvResolving }}</div>
              <div class="cv-progress">
                <span class="cv-name">cv.pdf</span>
                <span class="cv-bar-track"><span class="cv-bar-fill"></span></span>
                <span class="cv-pct">100%</span>
              </div>
              <div class="cv-saved">{{ t.cvSaved }} <a :href="cvUrl" download="Andrea-DAuria-CV.pdf" class="cv-link">⤓ cv.pdf</a></div>
            </div>

            <div v-if="e.help" class="out out-help">
              <div v-for="(h, hi) in t.helpLines" :key="hi" class="help-line">
                <span class="help-cmd">{{ h.cmd }}</span><span class="help-desc">{{ h.desc }}</span>
              </div>
            </div>

            <div v-if="e.egg" class="out out-egg">{{ e.eggText }}</div>
            <div v-if="e.chat" class="out out-chat">{{ e.eggText }}</div>
          </div>

          <div class="history-spacer"></div>
        </div>
      </div>

      <div class="term-input-bar">
        <div class="term-input-inner">
          <div class="chips delay-6">
            <button type="button" class="chip" @click.stop="exec('whoami')">whoami</button>
            <button type="button" class="chip" @click.stop="exec('ls projects/')">ls projects/</button>
            <button type="button" class="chip" @click.stop="exec('cat experience.log')">cat experience.log</button>
            <button type="button" class="chip" @click.stop="exec('skills --graph')">skills --graph</button>
            <button type="button" class="chip" @click.stop="exec('./contact.sh')">./contact.sh</button>
            <button type="button" class="chip cv-chip" @click.stop="exec('wget cv.pdf')">wget cv.pdf</button>
          </div>
          <div class="input-row delay-7">
            <span class="prompt"><span class="prompt-user">{{ promptName }}@andrea</span><span class="prompt-sep">:</span><span class="prompt-path">~</span><span class="prompt-sep">$</span></span>
            <input
              ref="inputRef"
              v-model="draft"
              class="term-input"
              :placeholder="t.placeholder"
              spellcheck="false"
              autocomplete="off"
              aria-label="terminal input"
              @keydown="onKey"
            />
          </div>
        </div>
      </div>
    </template>

    <div class="os-statusbar">
      <span class="online">● online</span>
      <span>{{ t.statusUptime }}</span>
      <span>milan (utc+1)</span>
      <span class="hint">{{ t.statusHint }}</span>
    </div>
  </div>
</template>

<script setup>
import { useTerminalOS } from '@/composables/useTerminalOS'

const {
  lang, mode, history, draft,
  scrollAreaRef, inputRef,
  promptName, visitorLabel, cvUrl,
  t, skillBars, modeLabel,
  exec, onKey, focusInput, toggleMode, setLang,
} = useTerminalOS()
</script>

<style lang="scss" src="./TerminalOS.scss" scoped></style>
