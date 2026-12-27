const version="5735e2a4629ea32",files=["app.js","index.html","katex.min.js","style.css","tables.json","figures/graph-1.png","figures/graph-2.png","figures/graph-3.png","figures/graph-4.png","figures/graph-5.png","figures/graph-6.png","figures/graph-7.png","figures/graph-8.png","fonts/KaTeX_AMS-Regular.woff2","fonts/KaTeX_Caligraphic-Bold.woff2","fonts/KaTeX_Caligraphic-Regular.woff2","fonts/KaTeX_Fraktur-Bold.woff2","fonts/KaTeX_Fraktur-Regular.woff2","fonts/KaTeX_Main-Bold.woff2","fonts/KaTeX_Main-BoldItalic.woff2","fonts/KaTeX_Main-Italic.woff2","fonts/KaTeX_Main-Regular.woff2","fonts/KaTeX_Math-BoldItalic.woff2","fonts/KaTeX_Math-Italic.woff2","fonts/KaTeX_SansSerif-Bold.woff2","fonts/KaTeX_SansSerif-Italic.woff2","fonts/KaTeX_SansSerif-Regular.woff2","fonts/KaTeX_Script-Regular.woff2","fonts/KaTeX_Size1-Regular.woff2","fonts/KaTeX_Size2-Regular.woff2","fonts/KaTeX_Size3-Regular.woff2","fonts/KaTeX_Size4-Regular.woff2","fonts/KaTeX_Typewriter-Regular.woff2"]
// Isolate this course from other projects sharing the GitHub Pages origin.
const base=self.registration.scope
const prefix='five-rows-econometrics-'
const cacheName=prefix+version
const assets=new Set(files.map(file=>new URL(file,base).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 const queue=Array.from(assets)
 async function store(){
   while(queue.length){
     const url=queue.shift()
     let saved=false
     for(let i=0;i<2&&!saved;i++){
       try{
         const r=await fetch(url,{cache:'no-cache',credentials:'omit'})
         if(!r.ok||r.redirected)throw Error('download')
         await cache.put(url,r)
         saved=true
       }catch(err){ if(i>0)throw err }
     }
   }
 }
 await Promise.all([store(),store(),store(),store()])
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url)
 u.search=''
 u.hash=''
 const key=u.href===base?base+'index.html':u.href
 if(!assets.has(key))return
 e.respondWith((async()=>{
   const hit=await caches.match(key,{cacheName})
   return hit||fetch(e.request)
 })())
})
