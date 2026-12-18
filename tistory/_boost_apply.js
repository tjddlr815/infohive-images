await new Promise(r=>setTimeout(r,2000));
const M=await fetch(JSONURL).then(r=>r.json());
const op=M[SLUG]; const ed=tinymce.activeEditor; const b=ed.getBody();
const mark=(op.ins&&op.ins[0]&&op.ins[0][1].match(/<h2>(.*?)<\/h2>/)[1])||(op.rep&&op.rep[0][1].match(/<h2>(.*?)<\/h2>/)[1]);
if(b.innerText.includes(mark)) 'already';
else {
const H=()=>[...b.querySelectorAll('h2')].filter(h=>!h.closest('.ih-toc'));
let done=0;
for(const [t,html] of (op.rep||[])){const h=H().find(x=>x.textContent.trim()===t); if(!h) continue; let n=h.nextSibling; const kill=[h]; while(n && n.nodeName!=='H2'){kill.push(n); n=n.nextSibling;} h.insertAdjacentHTML('beforebegin',html); kill.forEach(k=>k.remove()); done++;}
for(const [pre,html] of (op.ins||[])){const hs=H(); const h=hs.find(x=>x.textContent.trim().startsWith(pre))||hs[hs.length-1]; h.insertAdjacentHTML('beforebegin',html); done++;}
const hs=H(); hs.forEach((h,i)=>{h.id='s'+(i+1); h.setAttribute('data-ke-size','size26');});
const ol=b.querySelector('.ih-toc ol'); if(ol){ol.innerHTML=hs.map((h,i)=>`<li><a href="#s${i+1}">${h.textContent.trim()}</a></li>`).join('');}
let html=ed.getContent(); for(const [a,c] of (op.txt||[])){ if(html.includes(a)){html=html.split(a).join(c); done++;} }
html=html.replace(/최종 수정일: 2026-\d\d-\d\d/,'최종 수정일: 2026-12-18'); ed.setContent(html);
const bb=ed.getBody(); ed.focus(); ed.selection.select(bb,true); ed.selection.collapse(false); ed.insertContent(' '); ed.fire('change'); ed.undoManager.add();
document.querySelector('#publish-layer-btn').click(); await new Promise(r=>setTimeout(r,1200));
const ok=done>0 && bb.innerText.includes(mark) && document.querySelector('#urlPublish')?.value==SLUG && document.querySelector('#open20').checked && !bb.innerText.includes('네이버');
if(ok){const btn=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()=='공개 발행'); setTimeout(()=>btn.click(),50);}
JSON.stringify([ok,done,H().length]);
}
