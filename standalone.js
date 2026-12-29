(function(){
  // Perchance-compatible shims so the original app runs unchanged on GitHub Pages.
  function txDone(tx){return new Promise(function(res,rej){tx.oncomplete=tx.onsuccess=function(){res(tx.result)};tx.onabort=tx.onerror=function(){rej(tx.error)}})}
  function openStore(db,store){var r=indexedDB.open(db);r.onupgradeneeded=function(){r.result.createObjectStore(store)};var p=txDone(r);return function(mode,fn){return p.then(function(db){return txDone(fn(db.transaction(store,mode).objectStore(store)))})}}
  var cached;
  function idb(){
    if(!cached) cached=(function(){
      var getStore=openStore("keyval-store","keyval");
      return {
        get:function(k,s){return getStore("readonly",function(o){return o.get(k)})},
        set:function(k,v,s){return getStore("readwrite",function(o){o.put(v,k);return o.transaction})},
        getMany:function(ks,s){return getStore("readonly",function(o){return Promise.all(ks.map(function(k){return o.get(k)}))})},
        setMany:function(es,s){return getStore("readwrite",function(o){es.forEach(function(e){o.put(e[1],e[0])});return o.transaction})},
        update:function(k,fn,s){return getStore("readwrite",function(o){return new Promise(function(res,rej){o.get(k).onsuccess=function(){try{o.put(fn(this.result),k);res(txDone(o.transaction))}catch(e){rej(e)}}})})},
        del:function(k,s){return getStore("readwrite",function(o){o.delete(k);return o.transaction})},
        delMany:function(ks,s){return getStore("readwrite",function(o){ks.forEach(function(k){o.delete(k)});return o.transaction})},
        keys:function(s){return getStore("readonly",function(o){return new Promise(function(res,rej){var a=[];o.openCursor().onsuccess=function(e){var c=e.target.result;if(c){a.push(c.key);c.continue()}else res(a)};o.openCursor().onerror=rej})})},
        values:function(s){return getStore("readonly",function(o){return new Promise(function(res,rej){var a=[];o.openCursor().onsuccess=function(e){var c=e.target.result;if(c){a.push(c.value);c.continue()}else res(a)};o.openCursor().onerror=rej})})},
        entries:function(s){return getStore("readonly",function(o){return new Promise(function(res,rej){var a=[];o.openCursor().onsuccess=function(e){var c=e.target.result;if(c){a.push([c.key,c.value]);c.continue()}else res(a)};o.openCursor().onerror=rej})})},
        clear:function(s){return getStore("readwrite",function(o){o.clear();return o.transaction})}
      };
    })();
    return cached;
  }
  var stores={};
  window.root = window.root || {};
  root.kv = new Proxy({}, {
    get:function(_,name){
      if(!stores[name]) stores[name]=idb();
      var s=stores[name], i=idb();
      return {
        get:function(k){return i.get(k,s)},
        has:function(k){return i.keys(s).then(function(ks){return ks.indexOf(k)>=0})},
        getMany:function(ks){return i.getMany(ks,s)},
        entries:function(){return i.entries(s)},
        keys:function(){return i.keys(s)},
        values:function(){return i.values(s)},
        set:function(k,v){return i.set(k,v,s)},
        setMany:function(es){return i.setMany(es,s)},
        update:function(k,fn){return i.update(k,fn,s)},
        delete:function(k){return i.del(k,s)},
        deleteMany:function(ks){return i.delMany(ks,s)},
        clear:function(){return i.clear(s)}
      };
    }
  });
  root.generateText = function(){
    var err = new Error("Perchance AI bawaan hanya tersedia di perchance.org. Di versi GitHub Pages ini, buka tab Lainnya → 🔑 API Key AI, tambahkan API key provider sendiri (OpenAI / Gemini / Claude / OpenRouter / Groq / DeepSeek / Custom), lalu pilih mesin tersebut.");
    var p = new Promise(function(_,rej){ setTimeout(function(){ rej(err); }, 0); });
    p.stop = function(){};
    return p;
  };
})();
