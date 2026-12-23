import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { allPages, pageUrl, imageUrlFor, type PageMeta } from './src/routes';
import { articles } from './src/blog';

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Swap the head tags of the built index.html so every route has its own title, description, canonical and Open Graph data. */
function headFor(html: string, page: PageMeta): string {
  const image = esc(imageUrlFor(page.image));
  const url = pageUrl(page.path);
  const replacements: Array<[RegExp, string]> = [
    [/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`],
    [/<meta name="description" content="[^"]*" ?\/?>/, `<meta name="description" content="${esc(page.description)}" />`],
    [/<meta property="og:title" content="[^"]*" ?\/?>/, `<meta property="og:title" content="${esc(page.title)}" />`],
    [/<meta property="og:description" content="[^"]*" ?\/?>/, `<meta property="og:description" content="${esc(page.description)}" />`],
    [/<meta property="og:type" content="[^"]*" ?\/?>/, `<meta property="og:type" content="${page.type}" />`],
    [/<meta property="og:url" content="[^"]*" ?\/?>/, `<meta property="og:url" content="${url}" />`],
    [/<meta property="og:image" content="[^"]*" ?\/?>/, `<meta property="og:image" content="${image}" />`],
    [/<meta name="twitter:title" content="[^"]*" ?\/?>/, `<meta name="twitter:title" content="${esc(page.title)}" />`],
    [/<meta name="twitter:description" content="[^"]*" ?\/?>/, `<meta name="twitter:description" content="${esc(page.description)}" />`],
    [/<meta name="twitter:image" content="[^"]*" ?\/?>/, `<meta name="twitter:image" content="${image}" />`],
    [/<link rel="canonical" href="[^"]*" ?\/?>/, `<link rel="canonical" href="${url}" />`],
  ];
  let out = html;
  for (const [pattern, value] of replacements) {
    if (!pattern.test(out)) throw new Error('index.html is missing a head tag matching ' + pattern);
    out = out.replace(pattern, value);
  }
  return out;
}

function pinterestTag(tagId: string): string {
  return (
    '<script>!function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[],n.version="3.0";var t=document.createElement("script");t.async=!0,t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");' +
    `pintrk('load','${tagId}');pintrk('page');</script>`
  );
}

function sitePages(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const tagId = (env.VITE_PINTEREST_TAG_ID || '').replace(/[^0-9]/g, '');
  const analytics = env.VITE_DISABLE_VERCEL_ANALYTICS !== '1';
  return {
    name: 'good-find-site-pages',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // Only the production build gets tracking snippets, never the dev server.
        if (!ctx.bundle) return html;
        let extra = '';
        if (analytics) extra += '<script defer src="/_vercel/insights/script.js"></script>';
        // The tag is already hardcoded in index.html; only inject from the env var if it is missing, so it never loads twice.
        if (tagId && !html.includes('s.pinimg.com/ct/core.js')) extra += pinterestTag(tagId);
        return extra ? html.replace('</head>', '    ' + extra + '\n  </head>') : html;
      },
    },
    // Runs after Vite has written dist/, so index.html (with hashed asset links) already exists.
    writeBundle(options) {
      const outDir = options.dir ?? 'dist';
      const source = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const page of allPages) {
        const html = headFor(source, page);
        const file = join(outDir, page.path, 'index.html');
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
      const dates = new Map(articles.map(a => ['blog/' + a.slug, new Date(a.published + ' UTC').toISOString().slice(0, 10)]));
      const urls = allPages
        .map(p => {
          const lastmod = dates.get(p.path);
          return '  <url><loc>' + pageUrl(p.path) + '</loc>' + (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') + '</url>';
        })
        .join('\n');
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n',
      );
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [sitePages(mode)],
  build: {
    outDir: 'dist',
    target: ['chrome87', 'edge88', 'firefox78', 'safari14'],
  },
}));
