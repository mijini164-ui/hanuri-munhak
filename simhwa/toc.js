/* 학년별 목차: <body data-b="j1"> 에서 books.js 를 읽어 그려요 */
{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const k=document.body.dataset.b, b=BOOKS[k], $=i=>document.getElementById(i);
const dayLab=d=>b.unit?(d==='01'?'첫날':(+d)+'일째'):'DAY '+d;
document.title=`${b.grade} · ${b.short} · 심화반`;
$('h').textContent=`${b.grade} · ${b.short}`;
$('bk').textContent=b.book;
let total=0,no=0;b.parts.forEach(p=>p.days.forEach(d=>total+=d[1].length));
$('cnt').textContent=`지문 ${total}개 · 준비된 수업 페이지 ${b.ready.length}개`;
$('toc').innerHTML=b.parts.map(p=>`<section class="part"><h2>${E(p.h)} <span>${E(p.g)}</span></h2><div class="days">${p.days.map(([d,ps])=>`<div class="day"><div class="dl">${E(dayLab(d))}</div><ol>${ps.map(([t,f,pg],i)=>{no++;const id=`${d}-${i+1}`,ok=b.ready.includes(id);
 const inner=`<span class="n">${b.unit?no+'.':'지문 '+(i+1)}</span><span class="t">${E(t)}</span><span class="f">${E(f)} · ${pg}쪽</span>${ok?'<span class="st">수업 열기</span>':'<span class="st w">준비 중</span>'}`;
 return `<li>${ok?`<a class="p ok" href="${id}.html">${inner}</a>`:`<div class="p">${inner}</div>`}</li>`}).join('')}</ol></div>`).join('')}</div></section>`).join('');
}
