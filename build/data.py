# -*- coding: utf-8 -*-
"""Content data for all 10 case studies, the projects grid, and shared copy.

Images and external links are hotlinked from the real, currently-live
javidesignlabs.com (Framer) CDN — these are Javi's own published assets.
"""

PROFILE = {
    # The site's one public address. Canonicals, sitemap, robots, JSON-LD and the
    # og:image URLs all come from here. The CNAME file at the repo root must match.
    "base_url": "https://javierdelacruz.com",
    # Microsoft Clarity: paste your project ID from clarity.microsoft.com (Settings → Overview).
    # Leave empty ("") to disable analytics entirely (no banner will be shown).
    "clarity_id": "xja19yd80b",
    "avatar_hero": "assets/img/profile/hero.webp",
    "avatar_about": "assets/img/profile/about.webp",
    "avatar_footer": "assets/img/profile/footer.webp",
    "linkedin": "https://www.linkedin.com/in/jdelacruztel/?locale=en_US",
    "linkedin_recs": "https://www.linkedin.com/in/jdelacruztel/details/recommendations/",
    "x": "https://x.com/bynneh",
    "cal": "https://cal.com/jdlct81",
    "resume": "https://www.dropbox.com/scl/fi/cnsw0qy0hy00ilttjgrl9/Resume_2025.pdf?rlkey=vtqt9nx7dcgjkg0xly9ipgd5j&st=5209p04e&dl=0",
    # A forwarding address on the site's own domain (it forwards to Javi's personal
    # inbox). Never publish the personal address itself here.
    # Contact address, kept in two halves so it never appears whole in the repo
    # or the built HTML (main.js joins them in the browser). Forwarded by Namecheap.
    "mail_user": "hello",
    "mail_domain": "javierdelacruz.com",
}

NAV = [
    ("Projects", "projects.html"),
    ("System", "system.html"),
    ("About & Contact", "about.html"),
]

CLIENTS = ["MotoGP", "Bolttech", "BASF", "Desigual", "Inari.io", "Bershka", "WorldSBK", "Gluecharm"]

# Real, sourced metrics pulled from the case studies / career history.
# Each figure must match its case study exactly — the "how it was measured"
# line is what makes "measured, not claimed" true.
PROOF = [
    ("40", "%", "more operational efficiency in the Bolttech supply-chain SaaS",
     "Bolttech · 2022–23", "Measured against the manual Excel process it replaced.",
     "saas-supply-chain"),
    ("23", "%", "conversion lift after redesigning Desigual's product card",
     "Desigual · 2013–16", "A/B tested against the previous product card.",
     "desigual-product-card"),
    ("17", "%", "retention increase on MotoGP VideoPass renewals",
     "Dorna Sports · 2019", "Renewal rate before vs. after the redesign.",
     "payment-renewal"),
    ("15", "%", "faster access times across Bolttech partner portals",
     "Bolttech · 2021–23", "Time-to-task from portal analytics, pre/post launch.",
     "partner-portals"),
]

CAPABILITIES = [
    "Design systems & tokens",
    "Designing & building with AI",
    "Component libraries & docs",
    "UX standards & guidelines",
    "Product & UX/UI design",
    "Design-to-dev workflows",
    "Cross-team adoption & DesignOps",
]

# "AI in the loop" on the home page. Each item is something Javi actually does,
# with its evidence. Keep the split honest: what the AI produced, what he decided.
# Not every item was made WITH AI: Gluecharm was designed by hand and only uses AI
# inside the product, so it carries its own labels. Never present it as AI-made.
AI_WORK = [
    {
        "kicker": "Building",
        "title": "This site",
        "body": "Designed by me, built with Claude as my pair: the content generator, the design system, the liquid glass and the checks that render every page at four widths and in both themes before anything ships.",
        "ai": "Code, refactors and the automated checks",
        "me": "Positioning, structure, every design call and what to cut",
        "href": "system.html", "cta": "See its design system",
    },
    {
        "kicker": "Design to code",
        "title": "FamilyHub",
        "body": "Figma Make for the first visual direction, Figma MCP to pull the design system straight into code, and AI-generated weekly menus inside the product itself.",
        "ai": "First layouts, a palette to react to, token-to-code plumbing",
        "me": "What the product is, its architecture and what stayed",
        "href": "projects/familyhub.html", "cta": "Read the case",
    },
    {
        # Designed entirely by hand: AI is inside the product, not in how it was made.
        "kicker": "Designing for AI",
        "title": "Gluecharm",
        "body": "Designed by hand, start to finish: a tool that uses AI to turn a product idea into technical specifications. The AI was good at structure and bad at judgement, so the interface made editing its output as easy as generating it.",
        "ai_label": "The AI in the product", "ai": "A consistent skeleton in seconds",
        "me_label": "My design", "me": "Making that output reviewable, editable and worth trusting",
        "href": "projects/saas-process-modeling.html", "cta": "Read the case",
    },
    {
        "kicker": "Automation",
        "title": "My own AI stack",
        "body": "A self-hosted AI on my own NAS, orchestrated with n8n, running workflows that take repetitive manual tasks off my plate from start to finish.",
        "ai": "The repetitive steps, every day",
        "me": "Which tasks deserve automating, and the workflows themselves",
        "href": None, "cta": None,
    },
]

PROJECTS = [
    {
        "slug": "basf-design-system",
        "seo_title": 'Consolidating Legacy Design Systems',
        "seo_desc": 'How several legacy design systems became one token-based library, connecting product, design and engineering on a global agricultural platform.',
        "cover_img": "assets/img/basf-design-system/cover.svg",
        "tag": "Design system",
        "title": "Consolidating Legacy Design Systems into One Token-Based Library",
        "subtitle": "Connecting Product, Design and Engineering across a global agricultural platform",
        "role": "Senior Product Designer — I own the design system",
        "authorship": "I define the token architecture, build and document the library, and run the component QA. The products themselves are designed by teams across regions — my job is the system they all build on, and reviewing what ships against it.",
        "category": "Design system · Enterprise",
        "company": "BASF Digital Solutions",
        "website": None,
        "illustration": "design-system",
        "outcome": "One token-based library replacing several legacy systems",
        "nda": "Described at a structural level: diagrams are my own redrawings and no production interface, client data or internal tooling appears. Happy to walk through the real work in a call.",
        "intro": [
            "I lead the design system work at BASF Digital Solutions, consolidating several legacy systems into a single token-based library used across the company's digital products.",
            "The job is less about drawing components and more about making one set of decisions hold across teams, markets and codebases — and keeping design and engineering pointed at the same source.",
        ],
        "context": "Different products had grown their own design languages over the years: their own buttons, their own spacing logic, their own idea of what \"error red\" meant. Teams in different regions shipped interfaces recognisable as the same company only by the logo, and every new feature began by rebuilding something that already existed elsewhere.",
        "problem": [
            "Several parallel design systems, none of them complete, all of them diverging.",
            "No shared vocabulary between designers and developers — handoff was a conversation, repeated per feature.",
            "Documentation lived in tools engineers did not open, so it was always slightly out of date.",
            "No way to know what was actually in production versus what the library said should be.",
        ],
        "objective": "Build one token-based design system that teams adopt because it is faster than not adopting it — and keep it honest by generating its documentation from the design files themselves.",
        "responsibilities": [
            "Define the token architecture and the naming that holds it together.",
            "Build and document the component library, with accessibility specified rather than assumed.",
            "Run the inventory and QA that tells us what is really shipping.",
            "Work with product owners and developers to turn requirements into components the system already has.",
        ],
        "research": [
            ("Component inventory of the live product", "Rather than guess at the gap between library and reality, I wrote a crawler that walks the live site, screenshots every component it finds and files one markdown page per component. It produced 40 component pages — and a clear list of what had drifted, what was duplicated, and what had been built one-off."),
            ("Working sessions with engineering", "I sat with the developers consuming the library to find where the handoff actually broke. The answer was rarely the visual spec; it was missing states, undefined edge cases and props that did not map to anything in Figma."),
            ("Density feedback from real users", "Users told us the interface felt oversized on dense data screens. That fed a layout-density initiative — prototyped in HTML so stakeholders could feel the difference rather than judge it from a static frame."),
        ],
        "design_blocks": [
            ("Three-tier tokens — the decision that paid for itself at the first rebrand", "Tokens are split into primitives (the raw palette and scale), semantic names that carry meaning rather than appearance — text, surface, stroke, icon and form roles — and component-level bindings on top. Components never reference a raw value. It is more structure up front, and it stopped being theoretical the first time a brand refresh had to roll across the whole portal: that became a remapping job instead of a hunt through component files."),
            ("Spacing scoped by where it applies", "The spacing scale is not one global ramp. It is split by context — space inside a component, space between blocks, space across a page — so a designer choosing spacing is choosing the <i>kind</i> of gap, not guessing a number. It is the single change that most reduced the \"why is this 12 and that 16\" conversation in reviews."),
            ("One interaction pattern instead of four", "Several areas of the portal needed the same move: open a detail layer over a list without losing your place. The tempting route was to solve it locally in each area. I explored it once as a shared pattern and tested it against all of them, because four bespoke solutions would have been four things to maintain and four things for a user to learn."),
            ("Documentation generated, not written", "Handoff specs are generated from the design file and published to the engineering wiki, beside the tickets. Writing them by hand guarantees drift: the doc is accurate the day you write it and wrong a month later. I documented 14 components this way, each with the same five sections — anatomy, states, props, tokens, accessibility — so the shape is learned once and skimmed thereafter."),
            ("Decisions recorded next to the work", "Each area of the portal carries its own notes alongside the designs: what was decided, what was rejected and why. Six months later the question is never \"what does this look like\" — it is \"why is it like this\", and that answer is the one that normally walks out of the door with whoever made it."),
            ("Adoption treated as a design problem", "A system nobody uses is a hobby. I ran the component QA myself — checking the built Angular components against the Figma source for visual fidelity, behaviour, accessibility and API — and fixed token bindings where they had come loose. Reviewing the implementation is what keeps the library trustworthy enough to be worth adopting."),
        ],
        "impact": [
            ("One library across the whole portal", "A single token-based system now backs the catalogue, ordering, financial, service and account areas, replacing the parallel legacy systems."),
            ("40 components inventoried, 14 fully documented", "The inventory is automated, so the gap between library and production is a report rather than an argument."),
            ("Faster, quieter handoff", "Specs arrive with the ticket instead of being negotiated per feature — the recurring design-to-dev conversation largely disappeared."),
            ("A brand refresh became a remap", "Rolling a visual refresh across the system meant changing the semantic layer, not reopening every component."),
        ],
        "qualitative": [
            "Designers reach for the system first, because it is now the shortest path rather than the correct-but-slower one.",
            "Engineering and design argue about the same artifact instead of about two different ones.",
        ],
        "gallery_dir": "basf-design-system",
        "gallery_ext": "svg",
        "gallery": [
            ("tokens", "Three-tier token architecture — components bind to semantic names, never to raw values. Redrawn generically."),
            ("handoff", "Every handoff page has the same five sections, generated from the Figma file and published where engineers already work."),
            ("inventory", "The automated inventory: crawl the live product, compare against the library, publish one page per component."),
        ],
        "learnings": [
            "A semantic layer feels like over-engineering right up until the first brand change — then it is the only reason the work is survivable.",
            "Documentation that is written by hand will drift; documentation that is generated stays true.",
            "Adoption is not a rollout email. It comes from reviewing implementations and making the system the fastest route.",
        ],
    },
    {
        "slug": "vetlane",
        "seo_title": 'Vetlane: Vet Supplies Portal and App',
        "seo_desc": 'A concept B2B supplies portal for veterinary clinics and its companion app, built on one design system, with a working prototype.',
        "outcome": "A B2B portal and its clinic app on one design system",
        "cover_img": "assets/img/vetlane/cover.webp",
        "gallery_wide": True,
        "gallery": [
            ("reorder", "Reorder — a dense table with selection, sorting, inline quantities and stock status, plus a bulk bar that turns a selection into an order."),
            ("home", "Overview — what is running low, what is arriving and which claims are waiting, before anything else."),
            ("checkout-es", "Checkout in Spain — the market's requirements live in their own panel, next to a plain list of the rules that apply."),
            ("checkout-fr", "The same checkout in France — same screen and components; only the rules change, because the rules are data."),
            ("claim", "Claim wizard, step 2 — the evidence a claim needs, asked for in the order people actually have it."),
            ("table", "The reorder table in Comfortable and Compact density — one variable collection switches row height, padding and control size."),
        ],
        "app_gallery": [
            ("m-today", "Today — the delivery due this morning, a claim waiting on photos, and what to reorder."),
            ("m-scan", "Scan to reorder — the shelf box barcode opens the product with a suggested quantity."),
            ("m-receive", "Receive — tick the boxes in hand; the cold box asks for a probe reading before it can be signed."),
            ("m-report", "Report a problem — photos, what happened and the lot number become a claim in the portal."),
        ],
        "prototype": "prototypes/vetlane/index.html",
        "prototype_note": "The portal and the clinic app run side by side and share one state. Scan a product on the phone and it lands in the portal's cart; switch the market at checkout and the requirements change; enter a probe reading outside 2–8 °C and the app won't let the box be signed, only reported — and the claim shows up in the portal.",
        "tag": "Concept · B2B portal + app",
        "title": "Vetlane: A Supplies Portal for Veterinary Clinics, and the App That Goes With It",
        "subtitle": "A self-initiated concept: one design system for a multi-market B2B portal and a companion app for the clinic team",
        "role": "Concept, brief and review — built with AI",
        "authorship": "This is a concept I set myself, not client work, and everything in it is fictional — the company, the clinic, the people, the products and the market rules. The brief was mine. Most of my recent work is under NDA, so I wanted a project I could show, built from scratch and not derived from any client. I chose the domain, asked for the parts that show real B2B craft — selects, dropdowns, every kind of field and complex tables — and pushed for a second surface: an app for the clinic team, connected to the portal. The Figma library, the screens and the working prototype were produced with AI (Claude) from that brief, and I reviewed the result.",
        "nda": "Most of my recent work is under NDA, so I can't show it. Vetlane exists so there is something I can show: it is built from scratch, it is not derived from any client's product, and none of its names, screens or rules come from real work. The market rules are illustrative only — not real regulation.",
        "category": "B2B portal · Mobile app · Design system",
        "company": "Self-initiated concept",
        "website": None,
        "illustration": "product-card",
        "intro": [
            "Vetlane is an imaginary distributor that sells medical supplies to veterinary clinics in Spain, Portugal and France. It has two products: a portal where the practice manager plans, orders and follows up, and an app the clinic team carries to the shelf and to the delivery door.",
            "I used it to show, end to end, the kind of work I do: a design system with real structure, dense B2B components, multi-market rules handled without forking screens, and two surfaces that stay in step.",
        ],
        "context": "Clinic supplies are an unglamorous, high-stakes problem. Products run out mid-week, some need a licence or a prescription reference depending on the country, vaccines travel in the cold chain and must be checked at the door, and when something arrives wrong the evidence is on someone's phone, not in the portal.",
        "problem": [
            "Reordering is done from memory, so items run out before anyone notices.",
            "Each market asks for different things at checkout, and a separate screen per country doesn't scale.",
            "Cold-chain deliveries get signed for without a temperature check.",
            "Problems found at the door become emails and photos in a chat, not claims anyone can track.",
        ],
        "objective": "Design one system that serves both surfaces — a dense, multi-market portal and a fast, one-handed app — so the two share components, tokens and data, and what happens on one shows up on the other.",
        "responsibilities": [
            "Me: the brief — domain, scope, the components it had to show, and the connected app.",
            "Me: the constraints that keep it publishable, and reviewing the result.",
            "AI (Claude), from that brief: token architecture and the component library in Figma.",
            "AI (Claude), from that brief: the portal and app screens, and the coded prototype.",
        ],
        "research": [
            ("What this is based on", "No research was done for Vetlane, and I won't pretend otherwise. The problems come from patterns I've seen repeatedly in B2B ordering portals — reorders, market-specific checkout rules, claims — moved to a domain with no connection to any client of mine. A real version would start by watching a practice manager reorder and a nurse receive a delivery."),
            ("Two users, two moments", "The practice manager plans at a desk, compares, and pays: she needs density, sorting and control. The clinic team acts standing up, mid-shift, often with one hand: they need one decision per screen. That split drove almost every choice."),
        ],
        "design_blocks": [
            ("A system with layers", "Primitives for raw values, a semantic Color collection with Light and Dark modes, Spacing and radius, and a separate Density collection with Comfortable and Compact modes. Components only reference semantic tokens, and every variable has a scope and a CSS name, so the prototype uses the exact same values as Figma."),
            ("Components for dense work", "Buttons, text fields, select and dropdown menu, checkbox, radio and toggle, badges and alerts, a quantity stepper, table header, cell and row components, tabs, segments, a market switcher, wizard steps, KPI cards, upload, navigation — and, for the app, a tab bar and a sheet handle. The table cell has seven types so a row is assembled, not drawn."),
            ("Density as a mode, not a redesign", "The reorder table switches between Comfortable and Compact by changing one variable mode: row height goes from 52 to 40, padding and control height follow. The same table serves someone scanning and someone working through a long list."),
            ("Markets as data", "Spain, Portugal and France share one checkout. What changes — licence, prescription reference, refrigerated delivery slots, invoice language — sits in a rules panel driven by data. The user sees exactly which rules apply, and adding a market means adding a row, not a screen."),
            ("Status that means one thing", "Stock, cold chain and regulated status each have their own colour pair and icon, and each always appears in the same place. A vaccine row reads as cold and regulated before anyone reads its name."),
            ("The app is not the portal, smaller", "The app does four things the portal can't do well: scan a shelf box, receive a delivery, check the cold box and report a problem with photos. It doesn't try to place orders — it fills the manager's cart. A probe reading outside 2–8 °C blocks the signature and offers the report instead."),
        ],
        "impact": [
            ("One system, two surfaces", "Portal and app built from the same tokens and components, including a density mode for data-heavy views."),
            ("Rules as data", "Three markets in one checkout, with the applicable rules shown rather than hidden."),
            ("A prototype that connects", "Actions on the phone change the portal in the coded prototype, so the joined-up flow can be tested rather than described."),
        ],
        "qualitative": [],
        "learnings": [
            "A concept still needs constraints; giving it real-world friction (markets, cold chain) is what made the decisions worth writing down.",
            "Density belongs in the token system. Treating it as a mode kept one table instead of two.",
            "Adding a second surface showed what the first one was missing: the app exists because the evidence for a claim is captured at the door.",
            "Building with AI is fast, and the speed makes review the real job: deciding what's wrong, saying why, and redoing it.",
        ],
    },
    {
        "slug": "velomend",
        "seo_title": 'Velomend: Repair Routing Rules',
        "seo_desc": 'A concept ops tool that routes repair jobs for a shared e-bike and e-scooter fleet, with rules written as sentences and a working prototype.',
        "outcome": "A rules engine that ops people can read out loud",
        "cover_img": "assets/img/velomend/cover.webp",
        "gallery_wide": True,
        "gallery": [
            ("rules", "Routing rules — every rule is a sentence, in the order it runs, with how many jobs it took last week. A rule that can never fire is flagged, with the fix."),
            ("builder", "Rule builder — tokens instead of forms. The panel on the right replays last week's jobs through the new rule before it is saved, and shows where each job would move."),
            ("import", "Importing workshops — only the problem rows are shown, each with the reason and an inline fix. The 38 good rows stay out of the way."),
            ("jobs", "Repair jobs — every job says which rule sent it where. A job with no rule can be picked by hand, or turned into the rule that was missing."),
            ("components", "The component library — buttons, tags, toggles, fields, selects, the rule tokens, navigation and table cells, all bound to tokens."),
        ],
        "prototype": "prototypes/velomend/index.html",
        "prototype_note": "The prototype runs a real rules engine over a week of fictional jobs. Reorder or switch off a rule and every count updates; fix the rule that never fires; edit a rule and watch the preview replay last week's jobs; import a spreadsheet of workshops, fix the three bad rows, then create the rule that sends Lyon's e-bikes to them — and the unrouted queue shrinks.",
        "tag": "Concept · Ops tool",
        "title": "Velomend: Routing Repair Jobs With Rules People Can Read",
        "subtitle": "A self-initiated concept: an operations tool that decides which workshop fixes each broken e-bike and e-scooter in a shared fleet",
        "role": "Concept, brief and review — built with AI",
        "authorship": "This is a concept I set myself, not client work, and everything in it is fictional — the operator, the workshops, the cities' data and the numbers. The problem comes from my own experience: I've designed tools that route repair work before, in a different industry, and I can't show that work. So I set up this concept to show the same kind of thinking without any of the original — a new domain, a new product, new screens — and decided what had to stay out to keep it publishable. The Figma library, the screens and the working prototype were produced with AI (Claude) from that brief, and I reviewed the result.",
        "nda": "Most of my recent work is under NDA, so I can't show it. Velomend exists so there is something I can show about designing rules engines and data-heavy admin tools. None of its names, screens or data come from real work.",
        "category": "Ops tool · Rules engine · Design system",
        "company": "Self-initiated concept",
        "website": None,
        "illustration": "product-card",
        "intro": [
            "Velomend is an imaginary operations tool for a company that runs shared e-bikes and e-scooters in Barcelona, Lisboa and Lyon. Every day, vehicles break. Each repair job has to reach a workshop that is in the right city, can handle that fault, is certified for that vehicle and still has capacity.",
            "Rules decide where each job goes. The hard part isn't writing a rule; it's knowing what a set of rules will actually do, and finding out why a job ended up in the wrong place.",
        ],
        "context": "Routing logic in ops tools usually lives in forms: a stack of dropdowns per rule, saved into a list nobody reads as a whole. The person who owns it can't tell which rule caught a job, whether a new rule will steal jobs from another, or that a rule has silently stopped working because a broader one sits above it.",
        "problem": [
            "Rules are written as forms, so nobody can read the whole set and see what it does.",
            "Order matters, but the interface hides it: a narrow rule below a broad one never fires, and nothing says so.",
            "Saving a rule is a leap of faith — the first time you see its effect is in production.",
            "Workshops arrive as spreadsheets, and one bad row blocks the whole import.",
            "When a job goes to the wrong place, there's no trail back to the rule that sent it.",
        ],
        "objective": "Make routing rules something an ops lead can read, predict and repair on their own: rules as sentences, order made visible, effects shown before saving, and every job traceable to the rule that routed it.",
        "responsibilities": [
            "Me: the problem, from my own experience, and the decision to rebuild it as a new concept.",
            "Me: what had to stay out to keep it publishable, and reviewing the result.",
            "AI (Claude), from that brief: token architecture and the component library in Figma.",
            "AI (Claude), from that brief: the rules, builder, import and jobs screens, and the coded prototype with a working rules engine.",
        ],
        "research": [
            ("What this is based on", "No research was done for Velomend. The problems are ones I've seen in operations tooling, moved to a domain with no connection to past clients. A real version would start by sitting with the person who owns the routing and watching them debug a misrouted job."),
            ("The operator", "One ops lead owns the rules for three cities. They aren't an engineer, they are interrupted constantly, and when something goes wrong it's their name on it. They need to be confident before they change anything."),
        ],
        "design_blocks": [
            ("Rules as sentences", "Each rule reads as “When vehicle is e-scooter and city is Lisboa → send to Oficina Alcântara”. The editable parts are tokens inside the sentence, so the rule and its form are the same thing. The whole list reads top to bottom, the way the engine runs it."),
            ("Order you can see, and fix", "Rules are numbered and show what they caught last week. If a rule is hidden by a broader one above it, the row turns amber, says it never fires and offers the one-click fix: move it above. When saving, Velomend places a new rule where it will actually work."),
            ("Preview before you commit", "The builder replays last week's jobs through the rules with the new one in place. It shows how many jobs it would take, where they were going before, and whether the destination has the capacity for them."),
            ("Imports that ask about the exceptions", "A spreadsheet of 41 workshops shows the three rows with problems, each with its reason and an inline field to fix it. You can fix them, or skip them and import the rest."),
            ("Every job is traceable", "The jobs board shows the rule that routed each job. Jobs that fell through have a reason in plain words and two ways out: pick a workshop now, or turn the gap into a rule."),
            ("Two views of the same jobs", "Operations see everything and why. A workshop sees only its own jobs and the reported fault — not the rules, and not other workshops."),
        ],
        "impact": [
            ("Rules you can read", "The full routing logic reads as a list of sentences in the order it runs."),
            ("Mistakes caught before they ship", "Shadowed rules are flagged, and every change is previewed against last week's jobs."),
            ("A working engine", "The prototype routes a week of fictional jobs for real, so the interactions can be tried, not just looked at."),
        ],
        "qualitative": [],
        "learnings": [
            "For rules engines, the hardest UX problem is order, not syntax. Making order visible fixed more than any form could.",
            "A preview turns a scary save into a small, checkable step — the same principle as a diff before a commit.",
            "Import flows should be designed around the bad rows; the good ones just need to stay out of the way.",
            "Building with AI is fast, and the speed makes review the real job: deciding what's wrong, saying why, and redoing it.",
        ],
    },
    {
        "slug": "familyhub",
        "seo_title": 'FamilyHub: A Self-Hosted Family Platform',
        "seo_desc": 'From a single recipe tool to a PWA and native iOS and Android apps for a family: designed, built and hosted end to end on a home server.',
        "reel": True,
        "outcome": "One design system across PWA, iOS and Android",
        "cover_img": "assets/img/familyhub/cover.webp",
        "gallery": [
            ("home", "Home — today's menu for the baby and the family, plus pending tasks and voice input."),
            ("cocina", "Kitchen hub — baby recipes, batch cooking, the weekly planner and the shopping list."),
            ("recetas", "Baby-led weaning recipes filtered by age range and meal, with favourites."),
            ("batch", "Batch cooking — a weekly menu generated with AI in one tap."),
            ("lista", "Shopping list grouped by who it's for, with progress tracking."),
            ("tareas", "Shared tasks with owners, urgency, filters and a live activity banner."),
            ("nueva", "New task — a bottom sheet with assignee and urgency in three taps."),
            ("perfil", "Profile — personal stats and push notifications for partner updates."),
        ],
        "tag": "PWA & Native apps",
        "title": "FamilyHub: Designing and Building a Self-Hosted Family Platform",
        "subtitle": "From a single recipe tool to a PWA and native iOS/Android apps — designed, built and hosted end to end",
        "role": "Everything — design, build and infrastructure",
        "authorship": "A personal project, so this one is entirely mine: product decisions, design system, PWA, native iOS and Android apps, backend and the server it runs on.",
        "category": "PWA · iOS · Android",
        "company": "Personal project",
        "website": None,
        "illustration": "product-card",
        "intro": [
            "FamilyHub is a family management platform I designed and built end to end: a progressive web app plus native iOS and Android apps, all running on a Synology NAS at home.",
            "It started as a small recipe tool and grew, module by module, into the place where our family's day-to-day information lives.",
        ],
        "context": "Family logistics tend to be scattered: recipes in one app, doctors' phone numbers in another, shared expenses in a spreadsheet, reminders in a group chat. FamilyHub began as a baby-led weaning (BLW) recipe tool and kept expanding as the same fragmentation showed up in other parts of family life.",
        "problem": [
            "Family information spread across chats, notes and disconnected apps.",
            "No single place for shared tasks, expenses and key contacts such as medical providers.",
            "Off-the-shelf tools meant handing personal family data to third-party services.",
        ],
        "objective": "Design and build one coherent platform for family life — consistent across web, iOS and Android — with all data self-hosted on our own hardware.",
        "responsibilities": [
            "Product definition and scoping each new module.",
            "Design system and UI design across three platforms.",
            "Full-stack development: PWA, backend, native iOS and Android apps.",
            "Self-hosted infrastructure and deployment on a home NAS.",
        ],
        "research": [
            ("Origin", "The first version solved one concrete need: planning baby-led weaning recipes. Using it daily made it obvious which other family workflows needed the same treatment."),
            ("Scope evolution", "Rather than planning a big platform upfront, FamilyHub grew one module at a time — contacts and medical providers, tasks, shared expenses, and push notifications — each added when a real need appeared."),
        ],
        "design_blocks": [
            ("Design system", "A warm terracotta, cream and sage palette with Nunito as the typeface, designed to feel calm and domestic rather than corporate. The system was sourced from a Figma Make file and brought into code through Figma MCP, keeping design and implementation in sync."),
            ("Modules", "A kitchen hub with baby-led weaning recipes filtered by age, AI-generated batch-cooking menus, a weekly planner and a shopping list; shared tasks with owners, urgency and voice input; plus contacts and medical providers, shared expenses and push notifications. Every module is built on the same components and patterns, so the platform feels like one product, not a collection of tools."),
            ("Native apps", "Beyond the PWA, I built native apps for iOS in SwiftUI and for Android in Kotlin with Jetpack Compose, translating the same design system to each platform's conventions."),
            ("Infrastructure", "The backend is PocketBase running in Docker on a Synology DS925+ NAS. Push notifications are delivered through Firebase Cloud Messaging from a separate Docker container."),
            ("Where AI did the work, and where I did", "I used Figma Make to get the first visual direction out quickly, and Figma MCP to pull the design system straight into code instead of re-typing values by hand. That is genuinely faster — but it is also where the thinking stops and the judgement has to start. <b>The tools produced:</b> first-pass layouts, a palette to react to, and the token-to-code plumbing. <b>I decided:</b> that it should feel domestic rather than corporate, which modules existed at all and in what order, what belonged on the home screen versus a tab, and the whole information architecture. <b>How I checked it:</b> by using it daily with my family. Several AI-suggested layouts looked fine in Figma and were wrong in the kitchen with one hand full — those got rebuilt. The honest summary is that AI compressed the production time and changed none of the product decisions."),
        ],
        "impact": [
            ("One system, three platforms", "A single design system shared across the PWA, SwiftUI and Jetpack Compose apps."),
            ("Fully self-hosted", "Family data stays on our own hardware, with no dependency on third-party SaaS for storage."),
            ("End-to-end ownership", "From Figma to Docker: product, design, frontend, native apps, backend and infrastructure by one person."),
        ],
        "qualitative": [],
        "learnings": [
            "Growing a product one real need at a time keeps scope honest.",
            "A shared design system is what makes a multi-platform product feel like one product.",
            "Building across the full stack sharpens design decisions — you feel every constraint firsthand.",
        ],
    },
    {
        "slug": "saas-supply-chain",
        "seo_title": 'Designing a Supply Chain SaaS',
        "seo_desc": 'Designing one tool for repair centres, the supply chain team and customer service, replacing spreadsheets and emails with a shared source of truth.',
        "outcome": "40% more operational efficiency",
        "cover_img": "assets/img/saas-supply-chain/cover.svg",
        "tag": "SaaS",
        "title": "SaaS Supply Chain Service",
        "subtitle": "Optimizing Repair Center Management: A User-Centered Approach to Streamline Operations and Enhance Customer Experience",
        "role": "Lead designer — sole designer on the product",
        "authorship": "I was the only designer on this: research with all three teams, the roadmap to MVP, and every screen. Engineering built it; the supply-chain team owned the business rules I designed around.",
        "category": "SaaS",
        "company": "Bolttech",
        "website": 'https://backmarket.bolttech.eu/#/',
        "illustration": "warehouse",
        "intro": [
            "In 2022/23, I led the design of a SaaS solution for supply chain management, focusing on optimizing the interaction between repair centers, the supply chain team, and customer service.",
            "Manual processes in managing repair center information caused inefficiencies and errors, negatively impacting customer service quality and operational efficiency.",
        ],
        "context": "The Supply Chain (SC) team manually managed all their operations, relying heavily on emails, phone calls, and weekly updates to an Excel file. This process was not only inefficient and prone to errors but also led to duplicated work. On the other hand, the Customer Service (CS) team faced challenges when searching for the nearest repair centers for customers, as there was no integration within the SaaS platform.",
        "problem": [
            "The lack of automation and centralized information created inefficiencies, errors, and delays in communication between the Supply Chain, Customer Service, and Repair Center teams.",
        ],
        "objective": "Design and implement a solution that would automate workflows, reduce operational time, and centralize information into an integrated system accessible to all teams.",
        "responsibilities": [
            "Create a detailed roadmap to deliver the first MVP.",
            "Conduct in-depth research with the involved teams (SC, CS, and Repair Centers).",
            "Design a user-centered solution to address the main pain points.",
        ],
        "research": [
            ("Interviews with the Supply Chain (SC) team", "Identified that the manual process of updating the Excel file was error-prone and time-consuming."),
            ("Shadowing the Customer Service (CS) team", "Observed that the lack of integration in the SaaS platform caused delays in searching for repair center information."),
            ("Interviews with Repair Centers", "Discovered there was no standardized flow for communicating changes in pricing, schedules, and availability."),
        ],
        "design_blocks": [
            ("For the Supply Chain (SC) team", "I designed a SaaS system that automated data import from the Excel file, enabling critical actions such as opening/closing stores, editing information, and selecting the best options based on updated pricing."),
            ("For Repair Centers", "I created a connected client within the SaaS system, allowing centers to upload a weekly JSON file with updated information."),
            ("For the Customer Service (CS) team", "I integrated a new feature into the SaaS platform that allowed CS to search for the nearest repair centers directly within the system, eliminating reliance on the external Excel file."),
        ],
        "impact": [
            ("40% increase in operational efficiency", "Measured against the manual Excel-and-email process it replaced: hours spent per weekly update, before vs. after."),
            ("Repair-centre lookups moved into the platform", "Customer Service stopped keeping a second window open on an external spreadsheet to answer a routine question."),
            ("Scalable and modular system", "Ready for continuous improvements and optimized loading times."),
        ],
        "qualitative": [
            "Greater autonomy for Repair Centers, while maintaining full connectivity with the Supply Chain team.",
            "Improved collaboration between teams, eliminating communication inconsistencies.",
        ],
        "learnings": [
            "Three teams described the same breakdown in three different ways — and none of them had the whole picture. Supply Chain saw a tedious spreadsheet, Customer Service saw slow lookups, the repair centres saw nobody reading their updates. It was one problem wearing three costumes.",
            "Shadowing beat interviewing here. Customer Service told me the search was \"a bit slow\"; watching them do it showed they had a second window open permanently, because the real tool had never been integrated.",
            "I let the repair centres keep a file-based workflow instead of pushing them into a portal. A weekly JSON upload fit how they already worked — and a design they would actually use beat the tidier one I had sketched first.",
        ],
    },
    {
        "slug": "basf-customer-portal",
        "seo_title": 'One Portal, Many Markets',
        "seo_desc": 'Designing a B2B customer portal for ordering, financial documents and service, where each new market is a design constraint, not a translation job.',
        "outcome": "One portal that behaves correctly in every market it opens in",
        "cover_img": "assets/img/basf-customer-portal/cover.svg",
        "tag": "Enterprise product",
        "title": "One Portal, Many Markets: Designing for the Second Country",
        "subtitle": "Ordering, financial documents and service for a global customer base — where the market is a design constraint, not a translation job",
        "role": "Lead designer — UX/UI strategy and design of the portal",
        "authorship": "I lead the UX/UI strategy and design for the portal, working with product owners, engineering and the regional teams who know what their market legally and commercially requires. The market rules are theirs; the structure that absorbs those rules without forking the product is mine.",
        "category": "Enterprise product · Multi-market",
        "company": "BASF Digital Solutions",
        "website": None,
        "illustration": "portal",
        "nda": "Described at a structural level: diagrams are my own redrawings and no production interface, customer data or internal tooling appears. Happy to walk through the real work in a call.",
        "intro": [
            "A single customer portal covering ordering, order visibility, financial documents, service and account management — used by customers in different countries, in different languages, under different rules.",
            "The interesting problem was never the screens. It was that almost every screen means something slightly different depending on which market you open it in, and the first version of anything is always designed for one of them.",
        ],
        "context": "A portal like this looks like one product and behaves like a dozen. A catalogue, product pages, a cart and a checkout; then order history, financial documents, a service area and account settings. Each of those already has a non-trivial domain behind it. Then each market adds its own layer: what customers may be shown, what they must consent to, how they are identified, which extras exist locally. The company had been solving that the way most companies do at first — per market, per team, in parallel.",
        "problem": [
            "Designs kept being built for one market and then discovered on contact with the second: a layout that assumed one language's word length, a flow that assumed one country's rules.",
            "Country and language were being treated as the same choice. They are not — one country can have two official languages, and one language spans many countries.",
            "Consent and communication rules differ by market and change over time, so anything hardcoded into a screen is wrong by the next legal update.",
            "Some markets genuinely need more than others. Without somewhere for that to live, \"this market is different\" becomes a fork, and forks do not get maintained.",
        ],
        "objective": "Design the portal so that a new market is a configuration of the same product, not a new version of it — and so the differences that are real are visible in the structure rather than patched into screens.",
        "responsibilities": [
            "Own the UX/UI strategy for the portal and the structure the market variations hang from.",
            "Design the entry, identity and language architecture.",
            "Work with regional and product stakeholders to separate what genuinely varies from what only looked like it did.",
            "Keep the whole thing inside the design system rather than beside it.",
        ],
        "research": [
            ("Where it broke, not where it was asked about", "The most useful input was not a research session, it was the pattern in the rework: which designs came back when a second market picked them up. Nearly all of them failed on the same three things — identity, content length and consent."),
            ("Sessions with the regional teams", "Each market's team knows its own rules and assumes the others work the same way. Getting them in the same conversation is how you find out which differences are legal requirements and which are just habit — and the second group is much bigger than anyone expects."),
        ],
        "design_blocks": [
            ("Decision: country is chosen before login, not after", "The obvious flow is to authenticate and then localise. It does not work here, because the market determines what a customer can even be shown — the catalogue, the terms, and how the account itself is structured. Putting country and region ahead of the login means the whole session is scoped correctly from the first screen instead of being corrected afterwards. It costs a step up front, and it removes an entire category of \"why am I seeing this\"."),
            ("Decision: country and language are two choices, not one", "Collapsing them is the classic shortcut and it breaks immediately on any bilingual market. Keeping them separate means a customer picks where they are and, independently, how they want to read — and it stops the system from inferring one wrongly from the other."),
            ("Decision: market rules are data the components take, not logic inside them", "Consent and communication preferences vary by market and keep changing. If those rules live inside the screen, every legal update is a redesign. Designing them as configuration the same components consume means a market change is a change to the rules, not to the product."),
            ("Decision: local differences are variants, not forks", "Some markets really do need an extra level of navigation or an additional step. Those live as variants of the shared pattern, inside the design system, so they stay maintained. A fork is the version that is correct on the day it ships and quietly rots afterwards."),
        ],
        "impact": [
            ("A new market is a configuration", "Opening in another country exercises the structure that already exists instead of producing a parallel version of the product."),
            ("Legal changes stop being redesigns", "Consent and preference rules move as data, so a market's update does not reopen the screens it touches."),
            ("The differences are visible", "What varies by market is now something you can point at in the structure, rather than tribal knowledge held by whoever built that market's screens."),
        ],
        "qualitative": [
            "Regional conversations changed shape: less \"our market is special\", more \"which of these differences is actually a rule\".",
            "Design reviews stopped rediscovering the same three failure modes on every new flow.",
        ],
        "learnings": [
            "Multi-market is an architecture problem wearing a translation costume. By the time it looks like a copy problem, the structural decision has already been made badly.",
            "Most claimed market differences are habit, not law — but you only find that out by getting the markets in the same room, and the ones that remain are non-negotiable.",
            "The cost of the right structure is paid once, up front, by someone who will not see the benefit. The benefit lands on whoever opens the fourth market.",
        ],
        "gallery_dir": "basf-customer-portal",
        "gallery_ext": "svg",
        "gallery": [
            ("entry", "Country and region before the login, because the market decides what a customer can be shown at all."),
            ("rules", "Market rules consumed as configuration, so a legal change is a change to data rather than a redesign."),
        ],
    },
    {
        "slug": "bolttech-design-system",
        "seo_title": "Contributing to Bolttech's Design System",
        "seo_desc": "My contribution to an insurtech's shared design system: components, design tokens and documentation for a product scaling across markets.",
        "outcome": "Components and tokens for the first shared library",
        "cover_img": "assets/img/bolttech-design-system/cover.webp",
        "tag": "Design system",
        "title": "Contributing to Bolttech's Design System: Components and Tokens",
        "subtitle": "Building the pieces of a shared library for an insurtech scaling across markets",
        "role": "Product Designer — contributor to the design system",
        "authorship": "I was one of several designers on this. The system itself was led by the design team as a whole; my part was designing components and their states, creating the design tokens in Figma, and documenting what I built in Zeroheight. The brand guidelines came from marketing, and the front-end implementation was the developers'. The decisions below are the ones I argued for in my corner of it, not the system's strategy.",
        "category": "Design system",
        "company": "Bolttech",
        "website": 'https://bolttech.io/distribution-engine/',
        "illustration": "design-system",
        "intro": [
            "Bolttech was shipping insurance products across several markets with no shared component library. The design team built the first one, and I worked on its components, tokens and documentation.",
            "It was my first time building inside a system rather than designing screens — and the first time I had to think about a component as something other people would use in situations I would never see.",
        ],
        "context": "The company was growing fast, with separate teams building B2B partner portals and B2C customer journeys. Each had accumulated its own buttons, form fields and modals. Nothing was shared, so every new screen started by copying the nearest existing one and editing it — which meant every inconsistency propagated and compounded.",
        "problem": [
            "Components re-invented per team, with no agreement on states, spacing or interaction.",
            "Designers and developers describing the same element in two different vocabularies.",
            "No single place to check what the correct version of anything was.",
        ],
        "objective": "Give the team a shared library with tokens that worked the same way in Figma and in code, so handoff stopped being a translation exercise.",
        "responsibilities": [
            "Design components and every one of their states.",
            "Create the design tokens in Figma.",
            "Document the components I built in Zeroheight.",
            "Review implementations with the developers consuming them.",
        ],
        "research": [
            ("Audit of what already existed", "Before designing anything I collected every button, input and modal in use across the products. Seeing them side by side made the case better than any argument could have: there were nine button styles doing the same job."),
            ("Conversations with the developers", "I asked what actually slowed them down. It was not the visuals — it was the missing states. A spec with only the default state meant inventing hover, disabled and loading themselves, differently each time."),
        ],
        "design_blocks": [
            ("The argument I made: tokens, not a style guide", "The quick option was a style guide listing hex values. I pushed for named tokens used identically in Figma and in the CSS, because a style guide describes decisions while a token enforces them — change one and both sides update. It is the thing that stopped design and engineering describing the same colour in two vocabularies."),
            ("What I insisted on: every variant ships with all five states", "For the components I owned, each one specified default, hover, focus, loading and disabled — not just the happy path. It roughly triples the work up front, and it is where the consistency actually came from, because the inconsistency was never in the default state. It also made the focus ring non-negotiable instead of something added later, if at all."),
            ("What I learned from the documentation", "I documented my components in Zeroheight — usage, props and accessibility, the things a Figma file cannot tell a developer. Writing them taught me how much of a component's behaviour I had been holding in my head and never writing down."),
            ("Reviewing the build", "I checked early implementations of my components against the library. A component that is published but never reviewed quietly becomes a suggestion."),
        ],
        "impact": [
            ("Nine button styles collapsed into one set", "The audit's inconsistencies became a single set of components shared by the B2B and B2C products."),
            ("Handoff stopped being a conversation", "With tokens named identically on both sides and every state specified, the recurring per-feature spec discussion largely went away for the components we had covered."),
            ("A foundation the team kept building on", "The system outlived my time there, which is the only durable test of whether one worked."),
        ],
        "qualitative": [
            "Designers stopped copying old screens as a starting point, because pulling from the library was faster.",
            "Reviews moved from \"is this the right blue\" to questions actually worth a designer's time.",
        ],
        "learnings": [
            "The audit was the most persuasive artifact in the project. Nine buttons in a row made the case instantly; a written argument would not have.",
            "Specifying all states is unglamorous and is where the consistency actually comes from.",
            "Contributing to someone else's system taught me more about adoption than leading one would have: you feel every bit of friction you would otherwise have designed away for yourself.",
        ],
        "gallery_dir": "bolttech-design-system",
        "gallery_ext": "svg",
        "gallery": [
            ("components", "The components I owned, specified in all five states — where the consistency actually came from."),
            ("tokens", "Tokens named identically in Figma and in code, so handoff stopped being a translation step."),
            ("docs", "Documentation in Zeroheight: usage, props and accessibility — what a Figma file can't tell a developer."),
        ],
    },
    {
        "slug": "partner-portals",
        "seo_title": 'Redesigning Partner Portals at Bolttech',
        "seo_desc": 'A user-centred redesign of B2B and B2C partner portals for an insurtech: faster access, clearer tasks and a structure built for many brands.',
        "outcome": "15% faster access times",
        "cover_img": "assets/img/partner-portals/cover.webp",
        "tag": "Desktop and Mobile",
        "title": "Enhancing Partner Portals: A User-Centered Redesign for Bolttech",
        "subtitle": "Optimizing B2B and B2C Interfaces to Improve User Experience and Operational Efficiency",
        "role": "Lead designer — redesign across B2B and B2C portals",
        "authorship": "I ran the research and designed the redesigned portals. The existing codebase and its constraints were investigated together with the development team, and rollout was theirs.",
        "category": "Desktop and Mobile",
        "company": "Bolttech",
        "website": 'https://fnaccare.ch/#/',
        "illustration": "portal",
        "intro": [
            "Between 2021 and 2023, I led the redesign of partner portals for Bolttech, focusing on clients like Fnac and Orange.",
            "Through comprehensive user research and iterative design processes, we achieved a 15% improvement in access time and enhanced task completion efficiency, resulting in a more intuitive and streamlined user experience.",
        ],
        "context": "Bolttech's partner portals were facing usability challenges, which led to inefficiencies in user interactions. These issues created frustration for users and hindered their ability to perform tasks effectively.",
        "problem": [
            "Partners like Fnac and Orange ran daily service work through portals that had grown feature by feature, with no one owning the flow across them.",
            "Access times were long enough to slow routine work — the cost was paid every single day, by people who had no alternative.",
            "Completing one task meant crossing steps that had each been designed on their own and never together.",
            "What could realistically change was bounded by the existing codebase, so the redesign had to start from what it could actually support.",
        ],
        "objective": "Redesign the partner portals to improve usability, streamline workflows, and enhance the overall user experience.",
        "responsibilities": [
            "Conduct user research to identify pain points and areas for improvement.",
            "Collaborate with development teams to investigate and enhance the existing codebase.",
            "Design and implement a user-centered solution.",
        ],
        "research": [
            ("User interviews and workflow analyses", "Identified key pain points and usability issues, and gathered insights from stakeholders to understand their needs and expectations."),
        ],
        "design_blocks": [
            ("Design and development", "Created detailed wireframes to visualize the redesigned portal, engaged in multiple stakeholder reviews to refine the design and ensure alignment with business goals, and collaborated closely with development teams during sprints to implement the improvements."),
            ("Implementation", "Rolled out the redesigned portal, focusing on improving access times and streamlining task performance, and conducted usability testing to validate the changes and gather feedback for further iterations."),
        ],
        "impact": [
            ("15% improvement in access times", "Time-to-task from portal analytics, compared pre- and post-launch across Fnac and Orange portals."),
            ("Streamlined user task performance", "Reducing the time and effort required to complete tasks."),
            ("Enhanced user experience", "Leading to higher satisfaction among partners."),
        ],
        "qualitative": [
            "Increased operational efficiency for Bolttech's partners, contributing to better overall performance.",
        ],
        "gallery_dir": "partner-portals",
        "gallery_ext": "svg",
        "gallery": [
            ("constraints", "Mapping what the codebase allowed before designing is why this shipped in sprints instead of becoming a rewrite."),
        ],
        "learnings": [
            "Investigating the codebase with the developers before designing is why this shipped in sprints instead of becoming a rewrite nobody would have funded.",
            "The stakeholder reviews were slow and they are the reason the design survived contact with the business goals.",
            "Access time is what convinced people. \"More usable\" is arguable in a meeting; 15% faster ends the meeting.",
        ],
    },
    {
        "slug": "saas-process-modeling",
        "seo_title": 'SaaS Process Modeling',
        "seo_desc": 'Designing a product that uses AI to turn ideas into technical specifications, from a blank process to an implementation-ready plan.',
        "outcome": "Technical specs written by non-technical users",
        "cover_img": "assets/img/saas-process-modeling/cover.webp",
        "tag": "SaaS",
        "title": "SaaS Process Modeling: Transforming ideas into technical specifications",
        "subtitle": "Leveraging AI to bridge the gap between concept and implementation",
        "role": "Product designer — co-founder of a side project",
        "authorship": "A two-person side project. I owned product definition, research and the entire interface; my co-founder built the AI pipeline behind it.",
        "category": "SaaS",
        "company": "Gluecharm",
        "website": 'https://www.gluecharm.com',
        "illustration": "gluecharm",
        "gallery_wide": True,
        "gallery": [
            ("story-maker", "Story Maker — the story the AI drafted from three answers, section by section, with Copilot suggestions on the right waiting to be applied or ignored."),
            ("apps", "Applications — every app in the organisation with its cloud, repository, environments and access in one table."),
            ("usecase-flow", "Use case builder — a checkout flow drawn as messages between the person, the front-end and the services, colour-coded by message type."),
            ("story-review", "Review mode — the navigation collapses so the story gets the width, and comments from the team sit next to Copilot in one column."),
        ],
        "prototype": "prototypes/gluecharm/index.html",
        "prototype_note": "A clickable rebuild of these screens. Answer the three questions, generate the story, apply a Copilot suggestion and regenerate a section; then turn it into a use case and validate the flow — it will find a message with no description. The AI is scripted and nothing leaves your browser. The 2022–23 designs are mine; this browser rebuild was made in 2026 with AI from the Figma file.",
        "intro": [
            "I led the design of Gluecharm, an AI-driven Technical Analyst tool that converts product or feature concepts into detailed technical specifications.",
            "This initiative aimed to enhance collaboration between product owners and development teams, streamlining the review process and accelerating development cycles.",
        ],
        "context": "Gluecharm was a side project developed between 2022 and 2023, inspired by the rise of generative AI and the challenges faced by technical teams in creating high-level documentation for software development. There was a lack of standardization in the process, leading to inefficiencies and frustration.",
        "problem": [
            "Excessive time spent on creating and updating technical documentation.",
            "Lack of a standardized structure for documents.",
            "Difficulty for non-technical users to participate in the documentation process.",
        ],
        "objective": "Develop a tool that simplifies technical documentation processes, automates repetitive tasks, and provides an efficient way of structuring and generating documentation, regardless of the user's experience level.",
        "responsibilities": [
            "Collaborate with the product team to define and develop an MVP.",
            "Conduct user research to identify pain points and needs.",
            "Design and implement a user-friendly, AI-powered documentation tool.",
        ],
        "research": [
            ("User interviews and focus group sessions", "Held with both technical and non-technical users to understand their challenges."),
            ("Shadowing sessions", "Performed with key roles (product owners, analysts) to observe their interaction with documentation tools and identify pain points."),
            ("Three main areas of focus", "Identified: structured report generation, task automation, and improved data analysis processes."),
        ],
        "design_blocks": [
            ("Design and development", "Created wireframes to detail user flows and ensure alignment with user needs, designed a user-friendly interface that allowed users to interact with AI to generate technical documentation by answering three key questions, and implemented a design system based on the Tailwind library to ensure scalability and consistency."),
            ("Developed features such as", "Suggested product names, identification of problems and proposed solutions, user definitions with customizable preferences, use cases, scenarios, technical diagrams, and data models, and conversion of use cases into user stories with AI assistance."),
            ("Implementation", "Built a stable, scalable platform that automated key tasks and reduced the time spent on documentation, and conducted usability testing to validate the tool's effectiveness and gather feedback for improvements."),
        ],
        "impact": [
            ("Reduced time and effort", "Spent on technical documentation through automation and AI assistance."),
            ("Improved accessibility", "For non-technical users, enabling them to participate in the documentation and maintain technical documents."),
            ("Standardized documentation structure", "Making it easier for teams to create and maintain technical documents."),
        ],
        "qualitative": [
            "Scalable and user-friendly platform that met the needs of both technical and non-technical users.",
        ],
        "learnings": [
            "Reducing the whole thing to three questions — what problem, how would you solve it, who is it for — was the design decision that mattered. Every extra field we considered adding made the blank page harder to start.",
            "The non-technical users were the real test. A technical analyst can work around a bad tool; a product owner just stops using it and writes the doc in a text file instead.",
            "AI was good at structure and terrible at judgement. It produced a consistent skeleton in seconds and plausible nonsense in the details, so the interface had to make editing the output as easy as generating it.",
        ],
    },
    {
        "slug": "payment-renewal",
        "prototype": "prototypes/dorna/renewal/index.html",
        "revisit": {
            "intro": "The 2019 flow fixed the two moments the logs pointed at, but it was built on a desktop-first account page from its time. Rebuilt mobile-first, the same decisions get clearer: the renewal is a separate, visible thing from the season you're watching.",
            "changes": [
                "Status first: the account opens on what you have now, what happens next and the date you can still change it.",
                "Plans compared by what you'll actually pay for the season, with the current choice marked — not by a headline price.",
                "Every change says what is charged today (usually nothing) and when the new plan starts, then offers an undo.",
                "A failed payment keeps you watching during a short grace period and shows the retry dates, instead of a generic error page.",
                "Turning off renewal says plainly what you keep and what you lose, with both options at the same weight.",
            ],
            "images": [
                ("revisit-r1-account", "Account — what you have now, what renews next, and until when you can change it.", "phone"),
                ("revisit-r2-manage", "Manage renewal — plans compared by season total; the change starts when this season ends.", "phone"),
                ("revisit-r3-confirm", "Confirmation — a summary, and an undo until the deadline.", "phone"),
                ("revisit-r4-failed", "Payment failed — a reason, a grace period and the retry dates.", "phone"),
                ("revisit-r5-turnoff", "Turning off renewal — what you keep, what you lose, no guilt trip.", "phone"),
            ],
            "note": "A personal 2026 revisit of my own 2019 work, not what shipped. Built on the original flows; prices, dates and the grace period are illustrative, and there is no new research behind it.",
        },
        "seo_title": 'Redesigning Payment and Renewal',
        "seo_desc": 'Redesigning payment and renewal journeys for a sports streaming service, using research and testing to lift conversion and retention.',
        "outcome": "17% more renewal retention",
        "cover_img": "assets/img/payment-renewal/cover.webp",
        "tag": "UX UI",
        "title": "Redesigning Payment and Renewal Experiences",
        "subtitle": "Optimizing User Journeys for Better Conversion Rates and Customer Satisfaction",
        "role": "Lead designer — payment and renewal flows",
        "authorship": "Mine: the event-log analysis, the interviews, the personas, and the redesigned flows and prototypes. The surveys were run with the customer service team, who also owned the post-launch monitoring.",
        "category": "UX UI",
        "company": "Dorna Sports",
        "website": None,
        "illustration": "payment",
        "intro": [
            "In 2019, the payment and product renewal processes faced significant challenges, leading to user frustration and decreased retention rates.",
            "By conducting in-depth research and leveraging user insights, I designed and implemented solutions that streamlined workflows, improved usability, and enhanced the overall user experience.",
        ],
        "context": "In 2019, users were experiencing confusion and dissatisfaction with the payment and automatic product renewal processes. This led to a poor user experience and potentially impacted customer retention and conversion rates.",
        "problem": [
            "Payment and automatic renewal were experienced as one confusing thing — users could not tell which of the two they were agreeing to.",
            "The flow reported nothing back: after submitting, nothing on screen said where you were or whether it had worked.",
            "A failed or mistaken payment had no fix in place. The only route was to start again, and the event logs show that is where people left.",
            "The satisfaction surveys and the event logs pointed at the same two moments, from opposite directions.",
        ],
        "objective": "Redesign the payment and automatic renewal processes to improve user clarity, satisfaction, and conversion rates.",
        "responsibilities": [
            "Conduct a comprehensive assessment of user behavior and pain points.",
            "Design optimized workflows and high-fidelity prototypes.",
            "Validate the designs through usability testing and implement improvements.",
        ],
        "research": [
            ("Event log analysis", "Conducted to identify behavioral patterns and areas of confusion."),
            ("Customer satisfaction surveys", "Distributed to gather feedback on the existing processes."),
            ("Qualitative interviews", "Performed to gain deeper insights into user pain points and needs."),
            ("Representative user personas", "Created to guide the design process and ensure a user-centered approach."),
        ],
        "design_blocks": [
            ("Design", "Designed optimized workflows to simplify the payment and renewal processes, and developed high-fidelity prototypes using Sketch, incorporating user-centered design principles such as system status visibility (ensuring users were always aware of their current status in the process) and error recovery capabilities (providing clear options for users to correct mistakes or cancel actions)."),
            ("Implementation", "Collaborated with development teams to implement the redesigned workflows and interfaces, and monitored user behavior and satisfaction post-launch to ensure the changes had the desired impact."),
        ],
        "impact": [
            ("17% increase in renewal retention", "Renewal rate compared before and after the redesign. The clearer status and recovery options kept subscribers who would previously have dropped out mid-flow."),
            ("15% more lead conversions", "Measured on the same funnel over the following season."),
            ("Higher satisfaction after launch", "Usability testing before release and customer feedback after it both reported the flow as clearer — qualitative, not a number."),
        ],
        "qualitative": [],
        "gallery_dir": "payment-renewal",
        "gallery_ext": "svg",
        "gallery": [
            ("flow", "The two points the event logs and the surveys both pointed at — and the two changes that answered them."),
        ],
        "learnings": [
            "System status and error recovery read like textbook heuristics until you open an event log and find the drop-offs sitting exactly where the interface stopped telling people anything.",
            "The surveys said people were unhappy; the logs said where. Either one on its own would have sent me to the wrong screen.",
            "Renewals are not a checkout problem. People abandon them for a different reason — not knowing what they already agreed to.",
        ],
    },
    {
        "slug": "landing-pages-dorna",
        "prototype": "prototypes/dorna/landing/index.html",
        "outcome": 'Subscription landings for two championships',
        "seo_title": 'Designing VideoPass Landing Pages',
        "seo_desc": 'Designing the VideoPass subscription landings for MotoGP and WorldSBK from 2016 to 2021, plus how I would redesign them today.',
        "revisit": {
            "intro": "The original landings were built season by season around big race photography and a row of plan boxes. Today I'd make the decision easier rather than louder: one page that answers price, schedule and the doubts people have before paying.",
            "changes": [
                "Plans compared on what the season costs, with the best value marked and its per-round price spelled out.",
                "What's included as six plain facts instead of marketing copy around photos.",
                "The next round's schedule in the visitor's local time, so the page answers \"when can I watch\".",
                "Renewal and cancellation explained before checkout, in the fine print and in the FAQ.",
            ],
            "images": [
                ("revisit-landing", "Subscribe landing, desktop — plans, what's included, this weekend's schedule and the questions people ask before paying.", "wide"),
            ],
            "note": "A personal 2026 revisit of my own work, not what shipped. Prices are the original ones; dates and schedule are illustrative. No race photography is used.",
        },
        "cover_img": "assets/img/landing-pages-dorna/cover.webp",
        "tag": "Ecommerce",
        "title": "Designing High-Conversion Landing Pages for Dorna Sports",
        "subtitle": "Enhancing User Engagement and Subscription Rates for MotoGP and WorldSBK",
        "role": "UI/UX design",
        "category": "Ecommerce",
        "company": "Dorna Sports",
        "website": 'https://www.motogp.com',
        "illustration": "landing",
        "intro": [
            "Between 2016 and 2021, I collaborated with Dorna Sports to design and optimize landing pages for MotoGP and WorldSBK VideoPass subscriptions.",
            "By focusing on user-centered design principles and iterative testing, we achieved significant improvements in user engagement and conversion rates.",
        ],
        "context": "Dorna Sports aimed to increase subscriptions for their MotoGP and WorldSBK VideoPass services. However, the existing landing pages lacked visual appeal and clear calls to action, resulting in suboptimal performance.",
        "problem": [
            "Low conversion rates due to unengaging landing pages.",
            "Lack of clear communication of the value of the VideoPass services.",
            "Poor user experience and navigation on the landing pages.",
        ],
        "objective": "Redesign the landing pages to improve visual appeal, user experience, and conversion rates for the VideoPass services.",
        "responsibilities": [
            "Conduct user experience analyses to identify pain points and areas for improvement.",
            "Create interactive prototypes and wireframes to visualize design solutions.",
            "Design and implement visually engaging and user-friendly landing pages.",
        ],
        "research": [
            ("UX analyses", "Conducted to identify pain points and areas for improvement."),
            ("A/B testing", "Utilized to evaluate different design approaches and determine the most effective solutions."),
        ],
        "design_blocks": [
            ("Design", "Created interactive prototypes and wireframes to visualize user flows and iterate on designs quickly, designed visually engaging layouts that effectively communicated the value of the VideoPass services, including highlighting key features (access to live and on-demand races, exclusive content, and availability in various territories), user experience optimization (intuitive navigation and clear call-to-action buttons to guide users through the subscription process), and responsive design (ensured optimal viewing experiences across all devices: desktop, tablet, mobile)."),
            ("Implementation", "Collaborated with development teams to implement the redesigned landing pages, and monitored user engagement and conversion rates post-launch to measure the impact of the changes."),
        ],
        "impact": [
            ("Increased user engagement", "The visually engaging layouts and multimedia elements captured users' attention and interest."),
            ("Higher subscription rates", "The clear calls to action and intuitive navigation led to improved conversion rates."),
            ("Enhanced user experience", "The responsive design ensured a seamless experience across all devices."),
        ],
        "qualitative": [],
        "learnings": [
            "A/B testing is a powerful tool for identifying effective design improvements.",
            "Visual appeal and clear communication of value are critical for driving conversions.",
            "Responsive design ensures a consistent and optimal experience across devices.",
        ],
    },
    {
        "slug": "roku-tv-app",
        "prototype": "prototypes/dorna/roku/index.html",
        "outcome": 'The first MotoGP app for Roku TV',
        "seo_title": 'Designing a MotoGP App for Roku TV',
        "seo_desc": 'Designing MotoGP’s TV app for Roku: live races, the archive and a five-button remote, plus how I would redesign it today.',
        "revisit": {
            "intro": "The Roku app had to work with five buttons from across a room. Revisited, the same rules lead somewhere simpler: the live race owns the screen when there is one, and nobody has to type with a remote.",
            "changes": [
                "A live race takes over the home screen, with the lap count and one focused action: watch.",
                "Focus is unmistakable — the focused button turns white and glows, readable from a sofa.",
                "Continue watching shows how much is left, so the archive doesn't feel like homework.",
                "Signing in uses a code or a QR on your phone instead of an on-screen keyboard.",
            ],
            "images": [
                ("revisit-home", "Home during a live race — the race owns the screen; focus is on Watch live.", "wide"),
                ("revisit-signin", "Sign in with a code or a QR, no typing with the remote.", "wide"),
            ],
            "note": "A personal 2026 revisit of my own work, not what shipped. Built on the original navigation; no new research. Thumbnails are placeholders.",
        },
        "outcome": "VideoPass brought to living-room TV",
        "cover_img": "assets/img/roku-tv-app/cover.webp",
        "tag": "TV App",
        "title": "Designing the Dorna Sports TV App for Roku",
        "subtitle": "Enhancing the Viewing Experience for MotoGP Fans",
        "role": "Lead designer — TV app for Roku",
        "authorship": "I owned the UX research, personas and the full interface for the TV platform. The Roku build was done by the development team; I reviewed it against the designs.",
        "category": "TV App",
        "company": "Dorna Sports",
        "website": 'https://www.motogp.com',
        "illustration": "tv",
        "intro": [
            "I led the design of the Dorna Sports TV App for Roku, aiming to deliver an immersive and user-friendly experience for MotoGP enthusiasts.",
            "This project involved comprehensive UX research, user experience design, and UI design to meet the diverse needs of a global audience.",
        ],
        "context": "Dorna Sports aimed to expand its digital presence by offering a dedicated TV app on the Roku platform. The goal was to provide fans with seamless access to live races, on-demand content, and exclusive features.",
        "problem": [
            "MotoGP fans on Roku had no app at all — the only route to a race was a browser on another device.",
            "Three kinds of content had to share one home: a race happening right now, an archive going back years, and extras. They compete for the same space and only one of them is urgent.",
            "A TV is driven with five buttons from across a room. Patterns that work with a cursor — hover, dense menus, small targets — are unusable there.",
            "A global audience meant someone always lands mid-season, mid-weekend, in the wrong timezone.",
        ],
        "objective": "Design and develop a Roku TV app with an intuitive interface that provides seamless access to live races, on-demand content, and personalized features.",
        "responsibilities": [
            "Conduct UX research to understand user preferences and industry standards.",
            "Develop user personas to guide the design process.",
            "Design a clean and intuitive interface with personalized content and seamless navigation.",
            "Ensure high-quality streaming for an immersive viewing experience.",
        ],
        "research": [
            ("User interviews", "Conducted to understand fan preferences and pain points."),
            ("Competitive analysis", "Performed to identify industry standards and best practices."),
            ("User personas", "Developed to represent key user groups and guide design decisions."),
        ],
        "design_blocks": [
            ("Design", "Created a clean and intuitive interface that allowed users to easily navigate through live events, past races, and exclusive content, designed personalized content features, enabling users to customize their viewing experience by selecting favorite riders and teams and receiving tailored content recommendations, developed a user-friendly menu structure for quick access to various content categories and settings, and ensured high-quality streaming by optimizing video playback for a smooth and immersive viewing experience."),
            ("Implementation", "Collaborated with development teams to build and launch the Roku TV app, and conducted usability testing to validate the design and gather feedback for improvements."),
        ],
        "impact": [
            ("No funnel data on this one", "Unlike the renewal work, I never got access to the platform analytics — so what follows is qualitative, and I\'d rather say that than dress it up."),
            ("Positive user feedback", "The app was received well for its navigation and how quickly you could get to a race — reported through the support channel, not measured."),
            ("Enhanced digital presence", "The app expanded Dorna Sports' digital offerings, providing fans with a dedicated platform to engage with MotoGP content."),
            ("A shorter path to the race", "Favourite riders and teams turned the common case — \"is my rider on?\" — into one click from the home screen."),
        ],
        "qualitative": [],
        "learnings": [
            "Designing for a remote control strips a design back to essentials. With five buttons and no pointer, every extra level of navigation is felt immediately — it taught me more about hierarchy than any desktop project had.",
            "\"What is on now\" has to win the screen. The archive is bigger and more impressive, and almost nobody opens the app for it.",
            "Letting fans pick riders and teams was less about personalisation as a feature and more about shortening the path: a favourite turns a browse into a single click.",
        ],
    },
    {
        "slug": "email-marketing-dorna",
        "cover_img": "assets/img/email-marketing-dorna/cover.webp",
        "tag": "Marketing and Social",
        "title": "Optimizing Email Marketing Campaigns for Dorna Sports",
        "subtitle": "User Engagement and Conversion Rates through Strategic Design",
        "role": "UI/UX design",
        "category": "Marketing and Social",
        "company": "Dorna Sports",
        "website": 'https://www.motogp.com',
        "illustration": "email",
        "intro": [
            "I led the design and optimization of email marketing campaigns for Dorna Sports, focusing on MotoGP and WorldSBK audiences.",
            "By implementing user-centered design principles and conducting A/B testing, we achieved significant improvements in user engagement and conversion rates.",
        ],
        "context": "Dorna Sports aimed to increase user engagement and conversion rates through their email marketing campaigns. However, the existing emails lacked visual appeal and clear calls to action, resulting in suboptimal performance.",
        "problem": [
            "Low engagement and conversion rates due to unappealing email designs.",
            "Lack of clear calls to action and effective communication of content value.",
            "Poor readability and usability of the email campaigns.",
        ],
        "objective": "Redesign the email marketing campaigns to improve visual appeal, readability, and user engagement, ultimately increasing conversion rates.",
        "responsibilities": [
            "Conduct comprehensive analyses of the user experience with email campaigns.",
            "Design visually engaging and functional email templates.",
            "Optimize email content and structure to enhance readability and usability.",
        ],
        "research": [
            ("User experience analyses", "Conducted to identify pain points and areas for improvement in the existing email campaigns."),
            ("Engagement and conversion data", "Collected and analyzed data on user engagement and conversion rates to inform design decisions."),
        ],
        "design_blocks": [
            ("Design", "Created interactive prototypes and email templates to serve as the foundation for visually appealing and functional email campaigns, designed visually engaging layouts that effectively communicated the value of the content, including clear calls to action to guide users toward desired actions and improved readability and usability through optimized content structure and design, and implemented A/B testing to evaluate different design approaches and determine the most effective solutions."),
            ("Implementation", "Collaborated with the marketing team to implement the redesigned email campaigns, and monitored user engagement and conversion rates post-launch to measure the impact of the changes."),
        ],
        "impact": [
            ("Increased user engagement", "The visually appealing layouts and clear calls to action captured users' attention and encouraged interaction."),
            ("Higher conversion rates", "The optimized email content and structure led to improved conversion rates."),
            ("Enhanced user satisfaction", "The improved readability and usability of the email campaigns resulted in higher user satisfaction."),
        ],
        "qualitative": [],
        "learnings": [
            "Visual appeal and clear calls to action are critical for driving user engagement and conversions.",
            "User experience analysis is essential for identifying pain points and guiding design improvements.",
            "A/B testing helps determine the most effective design approaches.",
        ],
    },
    {
        "slug": "desigual-product-card",
        "seo_title": "Redesigning Desigual's Product Card",
        "seo_desc": "Redesigning the product card on Desigual's product detail page to present garments better and lift conversion, with the results measured.",
        "outcome": "23% conversion lift, A/B tested",
        "cover_img": "assets/img/desigual-product-card/cover.webp",
        "tag": "Ecommerce",
        "title": "Redesigning Desigual's Product Card on the PDP",
        "subtitle": "Optimizing Product Presentation to Boost Conversion Rates",
        "role": "Lead designer — product card redesign",
        "authorship": "I led the research, wireframes and final design of the card. The A/B test was set up with the e-commerce analytics team, and front-end development was in-house.",
        "category": "Ecommerce",
        "company": "Desigual",
        "website": 'https://www.desigual.com',
        "illustration": "product-card",
        "intro": [
            "I led the redesign of Desigual's product card on their e-commerce platform.",
            "The goal was to create a more engaging and user-friendly interface that would enhance the shopping experience and increase conversion rates.",
        ],
        "context": "Desigual's existing product card lacked visual appeal and intuitive navigation, leading to user frustration and lower sales. The design failed to effectively highlight product features and guide users toward making a purchase.",
        "problem": [
            "The card showed the garment small and flat — on a brand whose entire proposition is pattern and colour.",
            "There was no way to inspect anything: no zoom, no switching colourway without leaving the card.",
            "The essentials were not available at a glance, so shoppers had to dig to find out what the product actually was.",
            "The call to action did not stand out, which left the path from interest to basket unclear.",
        ],
        "objective": "Redesign the product card to improve visual appeal, usability, and user engagement, ultimately increasing conversion rates.",
        "responsibilities": [
            "Conduct user research to identify pain points and gather insights.",
            "Collaborate with cross-functional teams to develop wireframes and prototypes.",
            "Design a clean and intuitive product card that highlights product features and facilitates easy navigation.",
        ],
        "research": [
            ("User interviews and usability testing", "Conducted to identify pain points and gather insights into user behavior."),
            ("User feedback analysis", "Analyzed to understand the key areas for improvement in the existing product card."),
        ],
        "design_blocks": [
            ("Design", "Developed wireframes and prototypes in collaboration with cross-functional teams, focusing on a clean and intuitive design, designed a visually appealing product card with high-quality images to showcase products effectively, clear product descriptions to provide essential information at a glance, and prominent call-to-action buttons to guide users toward making a purchase, and implemented interactive elements, such as zoom-in capabilities and color selection options, to enhance user engagement."),
            ("Implementation", "Collaborated with development teams to implement the redesigned product card, and conducted A/B testing to validate the effectiveness of the new design."),
        ],
        "impact": [
            ("Increased user interaction", "The interactive elements and high-quality visuals captured users' attention and encouraged engagement."),
            ("23% increase in conversion rates", "A/B tested against the previous product card on live traffic — the redesign was rolled out only after it won."),
            ("Improved user satisfaction", "The clean design and intuitive navigation enhanced the overall shopping experience."),
        ],
        "qualitative": [],
        "gallery_dir": "desigual-product-card",
        "gallery_ext": "svg",
        "gallery": [
            ("anatomy", "What changed on the card, and why each change earned its place — validated by A/B test before rollout."),
        ],
        "learnings": [
            "On a brand built on print and colour, zoom and colour switching were not embellishments — they were the product information.",
            "The A/B test is what made the redesign defensible. Without it, 23% would have been a story about my taste.",
            "Setting the test up with the e-commerce analytics team is the only reason the number means anything.",
        ],
    },
    {
        "slug": "desigual-store-locator",
        "cover_img": "assets/img/desigual-store-locator/cover.webp",
        "tag": "Ecommerce",
        "title": "Designing Desigual's Store Locator to Improve Accessibility",
        "subtitle": "How to integrate a new store locator into the mobile App.",
        "role": "UI/UX design",
        "category": "Ecommerce",
        "company": "Desigual",
        "website": 'https://www.desigual.com',
        "illustration": "map",
        "intro": [
            "In 2014, I spearheaded the design of Desigual's store locator feature on their website and mobile app.",
            "The objective was to provide users with an intuitive tool to find nearby stores, thereby bridging the gap between online and offline shopping experiences.",
        ],
        "context": "Users faced difficulties locating Desigual stores due to the lack of an efficient digital tool. This led to frustration and missed opportunities for both customers and the brand.",
        "problem": [
            "No user-friendly tool to help customers find nearby Desigual stores.",
            "Lack of detailed store information (e.g., hours, available collections).",
            "Missed opportunities to drive foot traffic to physical stores.",
        ],
        "objective": "Design and develop a user-friendly store locator tool that integrates geolocation services and provides detailed store information to improve customer experience and increase foot traffic.",
        "responsibilities": [
            "Analyze user behavior and gather feedback to understand customer needs.",
            "Collaborate with the development team to design and implement the tool.",
            "Ensure the tool is intuitive, functional, and provides value to users.",
        ],
        "research": [
            ("User behavior analysis", "Conducted alongside customer feedback gathering to identify pain points and understand user needs."),
            ("Key feature identification", "Identified key features required for the store locator, such as geolocation, search filters, and detailed store information."),
        ],
        "design_blocks": [
            ("Design", "Designed a user-friendly interface that integrated geolocation services to help users find the nearest stores effortlessly, developed an interactive map with search filters (e.g., by location, store type) to enhance usability, and included detailed store information, such as hours of operation, available collections, and contact details, to provide a comprehensive user experience."),
            ("Implementation", "Collaborated with the development team to build and launch the store locator tool, and conducted usability testing to ensure the tool met user needs and expectations."),
        ],
        "impact": [
            ("Improved user satisfaction", "The intuitive design and detailed store information made it easier for users to locate stores."),
            ("Increased foot traffic", "The tool successfully drove more customers to physical stores, boosting in-store sales."),
            ("Enhanced customer experience", "The integration of digital solutions improved the overall shopping experience for Desigual customers."),
        ],
        "qualitative": [],
        "learnings": [
            "Geolocation services are essential for creating user-friendly store locator tools.",
            "Detailed store information (e.g., hours, collections) adds significant value for users.",
            "Usability testing ensures that digital tools meet user needs and deliver a seamless experience.",
        ],
    },
]

CAREER = [
    ("2025 / Pres.", "BASF Digital Solutions / Senior Product Designer",
     "Senior Product Designer specialized in Design Systems, helping the organization create scalable digital experiences by connecting Product, Design and Engineering. I define and evolve design systems, build and document reusable component libraries, and create UX standards and design guidelines. Working closely with Product Owners, UX teams and developers, I transform business requirements into scalable digital experiences, drive adoption of design systems across products and teams, and continuously improve design-to-development workflows. The role combines UX design, design system strategy, stakeholder collaboration and design operations to ensure consistency across products while accelerating delivery for both designers and developers."),
    ("2023 / 2024", "Inari.io / Product Designer",
     "Led the design of ORCA, a reinsurance SaaS platform, transforming complex data into optimised and automated designs and workflows, which increased operational efficiency by 25%. Designing wireframes, prototypes and mockups for development with Figma. Created user flows and navigation with Miro. Conducted user research (interviews, card sorting and other research methods). Actively participated in Design thinking ceremonies with Stakeholders, BO's and users. Worked on creating and updating the design system for Inari, developing and designing new components using atomic design."),
    ("2021 / 2023", "Bolttech / Product Designer",
     "Focused on improving user experiences and operational efficiency, I redesigned B2B partner portals for insurance and hearing aids, cutting access times by 15% and streamlining the tasks service teams ran every day. Collaborating with stakeholders, I helped develop a SaaS Supply Chain system that improved operational efficiency by 40% and created B2C portals for partners like Orange, Fnac, and Backmarket. My work also included integrating automation into the CRM through a new email template management tool and conducting user research using A/B testing to guide design decisions. Additionally, I contributed to Bolttech's design system, crafting scalable components and tokens documented in Zeroheight."),
    ("2016 / 2021", "Dorna Sports / UX UI Designer",
     "I designed the MotoGP™ VideoPass player across all platforms, improving video streaming and transcription efficiency by 20%. By reviewing and redesigning the user renewal system, we increased retention rates by 17% and lead conversions by 15%. Collaborating with developers, I created the Roku TV app and contributed to the Apple TV app design, ensuring seamless navigation and usability. My work also included developing promotional websites for various cups and designing an internal SaaS for event and calendar management, incorporating user feedback for continuous improvement. Additionally, I enhanced Motogp.com with new pages like Riders and Calendar and executed acquisition campaigns, landing pages, and social media content to boost event promotion and engagement."),
    ("2013 / 2016", "Desigual / UX UI Designer",
     "I led the redesign of Desigual's product card on the Product Detail Page (PDP), using user research and flow analysis to create wireframes and designs that boosted conversion rates by 23% through personalized recommendations and dynamic content. I introduced new features for desigual.com, including a web player and HTML5 integration for desktop and mobile, and designed and adapted the new Desigual app. Working closely with country managers, I helped launch localized sites for various markets. Additionally, I designed landing pages for user acquisition and developed social media campaigns, enhancing brand visibility and engagement."),
    ("2011 / 2013", "Bershka / Digital Designer",
     "In September 2011, our team launched the first bershka.com website, marking a milestone for the brand's digital presence. I led the digital retouching team, optimizing images for the e-commerce platform and retouching global lookbooks and photo campaigns. Additionally, I created and designed digital marketing campaigns and content, contributing to the platform's worldwide success. My work also included designing and editing videos for global marketing campaigns, ensuring a cohesive and impactful digital strategy."),
    ("2006 / 2011", "TeleToledo TV / Post Production",
     "In my first year at TeleToledo, I worked as a graphic designer, creating impactful online and offline campaigns. As my expertise grew, I transitioned to motion graphics, leading post-production and graphic editing projects for television. I also managed all visual content, including bumpers, sketches, and the company's graphic production."),
]

# Who wrote each recommendation, in the same order as FEEDBACK. They are public
# on LinkedIn, but a name only goes here once Javi has confirmed it — never guess.
# Fill a slot with {"name": "...", "role": "..."}; None shows "LinkedIn recommendation".
# Roles describe the relationship as LinkedIn states it, not the person's current headline.
FEEDBACK_AUTHORS = [
    {"name": "Diogo Melo", "role": "Managed Javier directly at Bolttech"},
    {"name": "Anna Witteveen", "role": "Product Manager · Managed Javier directly at i-surance (later Bolttech)"},
    {"name": "Ana Martín Domínguez", "role": "UX-UI Designer · Same team at Inari · Translated from Spanish"},
    {"name": "Sergio de Candelario Delgado", "role": "Senior Backend Engineer · Same team at Bolttech"},
]

FEEDBACK = [
    # Other people's words, taken from the LinkedIn recommendations Javi pasted in 11/2026.
    # Do not paraphrase or "improve" them. Two honest exceptions, both labelled on the page:
    #  - Diogo's is an excerpt of whole sentences; "[…]" marks what was left out.
    #  - Ana wrote hers in Spanish; this is a close translation, and her role line says so.
    # The home shows these four (two managers, a design-system peer, an engineer) in a 2x2
    # grid. To swap one in from FEEDBACK_RESERVE, replace the text and its author together.
    "I had the privilege of working with Javier during the merger between i-surance and bolttech, and I can confidently say he is a fantastic colleague. […] After joining the bolttech design team, Javier seamlessly became part of the daily activities within the EU squad. He adapted quickly, contributing with insight, creativity, and a strong work ethic. He consistently met his goals, always demonstrating his passion for design and delivering value to the team.",
    "Javier is a designer who isn’t afraid to take on big challenges. He’s reliable, capable, creative and always keen to generate a consistent and delightful user experience. He’s happy to take ownership, collaborating with product management and engineering to plan and deliver user experiences that deliver value, helping drive business objectives and establishing and improving user metrics. He’s a great team player and fun to work with!",
    "Javier and I worked at Inari for 9 months and, although we weren't on the same project, we shared common topics around our design system. Throughout that time we always collaborated smoothly and very pleasantly. Javier has very good ideas, is a highly experienced designer and knows Figma in depth. I would also like to highlight his friendliness, adaptability and positive attitude. It's a pleasure to have someone like that on the team.",
    "I've had the pleasure of collaborating with Javi, an exceptional colleague with remarkable skills. He's skilled in Figma and creating mockups, and his ability to coordinate with the front-end team is unparalleled. He's dedicated and team-oriented, and his work ethic has propelled us to incredible heights. Javi is an invaluable asset to any team.",
]

# Recommendations kept verbatim but not shown on the site. Not rendered anywhere.
FEEDBACK_RESERVE = [
    {"name": "Marta Jurado", "relation": "Senior to Javier, not his direct manager (04/2024)",
     "text": "Based on my interaction with Javier, I can confidently recommend him for any role requiring collaboration and teamwork. He's really easy to work with and highly collaborative, fitting into team dynamics while also capable of working independently when needed.\n\nOne of Javier's qualities is his proactive approach to problem-solving. He's always striving to improve processes and suggests innovative solutions to challenges. Additionally, his ability to quickly grasp business rules and operate autonomously is remarkable, showing that he doesn't require constant supervision."},
    {"name": "Xesca Alabart", "relation": "Managed Javier directly (04/2019)",
     "text": "Javier loves to design. If you give him time he for sure will surprise you with neat design for your web or advertisement. Was a pleasure to work with him."},
    {"name": "Maria Rovira Cisa", "relation": "Same team (04/2015) — original in Spanish",
     "text": "Javi es un gran team player. Trabajar con él es siempre sinónimo de buen ambiente y entendimiento. Es un diseñador altamente imaginativo y gran retocador de imágenes, rápido en el aporte de ideas, siempre está al tanto de las últimas tecnologías del sector, y nunca se cansa de aprender y reciclarse. Tenerle en el equipo es gratificante."},
]

PROCESS_STEPS = [
    ("Find the real problem", "01", "The brief is rarely the problem. I start by asking who is actually stuck and what they do instead today — the workaround usually tells you more than the request did."),
    ("Draw the smallest version", "02", "I'd rather ship a narrow thing that works than a complete thing that waits. Scope is a design decision, so I make it deliberately and early."),
    ("Go and look", "03", "Interviews help, but watching someone work helps more. Most of what I've fixed came from seeing a workaround nobody had thought to mention."),
    ("Build something to react to", "04", "Prototypes beat descriptions. When the question is about density or rhythm I build it in HTML, because you can't feel a layout from a static frame."),
    ("Test before it's finished", "05", "Testing a design you're already attached to is theatre. I put it in front of people while changing it is still cheap."),
    ("Measure, then say so", "06", "A number only counts if you can say how it was measured. Everything on this site comes with its source — that's the point of the whole thing."),
]


# ---------------------------------------------------------------------------
# Portfolio curation
# ---------------------------------------------------------------------------
# Retired from the site: pre-2016 work and marketing-led pieces that don't
# support a senior design-systems profile. The case files stay in git history;
# they're simply not published or linked any more.
_RETIRED = {
    "email-marketing-dorna",    # marketing campaigns, off-target for the role
    "desigual-store-locator",   # 2014, too old to represent current practice
}

# Deliberate order: design-system work first, then SaaS depth, then the rest.
_ORDER = [
    "basf-design-system",       # current DS leadership — the lead card
    "basf-customer-portal",                # the product that system runs on, multi-market
    "vetlane",                  # public concept: system + portal + app, fully showable
    "velomend",                 # public concept: rules engine + admin tool, fully showable
    "bolttech-design-system",   # DS contribution: components, tokens, docs
    "familyhub",                # end-to-end ownership, design + build
    "saas-supply-chain",        # SaaS product depth, 40%
    "partner-portals",          # B2B/B2C at scale, 15%
    "payment-renewal",          # measured retention work, 17% — with 2026 revisit
    "landing-pages-dorna",      # back with a 2026 revisit
    "roku-tv-app",              # back with a 2026 revisit
    "saas-process-modeling",    # AI-assisted product design
    "desigual-product-card",    # e-commerce conversion, 23%
]

_by_slug = {p["slug"]: p for p in PROJECTS if p["slug"] not in _RETIRED}
PROJECTS = [_by_slug[s] for s in _ORDER if s in _by_slug]

# How many cases the home page shows (UXfolio: most reviewers prefer 3–4).
HOME_FEATURED = 4
