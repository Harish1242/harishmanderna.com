(function(){
  var ID="G-CJCDGPCC2Q",KEY="hm_cookie_consent";
  function loadGA(){
    if(window.__gaLoaded)return;window.__gaLoaded=true;
    var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
    gtag("js",new Date());gtag("config",ID,{anonymize_ip:true});
  }
  var v=null;try{v=localStorage.getItem(KEY);}catch(e){}
  if(v==="accepted"){loadGA();return;}
  if(v==="declined")return;
  function show(){
    var b=document.createElement("div");b.id="cookie-banner";b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookie consent");
    b.innerHTML='<p><span class="ck-desk">I use optional analytics cookies to understand how visitors use this site. They load only if you accept. See the <a href="/legal.html">privacy notice</a>.</span><span class="ck-mob">Optional analytics cookies. <a href="/legal.html">Privacy</a>.</span></p><div class="ck-actions"><button type="button" data-c="declined">Decline</button><button type="button" data-c="accepted">Accept</button></div>';
    b.addEventListener("click",function(e){var c=e.target.getAttribute&&e.target.getAttribute("data-c");if(!c)return;try{localStorage.setItem(KEY,c);}catch(x){}document.body.classList.remove("has-cookie-banner");b.remove();if(c==="accepted")loadGA();});
    document.body.classList.add("has-cookie-banner");
    document.body.appendChild(b);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",show);else show();
})();
