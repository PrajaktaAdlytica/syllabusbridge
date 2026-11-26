"""Homepage editorial chapters. Case excerpts belong to the fictional demonstration."""
HERO = '''
<section class="frontispiece" aria-labelledby="home-title">
 <div class="front-art"><picture><source media="(max-width:760px)" srcset="/assets/hero-small.avif"><img src="/assets/hero-wide.avif" alt="An open textbook supports a chalk bridge, with one saffron piece suspended above the gap." width="1400" height="933" fetchpriority="high"></picture>
 <svg class="trace-overlay" viewBox="0 0 1400 933" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><path class="trace-hair" d="M757 325 L817 244 H1004"/><circle cx="757" cy="325" r="4" fill="#edc578"/><text x="822" y="225">LAB REQUIREMENT</text></svg></div>
 <div class="front-grid" aria-hidden="true"></div>
 <div class="wrap front-inner"><div class="front-copy">
  <span class="eyebrow gold-rule">University transfer credit review</span>
  <h1 id="home-title" tabindex="-1">A new syllabus.<br><i>An old approval.</i></h1>
  <p>A course can keep its code and lose a required lab. SyllabusBridge uses AI to compare syllabi, cite what changed, and put the credit decision in faculty hands.</p>
  <div class="actions"><a class="button" href="/demo/cases/CE-017/">Inspect the fictional case</a><a class="button demo-request" href="/request-demo/"><svg class="glyph" aria-hidden="true" viewBox="0 0 24 24"><use href="/assets/icons.svg#faculty"/></svg>Request a demo</a></div>
 </div></div>
 <div class="front-foot wrap"><a href="#changed-course"><span class="scroll-line" aria-hidden="true"></span>Follow the course change</a><span>STAT 120 <em>/</em> Fall 2024–2025</span></div>
</section>'''
FILM = '''<dialog id="cinema" aria-label="The Collegiate Span, SyllabusBridge opening film">
 <div class="film-stage"><video muted playsinline preload="none" aria-label="A campus bridge, two editions of a syllabus, and the lab requirement that changed."></video></div>
 <div class="cinema-cap"><span>The Collegiate Span</span><span>Opening film</span></div>
 <div class="filmcontrols"><button type="button" id="pausefilm">Pause</button><button type="button" id="skipfilm" autofocus>Skip intro</button></div>
 <div class="film-track" aria-hidden="true"><i></i></div>
</dialog>'''
PROVENANCE = '''<figure class="provenance"><figcaption>Evidence behind the decision</figcaption><ol>
 <li><span>Source edition</span><strong>AQ25 <em>·</em> STAT 120</strong></li>
 <li><span>Receiving rule</span><strong>RU-LAB <em>·</em> §2</strong></li>
 <li><span>Decision owner</span><strong>Statistics faculty</strong></li>
 </ol><small>CE-017 · Fictional review record</small></figure>'''
PROBLEM = '''
<section id="changed-course" class="casefile"><div class="wrap file-layout"><div class="file-heading">
 <span class="eyebrow gold-rule">The transfer problem</span><h2>The approval<br><i>outlived the lab.</i></h2>
 <p>Faculty approved Introductory Statistics when it included supervised lab work. A year later, the same course arrives with different requirements. Reusing the old decision could award credit for a lab the student never took.</p>
 <a class="textlink" href="/why-change/">Why equivalencies need another look</a></div>
 <div class="archive-window"><img src="/assets/archive-detail.avif" loading="lazy" decoding="async" width="1080" height="608" alt="Layered course files with a brass index tab"><div class="edition-file">
 <div class="file-label">STAT 120 <span>Fictional syllabus record</span></div><div class="edition-numbers"><div><small>Fall 2024 · AQ24</small><b>12 <i>hours</i></b><span>Supervised computing lab</span><i class="tally full" aria-hidden="true"></i></div><div><small>Fall 2025 · AQ25</small><b>0 <i>hours</i></b><span>Replaced by independent work</span><i class="tally vacant" aria-hidden="true"></i></div></div>
 </div></div></div></section>'''
STAGES=[
 ('Read','Find the right editions','Extract the outcomes, teaching hours, prerequisites and practical work from dated course documents. Keep every finding linked to its edition.',
 'Source editions','Fall 2024 · AQ24','“Weekly supervised computing labs total 12 hours.”','Fall 2025 · AQ25','“Independent data exercises replace the supervised computing lab.”','Two editions of STAT 120, one prior decision.'),
 ('Compare','Check the receiving rule','Compare the revised course against each receiving option. For STA 210, the model checks whether supervised work still meets the 12-hour requirement.',
 'Requirement comparison','STA 210 · RU-LAB §2','At least 12 supervised laboratory hours required.','STAT 120 · AQ25 §3','0 supervised laboratory hours scheduled.','Suggested finding · mandatory lab no longer documented as satisfied.'),
 ('Cite','Show the passage behind the finding','Open the newer syllabus beside the receiving rule. The evaluator sees the words that support the suggestion and can question the interpretation.',
 'Evidence behind the suggestion','AQ25 · p. 2 §3','“No supervised laboratory hours are scheduled.”','RU-LAB · p. 1 §2','“A supervised computing laboratory of at least 12 hours is required.”','An explicit change. A missing appendix would instead stay unresolved.'),
 ('Route','Leave the judgment with faculty','The evaluator routes the cited change to the statistics faculty reviewer. Faculty record a rationale and the effective term. The registrar applies institutional policy.',
 'Faculty referral','Question for statistics faculty','Does the Fall 2024 approval still apply to the revised Fall 2025 edition?','Separate registrar question','STA 205 may match the topics. Four quarter credits convert to 2⅔ semester credits under the sample policy.','Awaiting human review · no automatic award.')]
def ai_chapter():
 controls=[];panels=[]
 for i,(verb,title,detail,label,ref1,text1,ref2,text2,conclusion) in enumerate(STAGES):
  controls.append(f'<button type="button" class="step-select" data-step="{i}" aria-controls="evidence-{i}" aria-pressed="{str(i==0).lower()}"><span>{i+1:02d}</span>{verb}</button>')
  bars=''.join('<b></b>' for n in range(12))
  sketch=[f'<div class="doc-pair"><b>AQ24</b><i></i><b>AQ25</b></div>',f'<div class="hour-bars"><span>Required</span><div>{bars}</div><span>Revised</span><div class="empty-bars">{bars}</div></div>','<div class="citation-mark">§3 <i></i> §2</div>','<div class="doc-pair"><b>Evaluator</b><i></i><b>Faculty</b></div>'][i]
  panels.append(f'<article id="evidence-{i}" class="evidence-panel" aria-labelledby="ai-title-{i}"><div class="panel-copy"><small>{verb} · {i+1} of 4</small><h3 id="ai-title-{i}">{title}</h3><p>{detail}</p>{sketch}</div><div class="evidence-paper"><header><span>{label}</span><small>CE-017</small></header><div><small>{ref1}</small><p>{text1}</p></div><div><small>{ref2}</small><p>{text2}</p></div><footer>{conclusion}</footer></div></article>')
 return '<section id="how-ai-helps" class="ai-lab"><div class="wrap"><div class="lab-heading"><div><span class="eyebrow gold-rule">How AI helps</span><h2>From two syllabi<br><i>to one cited question.</i></h2></div><p>Explore the proposed workflow through a fictional statistics case. Follow the evidence from source document to faculty referral.</p></div><div class="step-controls" aria-label="Evidence walkthrough steps">' + ''.join(controls)+'</div>'+''.join(panels)+'<div class="lab-end"><small>DEMO · SIMULATED DATA</small><a href="/demo/cases/CE-017/">Open the case workbench</a></div></div></section>'
