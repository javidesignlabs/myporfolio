# -*- coding: utf-8 -*-
import os, sys
sys.path.insert(0, os.path.dirname(__file__))

from data import AI_WORK, PROJECTS, CAREER, FEEDBACK, FEEDBACK_AUTHORS, PROCESS_STEPS, PROFILE, CLIENTS, PROOF, CAPABILITIES, HOME_FEATURED
from templates import mail_attrs, mail_text, page_shell, ARROW, PLUS

OUT = os.path.join(os.path.dirname(__file__), "..")

# Short year labels per project (real eras from the case studies)
YEARS = {
    "basf-customer-portal": "2025–now",
    "basf-design-system": "2025–now",
    "familyhub": "Ongoing",
    "vetlane": "2026",
    "velomend": "2026",
    "saas-supply-chain": "2022–23",
    "bolttech-design-system": "2021–23",
    "partner-portals": "2021–23",
    "saas-process-modeling": "2022–23",
    "payment-renewal": "2019",
    "landing-pages-dorna": "2016–21",
    "roku-tv-app": "2016–21",
    "email-marketing-dorna": "2016–21",
    "desigual-product-card": "2013–16",
    "desigual-store-locator": "2014",
}


def img_src(p, root):
    src = p["cover_img"]
    return src if src.startswith("http") else root + src


def write(path, content):
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)


def client_strip():
    spans = "".join(f"<span>{c}</span>" for c in CLIENTS)
    return f'''  <div class="client-strip" aria-hidden="true">
    <div class="client-track">{spans}{spans}</div>
  </div>'''


def work_span():
    """Earliest year across the published cases — keeps the label honest when the
    project list is curated."""
    import re as _re
    years = [int(m.group()) for slug in (p["slug"] for p in PROJECTS)
             for m in _re.finditer(r"(?:19|20)\d{2}", YEARS[slug])]
    return f"{min(years)} — today" if years else "today"

def work_rows(projects, root):
    rows = []
    for p in projects:
        rows.append(f'''<a class="work-row" href="{root}projects/{p["slug"]}.html" data-img="{img_src(p, root)}" data-reveal>
  <span class="work-thumb-inline"><img src="{img_src(p, root)}" alt="" loading="lazy"></span>
  <span class="year">{YEARS[p["slug"]]}</span>
  <span class="row-main">
    <h3>{p["title"]}</h3>
    <span class="outcome">{p["outcome"]}</span>
  </span>
  <span class="cat">{p["tag"]} · {p["company"]}</span>
  <span class="go">{ARROW}</span>
</a>''')
    return "\n".join(rows)


def feature_cards(projects, root):
    """Home only: the work has to be visible without hovering."""
    cards = []
    for p in projects:
        cards.append(f'''<a class="feature" href="{root}projects/{p["slug"]}.html" data-reveal>
  <span class="feature-media"><img src="{img_src(p, root)}" alt="" loading="lazy"></span>
  <span class="feature-meta"><span class="mono">{YEARS[p["slug"]]}</span><span class="mono">{p["tag"]} · {p["company"]}</span></span>
  <span class="feature-main">
    <span class="row-main">
      <h3>{p["title"]}</h3>
      <span class="outcome">{p["outcome"]}</span>
    </span>
    <span class="go">{ARROW}</span>
  </span>
</a>''')
    return "\n".join(cards)


# ----------------------------------------------------------------
# HOME
# ----------------------------------------------------------------
def ai_section(root):
    cards = []
    for i, w in enumerate(AI_WORK, 1):
        link = (f'<a class="ai-link" href="{root}{w["href"]}"><span>{w["cta"]}</span>{ARROW}</a>'
                if w["href"] else "")
        cards.append(f'''<article class="ai-card" data-reveal>
  <span class="mono ai-kicker"><b>{i:02d}</b> {w["kicker"]}</span>
  <h3>{w["title"]}</h3>
  <p>{w["body"]}</p>
  <dl class="ai-split">
    <div><dt class="mono">{w.get("ai_label", "AI did")}</dt><dd>{w["ai"]}</dd></div>
    <div><dt class="mono">{w.get("me_label", "I did")}</dt><dd>{w["me"]}</dd></div>
  </dl>
  {link}
</article>''')
    return f'''
  <section class="ai-sect">
    <div class="container">
      <div class="sect-head">
        <div>
          <span class="mono">AI in the loop</span>
          <h2 class="t-sect">Working with AI, <span class="outline">and for it</span></h2>
        </div>
        <p class="ai-lede" data-reveal>AI gets me to a first draft, a prototype or working code in a fraction of the time; deciding what is right is still my job. I also design products that use AI, by hand. Each case says which is which.</p>
      </div>
      <div class="ai-grid">
{chr(10).join(cards)}
      </div>
    </div>
  </section>
'''

def build_home():
    root = ""
    featured = PROJECTS[:HOME_FEATURED]

    proof_cells = "\n".join(f'''<a class="proof-cell" href="projects/{slug}.html" data-reveal>
  <div class="num">{n}<small>{unit}</small></div>
  <p class="what">{what}</p>
  <p class="how">{how}</p>
  <span class="mono src">{src} <i>Read the case →</i></span>
</a>''' for n, unit, what, src, how, slug in PROOF)

    caps_items = "\n".join(
        f'<li data-reveal><span class="mono">0{i+1}</span>{c}</li>'
        for i, c in enumerate(CAPABILITIES)
    )

    steps = "\n".join(f'''<div class="step" data-reveal>
  <span class="n">/{num}</span>
  <div>
    <h3>{name}</h3>
    <p>{text}</p>
  </div>
</div>''' for name, num, text in PROCESS_STEPS)

    def _who(i):
        a = FEEDBACK_AUTHORS[i] if i < len(FEEDBACK_AUTHORS) else None
        if a:
            return f'<span class="quote-who"><b>{a["name"]}</b><span class="mono">{a["role"]}</span></span>'
        return '<span class="mono">LinkedIn recommendation</span>'
    quotes = "\n".join(f'''<div class="quote-cell" data-reveal>
  <blockquote>{q}</blockquote>
  {_who(i)}
</div>''' for i, q in enumerate(FEEDBACK))

    body = f'''
  <section class="hero" style="padding-top:0;padding-bottom:0;">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="container hero-inner">
      <div class="hero-top">
        <div class="hero-meta">
          <span class="mono">Senior Product Designer · Design Systems · AI</span>
          <span class="mono">Las Palmas ↔ Madrid · Since 2011</span>
        </div>
        <div class="hero-card" data-glass data-glass-bezel="14" data-glass-scale="26">
          <img src="{root}{PROFILE['avatar_hero']}" alt="Javier de la Cruz" width="204" height="156">
          <div>
            <b>Javier de la Cruz</b>
            <small>Let's talk</small>
          </div>
        </div>
      </div>
      <h1 class="t-hero fit-bound">
        <span class="hero-line"><span class="fit" data-max="230">Design that</span></span>
        <span class="hero-line"><span class="fit" data-max="230"><span class="outline">ships</span> &amp;</span></span>
        <span class="hero-line"><span class="fit" data-max="230"><span class="accent">performs</span></span></span>
      </h1>
      <div class="hero-sub">
        <div class="hero-intro" data-reveal><p class="hero-hi">Hi, I'm Javi.</p>
        <p>I turn messy products into clear systems — and then I build them, from Figma to production code, with AI as my pair. A Senior Product Designer who sits closer to engineering than most, with 10+ years across SaaS, e-commerce and TV apps.</p></div>
        <a href="projects.html" class="btn" data-reveal><span>Explore the work</span>{ARROW}</a>
      </div>
    </div>
    {client_strip()}
  </section>

  <section class="proof">
    <div class="container">
      <div class="sect-head">
        <div>
          <span class="mono">Measured, not claimed</span>
          <h2 class="t-sect">Results with <span class="outline">receipts</span></h2>
        </div>
      </div>
      <div class="proof-grid">
{proof_cells}
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="sect-head">
        <div>
          <span class="mono">Selected work · {work_span()}</span>
          <h2 class="t-sect">Case <span class="outline">studies</span></h2>
        </div>
        <a href="projects.html" class="btn btn--ghost"><span>All projects</span>{ARROW}</a>
      </div>
      <div class="feature-grid">
{feature_cards(featured, root)}
      </div>
    </div>
  </section>

{ai_section(root)}
  <section class="caps">
    <div class="container caps-grid">
      <div class="caps-copy">
        <span class="mono" style="display:block;margin-bottom:18px;">What I do</span>
        <h2 class="t-sect" style="margin-bottom:26px;">Complex in, <span class="accent">clear</span> out</h2>
        <p data-reveal>I help teams build better digital products through scalable design systems, reusable component libraries and user-centered experiences.</p>
        <p data-reveal>My role combines UX design, design system strategy, stakeholder collaboration and design operations — ensuring consistency across products while accelerating delivery for both designers and developers.</p>
      </div>
      <ul class="caps-list">
{caps_items}
      </ul>
    </div>
  </section>

  <section>
    <div class="container process-wrap">
      <div class="process-side">
        <span class="mono">Method</span>
        <h2 class="t-sect">How I <span class="outline">work</span></h2>
        <p data-reveal>Six steps, one loop. Every project starts with the problem and ends with measured results — then iterates.</p>
      </div>
      <div>
{steps}
      </div>
    </div>
  </section>

  <section class="team-way">
    <div class="container">
      <div class="sect-head">
        <div>
          <span class="mono">Working together</span>
          <h2 class="t-sect">Good vibes, <span class="outline">clear talk</span></h2>
        </div>
      </div>
      <div class="way-grid">
        <div class="way-cell" data-reveal><span class="mono">01</span><h3>Talk a lot</h3><p>I'd rather over-communicate than surprise anyone. I share work early, say what I'm unsure about, and write decisions down so nobody has to guess.</p></div>
        <div class="way-cell" data-reveal><span class="mono">02</span><h3>Understand first</h3><p>Before I design, I want to understand what engineering, product and the people using it are up against. That's usually where the real problem is.</p></div>
        <div class="way-cell" data-reveal><span class="mono">03</span><h3>Good vibes, always helping</h3><p>A team that enjoys working together does better work. If someone's stuck, I help — whatever the role, whatever the task.</p></div>
      </div>
    </div>
  </section>

  <section class="quotes">
    <div class="container">
      <div class="sect-head">
        <div>
          <span class="mono">People I've shipped with</span>
          <h2 class="t-sect">Team <span class="outline">feedback</span></h2>
        </div>
        <a href="{PROFILE['linkedin_recs']}" target="_blank" rel="noopener" class="btn btn--ghost"><span>Read them on LinkedIn</span>{ARROW}</a>
      </div>
      <div class="quote-rail">
{quotes}
      </div>
    </div>
  </section>
'''
    jsonld = person_jsonld()
    write("index.html", page_shell(
        "Javier de la Cruz — Senior Product Designer, Design Systems",
        "Javier de la Cruz, Senior Product Designer specialized in design systems. Designs and builds with AI, from Figma to production code. Las Palmas & Madrid.",
        root, body, active="index.html", bg_word="JAVI", path="", jsonld=jsonld
    ))


# ----------------------------------------------------------------
# PROJECTS LISTING
# ----------------------------------------------------------------
def build_projects():
    root = ""
    body = f'''
  <section class="page-hero">
    <div class="container">
      <span class="mono">Selected work · {len(PROJECTS)} case studies</span>
      <h1 class="t-giant">Every project, <span class="outline">documented</span></h1>
      <p class="lede" data-reveal>Context, problem, research, design and measured impact — the full story behind each build, from MotoGP to Bolttech.</p>
    </div>
  </section>
  <section style="padding-top:0;">
    <div class="container">
      <div class="work-list">
{work_rows(PROJECTS, root)}
      </div>
    </div>
  </section>
'''
    write("projects.html", page_shell(
        "Projects — Javier de la Cruz",
        f"{len(PROJECTS)} documented case studies: design systems, SaaS platforms, e-commerce and TV apps.",
        root, body, active="projects.html", bg_word="WORK", path="projects.html"
    ))


# ----------------------------------------------------------------
# ABOUT
# ----------------------------------------------------------------
def build_about():
    root = ""
    timeline = "\n".join(f'''<div class="tl-item" data-reveal>
  <div class="tl-row" role="button" tabindex="0">
    <span class="when">{when}</span>
    <span class="what">{what}</span>
    <span class="plus">{PLUS}</span>
  </div>
  <div class="tl-panel"><p>{desc}</p></div>
</div>''' for when, what, desc in CAREER)

    body = f'''
  <section class="page-hero" style="padding-bottom:0;">
    <div class="container">
      <span class="mono">About &amp; contact</span>
      <h1 class="t-giant">Hi, I'm <span class="accent">Javi</span></h1>
    </div>
  </section>

  <section>
    <div class="container about-grid">
      <div class="about-photo" data-reveal>
        <img src="{root}{PROFILE['avatar_about']}" alt="Javier de la Cruz" width="432" height="430">
        <div class="strip">
          <span class="mono">Javier de la Cruz</span>
          <span class="mono"><b>●</b> Available</span>
        </div>
      </div>
      <div class="about-copy">
        <p data-reveal>I'm a <b>Senior Product Designer specialized in Design Systems</b>, helping organizations create scalable digital experiences by connecting <b>Product, Design and Engineering</b>.</p>
        <p data-reveal>With 10+ years across web, mobile and SaaS platforms, my work combines UX design, design system strategy, stakeholder collaboration and design operations — ensuring consistency across products while accelerating delivery for designers and developers alike.</p>
        <p data-reveal>I use AI the way I use any good tool: to get to a first draft, a working prototype or real code much faster — and then I do the part that still needs a designer, which is deciding what is right. This site, FamilyHub and my own automations are built that way.</p>
        <p data-reveal>Based between <b>Las Palmas de Gran Canaria and Madrid</b>, currently at <b>BASF Digital Solutions</b>.</p>
        <div class="about-ctas" data-reveal>
          <a href="{PROFILE['cal']}" target="_blank" rel="noopener" class="btn"><span>Let's talk</span>{ARROW}</a>
          <a href="{PROFILE['resume']}" target="_blank" rel="noopener" class="btn btn--ghost"><span>Download resume</span>{ARROW}</a>
          <a href="#" class="btn btn--ghost js-mail" {mail_attrs()} data-show-inner><span>{PROFILE["mail_user"]} at {PROFILE["mail_domain"]}</span>{ARROW}</a>
        </div>
      </div>
    </div>
  </section>

  <section style="padding-top:0;">
    <div class="container">
      <div class="sect-head">
        <div>
          <span class="mono">2006 — today</span>
          <h2 class="t-sect">My <span class="outline">career</span></h2>
        </div>
        <p class="provenance" data-reveal>Where a figure below has a case study, that case
          explains how it was measured — <a href="projects.html">see the work</a>. The rest come
          from internal reporting at the time and I can walk you through any of them.</p>
      </div>
      <div class="timeline">
{timeline}
      </div>
    </div>
  </section>
'''
    write("about.html", page_shell(
        "About — Javier de la Cruz",
        "Senior Product Designer specialized in Design Systems, designing and building with AI. 10+ years across SaaS, e-commerce and component libraries. Based between Las Palmas and Madrid.",
        root, body, active="about.html", bg_word="JAVI", path="about.html", jsonld=person_jsonld()
    ))


# ----------------------------------------------------------------
# 404
# ----------------------------------------------------------------
def build_404():
    body = f'''
  <section class="err">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="container">
      <span class="mono">Error 404</span>
      <h1 class="t-hero">Off the <span class="outline">grid</span></h1>
      <p>This page is outside my design grid. Let's get you back on track.</p>
      <a href="index.html" class="btn"><span>Back to homepage</span>{ARROW}</a>
    </div>
  </section>
'''
    write("404.html", page_shell(
        "Page not found — Javier de la Cruz", "Page not found.",
        "", body, bg_word="404"
    ))


# ----------------------------------------------------------------
# PROJECT DETAIL
# ----------------------------------------------------------------
def build_project(p, next_p):
    root = "../"
    problem_li = "\n".join(f"<li>{li}</li>" for li in p["problem"])
    resp_li = "\n".join(f"<li>{li}</li>" for li in p["responsibilities"])
    research = "\n".join(f"<p><b>{t}.</b> {d}</p>" for t, d in p["research"])
    design = "\n".join(f"<p><b>{t}.</b> {d}</p>" for t, d in p["design_blocks"])
    impact = "\n".join(f'<div class="impact-cell" data-reveal><b>{t}</b><p>{d}</p></div>' for t, d in p["impact"])
    qual = ""
    if p["qualitative"]:
        qli = "\n".join(f"<li>{li}</li>" for li in p["qualitative"])
        qual = f'<div class="pblock" data-reveal><span class="mono">Qualitative impact</span><ul>{qli}</ul></div>'
    learn_li = "\n".join(f"<li>{li}</li>" for li in p["learnings"])
    intro = "\n".join(f"<p>{t}</p>" for t in p["intro"])

    gallery = ""
    lead_shot = ""
    if p.get("gallery"):
        gdir = p.get("gallery_dir", p["slug"])
        ext = p.get("gallery_ext", "webp")
        wide = p.get("gallery_wide", ext != "webp")
        dims = '' if wide else ' width="510" height="963"'
        shots = "\n".join(
            f'<figure class="shot" data-reveal><img src="{root}assets/img/{gdir}/{k}.{ext}" alt="{cap.split(" — ")[0]}" loading="lazy"{dims}><figcaption>{cap}</figcaption></figure>'
            for k, cap in p["gallery"])
        label = "Artifacts" if wide else "Screens"
        cls = "shot-grid wide" if wide else "shot-grid"
        gallery = f'<div class="pblock"><span class="mono">{label}</span><div class="{cls}">{shots}</div></div>'
        # Diagram cases: pull the first artifact up beside the problem it answers,
        # so the page is not a thousand words before the first picture.
        if wide and len(p["gallery"]) > 1:
            k, cap = p["gallery"][0]
            lead_shot = (f'<div class="pblock"><div class="shot-grid wide"><figure class="shot" data-reveal>'
                         f'<img src="{root}assets/img/{gdir}/{k}.{ext}" alt="{cap.split(" — ")[0]}" loading="lazy">'
                         f'<figcaption>{cap}</figcaption></figure></div></div>')
            rest = "\n".join(
                f'<figure class="shot" data-reveal><img src="{root}assets/img/{gdir}/{k}.{ext}" alt="{cap.split(" — ")[0]}" loading="lazy"><figcaption>{cap}</figcaption></figure>'
                for k, cap in p["gallery"][1:])
            gallery = f'<div class="pblock"><span class="mono">{label}</span><div class="{cls}">{rest}</div></div>'

    # Concept cases can carry a second, phone-sized gallery and a live prototype.
    if p.get("app_gallery"):
        gdir = p.get("gallery_dir", p["slug"])
        app_shots = "\n".join(
            f'<figure class="shot" data-reveal><img src="{root}assets/img/{gdir}/{k}.webp" alt="{cap.split(" — ")[0]}" loading="lazy" width="390" height="844"><figcaption>{cap}</figcaption></figure>'
            for k, cap in p["app_gallery"])
        gallery += f'<div class="pblock"><span class="mono">The clinic app</span><div class="shot-grid app">{app_shots}</div></div>'
    # Older cases can carry a 2026 revisit: the same problem redesigned today,
    # always shown after the original and labelled as a revisit, never as what shipped.
    if p.get("revisit"):
        rv = p["revisit"]; gdir = p.get("gallery_dir", p["slug"])
        def _shot(k, cap, phone):
            dims = ' width="390" height="844"' if phone else ''
            return f'<figure class="shot" data-reveal><img src="{root}assets/img/{gdir}/{k}.webp" alt="{cap.split(" — ")[0]}" loading="lazy"{dims}><figcaption>{cap}</figcaption></figure>'
        phones = [x for x in rv["images"] if x[2] == "phone"]; wides = [x for x in rv["images"] if x[2] != "phone"]
        inner = ""
        if wides: inner += '<div class="shot-grid wide">' + "".join(_shot(k, c, False) for k, c, _ in wides) + '</div>'
        if phones: inner += '<div class="shot-grid app">' + "".join(_shot(k, c, True) for k, c, _ in phones) + '</div>'
        notes = "".join(f"<li>{n}</li>" for n in rv.get("changes", []))
        gallery += (f'<div class="pblock revisit"><span class="mono">Revisited in 2026</span>'
                    f'<h2 class="t-sect">How I’d design it <span class="outline">today</span></h2>'
                    f'<p>{rv["intro"]}</p>' + (f'<ul class="revisit-list">{notes}</ul>' if notes else '') +
                    (f'<a href="{root}{p["prototype"]}" class="btn revisit-btn"><span>Try the 2026 prototype</span>{ARROW}</a>' if p.get("prototype") else '') +
                    f'<div class="revisit-shots">{inner}</div>'
                    f'<p class="revisit-note">{rv.get("note", "A personal revisit, not what shipped. Built on the original flows; no new research.")}</p></div>')
    proto_cta = ""
    if p.get("prototype") and p.get("prototype_note"):
        proto_cta = (f'<div class="pblock proto-cta" data-reveal><span class="mono">Try it</span>'
                     f'<p>{p["prototype_note"]}</p>'
                     f'<a href="{root}{p["prototype"]}" class="btn"><span>Open the working prototype</span>{ARROW}</a></div>')

    # Phone-screen cases can play their screens as a reel (real UI only).
    reel = ""
    if p.get("reel") and p.get("gallery"):
        gdir = p.get("gallery_dir", p["slug"])
        frames = "\n".join(
            f'<img src="{root}assets/img/{gdir}/{k}.webp" alt="{cap.split(" — ")[0]}" data-cap="{cap}" width="510" height="963"{"" if i else " class=\"on\""} loading="{"eager" if i == 0 else "lazy"}">'
            for i, (k, cap) in enumerate(p["gallery"]))
        dots = "".join(f'<button type="button" aria-label="Screen {i+1}"{" class=\"on\"" if i == 0 else ""}></button>' for i in range(len(p["gallery"])))
        reel = f'''<div class="reel" data-reel data-reveal>
        <div class="reel-phone">{frames}</div>
        <div class="reel-side">
          <span class="mono">The product, screen by screen</span>
          <p class="reel-cap" aria-live="polite">{p["gallery"][0][1]}</p>
          <div class="reel-dots">{dots}</div>
          <button type="button" class="reel-toggle mono" aria-pressed="false">Pause</button>
        </div>
      </div>'''

    glance_out = "".join(f"<li>{t}</li>" for t, _ in p["impact"][:3])
    glance = f'''<div class="glance" data-reveal>
        <div><span class="mono">The goal</span><p>{p["objective"]}</p></div>
        <div><span class="mono">My part</span><p>{p["role"]}</p></div>
        <div><span class="mono">What came out</span><ul>{glance_out}</ul></div>
      </div>'''

    authorship = ""
    if p.get("authorship"):
        authorship = (f'<div class="pblock authorship" data-reveal>'
                      f'<span class="mono">What was mine</span><p>{p["authorship"]}</p></div>')

    nda = ""
    if p.get("nda"):
        nda = f'<div class="pblock nda-note" data-reveal><span class="mono">On confidentiality</span><p>{p["nda"]}</p></div>'

    website_btn = ""
    if p["website"]:
        website_btn = f'<a href="{p["website"]}" target="_blank" rel="noopener" class="btn"><span>Visit website</span>{ARROW}</a>'
    if p.get("prototype"):
        website_btn += f'<a href="{root}{p["prototype"]}" class="btn"><span>{"Open the 2026 prototype" if p.get("revisit") else "Open prototype"}</span>{ARROW}</a>'

    body = f'''
  <section class="page-hero" style="padding-bottom:0;">
    <div class="container">
      <span class="mono">{YEARS[p["slug"]]} · {p["tag"]} · {p["company"]}</span>
      <h1 class="t-giant">{p["title"]}</h1>
      <p class="lede" data-reveal>{p["subtitle"]}</p>
      <div class="proj-cover" data-reveal>
        <img src="{img_src(p, root)}" alt="{p["title"]}">
      </div>
      {glance}
      {reel}
    </div>
  </section>

  <section>
    <div class="container proj-body">
      <aside class="proj-rail">
        <div class="rail-field"><span class="mono">My role</span><span>{p["role"]}</span></div>
        <div class="rail-field"><span class="mono">Category</span><span>{p["category"]}</span></div>
        <div class="rail-field"><span class="mono">Company</span><span>{p["company"]}</span></div>
        <div class="rail-field"><span class="mono">Timeline</span><span>{YEARS[p["slug"]]}</span></div>
        {website_btn}
      </aside>
      <div class="proj-content">
        <div class="pblock" data-reveal>
          <span class="mono">Overview</span>
          {intro}
        </div>
        {authorship}
        {nda}
        {proto_cta}
        <div class="pblock" data-reveal>
          <span class="mono">Context</span>
          <p>{p["context"]}</p>
        </div>
        <div class="pblock" data-reveal>
          <span class="mono">Problem</span>
          <ul>{problem_li}</ul>
        </div>
        <div class="pblock" data-reveal>
          <span class="mono">Objective</span>
          <p>{p["objective"]}</p>
        </div>
        {lead_shot}
        <div class="pblock" data-reveal>
          <span class="mono">Responsibilities</span>
          <ul>{resp_li}</ul>
        </div>
        <div class="pblock" data-reveal>
          <span class="mono">Research</span>
          {research}
        </div>
        <div class="pblock" data-reveal>
          <span class="mono">Design &amp; implementation</span>
          {design}
        </div>
        {gallery}
        <div class="pblock" data-reveal>
          <span class="mono">Impact</span>
          <div class="impact-grid">
{impact}
          </div>
        </div>
        {qual}
        <div class="pblock" data-reveal>
          <span class="mono">Key learnings</span>
          <ul>{learn_li}</ul>
        </div>
      </div>
    </div>
  </section>

  <section class="next-proj" style="padding-bottom:0;">
    <div class="container">
      <a href="{root}projects/{next_p["slug"]}.html">
        <span class="mono">Next case study →</span>
        <h2 class="t-sect">{next_p["title"]}</h2>
      </a>
    </div>
  </section>
'''
    write(f'projects/{p["slug"]}.html', page_shell(
        f'{p.get("seo_title", p["title"])} — Javier de la Cruz',
        p.get("seo_desc", p["subtitle"]),
        root, body, bg_word="CASE", path=f'projects/{p["slug"]}.html', jsonld=project_jsonld(p),
        og_image=p["slug"]
    ))




def build_system():
    from system_page import system_body
    write("system.html", page_shell(
        "The design system behind this site — Javier de la Cruz",
        "Colour, type and motion tokens, live components and the rules they enforce: the design system this portfolio is built on, in a dark and a light theme.",
        "", system_body(ARROW, work_rows), active="system.html", bg_word="SYSTEM", path="system.html"
    ))


# ----------------------------------------------------------------
# SEO: JSON-LD, sitemap, robots
# ----------------------------------------------------------------
import json as _json
from datetime import date as _date

def person_jsonld():
    base = PROFILE["base_url"].rstrip("/")
    data = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Javier de la Cruz",
        "alternateName": "Javi de la Cruz",
        "jobTitle": "Senior Product Designer",
        "url": base + "/",
        "image": base + "/" + PROFILE["avatar_about"],
        "sameAs": [PROFILE["linkedin"], PROFILE["x"]],
        "worksFor": {"@type": "Organization", "name": "BASF Digital Solutions"},
        "address": [
            {"@type": "PostalAddress", "addressLocality": "Las Palmas de Gran Canaria", "addressCountry": "ES"},
            {"@type": "PostalAddress", "addressLocality": "Madrid", "addressCountry": "ES"},
        ],
        "knowsAbout": ["Design Systems", "Component Libraries", "Design Tokens", "DesignOps", "Product Design", "UX/UI Design", "AI-assisted design", "Designing AI products", "Figma MCP", "Prototyping with AI", "SaaS", "Figma", "User Research"],
    }
    return '<script type="application/ld+json">' + _json.dumps(data, ensure_ascii=False) + "</script>"


def project_jsonld(p):
    base = PROFILE["base_url"].rstrip("/")
    data = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": p["title"],
        "description": p["subtitle"],
        "url": f'{base}/projects/{p["slug"]}.html',
        "image": img_src(p, base + "/"),
        "author": {"@type": "Person", "name": "Javier de la Cruz", "url": base + "/"},
        "about": p["category"],
    }
    return '<script type="application/ld+json">' + _json.dumps(data, ensure_ascii=False) + "</script>"


def build_seo_files():
    base = PROFILE["base_url"].rstrip("/")
    urls = ["", "projects.html", "about.html", "system.html", "privacy.html"] + [f'projects/{p["slug"]}.html' for p in PROJECTS]
    entries = "\n".join(
        f"  <url><loc>{base}/{u}</loc><lastmod>{_date.today().isoformat()}</lastmod></url>" for u in urls
    )
    sitemap = f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{entries}\n</urlset>\n'
    write("sitemap.xml", sitemap)
    # Search engines and AI *search* assistants may read the site (so recruiters can
    # still find it); crawlers that collect data to *train* AI models are refused.
    no_train = ["GPTBot", "ClaudeBot", "anthropic-ai", "Google-Extended", "Applebot-Extended",
                "CCBot", "Bytespider", "meta-externalagent", "Amazonbot", "cohere-ai", "Diffbot"]
    robots = ("".join(f"User-agent: {b}\nDisallow: /\n\n" for b in no_train)
              + f"User-agent: *\nAllow: /\n\nSitemap: {base}/sitemap.xml\n")
    write("robots.txt", robots)


def build_privacy():
    body = f'''
  <section class="page-hero" style="padding-bottom:0;">
    <div class="container">
      <span class="mono">Legal</span>
      <h1 class="t-giant">Privacy &amp; legal</h1>
      <p class="lede" data-reveal>The short version: this site doesn't track you.</p>
    </div>
  </section>
  <section>
    <div class="container proj-body">
      <aside class="proj-rail">
        <div class="rail-field"><span class="mono">Site owner</span><span>Javier de la Cruz</span></div>
        <div class="rail-field"><span class="mono">Contact</span>{mail_text()}</div>
        <div class="rail-field"><span class="mono">Location</span><span>Las Palmas / Madrid, Spain</span></div>
      </aside>
      <div class="proj-content">
        <div class="pblock">
          <span class="mono">Cookies &amp; analytics</span>
          <p>This site uses <b>Microsoft Clarity</b> to understand how visitors use it (heatmaps and anonymized session recordings) — but <b>only if you accept</b> in the consent banner. If you decline or ignore the banner, no analytics script is loaded and no cookies are set. Clarity masks typed text by default.</p>
          <p>Your choice is stored locally in your browser (not on any server). You can change it at any time: <a href="#" data-consent-reset style="color:var(--lime);text-decoration:underline;text-underline-offset:3px;">manage consent</a>.</p>
          <p>If you switch between the dark and light theme, that preference is also saved in your browser, and nowhere else.</p>
        </div>
        <div class="pblock">
          <span class="mono">What Clarity collects (with your consent)</span>
          <p>Page views, clicks, scrolls and mouse movement, device/browser type, and a cookie-based identifier to group your session. Data is processed by Microsoft under their <b>privacy terms</b>. It is used solely to improve this site's design — never for advertising.</p>
        </div>
        <div class="pblock">
          <span class="mono">Fonts</span>
          <p>All fonts are self-hosted on this site. No requests are made to Google Fonts or any other third-party font service, so your IP address is never shared with a font provider.</p>
        </div>
        <div class="pblock">
          <span class="mono">Third-party content</span>
          <p>Every image, font and script on this site is served from this domain, except Microsoft Clarity, which only loads if you accept it. Your browser doesn't contact any other content network to show this site.</p>
          <p>External links (LinkedIn, X, Cal.com, Dropbox, client websites) take you to third-party sites governed by their own privacy policies.</p>
        </div>
        <div class="pblock">
          <span class="mono">Hosting</span>
          <p>This site is hosted on GitHub Pages. GitHub may collect technical information such as IP addresses in its server logs for security purposes, as described in <b>GitHub's privacy statement</b>.</p>
        </div>
        <div class="pblock" id="copyright">
          <span class="mono">Copyright &amp; use of this content</span>
          <p>Unless stated otherwise, the text, case studies, diagrams, illustrations, concept designs, prototypes and code on this site are &copy; Javier de la Cruz. All rights reserved.</p>
          <p>You may link to any page and quote short extracts with credit and a link back. Anything else — copying or republishing images or case studies, presenting this work as your own, using it in your portfolio, or using it to train AI models — needs my written permission.</p>
          <p>Work I did for employers and clients is shown for portfolio purposes only. Those products, brand names and trademarks belong to their owners, and internal material has been redrawn or left out. Testimonials are quoted in their authors' own words. Fonts are used under their open-source licences.</p>
          <p>If you find this work used without permission, please tell me at {mail_text()}. I will ask for it to be removed and, if necessary, take legal action under Spanish intellectual property law (Real Decreto Legislativo 1/1996).</p>
        </div>
        <div class="pblock">
          <span class="mono">Contact</span>
          <p>If you email me or book a call, I will use your contact details only to reply to you. Questions about this policy: {mail_text()}.</p>
        </div>
      </div>
    </div>
  </section>
'''
    write("privacy.html", page_shell(
        "Privacy & legal — Javier de la Cruz",
        "What happens when you visit this site, and how its content may be used. Analytics load only with consent; fonts are self-hosted.",
        "", body, bg_word="LEGAL", path="privacy.html"
    ))


# ----------------------------------------------------------------
def build_redirects():
    """Retired cases keep a tiny redirect page so old links don't dead-end.
    They are deliberately noindex and absent from the sitemap."""
    from data import _RETIRED
    for slug in sorted(_RETIRED):
        write(f"projects/{slug}.html", f'''<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Moved — Javier de la Cruz</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="{PROFILE["base_url"].rstrip("/")}/projects.html">
<meta http-equiv="refresh" content="0; url=../projects.html">
</head>
<body style="background:#0B0B09;color:#EFEDE3;font-family:system-ui,sans-serif;padding:3rem">
<p>This case study has been retired. <a href="../projects.html" style="color:#C8FF4D">See the current work →</a></p>
</body>
</html>''')


def favicon():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0B0B09"/><circle cx="16" cy="16" r="6" fill="#C8FF4D"/></svg>'''
    write("assets/img/favicon.svg", svg)


if __name__ == "__main__":
    build_home()
    build_projects()
    build_about()
    build_404()
    build_system()
    for i, p in enumerate(PROJECTS):
        build_project(p, PROJECTS[(i + 1) % len(PROJECTS)])
    favicon()
    build_privacy()
    build_redirects()
    build_seo_files()
    print(f"Done — {len(PROJECTS) + 6} pages + sitemap.xml + robots.txt generated.")

    # Share cards are built separately (ogimages.py needs playwright). Warn loudly
    # if one is missing: a page whose og:image 404s falls back to whatever the
    # sharing platform guesses, which is how the Framer template screenshot got out.
    import os as _os
    og_dir = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))),
                           "assets", "img", "og")
    missing = [n for n in ["site"] + [p["slug"] for p in PROJECTS]
               if not _os.path.exists(_os.path.join(og_dir, n + ".png"))]
    if missing:
        print("  !! missing share cards: " + ", ".join(missing))
        print("     run: python3 ogimages.py")
