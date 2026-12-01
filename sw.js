'use strict';
const scope = new URL(self.registration.scope);
const shell = new URL('index.html',scope).href;
const prefix='codely-shell:'+scope.pathname+':';
const version=prefix+'1.5.0';
self.addEventListener('install',event=>{event.waitUntil(caches.open(version).then(cache=>cache.add(new Request(shell,{cache:'reload'}))));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))));});
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.method!=='GET'||request.mode!=='navigate'||url.origin!==scope.origin||(url.pathname!==scope.pathname&&url.pathname!==new URL(shell).pathname))return;
event.respondWith((async()=>{const cache=await caches.open(version);try{const response=await fetch(request,{cache:'no-cache'});if(response.ok&&!response.redirected&&(response.headers.get('content-type')||'').includes('text/html'))try{await cache.put(shell,response.clone());}catch{}return response;}catch{return await cache.match(shell)||new Response('CodeLy is unavailable offline until you open it online once.',{status:503});}})());});
