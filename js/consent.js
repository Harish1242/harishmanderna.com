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
    b.style.cssText="position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:680px;margin:0 auto;background:#FFFFFF;color:#122033;border:1px solid #E5E7EB;border-radius:18px;box-shadow:0 18px 40px -24px rgba(15,41,66,.4);padding:16px 18px;font:14px/1.5 Manrope,ui-sans-serif,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:12px;align-items:center";
    b.innerHTML='<p style="margin:0;flex:1 1 320px">I use optional analytics cookies to understand how visitors use this site. They load only if you accept. See the <a href="legal.html" style="color:#8F6216;font-weight:600">privacy notice</a>.</p><div style="display:flex;gap:8px"><button type="button" data-c="declined" style="padding:8px 14px;border:1px solid #E5E7EB;background:#FFFFFF;color:#122033;border-radius:999px;cursor:pointer;font-weight:600">Decline</button><button type="button" data-c="accepted" style="padding:8px 14px;border:1px solid #0F2942;background:#0F2942;color:#fff;border-radius:999px;cursor:pointer;font-weight:600">Accept</button></div>';
    b.addEventListener("click",function(e){var c=e.target.getAttribute&&e.target.getAttribute("data-c");if(!c)return;try{localStorage.setItem(KEY,c);}catch(x){}b.remove();if(c==="accepted")loadGA();});
    document.body.appendChild(b);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",show);else show();
})();
