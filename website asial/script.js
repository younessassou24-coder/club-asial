const URL = "https://script.google.com/macros/s/AKfycbyuA4h_WnhCD-Vwe0JKnIR_ISYeYvJLGCAv-fAEUEXtKoK-HnwQ9YI3Zy7HxadYgWU/exec";

async function envoyer(){
  let nom = document.getElementById('nom').value;
  let tel = document.getElementById('tel').value;
  let age = document.getElementById('age').value;
  let msg = document.getElementById('msg');

  if(!nom || !tel){
    msg.textContent = "⚠️ عمر الاسم و الهاتف!";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "⏳ كيتسجل...";

  let params = new URLSearchParams();
  params.append("nom", nom);
  params.append("phone", tel);
  params.append("age", age);

  await fetch(URL, {method:'POST', mode:'no-cors', body:params});

  msg.textContent = "✅ تم التسجيل بنجاح! غادي نعيطو ليك!";
  msg.style.color = "green";

  document.getElementById('nom').value = "";
  document.getElementById('tel').value = "";
}