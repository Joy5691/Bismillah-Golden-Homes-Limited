// Server rules that guard the pictures and films. Our own pages may load them. Opening one by its address, putting it on another site,
// or fetching it with a download program leads to the home page instead. Search engines and link previews (Google, Facebook, WhatsApp) may still see them.
const DIRS = 'film|hero|turn|proj|shots|stage|time|map|goods', BOTS = 'Googlebot|Google-InspectionTool|bingbot|DuckDuckBot|facebookexternalhit|Facebot|WhatsApp|Twitterbot|LinkedInBot|TelegramBot|Slackbot|Discordbot|Applebot';
export const refuse = (url, h) => new RegExp(`^/assets/(${DIRS})/`).test(url) && !/\/og\.webp$/.test(url) && !new RegExp(BOTS, 'i').test(h['user-agent'] || '') && (h['sec-fetch-dest'] === 'document' || h['sec-fetch-site'] === 'cross-site' || (!h['sec-fetch-site'] && !h.referer));
// ordinary web hosting (cPanel, Apache, LiteSpeed)
export const htaccess = `# made by build.mjs from hosting.mjs
Options -Indexes
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTP_USER_AGENT} !(${BOTS}) [NC]
RewriteCond %{REQUEST_URI} !/og\\.webp$
RewriteCond %{HTTP:Sec-Fetch-Dest} =document [OR]
RewriteCond %{HTTP:Sec-Fetch-Site} =cross-site [OR]
RewriteCond %{HTTP:Sec-Fetch-Site}%{HTTP_REFERER} ^$
RewriteRule ^assets/(${DIRS})/ / [R=302,L]
</IfModule>
`;
// Vercel. It reads vercel.json from the top folder of the project, so build.mjs writes it there; the finished pages are in site/.
const bot = { type: 'header', key: 'user-agent', value: `.*(${BOTS}).*` }, rule = (has, missing = []) => ({ source: `/assets/:d(${DIRS})/:f((?!.*og\\.webp$).*)`, destination: '/', permanent: false, ...(has.length ? { has } : {}), missing: [bot, ...missing] });
export const vercel = JSON.stringify({ framework: null, buildCommand: 'npm run build', outputDirectory: 'site', redirects: [rule([{ type: 'header', key: 'sec-fetch-dest', value: 'document' }]), rule([{ type: 'header', key: 'sec-fetch-site', value: 'cross-site' }]), rule([], [{ type: 'header', key: 'sec-fetch-site' }, { type: 'header', key: 'referer' }])] }, null, 1);
