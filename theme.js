/* ハブで選んだライト/ダークを、各ツールにも反映する(全ツール共通) */
(function(){
  var root=document.documentElement;
  function apply(v){if(v==='light'||v==='dark')root.setAttribute('data-theme',v);}
  try{apply(localStorage.getItem('hub-theme'));}catch(e){}
  window.addEventListener('storage',function(e){if(e.key==='hub-theme')apply(e.newValue);});
})();
