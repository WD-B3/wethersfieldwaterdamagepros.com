(function(){
var nav=document.getElementById('nav'),b=document.getElementById('burger');
if(!nav||!b)return;
b.addEventListener('click',function(){
var o=nav.classList.toggle('open');
b.setAttribute('aria-expanded',o?'true':'false');
b.innerHTML=o?'&#10005;':'&#9776;';
document.documentElement.style.overflow=o?'hidden':'';
});
nav.querySelectorAll('.mobmenu a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');document.documentElement.style.overflow='';});});
})();
