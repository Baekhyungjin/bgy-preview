document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',function(){
  var b=document.querySelector('.tog'),n=document.querySelector('.nav');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'닫기':'메뉴'}
  b.addEventListener('click',function(){set(!n.classList.contains('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
  document.querySelectorAll('.src details').forEach(function(d){d.addEventListener('toggle',function(){d.firstElementChild.textContent=d.open?'영어 원문 닫기':'영어 원문 보기'})});
  if(location.hash){var t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t&&t.tagName==='DETAILS')t.open=true}
});
