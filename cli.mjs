#!/usr/bin/env node
import {readFileSync,writeFileSync,copyFileSync,constants} from 'node:fs'
import {createInterface} from 'node:readline/promises'
import {parseArgs} from 'node:util'
const template=readFileSync(new URL('./CCL-1.0.txt',import.meta.url),'utf8')
const fields={project:'Project name',url:'Public project URL',release:'Release or commit',year:'Copyright year',holder:'Copyright holder',contact:'Public licensing email',choice:'AI training (Allowed / Permission required)'}
const normalize=s=>s.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\n+$/,'')
const render=data=>template.replace(/\[(project|url|release|year|holder|contact|choice)\]/g,(_,k)=>data[k])
function validate(d){
 for(const [k,size] of Object.entries({project:110,url:2048,release:80,year:4,holder:150,contact:180,choice:19})){
  const s=d[k]
  if(!s||s!==s.trim()||s.length>size||/[\[\]\u0000-\u001f\u007f\u2028-\u202e\u2066-\u2069]/.test(s))throw Error('Invalid '+fields[k])
 }
 const u=URL.parse(d.url)
 if(!u||!/^https?:\/\/[^/?#\s]/i.test(d.url)||/[\s\\]/.test(d.url)||u.username||u.password)throw Error('Use a public HTTP(S) URL without credentials.')
 if(!/^\d{4}$/.test(d.year)||+d.year<1900||+d.year>new Date().getFullYear())throw Error('Invalid year')
 if(!/^[^\s@]+@[^\s@]+$/.test(d.contact))throw Error('Invalid contact email')
 if(!['Allowed','Permission required'].includes(d.choice))throw Error('Invalid AI training choice')
}
function verify(file){
 const text=normalize(readFileSync(file,'utf8'))
 const match=text.match(/^CopeyCat License 1\.0 \(CCL 1\.0\)\n\nProject: (.+)\nProject URL: (.+)\nRelease or commit: (.+)\nCopyright \(c\) (\d{4}) (.+)\nLicensing contact: (.+)\nAI training: (.+)\n/)
 if(!match)throw Error('Missing or malformed CCL 1.0 notice.')
 const d=Object.fromEntries(Object.keys(fields).map((key,i)=>[key,match[i+1]]))
 validate(d)
 if(normalize(render(d))!==text)throw Error('License terms differ from the bundled CCL 1.0 template.')
 console.log('CCL 1.0 text matches. Project URL and ownership have not been verified.')
}
async function main(){
 const [cmd=process.stdin.isTTY?'init':'--help',...args]=process.argv.slice(2)
 if(cmd==='verify'&&args.length<=1)return verify(args[0]||'LICENSE.txt')
 if(cmd==='badge'&&!args.length){
  copyFileSync(new URL('./assets/ccl.svg',import.meta.url),'ccl.svg',constants.COPYFILE_EXCL)
  console.log('[![CopeyCat License 1.0](./ccl.svg)](./LICENSE.txt)')
  return
 }
 if(!cmd||cmd==='--help')return console.log('create-ccl init [--project ... --url ... --release ... --year ... --holder ... --contact ... --choice ...]\ncreate-ccl verify [LICENSE.txt]\ncreate-ccl badge')
 if(cmd!=='init')throw Error('Unknown command. Run with --help.')
 const {values:d}=parseArgs({args,options:Object.fromEntries(Object.keys(fields).map(k=>[k,{type:'string'}]))})
 d.year??=String(new Date().getFullYear())
 const rl=process.stdin.isTTY?createInterface({input:process.stdin,output:process.stdout}):null
 try{
  for(const [key,label] of Object.entries(fields)){
   if(d[key]===undefined&&rl)d[key]=(await rl.question(label+(key==='choice'?' [Permission required]':'')+': ')).trim()
  }
 }finally{rl?.close()}
 d.choice||='Permission required'
 validate(d)
 writeFileSync('LICENSE.txt',render(d),{flag:'wx'})
 console.log('Created LICENSE.txt. Review your authority, public details and third-party terms before publishing.')
}
main().catch(e=>{console.error(e.code==='EEXIST'?'File exists. No changes made.':e.message);process.exitCode=1})
