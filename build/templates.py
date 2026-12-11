# -*- coding: utf-8 -*-
"""Shared HTML fragment builders — v2 design."""

from data import NAV, PROFILE


# The address is never written out in the HTML: robots that scrape pages for
# "@" and "mailto:" find nothing. main.js joins the two halves on load.
def mail_attrs():
    u, d = PROFILE["mail_user"], PROFILE["mail_domain"]
    return f'data-u="{u}" data-d="{d}"'

def mail_text():
    u, d = PROFILE["mail_user"], PROFILE["mail_domain"]
    return f'<span class="js-mail" {mail_attrs()}>{u} at {d}</span>'


def asset_v(rel):
    """Short content hash for cache-busting. GitHub Pages caches CSS/JS for
    10 minutes; without this, a visitor right after a deploy gets new HTML with
    old styles and scripts."""
    import hashlib, os
    p = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", rel)
    with open(p, "rb") as f:
        return hashlib.sha1(f.read()).hexdigest()[:8]

ARROW = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12 12 2M12 2H4M12 2v8"/></svg>'
PLUS = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 2v10M2 7h10"/></svg>'


def header(root="", active=""):
    nav_links = "\n".join(
        f'        <a href="{root}{href}">{label}</a>'
        for label, href in NAV
    )
    mobile_links = "\n".join(
        f'      <a href="{root}{href}"><span>{label}</span><span class="mono">0{i+1}</span></a>'
        for i, (label, href) in enumerate(NAV)
    )
    return f'''  <header class="site-header">
    <div class="container" data-glass data-glass-bezel="16" data-glass-scale="30">
      <a href="{root}index.html" class="brand"><i></i>Javier de la Cruz</a>
      <nav class="main-nav" aria-label="Primary">
{nav_links}
      </nav>
      <div class="header-actions">
        <button type="button" class="theme-toggle" data-theme-toggle data-glass data-glass-bezel="12" data-glass-scale="22" data-glass-split aria-label="Switch between dark and light theme"><i></i></button>
        <a href="{PROFILE['cal']}" target="_blank" rel="noopener" class="btn"><span>Let's talk</span>{ARROW}</a>
      </div>
      <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false"><span></span></button>
    </div>
  </header>
  <nav class="mobile-nav" aria-label="Mobile">
      <a href="{root}index.html"><span>Home</span><span class="mono">00</span></a>
{mobile_links}
      <a href="{PROFILE['cal']}" target="_blank" rel="noopener"><span>Let's talk</span><span class="mono">↗</span></a>
      <a href="{root}about.html" class="js-mail" {mail_attrs()}><span>Say hello</span><span class="mono">→</span></a>
  </nav>
  <a class="fab-call" data-glass data-glass-bezel="14" data-glass-scale="26" href="{PROFILE['cal']}" target="_blank" rel="noopener">Let's talk {ARROW}</a>'''


def footer(root="", bg_word="JAVI"):
    return f'''  <footer class="site-footer">
    <span class="big-bg-word" aria-hidden="true">{bg_word}</span>
    <div class="container footer-cta fit-bound">
      <span class="mono">Always connected — Las Palmas ↔ Madrid</span>
      <h2 class="t-hero"><a href="{root}about.html" class="js-mail" {mail_attrs()}><span class="fit" data-max="200">Let's work</span><br><span class="fit outline" data-max="200">together</span></a></h2>
      <a class="footer-email js-mail" href="{root}about.html" {mail_attrs()} data-show>{PROFILE["mail_user"]} at {PROFILE["mail_domain"]}</a>
    </div>
    <div class="container footer-meta">
      <div class="footer-person">
        <img src="{root}{PROFILE['avatar_footer']}" alt="Javier de la Cruz" width="132" height="162" loading="lazy">
        <div>
          <b>Javier de la C.</b>
          <small>Senior Product Designer</small>
        </div>
      </div>
      <div class="footer-links">
        <a href="{PROFILE['linkedin']}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="{PROFILE['x']}" target="_blank" rel="noopener">X</a>
        <a href="{PROFILE['cal']}" target="_blank" rel="noopener">Let's talk</a>
        <a href="{PROFILE['resume']}" target="_blank" rel="noopener">Resume</a>
      </div>
      <a href="#top" class="to-top">Back to top ↑</a>
    </div>
    <div class="container footer-meta" style="border-top:none;padding-top:0;">
      <span class="mono">© <span id="year"></span> Javier de la Cruz · All rights reserved</span>
      <a class="mono" href="{root}privacy.html" style="color:var(--smoke);">Privacy &amp; legal</a>
    </div>
  </footer>'''


def consent_banner(root=""):
    if not PROFILE.get("clarity_id"):
        return ""
    return f'''  <div class="consent" id="consent" data-glass data-glass-bezel="20" data-glass-scale="30" role="dialog" aria-label="Cookie consent" hidden>
    <p>I use <b>Microsoft Clarity</b> (heatmaps &amp; session recordings) to understand how this site is used. It sets cookies only if you accept. <a href="{root}privacy.html">Privacy</a></p>
    <div class="consent-actions">
      <button class="btn" data-consent="granted"><span>Accept</span></button>
      <button class="btn btn--ghost" data-consent="denied"><span>Decline</span></button>
    </div>
  </div>'''


def page_shell(title, description, root, body, active="", bg_word="JAVI", path="", jsonld="",
               og_image="site"):
    # og_image is the basename of a card in assets/img/og/ (built by ogimages.py).
    # It must be an absolute URL and must live on this domain — never point it at a
    # CDN you don't control: the old Framer asset turned out to be a template
    # screenshot and every shared link showed someone else's portfolio.
    base = PROFILE["base_url"].rstrip("/")
    canonical = f"{base}/{path}" if path else f"{base}/"
    og_url = f"{base}/assets/img/og/{og_image}.png"
    clarity_meta = f'<meta name="clarity-id" content="{PROFILE["clarity_id"]}">' if PROFILE.get("clarity_id") else ""
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="canonical" href="{canonical}">
{clarity_meta}
<meta name="robots" content="index, follow">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://www.clarity.ms https://scripts.clarity.ms; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https://*.clarity.ms; connect-src 'self' https://*.clarity.ms; base-uri 'self'; form-action 'none'; object-src 'none'">
<link rel="icon" href="{root}assets/img/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:type" content="website">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{og_url}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{title}">
<meta property="og:site_name" content="Javier de la Cruz">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{og_url}">
<link rel="preload" href="{root}assets/fonts/syne-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{root}assets/fonts/instrument-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{root}assets/css/style.css?v={asset_v('css/style.css')}">
<script src="{root}assets/js/theme.js?v={asset_v('js/theme.js')}"></script>
{jsonld}
</head>
<body id="top">
{header(root, active)}
<main>
{body}
</main>
{footer(root, bg_word)}
{consent_banner(root)}
<script src="{root}assets/js/main.js?v={asset_v('js/main.js')}"></script>
<script src="{root}assets/js/glass.js?v={asset_v('js/glass.js')}"></script>
</body>
</html>'''
