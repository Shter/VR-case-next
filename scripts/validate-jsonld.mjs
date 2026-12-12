import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const buildDirectory = join(process.cwd(), '.next', 'server');
const jsonLdPattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;

function findHtmlFiles(directory) {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const entryPath = join(directory, entry.name);

        if (entry.isDirectory()) {
            return findHtmlFiles(entryPath);
        }

        return entry.name.endsWith('.html') ? [entryPath] : [];
    });
}

if (!statSync(buildDirectory, { throwIfNoEntry: false })) {
    throw new Error(`Build output not found: ${buildDirectory}`);
}

const htmlFiles = findHtmlFiles(buildDirectory);
let blockCount = 0;

for (const htmlFile of htmlFiles) {
    const html = readFileSync(htmlFile, 'utf8');
    let match;

    while ((match = jsonLdPattern.exec(html)) !== null) {
        blockCount += 1;

        try {
            JSON.parse(match[1]);
        } catch (error) {
            throw new Error(`Invalid JSON-LD in ${htmlFile}: ${error.message}`);
        }
    }
}

if (blockCount === 0) {
    throw new Error(`No JSON-LD blocks found in ${htmlFiles.length} emitted HTML files`);
}

console.log(`Validated ${blockCount} JSON-LD block(s) across ${htmlFiles.length} emitted HTML file(s).`);
