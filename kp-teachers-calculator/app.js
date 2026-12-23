/* KP Teachers Recruitment Aggregate Marks Calculator 2026
   Policy data transcribed from the supplied policy infographic.
   Do not silently change allocations without checking the full government notification. */
const cadres={
 general:{label:"PST / DM / CT / PET / CT-IT",note:"Standard academic distribution for PST, DM, CT, PET and CT-IT. Special education-degree provisions are described in the policy notes.",rows:[
  ["SSC",15],["HSSC",20],["BA / BSc",20],["MA / MSc",15],["ADE / B.Ed (One Year)",15],["M.Ed",5],["M.Phil / MS",5],["PhD",5],["Hifz-ul-Quran",0,false]
 ]},
 at:{label:"AT — Arabic Teacher",note:"The postgraduate subject qualification is MA Arabic or Shahadatul Alamia. Unlisted qualifications receive zero for this cadre.",rows:[
  ["SSC",15],["HSSC",20],["BA / BSc",20],["MA Arabic / Shahadatul Alamia",15],["ADE / B.Ed (One Year)",15],["M.Ed",5],["M.Phil / MS",5],["PhD",5],["Hifz-ul-Quran",0,false],["MA / MSc (other subject)",0,false]
 ]},
 tt:{label:"TT — Theology Teacher",note:"The postgraduate subject qualification is MA Islamiyat or Shahadatul Alamia. Unlisted qualifications receive zero for this cadre.",rows:[
  ["SSC",15],["HSSC",20],["BA / BSc",20],["MA Islamiyat / Shahadatul Alamia",15],["ADE / B.Ed (One Year)",15],["M.Ed",5],["M.Phil / MS",5],["PhD",5],["Hifz-ul-Quran",0,false],["MA / MSc (other subject)",0,false]
 ]},
 qari:{label:"Qari / Qaria",note:"Qari/Qaria has a distinct table: Hifz-ul-Quran is 15 marks; the specified education qualification row is 5. ADE/B.Ed one-year is not listed as a separate 15-mark row.",rows:[
  ["SSC",15],["HSSC",20],["BA / BSc",20],["MA / MSc",15],["Hifz-ul-Quran",15],["B.Ed (1.5) / M.Ed / MA Education",5],["M.Phil / MS",5],["PhD",5],["ADE / B.Ed (One Year)",0,false]
 ]}
};
const $=id=>document.getElementById(id), post=$("post"), rowsEl=$("qualification-rows"), etea=$("etea");
function number(v){return v===""?null:Number(v)}
function render(){
 const cfg=cadres[post.value];$("cadre-note").textContent=cfg.note;rowsEl.innerHTML="";
 cfg.rows.forEach(([name,allocation,allowed=true],i)=>{
  const tr=document.createElement("tr");const na=!allowed||allocation===0;
  tr.innerHTML=`<td>${name}${na?' <span class="na">(Not applicable for this post)</span>':''}</td><td>${na?'—':allocation}</td><td></td><td></td><td class="calc">${na?'0.00':'0.00'}</td>`;
  const total=document.createElement("input"),obt=document.createElement("input");total.type=obt.type="number";total.min=obt.min="0";total.step=obt.step="any";total.inputMode=obt.inputMode="decimal";total.placeholder=obt.placeholder=na?"Not applicable":"Enter marks";total.setAttribute("aria-label",name+" total marks");obt.setAttribute("aria-label",name+" obtained marks");
  if(na){total.disabled=obt.disabled=true;}else{total.addEventListener("input",calculate);obt.addEventListener("input",calculate);}
  tr.children[2].append(total);tr.children[3].append(obt);tr.dataset.allocation=allocation;tr.dataset.allowed=String(!na);rowsEl.append(tr);
 });calculate();
}
function calculate(){
 let sum=0,valid=true;
 [...rowsEl.rows].forEach(tr=>{
  const allocation=Number(tr.dataset.allocation),isAllowed=tr.dataset.allowed==="true",inputs=tr.querySelectorAll("input"),cell=tr.children[3];
  if(!isAllowed){cell.textContent="0.00";return;}
  const total=number(inputs[0].value),obt=number(inputs[1].value);
  if(total===null&&obt===null){cell.textContent="0.00";return;}
  if(total===null||obt===null||total<=0||obt<0||obt>total){cell.textContent="Check entries";valid=false;return;}
  const score=obt/total*allocation;sum+=score;cell.textContent=score.toFixed(2);
 });
 const safe=Math.min(sum,100);$("academic-total").textContent=valid?safe.toFixed(2)+" / 100":"Please correct entries";$("academic-result").textContent=valid?safe.toFixed(2)+" / 100":"Invalid entries";
 const e=number(etea.value),etestValid=e===null||(e>=0&&e<=100);
 if(e===null){$("final-result").textContent="Pending / 200";$("final-status").textContent="Enter ETEA marks after official announcement";$("etea-message").textContent="ETEA result not yet announced? Leave this box empty. Your academic score out of 100 is available now.";}
 else if(!etestValid||!valid){$("final-result").textContent="Check entries";$("final-status").textContent="ETEA marks must be between 0 and 100, and qualification entries must be valid.";}
 else{$("final-result").textContent=(safe+e).toFixed(2)+" / 200";$("final-status").textContent=e<40?"ETEA score is below the 40-mark qualifying threshold shown in the policy infographic.":"ETEA score meets the 40-mark threshold shown in the policy infographic; this is not an appointment decision.";$("etea-message").textContent="ETEA marks entered. Your final aggregate is calculated automatically.";}
}
post.addEventListener("change",render);etea.addEventListener("input",calculate);
$("reset").addEventListener("click",()=>{etea.value="";render();});$("print").addEventListener("click",()=>window.print());render();