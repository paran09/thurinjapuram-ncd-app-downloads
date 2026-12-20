import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const sums=(await readFile('SHA256SUMS.txt','utf8')).trim().split(/\r?\n/);
assert.equal(sums.length,1,'Exactly one current APK must be declared');
const match=sums[0].match(/^([a-f0-9]{64})  (Thurinjapuram-NCD-[\d.]+-signed\.apk)$/);
assert.ok(match,'Invalid release checksum declaration');
const bytes=await readFile(match[2]);
assert.equal(createHash('sha256').update(bytes).digest('hex'),match[1],'APK checksum mismatch');
assert.ok(bytes.length>0&&bytes.length<50*1024*1024,'Unexpected APK size');
const html=await readFile('index.html','utf8');
assert.ok(html.includes(match[2]),'Download button must point at verified APK');
assert.ok(html.includes(match[1]),'Displayed checksum must match verified APK');
assert.ok(!/<script\b|<iframe\b|<form\b|<object\b|<embed\b|<base\b|<svg\b|\bon\w+\s*=/i.test(html),'Executable content or forms are not permitted');
for(const directive of ["default-src 'none'","script-src 'none'","connect-src 'none'","form-action 'none'"])assert.ok(html.includes(directive));
assert.ok(html.includes('name="referrer" content="no-referrer"'));
for(const asset of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(asset[1]==='https://thurunjapuram-ncd.tvmhud.workers.dev/')continue;
 assert.ok(!/^[a-z]+:|^\/\//i.test(asset[1]),'External or executable links are not permitted');
 const relative=asset[1].split('#')[0];if(!relative)continue;const target=path.resolve(relative);assert.ok(target===process.cwd()||target.startsWith(process.cwd()+path.sep),'Asset escapes site root');assert.ok(await stat(target));
}
for(const file of await readdir('.'))assert.ok(!/\.(p12|pfx|jks|keystore|pem|key|der|crt|csv|sqlite|db)$|^\.env/i.test(file),'Private or clinical file is not permitted');
console.log('PASS: APK checksum, page/checksum consistency, browser policy, local assets and public-file checks.');
