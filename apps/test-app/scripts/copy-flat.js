/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("Usage: node copy-flat.js <pattern...> <destDir>");
  process.exit(1);
}

const destDir = path.resolve(process.cwd(), args.at(-1));
const patterns = args.slice(0, -1);

function segmentToRegex(segment) {
  const escaped = segment
    .replace(/[.+^$()|[\]\\]/g, "\\$&")
    .replace(/\*/g, "[^/]*");
  return new RegExp(`^${escaped}$`);
}

function walkAllFiles(dir, out) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      walkAllFiles(full, out);
    } else if (stat.isFile()) {
      out.push(full);
    }
  }
}

function expandSegments(baseDir, segments, index, out) {
  if (!fs.existsSync(baseDir)) {
    return;
  }

  if (index === segments.length) {
    if (fs.statSync(baseDir).isFile()) {
      out.push(baseDir);
    }
    return;
  }

  const segment = segments[index];
  if (segment === "**") {
    if (
      index === segments.length - 1 ||
      (index === segments.length - 2 && segments[index + 1] === "*")
    ) {
      walkAllFiles(baseDir, out);
      return;
    }
    expandSegments(baseDir, segments, index + 1, out);
    for (const entry of fs.readdirSync(baseDir)) {
      const full = path.join(baseDir, entry);
      if (fs.statSync(full).isDirectory()) {
        expandSegments(full, segments, index, out);
      }
    }
    return;
  }

  if (!segment.includes("*")) {
    expandSegments(path.join(baseDir, segment), segments, index + 1, out);
    return;
  }

  if (!fs.statSync(baseDir).isDirectory()) {
    return;
  }

  const regex = segmentToRegex(segment);
  for (const entry of fs.readdirSync(baseDir)) {
    if (regex.test(entry)) {
      expandSegments(path.join(baseDir, entry), segments, index + 1, out);
    }
  }
}

fs.mkdirSync(destDir, { recursive: true });

for (const pattern of patterns) {
  const normalized = pattern.replace(/\\/g, "/").replace(/^\.\//, "");
  const segments = normalized.split("/").filter(Boolean);
  const files = [];
  expandSegments(process.cwd(), segments, 0, files);

  for (const file of files) {
    fs.copyFileSync(file, path.join(destDir, path.basename(file)));
  }
}
