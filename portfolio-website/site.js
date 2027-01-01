{
const $=i=>document.getElementById(i);
// Results from NegGuard docs/smoke_results.md, out of 20
if($('bars'))$('bars').innerHTML=[['Negated: right words, opposite physics',17,1],['Correct',20,14],['Right idea, different words',9,2],['Wrong or off topic',20,8]]
  .map(([t,a,b])=>`<li><b>${t}</b><div class="bar n"><span>NegGuard</span><i style="width:${a*5}%"></i><span>${a}/20</span></div><div class="bar"><span>Keywords</span><i style="width:${b*5}%"></i><span>${b}/20</span></div></li>`).join('');

// Gate conflict check, same rule as ConflictDetectionService: refuse, then offer the first five free gates
const G=[...'ABC'].flatMap(c=>[1,2,3,4,5,6].map(n=>c+n)).concat('D1','D2','D3','D4'), busy=new Set(['A1','A2','A4','B2','B3','B6','C1','C5','D2']), gs=$('gates');
if(gs){
gs.innerHTML=G.map(g=>`<button type="button" data-g="${g}" class="${busy.has(g)?'busy':''}" aria-label="Gate ${g}${busy.has(g)?', booked':''}">${g}</button>`).join('');
gs.addEventListener('click',e=>{
  const g=e.target.dataset.g; if(!g)return;
  const free=G.filter(x=>!busy.has(x)).slice(0,5), clash=busy.has(g);
  for(const b of gs.children){b.classList.toggle('hit',clash&&b.dataset.g===g);b.classList.toggle('free',clash?free.includes(b.dataset.g):b.dataset.g===g)}
  $('gsay').textContent=clash?`Gate ${g} is occupied from 10:00 to 11:00. Free gates: ${free.join(', ')}.`:`Gate ${g} is free from 10:00 to 11:00. Booking accepted.`;
});
}

// Copy buttons on the contact page
for(const c of document.querySelectorAll('[data-copy]'))c.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(c.dataset.copy);c.textContent='Copied'}catch{c.textContent='Select to copy'}
  setTimeout(()=>{c.textContent='Copy'},2000);
});
}
