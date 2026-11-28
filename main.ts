// main.ts: copy the broadsheet entry.png into MAKEFUN_OUTPUT_DIR.
//
// News-image-20261128 v5, "The World Today". Node 22 standard library
// only, no network. The program validates the source before copying
// and verifies the output before exiting, so a bad run fails loudly
// instead of producing a silent wrong image.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 1048576;
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);
const JPEG_EOI = Buffer.from([0xff, 0xd9]);

function fail(message: string): never {
  console.error("main.ts: error: " + message);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (outDir.trim() === "") {
  fail("MAKEFUN_OUTPUT_DIR is set to an empty value");
}
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  fail("source entry.png does not exist next to main.ts");
}
const sourceStat = statSync(source);
if (!sourceStat.isFile()) {
  fail("source entry.png is not a regular file");
}
if (sourceStat.size === 0) {
  fail("source entry.png is empty");
}
if (sourceStat.size > LIMIT) {
  fail("source entry.png is " + sourceStat.size + " bytes, over the 1048576 byte limit");
}
const sourceBytes = readFileSync(source);
if (!sourceBytes.subarray(0, 3).equals(JPEG_MAGIC)) {
  fail("source entry.png does not start with the JPEG magic bytes ff d8 ff");
}
if (!sourceBytes.subarray(sourceBytes.length - 2).equals(JPEG_EOI)) {
  fail("source entry.png does not end with the JPEG end marker ff d9");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

if (!existsSync(target)) {
  fail("output entry.png was not created in " + outDir);
}
const outStat = statSync(target);
if (!outStat.isFile()) {
  fail("output entry.png is not a regular file");
}
if (outStat.size === 0) {
  fail("output entry.png is empty");
}
if (outStat.size > LIMIT) {
  fail("output entry.png is " + outStat.size + " bytes, over the 1048576 byte limit");
}
const outBytes = readFileSync(target);
if (!outBytes.subarray(0, 3).equals(JPEG_MAGIC)) {
  fail("output entry.png does not start with the JPEG magic bytes ff d8 ff");
}
if (!outBytes.subarray(outBytes.length - 2).equals(JPEG_EOI)) {
  fail("output entry.png does not end with the JPEG end marker ff d9");
}
if (!outBytes.equals(sourceBytes)) {
  fail("output entry.png is not byte-identical to source entry.png");
}

console.log("main.ts: wrote " + target + " (" + outStat.size + " bytes)");
