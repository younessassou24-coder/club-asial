function showPage(name){
  var pages = document.querySelectorAll('.page');
  for(var i=0;i<pages.length;i++){ pages[i].classList.remove('active'); }
  document.getElementById('page-'+name).classList.add('active');
  var btns = document.querySelectorAll('.nav-links button');
  for(var j=0;j<btns.length;j++){ btns[j].classList.remove('active'); }
  var link = document.getElementById('link-'+name);
  if(link) link.classList.add('active');
  window.scrollTo(0,0);
  var h = document.getElementById('hakim-detail');
  if(h) h.style.display='none';
}
function showHakim(){
  var h = document.getElementById('hakim-detail');
  h.style.display='block';
  h.scrollIntoView({behavior:'smooth'});
}
function hideHakim(){
  document.getElementById('hakim-detail').style.display='none';
}
function goForm(){
  document.getElementById('rejoindre').scrollIntoView({behavior:'smooth'});
}
const URL_SHEET = "https://script.google.com/macros/s/AKfycbyuA4h_WnhCD-Vwe0JKnIR_ISYeYvJLGCAv-fAEUEXtKoK-HnwQ9YI3Zy7HxadYgWU/exec";
async function envoyer(){
  let nom = document.getElementById('nom').value;
  let tel = document.getElementById('tel').value;
  let age = document.getElementById('age').value;
  let msg = document.getElementById('msg');
  if(!nom || !tel){ msg.textContent = "⚠️ عمر الاسم و الهاتف!"; msg.style.color = "red"; return; }
  msg.textContent = "⏳ كيتسجل...";
  let params = new URLSearchParams();
  params.append("nom", nom); params.append("phone", tel); params.append("age", age);
  await fetch(URL_SHEET, {method:'POST', mode:'no-cors', body:params});
  msg.textContent = "✅ تم التسجيل بنجاح! غادي نعيطو ليك!"; msg.style.color = "green";
  document.getElementById('nom').value = ""; document.getElementById('tel').value = "";
}