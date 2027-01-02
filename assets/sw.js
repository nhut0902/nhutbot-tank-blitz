/* SteelStorm Tank Blitz — service worker chơi offline (PWA).
   Nằm trong assets/ nên phạm vi điều khiển là assets/ (trang vỏ app.html);
   mọi request của trang vỏ (kể cả ../index.html và model .glb) đều qua đây.
   Chiến lược: index/app/manifest = mạng trước, cache dự phòng (luôn bản mới
   khi có mạng, vẫn mở được khi offline); model/texture/icon/âm thanh =
   cache trước + cập nhật nền. Tăng VERSION khi đổi danh sách file. */
"use strict";
var VERSION="steelstorm-offline-v71";
var PRECACHE=["../index.html", "app.html", "apple-touch-icon.png", "barrel.glb", "fx-boss.glb", "fx-spg-closed.glb", "fx-spg-open.glb", "fx-td-turret.glb", "fx-td-casemate.glb", "fx-light-wheeled.glb", "fx-modern-heavy.glb", "fx-modern-medium.glb", "fx-cold-medium.glb", "fx-ww2-heavy.glb", "fx-ww2-medium.glb", "fx-ww2-light.glb", "depot.glb","ancient-fortress.glb", "mine.glb", "bridge-broken.glb", "bridge.glb", "barricade.glb", "billboard.glb", "building.glb", "bush.glb", "cactus.glb", "church.glb", "city-pro.glb","tex-grunge-rust.jpg","hazara.glb","addon-props.glb","ant-volcano.glb","ant-hill.glb","frac-house.glb","frac-dam.glb","frac-airfield.glb", "container.glb", "crane.glb", "crate.glb", "fence.glb", "garage.glb", "grass.glb", "haybale.glb", "house.glb", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "katyusha.glb", "lamp.glb", "log.glb", "logo.png", "manifest.webmanifest", "mountains.glb", "palm.glb", "prem-fv183.glb", "prem-fv4005.glb", "prem-heavy.glb", "prem-light.glb", "prem-medium.glb", "prem-satan.glb", "prem-flame.glb", "prem-drone.glb", "prem-spg.glb", "prem-sturmtiger.glb", "prem-td.glb", "prem-twin.glb", "rock.glb", "rocket.glb", "sandbag.glb", "sarmat.glb", "ship.glb", "snowman.glb", "soldier-mpfb.glb", "soldier-body.glb", "soldier-leg-l.glb", "soldier-leg-r.glb", "soldier-rifle.glb", "tank-ballistic.glb", "tank-heavy.glb", "tank-light.glb", "tank-medium.glb", "tank-mlrs.glb", "tank-spg.glb", "tank-td.glb", "tank-twin.glb", "tex-asphaltGround.jpg", "tex-asphaltRoad.jpg", "tex-dirtRoad.jpg", "tex-forestGround.jpg", "tex-grassGround.jpg", "tex-hay.jpg", "tex-plaza.jpg", "tex-portGround.jpg", "tex-rock.jpg", "tex-sandGround.jpg", "tex-sandRoad.jpg", "tex-snowGround.jpg", "tex-snowRoad.jpg", "tex-water.jpg", "three.min.js", "tree.glb", "wall.glb", "windmill-blades.glb", "windmill.glb", "crew/de/bounce-1.mp3", "crew/de/bounce-2.mp3", "crew/de/hit-1.mp3", "crew/de/hit-2.mp3", "crew/de/kill-1.mp3", "crew/de/kill-2.mp3", "crew/de/pen-1.mp3", "crew/de/pen-2.mp3", "crew/de/pen-3.mp3", "crew/de/reload-1.mp3", "crew/de/reload-2.mp3", "crew/fr/bounce-1.mp3", "crew/fr/bounce-2.mp3", "crew/fr/hit-1.mp3", "crew/fr/hit-2.mp3", "crew/fr/kill-1.mp3", "crew/fr/kill-2.mp3", "crew/fr/pen-1.mp3", "crew/fr/pen-2.mp3", "crew/fr/reload-1.mp3", "crew/fr/reload-2.mp3", "crew/gb/bounce-1.mp3", "crew/gb/bounce-2.mp3", "crew/gb/hit-1.mp3", "crew/gb/hit-2.mp3", "crew/gb/kill-1.mp3", "crew/gb/kill-2.mp3", "crew/gb/pen-1.mp3", "crew/gb/pen-2.mp3", "crew/gb/reload-1.mp3", "crew/gb/reload-2.mp3", "crew/it/bounce-1.mp3", "crew/it/bounce-2.mp3", "crew/it/hit-1.mp3", "crew/it/hit-2.mp3", "crew/it/kill-1.mp3", "crew/it/kill-2.mp3", "crew/it/pen-1.mp3", "crew/it/pen-2.mp3", "crew/it/reload-1.mp3", "crew/it/reload-2.mp3", "crew/ru/bounce-1.mp3", "crew/ru/bounce-2.mp3", "crew/ru/hit-1.mp3", "crew/ru/hit-2.mp3", "crew/ru/kill-1.mp3", "crew/ru/kill-2.mp3", "crew/ru/pen-1.mp3", "crew/ru/pen-2.mp3", "crew/ru/pen-3.mp3", "crew/ru/reload-1.mp3", "crew/ru/reload-2.mp3", "crew/sv/bounce-1.mp3", "crew/sv/bounce-2.mp3", "crew/sv/hit-1.mp3", "crew/sv/hit-2.mp3", "crew/sv/kill-1.mp3", "crew/sv/kill-2.mp3", "crew/sv/pen-1.mp3", "crew/sv/pen-2.mp3", "crew/sv/reload-1.mp3", "crew/sv/reload-2.mp3", "crew/us/bounce-1.mp3", "crew/us/bounce-2.mp3", "crew/us/hit-1.mp3", "crew/us/hit-2.mp3", "crew/us/kill-1.mp3", "crew/us/kill-2.mp3", "crew/us/pen-1.mp3", "crew/us/pen-2.mp3", "crew/us/reload-1.mp3", "crew/us/reload-2.mp3", "crew/vn/bounce-1.mp3", "crew/vn/bounce-2.mp3", "crew/vn/hit-1.mp3", "crew/vn/hit-2.mp3", "crew/vn/kill-1.mp3", "crew/vn/kill-2.mp3", "crew/vn/pen-1.mp3", "crew/vn/pen-2.mp3", "crew/vn/pen-3.mp3", "crew/vn/reload-1.mp3", "crew/vn/reload-2.mp3", "crew/zh/bounce-1.mp3", "crew/zh/bounce-2.mp3", "crew/zh/hit-1.mp3", "crew/zh/hit-2.mp3", "crew/zh/kill-1.mp3", "crew/zh/kill-2.mp3", "crew/zh/pen-1.mp3", "crew/zh/pen-2.mp3", "crew/zh/reload-1.mp3", "crew/zh/reload-2.mp3", "icons/airstrike.png", "icons/ammo-crate.png", "icons/armor.png", "icons/artillery.png", "icons/battle.png", "icons/bomb.png", "icons/boost.png", "icons/command.png", "icons/commander.png", "icons/crew.png", "icons/explosion.png", "icons/extinguisher.png", "icons/flag.png", "icons/fullscreen.png", "icons/gold.png", "icons/graphics.png", "icons/guide.png", "icons/hangar.png", "icons/install.png", "icons/lock.png", "icons/map.png", "icons/medal.png", "icons/medkit.png", "icons/pause.png", "icons/radar.png", "icons/recon.png", "icons/repair-kit.png", "icons/salvo.png", "icons/settings.png", "icons/shell.png", "icons/shell-ap.png", "icons/shell-apcr.png", "icons/shell-heat.png", "icons/shell-he.png", "icons/shell-hesh.png", "icons/shield.png", "icons/silver.png", "icons/smoke.png", "icons/sniper.png", "icons/sound.png", "icons/tank-top.png", "icons/tank.png", "icons/trophy.png", "sfx/boom-big.mp3", "sfx/boom-distant.mp3", "sfx/boom-med.mp3", "sfx/boom-small.mp3", "sfx/branch.mp3", "sfx/cannon-a.mp3", "sfx/cannon-b.mp3", "sfx/cannon-c.mp3", "sfx/cannon-d.mp3", "sfx/cannon-e.mp3", "sfx/cannon-f.mp3", "sfx/cannon-g.mp3", "sfx/cannon-h.mp3", "sfx/cannon-heavy.mp3", "sfx/clang-a.mp3", "sfx/clang-b.mp3", "sfx/click-a.mp3", "sfx/click-b.mp3", "sfx/collapse.mp3", "sfx/engine-a.mp3", "sfx/engine-b.mp3", "sfx/expl-small1.mp3", "sfx/expl-small2.mp3", "sfx/hiss.mp3", "sfx/naval.mp3", "sfx/reload-a.mp3", "sfx/reload-b.mp3", "sfx/reload-slide.mp3", "sfx/reload-breech.mp3", "sfx/reload-lock.mp3", "sfx/reload-bass.mp3", "sfx/reload-case.mp3", "sfx/gun-light-a.mp3", "sfx/gun-light-b.mp3", "sfx/gun-med-a.mp3", "sfx/gun-med-b.mp3", "sfx/gun-heavy2-a.mp3", "sfx/gun-heavy2-b.mp3", "sfx/gun-derp-a.mp3", "sfx/gun-derp-b.mp3", "sfx/ricochet-a.mp3", "sfx/ricochet-b.mp3", "sfx/rocket-big.mp3", "sfx/rocket-hellfire.mp3", "sfx/rocket-mlrs.mp3", "sfx/rubble.mp3", "sfx/spray.mp3", "sfx/stone.mp3", "sfx/wood-a.mp3", "sfx/wood-b.mp3"];

function cacheAll(client){
  return caches.open(VERSION).then(function(cache){
    var done=0,failed=0;
    var chain=Promise.resolve();
    /* tải theo lô 6 file song song để không nghẽn mạng yếu */
    for(var i=0;i<PRECACHE.length;i+=6){
      (function(batch){
        chain=chain.then(function(){
          return Promise.all(batch.map(function(url){
            return fetch(url,{cache:"reload"}).then(function(res){
              if(!res.ok)throw new Error(url+" "+res.status);
              return cache.put(url,res);
            }).then(function(){done++;},function(){failed++;done++;})
            .then(function(){
              if(client)client.postMessage({type:"NTB_CACHE_PROGRESS",
                done:done,total:PRECACHE.length,failed:failed});
            });
          }));
        });
      })(PRECACHE.slice(i,i+6));
    }
    return chain.then(function(){return {done:done,total:PRECACHE.length,failed:failed};});
  });
}

self.addEventListener("install",function(event){
  /* Box TV/máy yếu: install chỉ lấy vỏ game + three.js, không tải 266 file
     ngay lúc mở. Nút "tải offline" vẫn gọi NTB_PRECACHE để lấy toàn bộ;
     model/âm thanh dùng tới đâu tự vào cache tới đó qua fetch handler. */
  var CORE=["../index.html","app.html","manifest.webmanifest","three.min.js",
    "icon-192.png","apple-touch-icon.png"];
  event.waitUntil(caches.open(VERSION).then(function(cache){
    return Promise.all(CORE.map(function(url){
      return fetch(url,{cache:"reload"}).then(function(res){
        if(res.ok)return cache.put(url,res);
      }).catch(function(){});
    }));
  }).then(function(){return self.skipWaiting();}));
});

self.addEventListener("activate",function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        return k===VERSION?null:caches.delete(k);
      }));
    }).then(function(){return self.clients.claim();})
  );
});

self.addEventListener("message",function(event){
  var data=event.data||{};
  if(data.type==="NTB_PRECACHE"){
    var client=event.source;
    event.waitUntil(cacheAll(client).then(function(r){
      if(client)client.postMessage({type:"NTB_CACHE_DONE",
        done:r.done,total:r.total,failed:r.failed});
    }));
  }
  if(data.type==="NTB_CACHE_STATUS"){
    var src=event.source;
    event.waitUntil(caches.open(VERSION).then(function(cache){
      return cache.keys();
    }).then(function(keys){
      if(src)src.postMessage({type:"NTB_CACHE_STATUS",
        cached:keys.length,total:PRECACHE.length,version:VERSION});
    }));
  }
});

function isShell(url){
  return url.pathname.endsWith("/index.html")||
         url.pathname.endsWith("/app.html")||
         url.pathname.endsWith("/")||
         url.pathname.endsWith(".webmanifest");
}

self.addEventListener("fetch",function(event){
  var req=event.request;
  if(req.method!=="GET")return;
  var url=new URL(req.url);
  var sameOrigin=url.origin===self.location.origin;
  var isFont=url.hostname==="fonts.googleapis.com"||url.hostname==="fonts.gstatic.com";
  if(!sameOrigin&&!isFont)return;
  if(sameOrigin&&isShell(url)){
    /* mạng trước: có mạng là thấy bản game mới nhất, mất mạng dùng cache */
    event.respondWith(
      fetch(req).then(function(res){
        if(res.ok){
          var copy=res.clone();
          caches.open(VERSION).then(function(c){c.put(req,copy);});
        }
        return res;
      }).catch(function(){
        return caches.match(req,{ignoreSearch:true}).then(function(hit){
          if(hit)return hit;
          if(req.mode==="navigate")
            return caches.match("app.html",{ignoreSearch:true});
          throw new Error("offline, chưa có cache cho "+url.pathname);
        });
      })
    );
    return;
  }
  /* model, texture, icon, tiếng kíp lái, font: cache trước, cập nhật nền */
  event.respondWith(
    caches.open(VERSION).then(function(cache){
      return cache.match(req,{ignoreSearch:true}).then(function(hit){
        var network=fetch(req).then(function(res){
          if(res.ok||res.type==="opaque")cache.put(req,res.clone());
          return res;
        }).catch(function(err){
          if(hit)return hit;
          throw err;
        });
        return hit||network;
      });
    })
  );
});
