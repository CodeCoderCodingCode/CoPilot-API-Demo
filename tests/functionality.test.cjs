const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function page(file,answer){
 const elements=new Map(),ready=[];let requests=[];
 function node(){return {value:'',textContent:'',disabled:false,style:{},children:[],listeners:{},classList:{add(){},remove(){}},addEventListener(k,f){this.listeners[k]=f},appendChild(x){this.children.push(x)},replaceChildren(x){this.children=[x];this.textContent=x.textContent},remove(){},set innerHTML(v){if(v)throw Error('HTML interpolation is unsafe');this.children=[]},get innerText(){return this.textContent}}}
 const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
 for(const match of html.matchAll(/id="([^"]+)"/g))elements.set(match[1],node());
 const document={body:node(),getElementById:id=>elements.get(id),createElement:node,addEventListener:(k,f)=>ready.push(f)};
 const math=Object.create(Math);math.random=()=>.000001;
 const context={document,Math:math,Date,URLSearchParams,encodeURIComponent,navigator:{clipboard:{writeText:async()=>{}}},console,alert(){},setTimeout(){},setInterval(){},innerWidth:800,innerHeight:600};
 context.window=context;context.fetch=async(url,opts)=>{requests.push({url,opts});return{ok:true,json:async()=>answer}};
 vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),context);ready.forEach(f=>f());
 return {context,elements,requests};
}
test('public repository lookup starts cleanly, uses no token and renders text',async()=>{const p=page('index.js',{name:'example',description:'<img src=x onerror=alert(1)>'});p.elements.get('ownerField').value='owner';p.elements.get('repoField').value='repo';await p.elements.get('submitButton').listeners.click();assert.ok(p.elements.get('responseField').textContent.includes('<img'));assert.equal(p.elements.get('copyButton').disabled,false);assert.equal(p.requests[0].opts.headers.Authorization,undefined);});
