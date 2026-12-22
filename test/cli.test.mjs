import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
const cli=fileURLToPath(new URL('../cli.mjs',import.meta.url))
const data=['init','--project','Test $&','--release','v1','--holder','Example Studio','--contact','team@example.org','--url','https://example.org/app']
function fixture(t){
 const cwd=mkdtempSync(join(tmpdir(),'ccl-test-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 return {file:join(cwd,'LICENSE.txt'),run:(...args)=>spawnSync(process.execPath,[cli,...args],{cwd,encoding:'utf8'}).status}
}
for(const choice of ['Allowed','Permission required'])test(choice,t=>{
 const {file,run}=fixture(t)
 assert.equal(run(...data,...(choice==='Allowed'?['--choice',choice]:[])),0)
 const text=readFileSync(file,'utf8')
 assert.ok(text.includes('AI training: '+choice)&&text.includes('Project: Test $&'))
 assert.equal(run('verify'),0)
 assert.equal(run(...data),1)
 assert.equal(readFileSync(file,'utf8'),text)
 writeFileSync(file,text.replace('1,000,000','9,000,000'))
 assert.equal(run('verify'),1)
})
test('unsafe inputs and overwrite protection',t=>{
 const {run}=fixture(t)
 for(const u of ['javascript:void(0)','https://user:pwd@example.com','https://example.com/\nextra'])assert.equal(run(...data.slice(0,-1),u),1)
 assert.equal(run('badge'),0)
 assert.equal(run('badge'),1)
})
