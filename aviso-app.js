/* soltoupegou.com.br no navegador de um celular Android: convida a usar o app (APK).
   - Se o app já está instalado, "Abrir o app" abre este mesmo endereço dentro dele
     (o app atende links de soltoupegou.com.br).
   - Se não está, o Android cai na página /baixar/, que entrega sempre o APK mais novo.
   Não aparece no iPhone, no computador nem dentro do próprio app. "Agora não" esconde até fechar o navegador. */
(function(){
  try{
    var ua = navigator.userAgent || "";
    if(!/Android/i.test(ua) || /; wv\)/.test(ua) || window.SPNativo) return;   // só navegador do Android
    if(sessionStorage.getItem("sp_aviso_app") === "1") return;
  }catch(e){ return; }
  var CASA = "https://soltoupegou.com.br";
  var BAIXAR = CASA + "/baixar/";
  function intent(pacote){
    var p = location.pathname; if(p === "/" || p === "/index.html") p = "/entrar/";   // da página inicial vai para a entrada do app
    var caminho = p + location.search + location.hash;
    return "intent://soltoupegou.com.br" + caminho + "#Intent;scheme=https;package=" + pacote +
           ";S.browser_fallback_url=" + encodeURIComponent(BAIXAR) + ";end";
  }
  function mostrar(pacote){
    if(document.getElementById("spAvisoApp")) return;
    var d = document.createElement("div"); d.id = "spAvisoApp"; d.setAttribute("role","dialog");
    d.style.cssText = "position:fixed;left:10px;right:10px;bottom:10px;z-index:2147483000;background:#16181d;color:#fff;border-radius:16px;padding:14px;box-shadow:0 8px 30px rgba(0,0,0,.45);font:14px/1.35 system-ui,sans-serif";
    d.innerHTML = '<div style="display:flex;gap:12px;align-items:center"><img src="' + CASA + '/icone.png" alt="" style="width:44px;height:44px;border-radius:12px;flex:none">' +
      '<div style="flex:1"><b style="font-size:15px">Use o app Soltou, Pegou</b><div style="opacity:.8;font-size:12.5px;margin-top:2px">No app você recebe os avisos de frete e o rastreio funciona com a tela apagada.</div></div></div>' +
      '<div style="display:flex;gap:8px;margin-top:12px">' +
      '<a id="spAbrir" href="' + intent(pacote) + '" style="flex:1;text-align:center;background:#e8590c;color:#fff;text-decoration:none;font-weight:800;padding:12px;border-radius:12px">Abrir o app</a>' +
      '<a href="' + BAIXAR + '" style="flex:1;text-align:center;background:#fff;color:#16181d;text-decoration:none;font-weight:800;padding:12px;border-radius:12px">Baixar o app</a></div>' +
      '<button type="button" id="spDepois" style="display:block;margin:8px auto 0;background:none;border:0;color:#aab0bb;font-size:13px;padding:6px">Agora não</button>';
    document.body.appendChild(d);
    document.getElementById("spDepois").onclick = function(){ try{ sessionStorage.setItem("sp_aviso_app","1"); }catch(e){} d.remove(); };
  }
  /* nome do app no Android: o versao.json do APK diz o pacote quando houver troca (br.com.soltoupegou);
     até lá é o nome registrado hoje. */
  var PACOTE = "rlentregas.com.br";
  function iniciar(){
    fetch("https://darioluizrl.github.io/rlmotoboy/download/versao.json?t=" + Date.now(), {cache:"no-store"})
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(v){ var p = v && v.pacote; mostrar(/^[a-z][a-z0-9_]*(\.[a-z0-9_]+)+$/.test(p || "") ? p : PACOTE); })
      .catch(function(){ mostrar(PACOTE); });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(iniciar, 1200); });
  else setTimeout(iniciar, 1200);
})();
