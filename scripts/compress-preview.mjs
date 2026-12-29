import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { brotliCompressSync } from "node:zlib";

// Sirv sirve archivos Brotli si existen. La exportación para Pages queda independiente.
for (const file of await readdir("out", { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !/\.(html|css|js|svg|txt|xml)$/.test(file.name)) continue;
  const source = join(file.parentPath, file.name);
  const compressed = brotliCompressSync(await readFile(source));
  await writeFile(`${source}.br`, compressed);
}
