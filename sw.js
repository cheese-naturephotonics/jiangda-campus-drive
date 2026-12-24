// Revalidate the shell only when a player opens the game. Never navigate
// an existing client or interrupt a game when a new worker activates.
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||req.mode!=='navigate')return
 const url=new URL(req.url)
 if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return
 event.respondWith(fetch(req,{cache:'no-cache'}).catch(()=>new Response(
  '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>梦回江大</title>'+
  '<body style="margin:0;background:#10242e;color:white;display:grid;place-items:center;min-height:100vh;text-align:center;font:16px system-ui">'+
  '<main><h1>梦回江大</h1><p>暂时无法连接，请检查网络后重试。</p><a href="./" style="display:inline-block;background:#ffdb54;color:#10242e;font-weight:bold;text-decoration:none;border-radius:12px;padding:12px 24px">重新连接</a></main></body></html>',
  {headers:{'Content-Type':'text/html; charset=UTF-8','Cache-Control':'no-store'}}
 )))
})
