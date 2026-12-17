
const M=await fetch('https://raw.githubusercontent.com/tjddlr815/infohive-images/bc9d690c4fec2d1c7a539f09439609c5f97edf55/tistory/_photos_20261217.json').then(r=>r.json());
const op=M[SLUG]; const ed=tinymce.activeEditor; const b=ed.getBody();
if(b.innerHTML.includes('/own/ep')) return 'already';
else {
const figs=[...b.querySelectorAll('figure')].filter(f=>f.querySelector('img'));
let done=0;
for(const [k,[src,cap]] of Object.entries(op.rep||{})){const f=figs[+k]; if(!f) continue; const im=f.querySelector('img'); im.setAttribute('src',src); im.setAttribute('data-mce-src',src); im.setAttribute('alt',cap.replace(' (직접 촬영)','')); im.removeAttribute('srcset'); let fc=f.querySelector('figcaption'); if(!fc){fc=document.createElement('figcaption'); f.appendChild(fc);} fc.textContent=cap; done++;}
if(op.ins){const hs=[...b.querySelectorAll('h2')]; let anchor=hs[1]||hs[0]; let pnode=anchor.nextElementSibling; while(pnode && pnode.tagName!=='P' && pnode.tagName!=='H2') pnode=pnode.nextElementSibling; if(!pnode||pnode.tagName==='H2') pnode=anchor;
 let after=pnode; for(const [src,cap] of op.ins){const f=document.createElement('figure'); f.className='ih-figure'; f.innerHTML=`<img src="${src}" data-mce-src="${src}" alt="${cap.replace(' (직접 촬영)','')}"><figcaption>${cap}</figcaption>`; after.after(f); after=f; done++;}
 if(op.ins.length>1){ /* spread: move 2nd figure after first p following 3rd h2 */ const h3=hs[2]; if(h3){let q=h3.nextElementSibling; while(q&&q.tagName!=='P'&&q.tagName!=='H2') q=q.nextElementSibling; if(q&&q.tagName==='P'){ q.after(after);} } } }
let html=ed.getContent(); html=html.replace(/최종 수정일: 2026-\d\d-\d\d/,'최종 수정일: 2026-12-17'); ed.setContent(html);
const bb=ed.getBody(); ed.focus(); ed.selection.select(bb,true); ed.selection.collapse(false); ed.insertContent(' '); ed.fire('change'); ed.undoManager.add();
const n=(ed.getContent().match(/\/own\/ep/g)||[]).length;
document.querySelector('#publish-layer-btn').click(); await new Promise(r=>setTimeout(r,1200));
const ok=n===done && done>0 && document.querySelector('#urlPublish')?.value==SLUG && document.querySelector('#open20').checked && !bb.innerText.includes('네이버');
if(ok){const btn=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()=='공개 발행'); setTimeout(()=>btn.click(),50);}
return JSON.stringify([ok,done,n]);
}
