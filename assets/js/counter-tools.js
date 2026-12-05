(function(){"use strict";const d=window.OREO,u=d.store,c=d.esc,S="oreo.staff.v1",v="oreo.shifts.v1",T="oreo.counter.v1",M=[{id:"s1",name:"Maria",pin:"1111",role:"Counter"},{id:"s2",name:"Nick",pin:"2222",role:"Grill"},{id:"s3",name:"Eleni",pin:"3333",role:"Kitchen"}],b=()=>u.get(S,M),q=t=>{u.set(S,t),d.emit("staff")},f=()=>u.get(v,[]),w=t=>{u.set(v,t),d.emit("staff")},$=()=>Object.assign({receipt:"auto",abn:"",footer:"\u0395\u03C5\u03C7\u03B1\u03C1\u03B9\u03C3\u03C4\u03BF\u03CD\u03BC\u03B5! Thanks for coming in."},u.get(T,{})),z=t=>{u.set(T,Object.assign($(),t)),d.emit("staff")},O=t=>f().find(e=>e.staffId===t&&!e.out),x=()=>f().filter(t=>!t.out).map(t=>({...t,who:b().find(e=>e.id===t.staffId)})).filter(t=>t.who),h={timeZone:"Australia/Sydney"},y=t=>new Intl.DateTimeFormat("en-AU",{...h,hour:"numeric",minute:"2-digit"}).format(t),j=t=>new Intl.DateTimeFormat("en-AU",{...h,weekday:"short",day:"numeric",month:"short"}).format(t),C=t=>{const e=Math.max(0,Math.round(t/6e4));return Math.floor(e/60)+"h "+String(e%60).padStart(2,"0")+"m"},D=document.createElement("style");D.textContent=`
  dialog.clk { border: 0; border-radius: 24px; padding: 1.5rem; width: min(400px, 94vw); text-align: center; }
  dialog.clk::backdrop { background: rgb(12 10 40 / .6); }
  .clk h2 { font-size: 1.5rem; }
  .clk .dots { display: flex; gap: .7rem; justify-content: center; margin: 1rem 0 1.1rem; }
  .clk .dots i { width: 16px; height: 16px; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--navy); }
  .clk .dots i.on { background: var(--navy); }
  .clk .dots.bad i { box-shadow: inset 0 0 0 2px var(--danger); animation: clkshake .35s; }
  @keyframes clkshake { 25% { transform: translateX(-5px) } 75% { transform: translateX(5px) } }
  .clk .pad { display: grid; grid-template-columns: repeat(3, 1fr); gap: .55rem; }
  .clk .pad button { border: 0; border-radius: 16px; background: var(--marble-2); min-height: 62px; font: 800 1.45rem var(--display); color: var(--ink); }
  .clk .pad button:active { transform: scale(.95); background: var(--glaze-soft); }
  .clk .who { font-family: var(--display); font-weight: 800; font-size: 2rem; color: var(--navy); margin: .4rem 0 .2rem; }
  .clk .sub { color: var(--muted); }
  .clk .acts { display: flex; gap: .6rem; justify-content: center; margin-top: 1.2rem; flex-wrap: wrap; }
  .clk .acts .btn { min-height: 56px; font-size: 1.1rem; padding: 0 1.6rem; }
  .clk .now { margin-top: 1.1rem; padding-top: .9rem; border-top: 1px solid var(--line); text-align: left; font-size: .92rem; color: var(--muted); }
  .clk .now b { color: var(--ink); }
  .clkbtn { position: relative; }
  .clkbtn em { font-style: normal; display: inline-grid; place-items: center; min-width: 1.5em; height: 1.5em; padding: 0 .35em; border-radius: 999px; background: var(--ok); color: #fff; font-size: .8rem; font-weight: 800; }
  #rcpt { display: none; }
  @media print {
    @page { size: 80mm auto; margin: 0; }
    body.printing > *:not(#rcpt) { display: none !important; }
    body.printing { background: #fff !important; height: auto !important; overflow: visible !important; }
    body.printing #rcpt { display: block !important; }
  }
  :is(#rcpt, #rcpt-prev) { width: 72mm; margin: 0 auto; padding: 4mm 0 8mm; font: 12px/1.35 "Figtree", Arial, sans-serif; color: #000; }
  :is(#rcpt, #rcpt-prev) img { display: block; width: 38mm; margin: 0 auto 2mm; filter: grayscale(1) contrast(1.4); }
  :is(#rcpt, #rcpt-prev) .rc { text-align: center; }
  :is(#rcpt, #rcpt-prev) .rn { font: 800 26px/1 "Bricolage Grotesque", Arial, sans-serif; margin: 2mm 0; }
  :is(#rcpt, #rcpt-prev) hr { border: 0; border-top: 1px dashed #000; margin: 2.5mm 0; }
  :is(#rcpt, #rcpt-prev) table { width: 100%; border-collapse: collapse; }
  :is(#rcpt, #rcpt-prev) td { vertical-align: top; padding: .6mm 0; }
  :is(#rcpt, #rcpt-prev) td.rr { text-align: right; white-space: nowrap; padding-left: 2mm; }
  :is(#rcpt, #rcpt-prev) .rm { font-size: 11px; padding-left: 4mm; }
  :is(#rcpt, #rcpt-prev) .rt td { font-weight: 800; font-size: 15px; padding-top: 1.5mm; }`,document.head.appendChild(D);function E(){let t=document.querySelector("dialog.clk");t||(t=document.createElement("dialog"),t.className="clk",document.body.appendChild(t));let e="";const o=()=>{const a=x();return`<div class="now">${a.length?"On shift now: "+a.map(i=>`<b>${c(i.who.name)}</b> since ${y(i.in)}`).join(", "):"Nobody is clocked in yet."}</div>`},r=a=>{t.innerHTML=`<h2>Clock in or out</h2><p class="sub">${a||"Enter your 4-digit PIN"}</p>
        <div class="dots">${[0,1,2,3].map(i=>`<i class="${i<e.length?"on":""}"></i>`).join("")}</div>
        <div class="pad">${[1,2,3,4,5,6,7,8,9].map(i=>`<button type="button" data-k="${i}">${i}</button>`).join("")}<button type="button" data-k="x" aria-label="Close" style="font-size:1rem">Close</button><button type="button" data-k="0">0</button><button type="button" data-k="b" aria-label="Delete">\u232B</button></div>${o()}`,t.querySelectorAll("[data-k]").forEach(i=>i.onclick=()=>n(i.dataset.k))},n=a=>{if(a==="x")return t.close();if(a==="b")return e=e.slice(0,-1),r();if(!(e.length>=4)&&(e+=a,r(),e.length===4)){const i=b().find(m=>m.pin===e);if(!i){t.querySelector(".dots").classList.add("bad"),e="",setTimeout(()=>r("PIN not found. Try again."),450);return}s(i)}},s=a=>{const i=O(a.id);t.innerHTML=`<p class="sub">${i?"Clocked in since "+y(i.in):"Not clocked in"}</p><div class="who">${c(a.name)}</div><p class="sub">${c(a.role||"")}</p>
        <div class="acts">${i?'<button class="btn btn-danger" type="button" data-out>Clock out</button>':'<button class="btn btn-ok" type="button" data-in>Clock in</button>'}<button class="btn btn-ghost" style="color:var(--navy)" type="button" data-back>Cancel</button></div>`,t.querySelector("[data-back]").onclick=()=>t.close();const m=document.title.split("|")[0].trim(),l=p=>{t.innerHTML=`<div class="who" style="font-size:1.6rem">${p}</div>${o()}`,setTimeout(()=>t.open&&t.close(),2600)},g=t.querySelector("[data-in]"),I=t.querySelector("[data-out]");g&&(g.onclick=()=>{const p=f();p.push({id:"sh"+Date.now().toString(36),staffId:a.id,in:Date.now(),out:null,where:m}),w(p),l(`Hi ${c(a.name)}, you're clocked in at ${y(Date.now())}`)}),I&&(I.onclick=()=>{const p=f(),k=p.find(B=>B.id===i.id);k.out=Date.now(),k.whereOut=m,w(p),l(`Bye ${c(a.name)}. Shift: ${C(k.out-k.in)}`)})};r(),t.showModal()}function L(t,e){const o=document.createElement("button");o.type="button",o.className="btn btn-ghost clkbtn "+(e||"");const r=()=>{const n=x().length;o.innerHTML=`Clock in / out${n?` <em title="${n} on shift">${n}</em>`:""}`};o.onclick=E,r(),d.on("staff",r),window.addEventListener("storage",n=>{n.key===v&&r()}),t.insertBefore(o,t.querySelector(".clock"))}function N(t){const e=new Date,o=new Date(e.getFullYear(),e.getMonth(),e.getDate());return o.setDate(o.getDate()-(o.getDay()+6)%7+t*7),o.getTime()}function F(t,e){const o=f().filter(r=>r.in>=t&&r.in<e).sort((r,n)=>r.in-n.in);return b().map(r=>{const n=o.filter(a=>a.staffId===r.id),s=Array.from({length:7},(a,i)=>n.filter(m=>m.in>=t+i*864e5&&m.in<t+(i+1)*864e5).reduce((m,l)=>m+((l.out||Date.now())-l.in),0));return{p:r,shifts:n,days:s,total:s.reduce((a,i)=>a+i,0)}})}function H(t,e){const o=[["Name","Role","Clock in","Clock out","Hours","Clocked in at"]],r=n=>n?new Intl.DateTimeFormat("en-AU",{...h,dateStyle:"short",timeStyle:"short"}).format(n):"still on";return F(t,e).forEach(n=>n.shifts.forEach(s=>o.push([n.p.name,n.p.role||"",r(s.in),r(s.out),(((s.out||Date.now())-s.in)/36e5).toFixed(2),s.where||""]))),o.map(n=>n.map(s=>`"${String(s).replace(/"/g,'""')}"`).join(",")).join(`
`)}function A(t,e){const o=d.menu(),r=o.shop,n=$(),s=e||{},a=(document.querySelector("script[data-root]")||{}).dataset?.root||"",i=t.total/11,m=new Intl.DateTimeFormat("en-AU",{...h,dateStyle:"medium",timeStyle:"short"}).format(t.placedAt);return`<img src="${a}assets/img/wordmark-navy.png" alt="">
      <div class="rc"><b>${c(r.name)}</b><br>${c(r.address)}${n.abn?`<br>ABN ${c(n.abn)}`:""}</div>
      <hr><div class="rc">Tax invoice${s.copy?" (copy)":""}<div class="rn">Order ${t.number}</div>${c(m)}${t.name&&t.name!=="Walk-in"?`<br>For: ${c(t.name)}`:""}</div><hr>
      <table>${t.lines.map(l=>`<tr><td>${l.qty} \xD7 ${c(l.name)}</td><td class="rr">${d.money(l.unit*l.qty)}</td></tr>${(l.mods||[]).map(g=>`<tr><td class="rm" colspan="2">${g.kind==="remove"?"\u2013 ":"+ "}${c(g.text)}</td></tr>`).join("")}${l.note?`<tr><td class="rm" colspan="2">Note: ${c(l.note)}</td></tr>`:""}`).join("")}
      <tr class="rt"><td>Total</td><td class="rr">${d.money(t.total)}</td></tr>
      <tr><td>Includes GST</td><td class="rr">${d.money(i)}</td></tr>
      <tr><td>Paid by ${c(t.pay)}</td><td class="rr">${s.tendered?d.money(s.tendered):d.money(t.total)}</td></tr>
      ${s.change>.001?`<tr><td>Change</td><td class="rr">${d.money(s.change)}</td></tr>`:""}</table>
      <hr><div class="rc">${c(n.footer)}<br>${c(r.instagram.replace("https://www.",""))}</div>`}function _(t,e){let o=document.getElementById("rcpt");o||(o=document.createElement("div"),o.id="rcpt",document.body.appendChild(o)),o.innerHTML=A(t,e);const r=()=>{document.body.classList.add("printing"),window.print(),setTimeout(()=>document.body.classList.remove("printing"),500)},n=o.querySelector("img");n.complete?r():n.onload=n.onerror=r}window.OREO_COUNTER={staff:b,saveStaff:q,shifts:f,saveShifts:w,settings:$,saveSettings:z,onShift:x,mountClock:L,clockDialog:E,weekStart:N,hoursFor:F,csv:H,dur:C,hm:y,day:j,printReceipt:_,receiptHTML:A}})();
