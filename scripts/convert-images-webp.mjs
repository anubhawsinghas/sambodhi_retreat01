#!/usr/bin/env node
/**
 * Sambodhi Retreat — Idempotent Image-to-WebP Conversion & Reference Migration Script
 *
 * Usage (PowerShell):
 *   node scripts/convert-images-webp.mjs --update-refs --report docs/redesign/WEBP_CONVERSION_REPORT.md
 *   node scripts/convert-images-webp.mjs --check-refs
 *   node scripts/convert-images-webp.mjs --force
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ELIGIBLE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.bmp', '.tiff', '.tif', '.gif']);
const PRESERVED_EXTS = new Set(['.svg', '.webp', '.mp4', '.webm', '.mov']);
const SRC_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.scss']);

function parseArgs(argv) {
  const opts = {
    imageDir: 'public/images',
    srcDir: 'src',
    updateRefs: false,
    checkRefs: false,
    strict: false,
    force: false,
    dryRun: false,
    reportPath: '',
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dir' && argv[i + 1]) opts.imageDir = argv[++i];
    else if (arg === '--src' && argv[i + 1]) opts.srcDir = argv[++i];
    else if (arg === '--report' && argv[i + 1]) opts.reportPath = argv[++i];
    else if (arg === '--update-refs') opts.updateRefs = true;
    else if (arg === '--check-refs') opts.checkRefs = true;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--force') opts.force = true;
    else if (arg === '--dry-run') opts.dryRun = true;
  }
  return opts;
}

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function formatMB(bytes) {
  return (bytes / (1024 * 1024)).toFixed(2);
}

async function convertAllImages(opts) {
  const files = walkFiles(opts.imageDir);
  const stats = {
    discovered: 0,
    converted: 0,
    skippedUpToDate: 0,
    skippedPreserved: 0,
    skippedAnimated: 0,
    errors: [],
    originalTotalBytes: 0,
    convertedTotalBytes: 0,
    items: [],
  };

  for (const filePath of files) {
    const ext = path.extname(filePath).toLowerCase();
    if (PRESERVED_EXTS.has(ext)) {
      stats.skippedPreserved += 1;
      continue;
    }
    if (!ELIGIBLE_EXTS.has(ext)) {
      continue;
    }

    stats.discovered += 1;
    const origStat = fs.statSync(filePath);
    stats.originalTotalBytes += origStat.size;

    const dir = path.dirname(filePath);
    const base = path.basename(filePath, path.extname(filePath));
    const webpPath = path.join(dir, `${base}.webp`);

    try {
      const meta = await sharp(filePath).metadata();
      if (ext === '.gif' && meta.pages && meta.pages > 1) {
        stats.skippedAnimated += 1;
        stats.convertedTotalBytes += origStat.size;
        stats.items.push({
          source: filePath,
          target: null,
          status: 'skipped-animated-gif',
          origBytes: origStat.size,
          webpBytes: origStat.size,
        });
        continue;
      }

      if (!opts.force && fs.existsSync(webpPath)) {
        const webpStat = fs.statSync(webpPath);
        if (webpStat.mtimeMs >= origStat.mtimeMs && webpStat.size > 0) {
          stats.skippedUpToDate += 1;
          stats.convertedTotalBytes += webpStat.size;
          stats.items.push({
            source: filePath,
            target: webpPath,
            status: 'skipped-up-to-date',
            origBytes: origStat.size,
            webpBytes: webpStat.size,
          });
          continue;
        }
      }

      const isLogoOrAlpha =
        Boolean(meta.hasAlpha) ||
        base.toLowerCase().includes('logo');

      if (!opts.dryRun) {
        const pipeline = sharp(filePath, { failOn: 'none' }).rotate();
        if (isLogoOrAlpha) {
          await pipeline.webp({ lossless: true, effort: 6 }).toFile(webpPath);
        } else {
          await pipeline.webp({ quality: 84, effort: 5 }).toFile(webpPath);
        }
      }

      const webpSize = opts.dryRun ? origStat.size : fs.statSync(webpPath).size;
      stats.converted += 1;
      stats.convertedTotalBytes += webpSize;
      stats.items.push({
        source: filePath,
        target: webpPath,
        status: isLogoOrAlpha ? 'converted-lossless' : 'converted-q84',
        origBytes: origStat.size,
        webpBytes: webpSize,
      });
    } catch (err) {
      stats.errors.push({ file: filePath, message: err instanceof Error ? err.message : String(err) });
      stats.convertedTotalBytes += origStat.size;
    }
  }

  return stats;
}

function updateAndCheckReferences(opts) {
  const srcFiles = walkFiles(opts.srcDir).filter((f) =>
    SRC_EXTS.has(path.extname(f).toLowerCase())
  );

  const refRegex = /(\/images\/[^'"`\s)]+?\.(?:png|jpg|jpeg|bmp|tiff|tif|gif))(\?[^'"`\s)]*)?/gi;

  let updatedCount = 0;
  const remainingNonWebp = [];
  const brokenRefs = [];
  const modifiedFiles = [];

  for (const filePath of srcFiles) {
    const content = fs.readFileSync(filePath, 'utf8');
    let fileUpdated = false;

    const nextContent = content.replace(refRegex, (fullMatch, imgUrl, query = '') => {
      const publicImgPath = path.join('public', imgUrl.replace(/^\//, ''));
      const ext = path.extname(publicImgPath);
      const webpPublicPath = publicImgPath.slice(0, -ext.length) + '.webp';
      const webpUrl = imgUrl.slice(0, -ext.length) + '.webp';

      if (fs.existsSync(webpPublicPath)) {
        if (opts.updateRefs) {
          updatedCount += 1;
          fileUpdated = true;
          return `${webpUrl}${query}`;
        }
        remainingNonWebp.push({ file: filePath, ref: fullMatch, reason: 'webp-available' });
        return fullMatch;
      }

      if (!fs.existsSync(publicImgPath)) {
        brokenRefs.push({ file: filePath, ref: fullMatch });
      } else {
        remainingNonWebp.push({ file: filePath, ref: fullMatch, reason: 'no-webp-generated' });
      }
      return fullMatch;
    });

    if (fileUpdated && !opts.dryRun) {
      fs.writeFileSync(filePath, nextContent, 'utf8');
      modifiedFiles.push(filePath);
    }
  }

  // Also verify every existing .webp reference in src/ resolves on disk
  const webpRegex = /(\/images\/[^'"`\s)]+?\.webp)/gi;
  for (const filePath of srcFiles) {
    const content = fs.readFileSync(filePath, 'utf8');
    for (const match of content.matchAll(webpRegex)) {
      const imgUrl = match[1];
      const publicWebp = path.join('public', imgUrl.replace(/^\//, ''));
      if (!fs.existsSync(publicWebp)) {
        brokenRefs.push({ file: filePath, ref: imgUrl });
      }
    }
  }

  return { updatedCount, remainingNonWebp, brokenRefs, modifiedFiles };
}

function writeReport(reportPath, convStats, refStats) {
  const savedBytes = convStats.originalTotalBytes - convStats.convertedTotalBytes;
  const pct =
    convStats.originalTotalBytes > 0
      ? ((savedBytes / convStats.originalTotalBytes) * 100).toFixed(2)
      : '0.00';

  const lines = [
    '# Automated WebP Image Conversion Report',
    '',
    `**Generated:** ${new Date().toISOString()}`,
    '',
    '## Summary',
    '',
    `- **Eligible raster images discovered:** ${convStats.discovered}`,
    `- **Images converted to WebP:** ${convStats.converted}`,
    `- **Skipped (already up-to-date):** ${convStats.skippedUpToDate}`,
    `- **Skipped (preserved SVG/WebP):** ${convStats.skippedPreserved}`,
    `- **Skipped (animated GIF):** ${convStats.skippedAnimated}`,
    `- **Conversion errors:** ${convStats.errors.length}`,
    `- **References updated in \`src/\`:** ${refStats.updatedCount}`,
    `- **Remaining non-WebP raster references:** ${refStats.remainingNonWebp.length}`,
    `- **Broken image references detected:** ${refStats.brokenRefs.length}`,
    `- **Original total raster size:** ${formatMB(convStats.originalTotalBytes)} MB (${convStats.originalTotalBytes.toLocaleString()} bytes)`,
    `- **Converted total WebP size:** ${formatMB(convStats.convertedTotalBytes)} MB (${convStats.convertedTotalBytes.toLocaleString()} bytes)`,
    `- **Total reduction:** ${formatMB(savedBytes)} MB (**${pct}%**)`,
    '',
  ];

  if (convStats.errors.length > 0) {
    lines.push('## Errors', '');
    for (const err of convStats.errors) {
      lines.push(`- \`${err.file}\`: ${err.message}`);
    }
    lines.push('');
  }

  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, lines.join('\n'), 'utf8');
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const convStats = await convertAllImages(opts);
  const refStats = updateAndCheckReferences(opts);

  const savedBytes = convStats.originalTotalBytes - convStats.convertedTotalBytes;
  const pct =
    convStats.originalTotalBytes > 0
      ? ((savedBytes / convStats.originalTotalBytes) * 100).toFixed(2)
      : '0.00';

  console.log('=== WebP Conversion Summary ===');
  console.log(`Discovered: ${convStats.discovered}`);
  console.log(`Converted:  ${convStats.converted}`);
  console.log(`Skipped up-to-date: ${convStats.skippedUpToDate}`);
  console.log(`Skipped SVG/WebP:   ${convStats.skippedPreserved}`);
  console.log(`Skipped animated:   ${convStats.skippedAnimated}`);
  console.log(`Errors:     ${convStats.errors.length}`);
  console.log(
    `Size:       ${formatMB(convStats.originalTotalBytes)} MB -> ${formatMB(convStats.convertedTotalBytes)} MB (saved ${formatMB(savedBytes)} MB / ${pct}%)`
  );
  console.log(`Refs updated: ${refStats.updatedCount} across ${refStats.modifiedFiles.length} files`);
  console.log(`Remaining non-WebP refs: ${refStats.remainingNonWebp.length}`);
  console.log(`Broken refs: ${refStats.brokenRefs.length}`);

  if (opts.reportPath) {
    writeReport(opts.reportPath, convStats, refStats);
    console.log(`Report written to ${opts.reportPath}`);
  }

  if (opts.strict && (refStats.remainingNonWebp.length > 0 || refStats.brokenRefs.length > 0)) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
