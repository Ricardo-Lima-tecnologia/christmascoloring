import {writeFileSync,readFileSync} from 'node:fs';
import {loadEnv} from 'vite';
const raw=process.env.VITE_SITE_URL || loadEnv('production',process.cwd(),'VITE_').VITE_SITE_URL || ''; let url=''; try {const u=new URL(raw);if(u.protocol==='https:')url=u.origin+u.pathname.replace(/\/$/,'')}catch{}
writeFileSync('dist/robots.txt',url?`User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${url?`<url><loc>${url.replaceAll('&','&amp;')}</loc></url>`:''}</urlset>`);
if(url){let h=readFileSync('dist/index.html','utf8'); h=h.replace('</head>',`<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/><meta property="og:image" content="${url}/images/christmas-coloring-bundle.webp"/><meta property="og:image:width" content="1536"/><meta property="og:image:height" content="1024"/></head>`);writeFileSync('dist/index.html',h)}
