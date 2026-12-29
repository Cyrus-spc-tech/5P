const $=id=>document.getElementById(id),cart={};let kind="veg";
document.documentElement.classList.add("js");
const watch=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");watch.unobserve(e.target)}}),{threshold:.05});
function make(parent,tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;parent.append(e);return e}
function addButton(parent,label,key,price){const b=make(parent,"button","",label);b.onclick=()=>{change(key,price,1);$("cartBtn").classList.remove("bump");void $("cartBtn").offsetWidth;$("cartBtn").classList.add("bump")}}

function render(){
  const shop=SHOP[kind],data=kind==="veg"?VEG:NONVEG,tag=" ["+(kind==="veg"?"veg":"non-veg")+"]";
  document.body.className=kind;
  $("logo").src=shop.logo;$("title").textContent=shop.name;$("tagline").textContent=shop.tagline;
  document.querySelectorAll("[data-kind]").forEach(b=>b.classList.toggle("on",b.dataset.kind===kind));
  const words=Object.keys(data).join("  ★  ")+"  ★  ";
  $("m1").textContent=words.repeat(3);$("m2").textContent=words.split("  ★  ").reverse().join("  ★  ").repeat(3);
  $("picks").textContent="";$("menu").textContent="";$("chips").textContent="";
  shop.picks.forEach(([name,price,img])=>{const c=make($("picks"),"article","card reveal"),i=make(c,"img");i.src=img;i.alt=name;
    const d=make(c,"div");make(d,"b","",name);addButton(d,"Add ₹"+price,name+tag,price);watch.observe(c)});
  Object.entries(data).forEach(([cat,list])=>{
    const sec=make($("menu"),"section");make(sec,"h2","reveal",cat);const grid=make(sec,"div","items");
    list.split(";").forEach(entry=>{const [name,price]=entry.split("="),[full,half]=price.split("/");
      const row=make(grid,"div","item reveal");make(row,"span","",name);const p=make(row,"div","prices");
      if(half){addButton(p,"Half ₹"+half,name+" (half)"+tag,+half);addButton(p,"Full ₹"+full,name+" (full)"+tag,+full)}
      else addButton(p,"Add ₹"+full,name+(name==="Veg Manchurian"?" ₹"+full:"")+tag,+full)});
    sec.querySelectorAll(".reveal").forEach(e=>watch.observe(e));
    const chip=make($("chips"),"button","",cat);chip.onclick=()=>sec.scrollIntoView();sec.chip=chip});
  onScroll();
}
function change(key,price,n){const c=cart[key]||(cart[key]={price,qty:0});c.qty+=n;if(c.qty<1)delete cart[key];drawCart()}
function drawCart(){
  let total=0,count=0,msg="New order\n";$("lines").textContent="";
  for(const [key,c] of Object.entries(cart)){total+=c.price*c.qty;count+=c.qty;msg+=c.qty+" x "+key+" = ₹"+c.price*c.qty+"\n";
    const row=make($("lines"),"div","item");make(row,"span","",key);const p=make(row,"div","prices");
    make(p,"button","","−").onclick=()=>change(key,c.price,-1);make(p,"b","",c.qty);make(p,"button","","+").onclick=()=>change(key,c.price,1)}
  make($("lines"),"h2","",count?"Total ₹"+total:"Your cart is empty");
  msg+="Total: ₹"+total+"\nName: "+$("name").value+"\nAddress/table: "+$("where").value;
  $("send").href="https://wa.me/"+SHOP.whatsapp+"?text="+encodeURIComponent(msg);$("send").hidden=!count;
  $("cartBtn").hidden=!count;$("cartBtn").textContent="View order ("+count+") ₹"+total;
}
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function onScroll(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  $("progress").style.transform="scaleX("+(max?y/max:0)+")";
  if(!calm){
    document.querySelectorAll("[data-speed]").forEach(e=>{e.style.setProperty("--y",y*e.dataset.speed+"px");e.style.setProperty("--r",y*e.dataset.speed/3+"deg")});
    $("m1").style.transform="translateX("+(-y*.5)+"px)";$("m2").style.transform="translateX("+(-1200+y*.5)+"px)";
  }
  document.querySelectorAll("main section").forEach(s=>{const r=s.getBoundingClientRect(),on=r.top<140&&r.bottom>140;
    if(on&&!s.chip.classList.contains("on"))$("chips").scrollTo({left:s.chip.offsetLeft-40,behavior:"smooth"});s.chip.classList.toggle("on",on)});
}
addEventListener("scroll",onScroll,{passive:true});
document.querySelectorAll("[data-kind]").forEach(b=>b.onclick=()=>{kind=b.dataset.kind;render()});
$("cartBtn").onclick=()=>$("cart").showModal();$("close").onclick=()=>$("cart").close();
$("name").oninput=$("where").oninput=drawCart;
$("address").textContent=SHOP.address;$("social").textContent=SHOP.social;$("call").textContent="Call "+SHOP.phone;$("call").href="tel:+91"+SHOP.phone;
watch.observe(document.querySelector("footer"));render();drawCart();
