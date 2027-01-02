const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { SEO_PAGES, buildHeadSeoTagsHtml } = require('./seo-master-config.js');

const dir = __dirname;
const dimsPath = path.join(dir, 'image-dimensions.json');
const imageDims = fs.existsSync(dimsPath) ? JSON.parse(fs.readFileSync(dimsPath, 'utf8')) : {};

const visitTrackerCode = fs.existsSync(path.join(dir, 'visit-tracker.js'))
  ? fs.readFileSync(path.join(dir, 'visit-tracker.js'), 'utf8')
  : '';
const luxuryMotionCode = fs.existsSync(path.join(dir, 'bareun-luxury-motion.js'))
  ? fs.readFileSync(path.join(dir, 'bareun-luxury-motion.js'), 'utf8')
  : '';
const clinicConfigCode = fs.existsSync(path.join(dir, 'clinic-template-config.js'))
  ? fs.readFileSync(path.join(dir, 'clinic-template-config.js'), 'utf8')
  : '';
const softenKoCode = fs.existsSync(path.join(dir, 'soften-ko.js'))
  ? fs.readFileSync(path.join(dir, 'soften-ko.js'), 'utf8')
  : '';

const wpReset = [
  '',
  '/* WORDPRESS & ASTRA THEME CONTAINER RESET */',
  '.site-header, .site-footer, #masthead, #colophon, .entry-header, .ast-mobile-header-wrap, .ast-main-header-wrap, .ast-breadcrumbs-wrapper, .post-thumb, .post-thumb-img-content, .ast-single-post-order, #ast-scroll-top, #btn-open-detail-studio, .header-studio-btn { display: none !important; height: 0 !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; }',
  '.skip-link:not(:focus), .screen-reader-text:not(:focus) { position: absolute !important; width: 1px !important; height: 1px !important; padding: 0 !important; margin: -1px !important; overflow: hidden !important; clip: rect(0,0,0,0) !important; clip-path: inset(50%) !important; white-space: nowrap !important; border: 0 !important; }',
  '.skip-link:focus { position: fixed !important; top: 8px !important; left: 8px !important; z-index: 99999 !important; width: auto !important; height: auto !important; padding: 10px 14px !important; clip: auto !important; clip-path: none !important; background: #171614 !important; color: #FDFBF7 !important; border-radius: 8px !important; }',
  '.entry-content > style, .entry-content > script, .entry-content > link, .entry-content > p:empty, .entry-content > br { display: none !important; margin: 0 !important; padding: 0 !important; height: 0 !important; }',
  '.entry-content > *, .ast-page-builder-template .entry-content[data-ast-blocks-layout] > * { margin-top: 0 !important; margin-bottom: 0 !important; }',
  '.entry-content a, .ast-container a, .site-content a { text-decoration: none !important; }',
  '.dark h1, .dark h2, .dark h3, .dark h4, .sb-title { color: #FDFBF7 !important; }',
  '#page, #content, #primary, #main, .entry-content, .ast-container, .site-content, article.page, .ast-plain-container, .ast-separate-container, .ast-separate-container #primary, .ast-separate-container .ast-article-single, .ast-article-single, .ast-article-post, .type-page,',
  '.elementor, .elementor-section-wrap, .wp-block-group {',
  '  padding: 0 !important;',
  '  margin: 0 !important;',
  '  max-width: 100vw !important;',
  '  width: 100% !important;',
  '  overflow-x: clip !important;',
  '  box-sizing: border-box !important;',
  '}',
  '.ast-page-builder-template .entry-content[data-ast-blocks-layout] > .inherit-container-width > *,',
  '.ast-page-builder-template .entry-content[data-ast-blocks-layout] > :not(.wp-block-group):where(:not(.uagb-is-root-container):not(.spectra-is-root-container)) > * {',
  '  margin-left: 0;',
  '  margin-right: 0;',
  '  margin-top: 0 !important;',
  '}',
  ''
].join('\n');

const ghBase = 'https://raw.githubusercontent.com/ajwei0508-cpu/bareun-homepage/main/homepage/';
const ASSET_VER = 'art2612p5';
const MOTION_VER = 'craft2701';

function minifyJsSafe(code) {
  try {
    const compacted = String(code || '')
      .replace(/\r/g, '')
      .replace(/^[ \t]*\/\/[^\n]*$/gm, '')
      .replace(/^[ \t]+/gm, '')
      .replace(/\n{2,}/g, '\n')
      .trim();
    new vm.Script(compacted);
    return compacted;
  } catch (e) {
    return String(code || '').trim();
  }
}

function toGhWebpOrRaw(relPath) {
  const clean = String(relPath || '').replace(/^\/+/, '');
  const qIdx = clean.indexOf('?');
  const baseRel = qIdx >= 0 ? clean.slice(0, qIdx) : clean;
  const querySuffix = qIdx >= 0 ? clean.slice(qIdx) : '';
  const sep = querySuffix ? '&' : '?';
  if (imageDims[baseRel] && imageDims[baseRel].webp) {
    return ghBase + imageDims[baseRel].webp + querySuffix + sep + 'v=' + ASSET_VER;
  }
  return ghBase + clean;
}

function lookupImgDimensions(rawSrc) {
  if (!rawSrc) return { w: 800, h: 600 };
  if (rawSrc.startsWith('data:image/')) return { w: 1, h: 1 };
  let rel = rawSrc;
  if (rel.startsWith(ghBase)) rel = rel.slice(ghBase.length);
  rel = rel.split('?')[0].replace(/^\/+/, '');
  if (imageDims[rel]) {
    return { w: imageDims[rel].w, h: imageDims[rel].h };
  }
  for (const [, info] of Object.entries(imageDims)) {
    if (info.webp === rel) {
      return { w: info.w, h: info.h };
    }
  }
  return { w: 800, h: 600 };
}

function enrichStandaloneHtml(rawHtml, seoKey, srcFile) {
  let html = rawHtml;
  if (srcFile === 'lifting-compare.html' && !html.includes('visit-tracker.js')) {
    html = html.replace('</body>', '  <script src="visit-tracker.js"></script>\r\n</body>');
  }
  if (luxuryMotionCode && !html.includes('bareun-luxury-motion.js') && /<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, '  <script src="bareun-luxury-motion.js"></script>\r\n</body>');
  }

  // 1. Replace SEO tags in <head> with Single Source of Truth
  html = html.replace(/<head([^>]*)>([\s\S]*?)<\/head>/i, (full, headAttrs, headInner) => {
    let cleaned = headInner
      .replace(/^\s*<title>[\s\S]*?<\/title>\s*$/gim, '')
      .replace(/^\s*<meta\s+name=["'](?:description|keywords|robots|naver-site-verification|google-site-verification|twitter:[^"']+)["'][^>]*>\s*$/gim, '')
      .replace(/^\s*<meta\s+property=["']og:[^"']+["'][^>]*>\s*$/gim, '')
      .replace(/^\s*<link\s+rel=["']canonical["'][^>]*>\s*$/gim, '')
      .replace(/^\s*<link\s+rel=["']alternate["'][^>]*hreflang=[^>]*>\s*$/gim, '')
      .replace(/^\s*<link\s+rel=["']preload["'][^>]*as=["']image["'][^>]*>\s*$/gim, '')
      .replace(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/\n{3,}/g, '\n\n');

    const seoBlock = buildHeadSeoTagsHtml(seoKey);
    const viewportMatch = cleaned.match(/<meta\s+name=["']viewport["'][^>]*>/i);
    if (viewportMatch) {
      cleaned = cleaned.replace(viewportMatch[0], viewportMatch[0] + '\n' + seoBlock);
    } else {
      cleaned = '\n' + seoBlock + '\n' + cleaned;
    }
    return `<head${headAttrs}>${cleaned}</head>`;
  });

  // 2. Mask <script> and <style> blocks before enriching HTML <img> and <a> attributes
  const masks = [];
  let masked = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) => {
    const token = `__BAREUN_MASK_${masks.length}__`;
    masks.push(m);
    return token;
  });

  let realPhotoIdx = 0;
  masked = masked.replace(/<img\b([^>]*)>/gi, (full, attrs) => {
    let newAttrs = attrs;
    const srcMatch = newAttrs.match(/\bsrc\s*=\s*["']([^"']*)["']/i);
    const dataImgMatch = newAttrs.match(/\bdata-img\s*=\s*["']([^"']*)["']/i);
    const effectiveSrc = (srcMatch && srcMatch[1] && !srcMatch[1].startsWith('data:'))
      ? srcMatch[1]
      : (dataImgMatch && dataImgMatch[1] ? dataImgMatch[1] : (srcMatch ? srcMatch[1] : ''));

    if (!/\balt\s*=/i.test(newAttrs)) {
      newAttrs += ' alt=""';
    }
    if (!/\bwidth\s*=/i.test(newAttrs) || !/\bheight\s*=/i.test(newAttrs)) {
      const { w, h } = lookupImgDimensions(effectiveSrc);
      if (!/\bwidth\s*=/i.test(newAttrs)) newAttrs += ` width="${w}"`;
      if (!/\bheight\s*=/i.test(newAttrs)) newAttrs += ` height="${h}"`;
    }
    const isRealPhoto = Boolean(srcMatch && srcMatch[1] && !srcMatch[1].startsWith('data:'));
    const forceEager = /\bdata-eager\s*=\s*["']1["']/i.test(newAttrs);
    newAttrs = newAttrs.replace(/\s*\bloading\s*=\s*["'][^"']*["']/gi, '');
    if (isRealPhoto) {
      realPhotoIdx += 1;
      if (forceEager || realPhotoIdx <= 3) {
        newAttrs += ' loading="eager"';
        if (realPhotoIdx === 1 && !/\bfetchpriority\s*=/i.test(newAttrs)) {
          newAttrs += ' fetchpriority="high"';
        }
      } else {
        newAttrs += ' loading="lazy"';
      }
    } else {
      newAttrs += ' loading="lazy"';
    }
    if (!/\bdecoding\s*=/i.test(newAttrs)) {
      newAttrs += ' decoding="async"';
    }
    return `<img${newAttrs.replace(/\s*\/\s*$/, '')}>`;
  });

  // Ensure external target="_blank" anchors include rel="noopener noreferrer" (C30)
  masked = masked.replace(/<a\b([^>]*)>/gi, (full, attrs) => {
    if (!/\btarget\s*=\s*["']?_blank["']?/i.test(attrs)) return full;
    if (/\brel\s*=/i.test(attrs)) {
      return `<a${attrs.replace(/\brel\s*=\s*["']([^"']*)["']/i, (rm, rv) => {
        if (/noopener|noreferrer/i.test(rv)) return rm;
        return `rel="${(rv + ' noopener noreferrer').trim()}"`;
      })}>`;
    }
    return `<a${attrs} rel="noopener noreferrer">`;
  });

  html = masked.replace(/__BAREUN_MASK_(\d+)__/g, (_, i) => masks[Number(i)]);
  return html;
}

function minifyCssSafe(cssText) {
  return String(cssText || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\r?\n\s+/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function stripOuterDocumentForWP(fullHtml, slug) {
  const headMatch = fullHtml.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const bodyMatch = fullHtml.match(/<body([^>]*)>([\s\S]*?)<\/body>/i);
  if (!headMatch || !bodyMatch) {
    return fullHtml.replace('<style>', '<style>' + wpReset);
  }

  const headInner = headMatch[1];
  const bodyAttrs = bodyMatch[1] || '';
  const bodyInner = bodyMatch[2];

  const preservedHeadParts = [];
  // Keep Google Fonts / stylesheet / preconnect links
  const headLinks = headInner.match(/<link\b[^>]*>/gi) || [];
  for (const lnk of headLinks) {
    if (/\brel\s*=\s*["'](?:preconnect|stylesheet)["']/i.test(lnk)) {
      preservedHeadParts.push(lnk);
    }
  }

  // Keep executable/external scripts in <head> (e.g. three.min.js, inlined clinic-template-config.js), skip ld+json
  const headScripts = headInner.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) || [];
  for (const scr of headScripts) {
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(scr)) continue;
    preservedHeadParts.push(scr);
  }

  // Keep <style> blocks (minified to reduce byte offset before semantic content) and inject wpReset into the first one
  const headStyles = headInner.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi) || [];
  let injectedReset = false;
  for (const st of headStyles) {
    const innerCss = st.replace(/^<style[^>]*>/i, '').replace(/<\/style>$/i, '');
    const minCss = minifyCssSafe(innerCss);
    if (!injectedReset) {
      injectedReset = true;
      preservedHeadParts.push(`<style>${minifyCssSafe(wpReset)}\n${minCss}</style>`);
    } else {
      preservedHeadParts.push(`<style>${minCss}</style>`);
    }
  }
  if (!injectedReset) {
    preservedHeadParts.push(`<style>${minifyCssSafe(wpReset)}</style>`);
  }

  // Preserve body class (e.g. theme-hanji) immediately on document.body
  const classMatch = bodyAttrs.match(/\bclass\s*=\s*["']([^"']+)["']/i);
  if (classMatch && classMatch[1].trim()) {
    const classes = classMatch[1].trim().split(/\s+/).filter(Boolean);
    preservedHeadParts.push(`<script>document.body.classList.add(${classes.map(c => JSON.stringify(c)).join(',')});</script>`);
  }

  // Prepend Top-of-DOM Semantic GEO/AEO Entity Dossier (<h2>, .aeo-direct-answer, <table>, Disambiguation, 3 Q&As) at byte 0 of .entry-content (before <style> so AI crawlers read it in the first 15KB)
  let cleanBodyInner = bodyInner.replace(/<section id="bareun-geo-ssr-top-dossier"[\s\S]*?<\/section>\s*/i, '');
  let geoDossierTop = '';
  try {
    const { buildGeoEntityDossierHtml } = require('./geo-entity-dossier.js');
    geoDossierTop = buildGeoEntityDossierHtml(slug || 'home');
  } catch (e) {}

  return (geoDossierTop ? geoDossierTop + '\n' : '') + '<div class="bareun-wp-head-assets" style="display:none!important;height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;">' + preservedHeadParts.join('') + '</div>\n' + cleanBodyInner;
}

function rewriteAssetsForWP(html, label) {
  const assetPrefix = '(?:b2b-assets\\/|brochure\\/|webp\\/|ba_|illust_|prev_life_|life_|bareun_|card_|detail_|director_exam_|director_|diet_minimal_|diet-|diet_|chuna_minimal_|chuna-|chuna_|gongjindan|prostate_minimal_|prostate-|prostate_|growth-|growth_|hairloss-|hairloss_|empathy-|empathy_|efficacy-|studio_|im_|custom_|spec_)';
  const extraSlugs = [];
  try {
    const dCfg = JSON.parse(fs.readFileSync(path.join(dir, 'detail-pages-config.json'), 'utf8'));
    (dCfg.pages || []).forEach(p => {
      if (p && p.slug && /^[a-z0-9-]+$/.test(p.slug) && p.slug !== 'home') extraSlugs.push(p.slug);
    });
  } catch (e) {}
  const baseSlugs = ['ask-doctor','body-explorer','director','chuna','growth','diet-zero','hairloss','hairloss-male','hairloss-alopecia','hairloss-female','hairloss-seborrheic','gongjindan','prostate','lifting-compare','location'];
  const pageSlugUnion = '(' + Array.from(new Set(baseSlugs.concat(extraSlugs))).join('|') + ')';

  let out = html
    // Strip internal local-only Custom Studio button from live WordPress bundles
    .replace(/<a\b[^>]*id=["']btn-open-detail-studio["'][^>]*>[\s\S]*?<\/a>/gi, '')
    // Inline local JS configs first so zero external raw.githubusercontent.com JS requests happen
    .replace(/<script\s+src="clinic-template-config\.js"><\/script>/gi, () => clinicConfigCode ? `<script>\n${clinicConfigCode}\n</script>` : '')
    .replace(/<script\s+src="visit-tracker\.js"><\/script>/gi, () => visitTrackerCode ? `<script>\n${visitTrackerCode}\n</script>` : '')
    .replace(/<script\s+src="bareun-luxury-motion\.js"><\/script>/gi, () => `<script defer src="https://cdn.jsdelivr.net/gh/ajwei0508-cpu/bareun-homepage@main/homepage/bareun-luxury-motion.js?v=${MOTION_VER}"></script>`)
    .replace(/<script\s+src="soften-ko\.js"><\/script>/gi, () => softenKoCode ? `<script>\n${softenKoCode}\n</script>` : '')
    // Rewrite image & asset paths to compressed <92KB WebP on GitHub Raw CDN (supports optional JSON whitespace)
    .replace(new RegExp("(src|img|imgSrc|before|after|beforeImg|afterImg)\\s*:\\s*'(" + assetPrefix + "[^']+)'", 'g'), (_, k, p) => `${k}: '${toGhWebpOrRaw(p)}'`)
    .replace(new RegExp('"(src|img|imgSrc|before|after|beforeImg|afterImg)"\\s*:\\s*"(' + assetPrefix + '[^"]+)"', 'g'), (_, k, p) => `"${k}":"${toGhWebpOrRaw(p)}"`)
    .replace(/"(illustration|illustImg|baBeforeImg|baAfterImg)"\s*:\s*"((?:illust_|ba_)[^"]+)"/g, (_, k, p) => `"${k}":"${toGhWebpOrRaw(p)}"`)
    .replace(new RegExp('"(heroImg|subImg|deepIllustImg|defaultIllustImg)"\\s*:\\s*"(' + assetPrefix + '[^"]+)"', 'g'), (_, k, p) => `"${k}":"${toGhWebpOrRaw(p)}"`)
    .replace(new RegExp("'((?:chuna_minimal_card|diet_minimal_card|prostate_minimal_card|life_1|card_5_|webp\\/)[^']+\\.(?:jpg|webp|png))'", 'g'), (_, p) => `'${toGhWebpOrRaw(p)}'`)
    .replace(new RegExp('src=\\\\"(' + assetPrefix + '[^\\\\"]+)\\\\"', 'g'), (_, p) => 'src=\\"' + toGhWebpOrRaw(p) + '\\"')
    .replace(/setDecoderPath\('draco\/'\)/g, "setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')")
    .replace(/load\('((?:models\/|texture\/)[^']+)'\)/g, "load('" + ghBase + "$1')")
    .replace(/(?:gltfLoader\.load|loadModelWithFallback)\('((?:models\/|texture\/)[^']+)'/g, (m, p1) => m.replace("'" + p1 + "'", "'" + ghBase + p1 + "'"))
    .replace(new RegExp("load\\('(" + assetPrefix + "[^']+)'\\)", 'g'), (_, p) => `load('${toGhWebpOrRaw(p)}')`)
    .replace(/file:\s*'((?:models\/|texture\/)[^']+)'/g, "file: '" + ghBase + "$1'")
    .replace(new RegExp("url\\('(" + assetPrefix + "[^']+)'\\)", 'g'), (_, p) => `url('${toGhWebpOrRaw(p)}')`)
    .replace(new RegExp("loadLinearTex\\('(" + assetPrefix + "[^']+)'\\)", 'g'), (_, p) => `loadLinearTex('${toGhWebpOrRaw(p)}')`)
    .replace(new RegExp("openCleanLightbox\\('(" + assetPrefix + "[^']+)'\\)", 'g'), (_, p) => `openCleanLightbox('${toGhWebpOrRaw(p)}')`)
    .replace(new RegExp("handleGjdSlideClick\\((\\d+),\\s*'(" + assetPrefix + "[^']+)'\\)", 'g'), (_, idx, p) => `handleGjdSlideClick(${idx}, '${toGhWebpOrRaw(p)}')`)
    .replace(new RegExp('src="(' + assetPrefix + '[^"]*)"', 'g'), (_, p) => `src="${toGhWebpOrRaw(p)}"`)
    .replace(new RegExp('data-src="(' + assetPrefix + '[^"]+)"', 'g'), (_, p) => `data-src="${toGhWebpOrRaw(p)}"`)
    .replace(new RegExp('data-img="(' + assetPrefix + '[^"]+)"', 'g'), (_, p) => `data-img="${toGhWebpOrRaw(p)}"`)
    .replace(new RegExp('poster="(' + assetPrefix + '[^"]+)"', 'g'), (_, p) => `poster="${toGhWebpOrRaw(p)}"`)
    // Rewrite internal navigation links to canonical slugs (including /gongjindan/)
    .replace(/href="story-3d\.html(\?[^"]*)?"/g, 'href="/$1"')
    .replace(/href="index\.html(\?[^"]*)?"/g, 'href="/$1"')
    .replace(new RegExp('href="' + pageSlugUnion + '\\.html(\\?[^"]*)?"', 'g'), 'href="/$1/$2"')
    .replace(new RegExp('data-link="' + pageSlugUnion + '\\.html(\\?[^"]*)?"', 'g'), 'data-link="/$1/$2"')
    .replace(new RegExp('data-href="' + pageSlugUnion + '\\.html(\\?[^"]*)?"', 'g'), 'data-href="/$1/$2"')
    .replace(new RegExp("href:\\s*'" + pageSlugUnion + "\\.html(\\?[^']*)?'", 'g'), "href: '/$1/$2'")
    .replace(new RegExp('"href":"' + pageSlugUnion + '\\.html(\\?[^"]*)?"', 'g'), '"href":"/$1/$2"')
    .replace(new RegExp("href\\s*=\\s*'" + pageSlugUnion + "\\.html(\\?[^']*)?'", 'g'), "href = '/$1/$2'")
    .replace(/'body-explorer\.html(\?[^']*)?'/g, "'/body-explorer/$1'")
    .replace(/'ask-doctor\.html(\?[^']*)?'/g, "'/body-explorer/$1'")
    .replace(/href="\/ask-doctor\/(\?[^"]*)?"/g, 'href="/body-explorer/$1"')
    .replace(new RegExp('"clinicLink":"' + pageSlugUnion + '\\.html"', 'g'), '"clinicLink":"/$1/"')
    .replace(new RegExp('"ctaHref":"' + pageSlugUnion + '\\.html"', 'g'), '"ctaHref":"/$1/"')
    .replace(/data-frames="([^"]+)"/g, (match, p1) => {
      const rewritten = p1.split('|').map(f => (f.startsWith('http') || f.startsWith('/wp-content/')) ? f : toGhWebpOrRaw(f)).join('|');
      return 'data-frames="' + rewritten + '"';
    });

  // Strip outer <!DOCTYPE html><html><head><body> wrapper so WP theme owns the sole valid <head> & <body>
  out = stripOuterDocumentForWP(out, label);

  // Protect inline executable <script> blocks against WordPress wptexturize / wpautop
  out = out.replace(/<script(?![^>]*\bsrc=)(?![^>]*type=["'](?:importmap|application\/ld\+json)["'])([^>]*)>([\s\S]*?)<\/script>/gi, (full, attrs, jsCode) => {
    const rawTrimmed = jsCode.trim();
    if (!rawTrimmed) return full;
    const trimmed = minifyJsSafe(rawTrimmed);
    try {
      new vm.Script(trimmed);
    } catch (err) {
      console.error(`[SYNTAX ERROR in ${label}]:`, err.message);
      throw err;
    }
    const b64 = Buffer.from(trimmed, 'utf8').toString('base64');
    return `<script>(0,eval)(new TextDecoder().decode(Uint8Array.from(atob("${b64}"),function(c){return c.charCodeAt(0)})));</script>`;
  });

  return out;
}

const ALL_BUNDLES = [
  ['index.html', 'wordpress-main-home.html', 'home'],
  ['story-3d.html', 'wordpress-story-3d.html', 'story-3d'],
  ['director.html', 'wordpress-director.html', 'director'],
  ['chuna.html', 'wordpress-chuna.html', 'chuna'],
  ['growth.html', 'wordpress-growth.html', 'growth'],
  ['diet-zero.html', 'wordpress-diet.html', 'diet-zero'],
  ['hairloss.html', 'wordpress-hairloss.html', 'hairloss'],
  ['hairloss-male.html', 'wordpress-hairloss-male.html', 'hairloss-male'],
  ['hairloss-alopecia.html', 'wordpress-hairloss-alopecia.html', 'hairloss-alopecia'],
  ['hairloss-female.html', 'wordpress-hairloss-female.html', 'hairloss-female'],
  ['hairloss-seborrheic.html', 'wordpress-hairloss-seborrheic.html', 'hairloss-seborrheic'],
  ['gongjindan.html', 'wordpress-gongjindan.html', 'gongjindan'],
  ['prostate.html', 'wordpress-prostate.html', 'prostate'],
  ['body-explorer.html', 'wordpress-body-explorer.html', 'body-explorer'],
  ['lifting-compare.html', 'wordpress-lifting-compare.html', 'lifting-compare'],
  ['location.html', 'wordpress-location.html', 'location']
];
// NOTE: B2B (b2b-landing.html) & Sample (sample.html) are strictly isolated in b2b-standalone/bundle-and-deploy-b2b.js

try {
  const dynCfgPath = path.join(dir, 'detail-pages-config.json');
  if (fs.existsSync(dynCfgPath)) {
    const dynCfg = JSON.parse(fs.readFileSync(dynCfgPath, 'utf8'));
    const existingSrc = new Set(ALL_BUNDLES.map(b => b[0]));
    (dynCfg.pages || []).forEach(p => {
      if (p && p.file && !existingSrc.has(p.file) && p.slug && p.slug !== 'home') {
        const outWp = p.wpFile || ('wordpress-' + p.slug + '.html');
        ALL_BUNDLES.push([p.file, outWp, p.slug]);
        existingSrc.add(p.file);
      }
    });
  }
} catch (e) {}

for (const [srcFile, outFile, seoKey] of ALL_BUNDLES) {
  const fullSrc = path.join(dir, srcFile);
  if (!fs.existsSync(fullSrc)) continue;
  const raw = fs.readFileSync(fullSrc, 'utf8');
  const enriched = enrichStandaloneHtml(raw, seoKey, srcFile);
  fs.writeFileSync(fullSrc, enriched, 'utf8');

  const wpOut = rewriteAssetsForWP(enriched, outFile);
  fs.writeFileSync(path.join(dir, outFile), wpOut, 'utf8');
  console.log('Successfully generated ' + outFile.padEnd(32) + ' (' + wpOut.length + ' bytes)');
}
