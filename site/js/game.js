(()=>{const P=window.PHASES,K='dnts.v1';let S;
try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S&&S.done?S:{done:[],hints:{},t:{}};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const $=i=>document.getElementById(i);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]/g,'');
async function hash(salt,a){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+norm(a)));
return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const cur=()=>P.find(p=>!S.done.includes(p.id));
const used=id=>S.hints[id]||0;
const score=()=>S.done.reduce((s,id)=>s+Math.max(100,1000-250*used(id)),0);
function esc(t){const d=document.createElement('div');d.textContent=t;return d.innerHTML}
function render(){const p=cur(),ph=$('ph');
$('log').innerHTML=S.done.map(id=>`<li>fase ${id}</li>`).join('');
$('sc').textContent=score()+' pts';
if(!p){ph.innerHTML='<h2>FIM DO ARQUIVO</h2><p>50/50. Você chegou ao fim do sinal.</p><p>Mas será que confiou nele?</p>';$('f').hidden=true;$('hb').hidden=true;return}
let h=`<p class="counter">ARQUIVO ${String(p.id).padStart(2,'0')} / 50</p><h2>${esc(p.title)}</h2>`;
p.body.forEach(b=>h+=`<p>${esc(b)}</p>`);
p.files.forEach(f=>h+=`<p><a href="${f}" download>${f.split('/').pop()}</a></p>`);
for(let i=0;i<used(p.id);i++)h+=`<p style="color:var(--dim)">dica ${i+1}: ${esc(p.hints[i])}</p>`;
ph.innerHTML=h;$('hb').hidden=used(p.id)>=3}
$('f').onsubmit=async e=>{e.preventDefault();const p=cur();if(!p)return;const v=$('a').value;if(!norm(v))return;
const m=$('msg');
if(await hash(p.salt,v)===p.hash){S.done.push(p.id);save();$('a').value='';m.className='ok';m.textContent='aceito.';setTimeout(()=>{m.textContent='';render()},1400)}
else{m.className='bad';m.textContent=['não.','sinal incorreto.','ruído.'][Math.floor(Math.random()*3)]}};
$('hb').onclick=()=>{const p=cur();if(!p||used(p.id)>=3)return;
if(!confirm('Cada dica custa 250 pontos desta fase. Continuar?'))return;S.hints[p.id]=used(p.id)+1;save();render()};
render()})();
