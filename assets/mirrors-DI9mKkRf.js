const $=["index.html","index.svg","logo.svg","math.html"],S=/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/,j=/^[a-z0-9-]{2,32}$/,g=/^[A-Za-z0-9._-]{1,120}$/;function h(e,r=400){return String(e??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,r)}function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function d(e){return JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function v(e){return String(e||"").replace(/^\/+/,"").split("/").filter(r=>r&&r!=="."&&r!=="..").map(encodeURIComponent).join("/")}function R({bucket:e,key:r="index.html",region:a="us-east-1"}={}){let t=h(e,80).toLowerCase(),n=h(a,32).toLowerCase()||"us-east-1",s=v(r);return!S.test(t)||t.includes("..")||/^\d+\.\d+\.\d+\.\d+$/.test(t)||!j.test(n)||!s?[]:[{label:"virtual-hosted regional",url:`https://${t}.s3.${n}.amazonaws.com/${s}`},{label:"path-style regional",url:`https://s3.${n}.amazonaws.com/${t}/${s}`},{label:"dualstack path-style",url:`https://s3.dualstack.${n}.amazonaws.com/${t}/${s}`},{label:"virtual-hosted global",url:`https://${t}.s3.amazonaws.com/${s}`},{label:"path-style global",url:`https://s3.amazonaws.com/${t}/${s}`},{label:"virtual-hosted dualstack",url:`https://${t}.s3.dualstack.${n}.amazonaws.com/${s}`}]}function F({repo:e,ref:r="main",file:a=""}={}){let t=h(e,160).replace(/^\/+|\/+$/g,"").split("/");if(t.length!==2||!g.test(t[0])||!g.test(t[1]))return[];let n=h(r,120)||"main";if(!g.test(n))return[];let s=String(a||"").replace(/^\/+/,""),l=v(s);if(s&&!l)return[];let i=t.join("/"),c=l?"/"+l:"";return[["jsDelivr",`https://cdn.jsdelivr.net/gh/${i}@${n}${c}`],["jsDelivr Fastly",`https://fastly.jsdelivr.net/gh/${i}@${n}${c}`],["jsDelivr Gcore",`https://gcore.jsdelivr.net/gh/${i}@${n}${c}`],["jsDelivr TestingCF",`https://testingcf.jsdelivr.net/gh/${i}@${n}${c}`],["jsDelivr Quantil",`https://quantil.jsdelivr.net/gh/${i}@${n}${c}`],["jsDelivr OriginFastly",`https://originfastly.jsdelivr.net/gh/${i}@${n}${c}`],["jsdmirror",`https://cdn.jsdmirror.com/gh/${i}@${n}${c}`],["jsd onmicrosoft",`https://jsd.onmicrosoft.cn/gh/${i}@${n}${c}`],["jsd liiiu",`https://jsd.liiiu.cn/gh/${i}@${n}${c}`],["raw GitHub",`https://raw.githubusercontent.com/${i}/${n}${c}`],["raw.githack",`https://raw.githack.com/${i}/${n}${c}`],["rawcdn.githack",`https://rawcdn.githack.com/${i}/${n}${c}`]].map(([f,m])=>({label:f,url:m}))}function p(e,{max:r=64}={}){let a=Array.isArray(e)?e:String(e||"").split(/\r?\n|,\s+/),t=[],n=new Set;for(let s of a){let l=String(s||"").trim();if(!(!l||l.startsWith("#")))try{let i=new URL(l);if(!/^https?:$/.test(i.protocol)||i.username||i.password||(i.hash="",i.search="",i.pathname.endsWith("/")||(i.pathname+="/"),n.has(i.href)))continue;if(n.add(i.href),t.push(i.href),t.length>=r)break}catch{}}return t}function L(e,r){let a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="${r}"/><text x="32" y="44" font-family="Arial,Helvetica,sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#fff">${o(e)}</text></svg>`;return"data:image/svg+xml,"+encodeURIComponent(a)}function u({id:e,label:r,letter:a,title:t,description:n,keywords:s,background:l,ink:i,accent:c,heading:f,intro:m,sections:x}){return{id:e,label:r,letter:a,title:t,description:n,keywords:s,background:l,ink:i,accent:c,heading:f,intro:m,sections:x,favicon:L(a,c)}}const y={physics:u({id:"physics",label:"Physics worksheet",letter:"P",title:"Motion and Forces Physics Lab Worksheet",description:"Measure speed and acceleration in a classroom lab, graph position against time and apply the laws of motion to solve force and motion problems.",keywords:"physics lab, motion, forces, acceleration, laws of motion, speed graphs",background:"#f6f5ef",ink:"#1f2933",accent:"#1d4ed8",heading:"Physics Motion Lab",intro:"Middle and high school worksheet. Measure speed and acceleration in a classroom lab, graph position against time and apply Newton's laws to solve motion problems.",sections:[{heading:"Core kinematics",lines:["Average speed: v = d / t, measured in m/s.","Acceleration: a = (v_f - v_i) / t, measured in m/s².","Newton's second law: F_net = m · a, measured in newtons.","Weight: W = m · g, using g ≈ 9.8 m/s²."]},{heading:"Core concepts",lines:["The slope of a position-time graph equals velocity; a flat line means the object is at rest.","The slope of a velocity-time graph equals acceleration; the area under it is displacement.","Friction always opposes the direction of sliding motion."]},{heading:"Practice",lines:["A cart travels 12 m in 4 s. Find its average speed.","A 3 kg ball accelerates at 2 m/s². Find the net force on it.","Sketch a velocity-time graph for a car that speeds up, cruises, then brakes."]}]}),books:u({id:"books",label:"Investing books",letter:"B",title:"BullBooks — Books for Investors & Traders",description:"Curated books on investing, trading, stocks, and finance. Learn the markets, one book at a time.",keywords:"bullbooks, investing books, trading books, stock market books, finance books, bull market, bookstore",background:"#0e1116",ink:"#e6e8eb",accent:"#2ec26c",heading:"BullBooks",intro:"Curated books on investing, trading, stocks, and finance. Learn the markets, one book at a time.",sections:[{heading:"New arrivals",lines:["The Patient Capital Playbook — a plain-language guide to long-horizon index investing.","Reading the Tape — market structure, order flow, and risk sizing for beginners.","Numbers for Analysts — balance sheets, cash flow, and valuation multiples worked through by hand."]},{heading:"Reading lists",lines:["Start here: five short books on budgeting, compounding, and market history.","Next steps: business quality, moats, and how to read an annual report.","For traders: probability, position sizing, and trading journals."]}]}),math:u({id:"math",label:"Math practice",letter:"N",title:"Numera | Math practice",description:"Short, focused math problems with step-by-step solutions. Pick a topic and work at your own pace.",keywords:"math practice, algebra, geometry, fractions, statistics, study",background:"#fbfaf7",ink:"#1f2328",accent:"#0f766e",heading:"Numera",intro:"Math practice, one problem at a time. Short, focused problems with step-by-step solutions. Pick a topic and work at your own pace.",sections:[{heading:"Today's problem",lines:["Solve for x: 3x + 7 = 22.","Check your work by substituting the value back into the original equation."]},{heading:"Topics",lines:["Fractions — simplify, compare, and convert between forms.","Algebra — linear equations, systems, and factoring.","Geometry — area, volume, angles, and similarity.","Statistics — mean, median, spread, and simple probability."]}]}),study:u({id:"study",label:"Study library",letter:"S",title:"Educational Resources | Study Library",description:"Free study resources with subject overviews, illustrated lessons, definitions, formulas, worked examples and practice exercises for students.",keywords:"study resources, lessons, practice exercises, worked examples, formulas, homework help",background:"#f8f7f4",ink:"#20242a",accent:"#7c3aed",heading:"Study Library",intro:"Free study resources with subject overviews, illustrated lessons, definitions, formulas, worked examples and practice exercises for students.",sections:[{heading:"Subjects",lines:["Mathematics — algebra, geometry, statistics, and calculus previews.","Sciences — physics, chemistry, biology, and lab report guides.","Humanities — history outlines, reading guides, and writing frames."]},{heading:"Reference",lines:["Formula sheets, unit conversions, and citation formats.","Practice sets with worked answers for each topic."]}]})};function w(e){return y[String(e||"").toLowerCase()]||y.study}function I(){return Object.values(y).map(({id:e,label:r,title:a})=>({id:e,label:r,title:a}))}function C(e){return`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${o(e.title)}</title><meta name="description" content="${o(e.description)}"><meta name="keywords" content="${o(e.keywords)}"><meta name="theme-color" content="${o(e.background)}"><link rel="icon" href="${o(e.favicon)}">`}function b(e){return`position:absolute;inset:0;display:none;width:100%;height:100%;border:0;background:${e}`}function M(e){return`html,body{margin:0;height:100%;overflow:hidden;background:${e.background};color:${e.ink};font:15px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#lunar-root{position:relative;width:100%;height:100%;overflow:hidden;background:${e.background};color:${e.ink}}#lunar-decoy h2{font-size:17px;margin:22px 0 8px}#lunar-decoy ul{margin:0;padding-left:20px}#lunar-decoy li{margin:0 0 7px}#lunar-status{margin:14px 0 0;font-size:13px;opacity:.65}`}function z(e){return'<p id="lunar-status" role="status" style="margin:14px 0 0;font-size:13px;opacity:.65">Loading…</p>'}function k({mirrors:e,sw:r="sw.js"}){return`(function(){
var M=${d(e)};
var SW=${r?d(String(r)):"null"};
var frame=document.getElementById("lunar-frame");
var decoy=document.getElementById("lunar-decoy");
var status=document.getElementById("lunar-status");
function say(t){if(status)status.textContent=t}
function hideDecoy(){if(decoy)decoy.style.display="none"}
function show(src){
  if(!frame)return;
  hideDecoy();
  if(status)status.style.display="none";
  frame.style.display="block";
  frame.src=src;
}
function probe(base){
  return new Promise(function(resolve){
    var done=false,ctrl=window.AbortController?new AbortController():null;
    var timer=setTimeout(function(){if(!done){done=true;try{if(ctrl)ctrl.abort()}catch(e){}resolve(false)}},4500);
    function finish(ok){if(done)return;done=true;clearTimeout(timer);resolve(ok)}
    try{
      fetch(new URL("index.html",base).href,{mode:"no-cors",cache:"no-store",credentials:"omit",signal:ctrl?ctrl.signal:undefined})
        .then(function(){finish(true)},function(){finish(false)});
    }catch(e){finish(false)}
  });
}
async function viaWorker(){
  if(!SW||!("serviceWorker" in navigator)||!window.isSecureContext)return false;
  try{
    var reg=await navigator.serviceWorker.register(SW,{scope:"./"});
    await navigator.serviceWorker.ready;
    if(!navigator.serviceWorker.controller){
      await new Promise(function(resolve){
        var timer=setTimeout(resolve,3500);
        navigator.serviceWorker.addEventListener("controllerchange",function(){clearTimeout(timer);resolve()},{once:true});
      });
    }
    if(!navigator.serviceWorker.controller)return false;
    var res=await fetch("./index.html?lunar-prime="+Date.now(),{cache:"no-store"});
    if(!res.ok)return false;
    var text=await res.text();
    if(!/<(?:!doctype|html)/i.test(text.slice(0,600)))return false;
    show("./?lunar-shell=1"+(location.hash||""));
    return true;
  }catch(e){return false}
}
async function direct(){
  for(var i=0;i<M.length;i++){
    say("Loading resource…");
    if(await probe(M[i])){show(M[i]+(location.hash||""));return}
  }
  say("Unable to load right now. Check your connection and try again.");
}
(async function(){
  if(SW&&"serviceWorker" in navigator&&navigator.serviceWorker.controller&&/lunar-shell=1/.test(location.search)){
    show(location.href);
    return;
  }
  if(await viaWorker())return;
  await direct();
})();
})();`}function A({mirrors:e,profile:r="study",sw:a="sw.js"}={}){let t=w(r),n=p(e),s=k({mirrors:n,sw:a});return`<!doctype html><html lang="en"><head>${C(t)}<style>${M(t)}</style></head><body><div id="lunar-root"><div id="lunar-decoy" style="position:absolute;inset:0;overflow:auto;box-sizing:border-box;padding:34px 22px 48px"><div style="max-width:760px;margin:0 auto"><p style="margin:0 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${t.accent};font-weight:700">Classroom reference</p><h1 style="margin:0 0 12px;font-size:28px;line-height:1.2">${o(t.heading)}</h1><p style="margin:0 0 26px;font-size:15px;line-height:1.6;opacity:.85">${o(t.intro)}</p>`+t.sections.map(l=>`<section><h2>${o(l.heading)}</h2><ul>${l.lines.map(i=>`<li>${o(i)}</li>`).join("")}</ul></section>`).join("")+z()+`</div></div><iframe id="lunar-frame" title="${o(t.title)}" allow="fullscreen; autoplay; clipboard-read; clipboard-write; microphone; camera; display-capture; encrypted-media; picture-in-picture; gamepad; screen-wake-lock" style="${b("#fff")}"></iframe></div><script>${s}<\/script></body></html>`}function E({mirrors:e,profile:r="study",sw:a="sw.js"}={}){let t=w(r),n=p(e),s=k({mirrors:n,sw:a}),l=t.sections.map(i=>`<h2 style="font-size:17px;margin:22px 0 8px">${o(i.heading)}</h2><ul style="margin:0;padding-left:20px">${i.lines.map(c=>`<li style="margin:0 0 7px">${o(c)}</li>`).join("")}</ul>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:100vw;height:100vh;background:${t.background}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:100%;height:100%;margin:0;overflow:hidden;background:${t.background};color:${t.ink};font:15px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif"><div id="lunar-decoy" style="position:absolute;inset:0;overflow:auto;box-sizing:border-box;padding:34px 22px 48px"><div style="max-width:760px;margin:0 auto"><p style="margin:0 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${t.accent};font-weight:700">Classroom reference</p><h1 style="margin:0 0 12px;font-size:28px;line-height:1.2">${o(t.heading)}</h1><p style="margin:0 0 26px;font-size:15px;line-height:1.6;opacity:.85">${o(t.intro)}</p>`+l+`<p id="lunar-status" role="status" style="margin:14px 0 0;font-size:13px;opacity:.65">Loading…</p></div></div><iframe id="lunar-frame" title="${o(t.title)}" allow="fullscreen; autoplay; clipboard-read; clipboard-write; microphone; camera; display-capture; encrypted-media; picture-in-picture; gamepad; screen-wake-lock" style="${b("#fff")}"></iframe><script><![CDATA[${s}]]><\/script></div></foreignObject></svg>`}function W({entry:e="index.svg",title:r="Study notes"}={}){return`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${o(r)}</title><style>html,body{margin:0;height:100%;overflow:hidden;background:#0b0f0d}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style></head><body><iframe allow="fullscreen; autoplay; clipboard-read; clipboard-write; microphone; camera; display-capture; encrypted-media; picture-in-picture; gamepad; screen-wake-lock" title="${o(r)}"></iframe><script>document.querySelector("iframe").src=${d(e)}+location.hash<\/script></body></html>`}function U({mirrors:e,version:r="1"}={}){let a=p(e);return`/* LUNAR mirror loader service worker — generated, do not edit in place. */
const VERSION = ${d(String(r))};
const MIRRORS = ${d(a)};
const BASE = new URL("./", self.location.href).pathname;
const SHELL = new URL("index.html", new URL(BASE, self.location.origin)).pathname;
const CACHE = "lunar-mirror-" + VERSION + "-" + MIRRORS.length;

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });

function relPath(pathname) {
  if (!pathname.startsWith(BASE)) return null;
  return pathname.slice(BASE.length);
}

async function shellFromMirrors() {
  for (const base of MIRRORS) {
    try {
      const response = await fetch(new URL("index.html", base).href, {
        cache: "no-store",
        credentials: "omit",
        redirect: "follow",
      });
      if (!response.ok) continue;
      let text = await response.text();
      if (!/<(?:!doctype|html)/i.test(text.slice(0, 600))) continue;
      text = text.replace(/<meta[^>]+name=["']lunar-relay["'][^>]*>/gi, "");
      return text;
    } catch (error) {}
  }
  return null;
}

async function assetFromMirrors(relative) {
  for (const base of MIRRORS) {
    try {
      const response = await fetch(new URL(relative, base).href, {
        cache: "no-store",
        credentials: "omit",
        redirect: "follow",
      });
      if (response.ok) return response;
    } catch (error) {}
  }
  return null;
}

function htmlResponse(text) {
  return new Response(text, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

async function serve(event, url) {
  const rel = relPath(url.pathname);
  const cache = await caches.open(CACHE);
  const accept = event.request.headers.get("accept") || "";
  const isShell =
    rel === "" ||
    rel === "index.html" ||
    rel.endsWith("/") ||
    event.request.mode === "navigate" ||
    /text\\/html/i.test(accept);
  if (isShell) {
    const cacheKey = new URL(SHELL, self.location.origin).href;
    const fresh = await shellFromMirrors();
    if (fresh) {
      await cache.put(cacheKey, htmlResponse(fresh));
      return htmlResponse(fresh);
    }
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
    return new Response(
      "<!doctype html><meta charset=utf-8><title>Unavailable</title><p>LUNAR mirrors are unreachable right now.</p>",
      { status: 503, headers: { "content-type": "text/html; charset=utf-8" } },
    );
  }
  const cacheKey = new URL(url.pathname, self.location.origin).href;
  const hit = await cache.match(cacheKey);
  if (hit) return hit;
  const fresh = await assetFromMirrors(rel + url.search);
  if (!fresh) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  const type = fresh.headers.get("content-type") || "application/octet-stream";
  const bytes = await fresh.arrayBuffer();
  const copy = new Response(bytes, { status: 200, headers: { "content-type": type } });
  await cache.put(cacheKey, copy.clone());
  return new Response(bytes, { status: 200, headers: { "content-type": type } });
}

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const rel = relPath(url.pathname);
  if (rel === null) return;
  if (
    rel === "sw.js" ||
    rel === "index.svg" ||
    rel === "logo.svg" ||
    rel === "math.html" ||
    rel === "mirror.json"
  )
    return;
  event.respondWith(serve(event, url));
});

self.addEventListener("message", function (event) {
  const data = event.data || {};
  if (data.type === "lunar-clear") event.waitUntil(caches.delete(CACHE));
});
`}function T(e){let r=2166136261;for(let a of e.join("|"))r^=a.charCodeAt(0),r=Math.imul(r,16777619);return(r>>>0).toString(36)}function P({mirrors:e,profile:r="study",sw:a=!0}={}){let t=p(e),n=w(r);if(!t.length)return{mirrors:[],profile:n.id,files:{}};let s={"index.html":A({mirrors:t,profile:n.id,sw:a?"sw.js":null}),"index.svg":E({mirrors:t,profile:n.id,sw:a?"sw.js":null}),"math.html":W({entry:"index.svg",title:n.title})};return s["logo.svg"]=s["index.svg"],a&&(s["sw.js"]=U({mirrors:t,version:T(t)})),s["mirror.json"]=JSON.stringify({generated:new Date().toISOString(),profile:n.id,mirrors:t,files:Object.keys(s)},null,2),{mirrors:t,profile:n.id,files:s}}function N({bucket:e,region:r="us-east-1",keys:a=$}={}){let t=[],n=new Set,s=Math.max(1,Math.min(24,Array.isArray(a)?a.length:0));for(let l of(a||[]).slice(0,s))for(let i of R({bucket:e,key:l,region:r}))n.has(i.url)||(n.add(i.url),t.push({key:l,label:i.label,url:i.url}));return t}export{y as C,$ as S,P as b,F as c,N as k,I as l};
