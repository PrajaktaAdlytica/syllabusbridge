from html import escape


def icon(name):
    return f'<svg aria-hidden="true" class="glyph" viewBox="0 0 24 24"><use href="/assets/icons.svg#{name}"/></svg>'


MODULES = [
    ('syllabus-index', 'Syllabus Index', 'Find the dated source.', 'book'),
    ('course-equivalency', 'Course Equivalency', 'Compare the receiving rule.', 'compare'),
    ('faculty-review', 'Faculty Review', 'Resolve an academic question.', 'faculty'),
    ('transfer-agreement-monitor', 'Transfer Agreement Monitor', 'Trace the affected agreement.', 'agreement'),
]
RESOURCES = [
    ('/resources/', 'Reading library', 'folder'), ('/results/', 'Pilot scorecard', 'lab'),
    ('/about/', 'About SyllabusBridge', 'platform'), ('/contact/', 'Contact', 'mail'),
]


def nav(path, mark):
    current = '/' + path.strip('/') + '/' if path.strip('/') else '/'
    def link(url, name, glyph='', cls='', sub=''):
        active = ' aria-current="page"' if url == current else ''
        label = f'<span>{escape(name)}<small>{escape(sub)}</small></span>' if sub else escape(name)
        return f'<a href="{url}" class="{cls}"{active}>{icon(glyph) if glyph else ""}{label}</a>'
    modules = ''.join(link(f'/products/{slug}/', name, glyph, 'module-link', sub) for slug,name,sub,glyph in MODULES)
    resources = ''.join(link(url,name,glyph,'resource-link') for url,name,glyph in RESOURCES)
    return f'''<header class="nav"><div class="navin">
<a class="brand" href="/">{mark}</a>
<button type="button" class="mobile-menu" aria-expanded="false" aria-controls="navlinks">{icon('menu')}{icon('close')}Menu</button>
<nav id="navlinks" aria-label="Main navigation" data-lenis-prevent>
<details name="main-nav"><summary>Products{icon('chevron')}</summary><div class="drop product-drop">
<div class="module-links">{modules}</div><div class="drop-base">{link('/products/', 'All products')}{link('/platform/', 'Shared platform')}{link('/demo/', 'Case workbench','cases')}</div></div></details>
{link('/#how-ai-helps','How AI helps')}{link('/solutions/','Use cases')}{link('/pricing/','Pricing')}
<details name="main-nav"><summary>Resources{icon('chevron')}</summary><div class="drop resource-drop">{resources}</div></details>
{link('/sign-in/','Sign in','sign-in','signin')}{link('/pilot/','Request a pilot','pilot','button')}</nav></div></header>'''


def footer(mark):
    groups = [
        ('Products', 'book', [(f'/products/{slug}/',name) for slug,name,_,_ in MODULES]),
        ('Review & evaluation', 'compare', [('/demo/', 'Case workbench'), ('/request-demo/', 'Guided demo'), ('/results/', 'Evaluation scorecard'), ('/pricing/', 'Pricing'), ('/pilot/', 'Paid pilot')]),
        ('Company', 'platform', [('/about/', 'About SyllabusBridge'), ('/news/gama-vc-funding/', 'Funding news'), ('/resources/', 'Reading library'), ('/trust/', 'Trust & permissions'), ('/contact/', 'Contact'), ('/sources/', 'Sources')]),
    ]
    columns = ''.join(f'<div><h2>{icon(glyph)}{title}</h2><ul>'+''.join(f'<li><a href="{url}">{escape(name)}</a></li>' for url,name in links)+'</ul></div>' for title,glyph,links in groups)
    return f'''<footer class="colophon"><div class="wrap">
<div class="colophon-grid"><div class="publisher"><a class="brand" href="/">{mark}</a>
<p>Evidence for transfer credit review.</p><address>Ostrów Mazowiecka County<br>POLAND<br><span>hello@syllabusbridge.com</span></address><img class="bridge-print" src="/assets/bridge-colophon.svg" width="960" height="180" alt="" loading="lazy"></div>
<nav class="foot-directory" aria-label="Footer navigation">{columns}</nav></div>
<div class="imprint"><span>© 2026 SyllabusBridge</span><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a class="to-top" href="#top">{icon('top')}Back to top</a></div>
</div></footer>'''
