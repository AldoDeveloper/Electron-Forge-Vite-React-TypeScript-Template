
import { copy, mkdirs, readdir, stat } from 'fs-extra';
import { dirname, join } from 'path';

export async function autoScope(srcNodeModules: string, dstNodeModules: string, packaged: string) {

    const dataScope = join(srcNodeModules, packaged);
    
    try {
        const entries = await readdir(dataScope);
        for (const entry of entries) {
            const fullSrc = join(dataScope, entry);
            const stats = await stat(fullSrc);
            if (stats.isDirectory()) {
                const dst = join(dstNodeModules, packaged, entry);
                await mkdirs(dirname(dst));
                await copy(fullSrc, dst, { recursive: true });
                console.log(`✅ Copied: ${packaged}/${entry}`);
            }
        }
    } catch (err) {
        console.warn(`⚠️ No ${packaged} modules found — skipping.`);
    }
}