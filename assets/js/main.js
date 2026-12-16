(function(){
"use strict";
var WA=(window.BF&&window.BF.wa)||"";
// guarda a origem da campanha (UTM / gclid) durante a navegação
var utm={};
try{var q=new URLSearchParams(location.search);["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid"].forEach(function(k){if(q.get(k))utm[k]=q.get(k)});
if(Object.keys(utm).length)sessionStorage.setItem("bf_utm",JSON.stringify(utm));else utm=JSON.parse(sessionStorage.getItem("bf_utm")||"{}")}catch(e){}
function openWA(product){
  var msg=product?"Olá! Vim pelo site da Banfilme e quero orçamento de "+product+".":"Olá! Vim pelo site da Banfilme e gostaria de um orçamento.";
  var ref=Object.keys(utm).map(function(k){return k.replace("utm_","")+":"+utm[k]}).join(" | ");
  if(ref)msg+="\n\n[ref "+ref+"]";
  var url="https://api.whatsapp.com/send?phone="+WA+"&text="+encodeURIComponent(msg);
  var w=window.open(url,"_blank","noopener");if(!w)location.href=url;closeM();
}
var modal=document.getElementById("modal");
function closeM(){if(modal)modal.classList.remove("on")}
document.addEventListener("click",function(e){
  var w=e.target.closest("[data-wa]");
  if(w){e.preventDefault();var k=w.getAttribute("data-wa"),p=w.getAttribute("data-product")||"";
    if(k==="float"&&!p&&modal){modal.classList.add("on");return}
    openWA(k==="orcamento"?"":p);return}
  if(e.target.closest("[data-close]")||e.target===modal)closeM();
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeM()});
// assunto pré-selecionado no contato (?assunto=...)
var topic=document.getElementById("topic");
if(topic){try{var a=new URLSearchParams(location.search).get("assunto");if(a)topic.value=a}catch(e){}}
var f=document.getElementById("cform");
if(f)f.addEventListener("submit",function(e){e.preventDefault();document.getElementById("okmsg").style.display="block"});
// galeria: ampliar foto
var lb=document.createElement("div");lb.className="lb";lb.innerHTML='<img alt="">';document.body.appendChild(lb);
document.addEventListener("click",function(e){var a=e.target.closest("[data-lb]");if(a){e.preventDefault();lb.firstChild.src=a.getAttribute("href");lb.classList.add("on")}else if(e.target.closest(".lb"))lb.classList.remove("on")});
// animação de entrada
var els=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(el){io.observe(el)})}
else els.forEach(function(el){el.classList.add("in")});
})();
