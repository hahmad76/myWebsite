/* KP Teachers Recruitment Aggregate Marks Calculator 2026
   BA/BSc (20) + postgraduate (15), OR four-year BS (35), never both. */
const $=id=>document.getElementById(id);
const post=$("post"),professionalPath=$("professional-path"),rowsEl=$("qualification-rows"),etea=$("etea");
const cadres={
 general:{note:"General cadre academic distribution. Enter either BA/BSc plus MA/MSc, or the four-year BS row.",base:[["SSC",15],["HSSC",20],["BA / BSc",20,"undergrad"],["MA / MSc",15,"postgrad"],["M.Phil / MS",5],["PhD",5]]},
 at:{note:"AT subject qualification: MA Arabic or Shahadatul Alamia (15 marks).",base:[["SSC",15],["HSSC",20],["BA / BSc",20,"undergrad"],["MA Arabic / Shahadatul Alamia",15,"postgrad"],["M.Phil / MS",5],["PhD",5]]},
 tt:{note:"TT subject qualification: MA Islamiyat or Shahadatul Alamia (15 marks).",base:[["SSC",15],["HSSC",20],["BA / BSc",20,"undergrad"],["MA Islamiyat / Shahadatul Alamia",15,"postgrad"],["M.Phil / MS",5],["PhD",5]]},
 qari:{note:"Qari/Qaria has its own allocation, including Hifz-ul-Quran (15) and the specified Education qualification (5).",base:[["SSC",15],["HSSC",20],["BA / BSc",20,"undergrad"],["MA / MSc",15,"postgrad"],["Hifz-ul-Quran",15],["M.Phil / MS",5],["PhD",5]]}
};
function setupProfessional(){
 const q=post.value==="qari";
 const options=q?[["none","No additional Education qualification"],["qari5","B.Ed (1.5) / M.Ed / MA Education"]]:[
 ["none","M.Ed (5-mark row only)"],["ade15","ADE / B.Ed (one year)"],["bed15","B.Ed (1.5 / 2.5 years)"],["maedu20","MA Education"],["bsedu20","BS Education (4 years)"],["combined20","B.Ed + M.Ed / MA Education (combined 20-mark pathway)"]];
 const previous=professionalPath.value;
 professionalPath.innerHTML=options.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join("");
 if(options.some(o=>o[0]===previous))professionalPath.value=previous;
}
function addRow(name,allocation,key=""){
 const tr=document.createElement("tr");tr.dataset.allocation=allocation;tr.dataset.key=key;
 const label=document.createElement("td");label.textContent=name;
 const alloc=document.createElement("td");alloc.textContent=allocation;
 const totalCell=document.createElement("td"),obtCell=document.createElement("td"),score=document.createElement("td");score.className="calc";score.textContent="0.00";
 const total=document.createElement("input"),obt=document.createElement("input");
 [total,obt].forEach((input,i)=>{input.type="number";input.min="0";input.step="any";input.inputMode="decimal";input.placeholder="Enter marks";input.setAttribute("aria-label",name+(i?" obtained marks":" total marks"));input.addEventListener("input",calculate);});
 totalCell.append(total);obtCell.append(obt);tr.append(label,alloc,totalCell,obtCell,score);rowsEl.append(tr);
}
function render(){
 const cfg=cadres[post.value];$("cadre-note").textContent=cfg.note;setupProfessional();rowsEl.innerHTML="";
 cfg.base.forEach(([name,marks,key])=>{if(key!=="undergrad"&&key!=="postgrad")addRow(name,marks);});
 const ug=cfg.base.find(x=>x[2]==="undergrad"),pg=cfg.base.find(x=>x[2]==="postgrad");
 addRow(ug[0],ug[1],"undergrad");addRow(pg[0],pg[1],"postgrad");
 addRow("Four-year BS degree (combined BA/BSc + MA/MSc allocation)",35,"bs");
 const p=professionalPath.value;
 if(post.value==="qari"){
  if(p==="qari5")addRow("B.Ed (1.5) / M.Ed / MA Education",5,"professional");
 }else if(p==="ade15")addRow("ADE / B.Ed (one year)",15,"professional");
 else if(p==="bed15")addRow("B.Ed (1.5 / 2.5 years)",15,"professional");
 else if(p==="maedu20")addRow("MA Education",20,"professional");
 else if(p==="bsedu20")addRow("BS Education (4 years)",20,"professional");
 else if(p==="combined20")addRow("B.Ed + M.Ed / MA Education (combined)",20,"professional");
 if(post.value!=="qari"&&["none","ade15","bed15"].includes(p))addRow("M.Ed",5,"med");
 calculate();
}
function val(input){return input.value.trim()===""?null:Number(input.value);}
function calculate(){
 let sum=0,valid=true,undergradEntered=false,postgradEntered=false,bsEntered=false;
 [...rowsEl.rows].forEach(tr=>{
  const allocation=Number(tr.dataset.allocation),inputs=tr.querySelectorAll("input"),cell=tr.children[4],key=tr.dataset.key;
  const max=val(inputs[0]),obt=val(inputs[1]);
  if(key==="undergrad"&&(max!==null||obt!==null))undergradEntered=true;
  if(key==="postgrad"&&(max!==null||obt!==null))postgradEntered=true;
  if(key==="bs"&&(max!==null||obt!==null))bsEntered=true;
  if(max===null&&obt===null){cell.textContent="0.00";return;}
  if(max===null||obt===null||!Number.isFinite(max)||!Number.isFinite(obt)||max<=0||obt<0||obt>max){cell.textContent="Check entries";valid=false;return;}
  const score=obt/max*allocation;sum+=score;cell.textContent=score.toFixed(2);
 });
 const conflict=(bsEntered&&(undergradEntered||postgradEntered))||(bsEntered&&professionalPath.value==="bsedu20");
 if(conflict){valid=false;$("score-status").textContent="Check degree pathway: avoid duplicate BS credit";}
 if(sum>100.000001)valid=false;
 const academic=Math.min(sum,100);
 $("academic-subtotal").textContent=valid?academic.toFixed(2)+" / 100":"Please correct entries";
 $("academic-result").textContent=valid?academic.toFixed(2)+" / 100":"Please correct entries";
 $("academic-total").textContent="Academic maximum: 100 marks. Leave unused degree rows blank.";
 if(!conflict)$("score-status").textContent=valid?"Valid entries":"Invalid / over 100";
 const e=val(etea),eValid=e===null||(Number.isFinite(e)&&e>=0&&e<=100);
 if(e===null){$("grand-total-value").textContent=valid?academic.toFixed(2)+" + ETEA pending / 200":"Please correct entries";$("grand-total-breakdown").textContent="Academic qualification subtotal: "+(valid?academic.toFixed(2):"invalid")+" / 100 · ETEA marks not entered";$("final-result").textContent="Pending / 200";$("final-status").textContent="Enter ETEA marks when officially announced.";$("threshold-result").textContent="Not assessed";}
 else if(!eValid||!valid){$("grand-total-value").textContent="Check entries";$("grand-total-breakdown").textContent="Correct the qualification entries and ETEA marks to calculate the grand total.";$("final-result").textContent="Check entries";$("final-status").textContent="ETEA must be 0–100 and academic entries must be valid.";$("threshold-result").textContent="Not assessed";}
 else{$("grand-total-value").textContent=(academic+e).toFixed(2)+" / 200";$("grand-total-breakdown").textContent="Academic qualifications "+academic.toFixed(2)+" + ETEA "+e.toFixed(2)+" = "+(academic+e).toFixed(2)+" marks";$("final-result").textContent=(academic+e).toFixed(2)+" / 200";$("final-status").textContent="Indicative aggregate only; official advertisement and merit rules prevail.";$("threshold-result").textContent=e>=40?"At/above 40":"Below 40";}
}
post.addEventListener("change",render);professionalPath.addEventListener("change",render);etea.addEventListener("input",calculate);
$("reset").addEventListener("click",()=>{etea.value="";professionalPath.value="none";render();});
$("print").addEventListener("click",()=>window.print());
render();