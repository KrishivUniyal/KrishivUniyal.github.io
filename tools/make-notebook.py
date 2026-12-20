# Builds notebook.html (white notebook skin) from index.html
import re
src='/mnt/project-files/portfolio/index.html'; out='/mnt/project-files/portfolio/notebook.html'
s=open(src).read(); css=open('/mnt/project-files/portfolio/tools/nb.css').read()
s=s.replace('</head>','<style id="nb">\n'+css+'</style>\n</head>',1)
s=s.replace('img/sk-','img/nk-').replace('img/hero-sketch.webp','img/nk-hero-sketch.webp')
s,n=re.subn(r'(<svg class="skyline".*?</svg>)',r'\1<img class="skyink" src="img/nk-hero-sketch.webp" alt="" aria-hidden="true" loading="lazy">',s,count=1,flags=re.S)
assert n==1
open(out,'w').write(s); print('ok',len(s))
