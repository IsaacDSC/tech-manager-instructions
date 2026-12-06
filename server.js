import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import markdownIt from "markdown-it";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const PORT = Number(process.env.PORT) || 3000;
const SKIP_DIRS = new Set(["node_modules", "public", ".git"]);

const ASSETS = {
  "/app.css": { file: path.join(ROOT, "public", "app.css"), type: "text/css; charset=utf-8" },
  "/app.js": { file: path.join(ROOT, "public", "app.js"), type: "text/javascript; charset=utf-8" },
};

const md = markdownIt({ html: false, linkify: true, typographer: false });

const renderLinkOpen = md.renderer.rules.link_open
  || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const hrefIndex = token.attrIndex("href");
  if (hrefIndex >= 0 && env.file) {
    const next = rewriteHref(env.file, token.attrs[hrefIndex][1]);
    token.attrs[hrefIndex][1] = next;
    if (/^https?:/i.test(next)) {
      token.attrSet("target", "_blank");
      token.attrSet("rel", "noreferrer");
    }
  }
  return renderLinkOpen(tokens, idx, options, env, self);
};

md.renderer.rules.heading_open = (tokens, idx, options, env) => {
  const token = tokens[idx];
  const inline = tokens[idx + 1];
  const text = inline && inline.type === "inline" ? inline.content : "";
  const ids = env.ids || (env.ids = new Map());
  let id = slugify(text);
  const seen = ids.get(id) || 0;
  ids.set(id, seen + 1);
  if (seen > 0) id = `${id}-${seen}`;
  return `<${token.tag} id="${id}">`;
};

md.renderer.rules.table_open = () => '<div class="table-wrap"><table>';
md.renderer.rules.table_close = () => "</table></div>";

function slugify(value) {
  const base = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return base || "secao";
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function isInside(abs) {
  const rel = path.relative(ROOT, abs);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

function fileToHref(file) {
  const normalized = file.replaceAll("\\", "/");
  if (normalized === "README.md") return "/";
  if (normalized.endsWith("/README.md")) return `/${normalized.slice(0, -"/README.md".length)}`;
  return `/${normalized.slice(0, -3)}`;
}

function rewriteHref(fromFile, href) {
  if (!href || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href) || href.startsWith("#")) return href;
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const raw = hashAt >= 0 ? href.slice(0, hashAt) : href;
  if (!raw.endsWith(".md")) return href;
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), raw));
  if (resolved.startsWith("../") || resolved === ".." || path.posix.isAbsolute(resolved)) return href;
  return fileToHref(resolved) + hash;
}

function hrefToFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes("\0")) return null;
  const parts = decoded.split("/").filter(Boolean);
  if (parts.some((part) => part === "." || part === "..")) return null;
  const rel = parts.join("/");
  const candidates = rel === "" ? ["README.md"] : [`${rel}.md`, path.posix.join(rel, "README.md")];
  for (const candidate of candidates) {
    const abs = path.resolve(ROOT, candidate);
    if (!isInside(abs)) continue;
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) return candidate.split(path.sep).join("/");
  }
  return null;
}

function titleOf(file) {
  const source = fs.readFileSync(path.join(ROOT, file), "utf8");
  const match = source.match(/^#\s+(.+)$/m);
  return match ? match[1].replace(/[*_`]/g, "").trim() : path.basename(file, ".md");
}

function orderChapters(readme, files) {
  const dir = path.posix.dirname(readme);
  const source = fs.readFileSync(path.join(ROOT, readme), "utf8");
  const ordered = [];
  const link = /\[[^\]]*\]\(([^)\s]+\.md)/g;
  for (const match of source.matchAll(link)) {
    const resolved = path.posix.normalize(path.posix.join(dir, match[1]));
    if (path.posix.dirname(resolved) !== dir || resolved === readme) continue;
    if (!files.includes(resolved) || ordered.includes(resolved)) continue;
    ordered.push(resolved);
  }
  const rest = files.filter((file) => file !== readme && !ordered.includes(file)).sort();
  return [...ordered, ...rest];
}

function buildNav() {
  return fs.readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && !SKIP_DIRS.has(entry.name))
    .map((entry) => entry.name)
    .sort()
    .filter((name) => fs.existsSync(path.join(ROOT, name, "README.md")))
    .map((name) => {
      const readme = `${name}/README.md`;
      const files = fs.readdirSync(path.join(ROOT, name), { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
        .map((entry) => `${name}/${entry.name}`)
        .sort();
      return {
        title: titleOf(readme),
        href: fileToHref(readme),
        file: readme,
        chapters: orderChapters(readme, files).map((file) => ({
          title: titleOf(file),
          href: fileToHref(file),
          file,
        })),
      };
    });
}

function renderNav(manuals, currentFile) {
  const homeCurrent = currentFile === "README.md" ? ' aria-current="page"' : "";
  const groups = manuals.map((manual) => {
    const manualCurrent = currentFile === manual.file ? ' aria-current="page"' : "";
    const chapters = manual.chapters.map((chapter) => {
      const current = currentFile === chapter.file ? ' aria-current="page"' : "";
      return `<li><a class="chapter-link" href="${escapeHtml(chapter.href)}"${current}>${escapeHtml(chapter.title)}</a></li>`;
    }).join("");
    return `<section class="manual">
      <a class="manual-link" href="${escapeHtml(manual.href)}"${manualCurrent}>${escapeHtml(manual.title)}</a>
      <ul class="chapters">${chapters}</ul>
    </section>`;
  }).join("");

  return `<a class="brand" href="/"${homeCurrent}>
      <span class="brand-kicker">Tech manager</span>
      <span class="brand-title">Manuais</span>
    </a>
    ${groups}`;
}

function renderCrumb(currentFile, manuals) {
  if (!currentFile || currentFile === "README.md") {
    return '<nav class="crumb" aria-label="Você está em">Início</nav>';
  }
  const manual = manuals.find((item) => currentFile.startsWith(`${path.posix.dirname(item.file)}/`));
  if (!manual) return '<nav class="crumb" aria-label="Você está em">Manual</nav>';
  if (currentFile === manual.file) {
    return `<nav class="crumb" aria-label="Você está em"><a href="/">Início</a> <span aria-hidden="true">/</span> ${escapeHtml(manual.title)}</nav>`;
  }
  const chapter = manual.chapters.find((item) => item.file === currentFile);
  return `<nav class="crumb" aria-label="Você está em"><a href="/">Início</a> <span aria-hidden="true">/</span> <a href="${escapeHtml(manual.href)}">${escapeHtml(manual.title)}</a> <span aria-hidden="true">/</span> ${escapeHtml(chapter ? chapter.title : "")}</nav>`;
}

function layout({ title, content, currentFile, manuals }) {
  const pageTitle = currentFile === "README.md"
    ? "Manuais do tech manager"
    : `${title} · Manuais do tech manager`;
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(pageTitle)}</title>
  <link rel="stylesheet" href="/app.css">
</head>
<body>
  <a class="skip" href="#conteudo">Ir para o conteúdo</a>
  <div class="layout">
    <aside class="nav" id="indice">${renderNav(manuals, currentFile)}</aside>
    <button class="scrim" type="button" hidden aria-label="Fechar o índice"></button>
    <div class="content">
      <div class="topbar">
        <button class="menu" type="button" aria-expanded="false" aria-controls="indice">Índice</button>
      </div>
      ${renderCrumb(currentFile, manuals)}
      <article class="doc" id="conteudo">${content}</article>
    </div>
  </div>
  <script src="/app.js" defer></script>
</body>
</html>`;
}

function withChecklists(html) {
  return html.replace(/<li>\[( |x|X)\] ([\s\S]*?)<\/li>/g, (_, mark, item) => {
    const checked = mark.toLowerCase() === "x" ? " checked" : "";
    return `<li class="task"><label><input type="checkbox"${checked}> ${item}</label></li>`;
  });
}

function pageFor(file, manuals) {
  if (!file) {
    return {
      status: 404,
      html: layout({
        title: "Página não encontrada",
        content: "<h1>Página não encontrada</h1><p>Este endereço não corresponde a um manual.</p>",
        currentFile: null,
        manuals,
      }),
    };
  }
  const source = fs.readFileSync(path.join(ROOT, file), "utf8");
  const titleMatch = source.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].replace(/[*_`]/g, "").trim() : path.basename(file, ".md");
  return {
    status: 200,
    html: layout({
      title,
      content: withChecklists(md.render(source, { file, ids: new Map() })),
      currentFile: file,
      manuals,
    }),
  };
}

function send(res, status, body, type, method) {
  const payload = Buffer.from(body);
  res.writeHead(status, {
    "Content-Type": type,
    "Content-Length": payload.length,
    "Content-Security-Policy": "default-src 'self'; style-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-cache",
  });
  res.end(method === "HEAD" ? undefined : payload);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Método não permitido", "text/plain; charset=utf-8", req.method);
    return;
  }

  const asset = ASSETS[url.pathname];
  if (asset) {
    send(res, 200, fs.readFileSync(asset.file), asset.type, req.method);
    return;
  }

  try {
    const manuals = buildNav();
    const page = pageFor(hrefToFile(url.pathname), manuals);
    send(res, page.status, page.html, "text/html; charset=utf-8", req.method);
  } catch (error) {
    console.error(error);
    send(res, 500, "Não foi possível ler este manual.", "text/plain; charset=utf-8", req.method);
  }
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`A porta ${PORT} já está em uso. Feche o outro processo ou escolha outra com PORT=4000 make start.`);
    process.exit(1);
  }
  throw error;
});

function openBrowser(url) {
  if (process.env.OPEN === "0") return;
  const command = process.platform === "darwin" ? "open" : process.platform === "win32" ? "cmd" : "xdg-open";
  const args = process.platform === "win32" ? ["/c", "start", "", url] : [url];
  const child = spawn(command, args, { stdio: "ignore", detached: true });
  child.on("error", () => {});
  child.unref();
}

server.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log(`Manuais em ${url}`);
  openBrowser(url);
});
