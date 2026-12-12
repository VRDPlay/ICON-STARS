/*
 ICON STARS - everything in ONE file (game + Socket.IO multiplayer server)

 HOW TO RUN
   1) Install Node.js 18+  (https://nodejs.org)
   2) Put this file in an empty folder and run:   node icon-stars.js
      (the first start installs socket.io by itself - internet needed once)
   3) Open  http://localhost:3000  in your browser.
      On a phone in the same Wi-Fi use  http://YOUR-COMPUTER-IP:3000

 MULTIPLAYER
   Everyone who opens the same address and presses PLAY joins the same match
   (10 players). After 8 seconds, or when 10 players joined, the match starts and
   empty places are filled with bots. If you are alone you play against bots.

 SAVED RESOURCES
   Trophies, Wins, gems, XP, rewards, nickname and weapon are saved on the server for each
   phone (by its IP address + a hidden device id) in the file players.json next to this file.

 INSTALL AS AN APP
   Open the game address on your phone in Chrome/Safari and choose "Add to Home screen":
   it then opens fullscreen and in landscape, like a normal app.

 ONLINE FOR EVERYONE
   Upload this single file to any Node host (Render, Railway, Fly.io, a VPS...) and
   use the command:  node icon-stars.js   - the host's address is your game link.
   Set the PORT environment variable if the host asks for it (it is read automatically).
*/
const http=require("http"),fs=require("fs"),path=require("path");
let Server;try{({Server}=require("socket.io"))}catch(e){console.log("Installing socket.io (one time)...");require("child_process").execSync("npm install socket.io@4 --no-audit --no-fund --no-save",{stdio:"inherit",cwd:__dirname});({Server}=require("socket.io"))}
const SIM_CODE=fs.readFileSync(path.join(__dirname,"public","sim.js"),"utf8");
const SIM=(()=>{const m={exports:{}};new Function("module",SIM_CODE).call({},m);return m.exports})();
const WK=Object.keys(SIM.WP);const PNG={"/icon-192.png":Buffer.from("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","base64"),"/icon-512.png":Buffer.from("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","base64"),"/icon-maskable.png":Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAS0klEQVR4nO3dvY4cxxmG0aahjADhwJswUaxMYKSAF6BL9iU4Epg5dsJkHThhTAfUkKPdmd2e6eququ89BzAMQ+LuNHe831PVP/Pm3fuPXxcAIMrfer8AAOB4AgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAAACCQAACCQAACCQAACAQAIAAAIJAAAIJAAAIJAAAIBAAgAAAgkAAAgkAAAgkAAAgEACAEK8X/5o+u8Bc/up9wsAjnMa7p+XD1f/GZDhzbv3H7/2fhHAvu4Z7pciAajDKQAACCQAoLh7t/adEoDaBAAABBIAUJhVPHCNAACuEhBQlwAAgEACAIpqtXq3CwA1CQAACCQAoKDWq3a7AFCPAACAQAIAirFaB9YQAMAqwgJqEQAQ7N///LX3SwA6EQBQyN6rdLsAUIcAgFBW/5BNAEAR967OhQBkEgDATZwGgBoEABRw61B+uuq3CwB5BABwM7sAMD8BAGGs9oFlEQAwvVar8VvDwC4AzE0AQBCrf+BEAMDEWq/CBQLkEADA3ZwGgHkJAAixdnVvFwAyCACY1Cir71FeB3AbAQABrOqBpwQATGjvVbdggPoEALCZ0wAwHwEAk9n63P+9/xwwBwEANGEXAOYiAKAwq3jgGgEAEzl6lS0goC4BAEX1GN5OA8A8BABMotdwtQsANQkAoCm7ADAHAQATOOrWPyCHAABedWtQ2AWA8QkAKMbqH1hDAMDgRllNCwuoRQBAISMN6VHCBbhMAMDARhuiIwUGsI0AAHYzWsAAPwgAGJRb/4A9CQDgJkIDahAAUMDIQ9lpABiTAIABjT40Rw4OYB0BAJObYRiPHjSQSADAYAxL4AgCALiLzweAuQkAGIhb/4CjCADgbgIE5iUAYFIzDl+nAWAcAgAGMetwnDFEAAEAU5p56M4aOlCNAIABGIrA0QQAsNnMOxKQSgBAZ4m3/tnxgP4EANBEhTCBJAIAJlJpyNoFgL4EAHRkCAK9CACYxAyr/xleI/CNAIBOrP79HUBPAgBoyi4AzEEAwAQqD1W7ANCHAIAODD2gNwEAg5tx9X/raxZEcDwBAAcz7IARCABgFzPuXEASAQAHSnzu/1p2RuBYAgDYTVLAwGwEAAwqcXjaBYDjCAA4iOEGjEQAwIAqrf4rHQtUIgDgAFb/6/m7gmMIAGB3dgFgPAIAdubWv9vZBYD9CQAACCQAYCCVV/8+HwDGIgBgR4YYMCoBAIOovPo/SThGmIUAgJ1Y/W/n7xD2IwCAQ9kFgDH81PsFwKxark4Nxete+3v+vHw46JVALQIA/mS7eU63/twEA3zz5t37j197vwjYwywDPXX1/8vvn3q/hFUEA1XZAWAqswx16rjlPScWmIkdALpKG+j//d/6f/fxX7/u9TIO9fDbp9X/7j/+vtvLGJJgoCc7ADSVNtBfcmnYP375svrPP7x9+/zPDx4Fl4b91mOuHAWuX6AnOwC8yEC/zfnQv2XwrXU+IEeJgfOhv/cxV46BPQgGXiIAwhjo+zgN/j0G4DWnwdgrBE6Dv8cxC4F9CIYsTgHABj0G/8npex4dAj0G/8nTYxYCcD8BAHfoOfifOioEeg7+p4QAbCcA4Myae/Iffvs0xBB86nwoto6AKsc8y7MH4AgCgNJaP2Rn1EF47vHLl6YRUOmYb30/CAYqcxFgkAoXAPZ6at5I299rbT0lkHjMW1UIBhcC5hAAIUYe/qM/CneGFfBL7tkNSDzmo40cCyIggwAIcPTwH32g32L2QXhyy0BMPOYZHB0MIqA+ARBiSwRUGui3qDIIT9YMxMRjrmpLMBj+Gf7W+wVwjC3/hx55q3Iv1Qbhsvx5odwLz+VPPOaqDH/WsAMQZuvpgITdgIqD8NylVXHiMVe0NdYN/yx2AMJ8Xj7YDYCCtq76Df88AiCUCLis+kp4WZ5viyceczW2/LmHUwDhXBz4Q8IgPPf9nvmwY652KsDw5152AMLZCfgmbfifpB1ztZ0Aw58tBAAiACZk+LOVUwB8l3qHQOLq/+Ht27hjPjfzqQBX+tOKDwPiu9MvhntD4JffP00bAUd7ePj56j97fPzPga/kOInH3JpVPy3ZAeCilIsDj1z9vzQAr9ljMB65+h/lmC+ZbRfA8Kc11wBwkesC2nl4+PmuQbj1z/aUeMx7MvzZgwDgquoRcMTqv9Uga/Z1Dlj9j3bM18xyR4Dhz14EAC+qHgF72WMVO/rKOPGY92b4sycBwKu2RkBaCOw9sEYciInHvKet/78x/FlDALBKtc8QcOsfyzLmaQDP9OcoAoCbVIqAPRy1Uh1pRZx4zHux6udIAoCbiYDLjh5QIwzExGPei+HP0QQAdxEB0I7hTw8CgLuJgB96rUx7rogTj3kPhj+9eBQwm3xePmx6dPCyHP/kQBcAcu7xy5cuTwX0TH96swPAZtXuEIC9udKfEQgAmkmNgN5b0j2+f+Ixt2LLn1EIAJpKjQBYw/BnJAKA5kQAPGf4MxoBwC5EAPxg+DMiAcBuRAAY/ozLbYDs6vQL7J5bBXvdJggtGPyMzg4Ah7AbQBLDnxkIAA5TNQIeH/8T9/0Tj3ktw59ZCAAOVTUCYFkMf+YiADhc7wh4/Nevy8Pbt5u/zkxOj7vluVaPATb8mY0AoIveEdBary3pnlvhicd8jeHPjNwFQDczfpAQnPOBPszMDgBdVfogoaNXpiOshBOP+cQH+jA7AcAQRMCY32eNxGO25U8FAoBhHBkBLgRkWe67ANDwpwoBwFAq7ATsvVIdaSV8knLMhj+VCACGUyUCWg+tPb5mS9WP2fCnmjfv3n/82vtFwCX33iFwsuYOgYffPi2PX75s+j6vfo+Hnzd/jZZD8OHt27hjvmTt9r8r/anKbYAMa8sHCS3Lt1/cI9wmeBpk9wzFUVa/t6pyzFb9VGYHgCls2Q14LQKO2AV49j1fGIxHDMAjdgGefc/Ox3xuzerf8Kc6OwBMYetDg0bYCTg30ir3KDMds+FPAhcBMo29Lg50S2CW11b/hj8pBABTqXCHAOMy/EniGgCmtMcdAj2uBejptAOQdsyXVv+u9CeRAGBqrS8OTImA80GYeMznrPpJ5RQAU2t9SiDheoCngzDxmE8Mf5IJAKbnugDuYfiTTgBQQssIqLwivrYSTjtmwx8EAIWIgJe9dvtbyjEb/vCNiwApp+UdAlUukLvlY2+rHrMr/eGvBABltbpDYPaBeM9n3lc7Zqt+eE4AUFrLCFiWue6Z/36f/43D//ufL3LMhj9cJgAor+WzAmZZGd+z6r/6tSY+ZsMfrnMRIOXd+4v80oOCZrhQruXwX5a5j/neD4Ey/ElgB4AYt+wErPkI4WUZa3t865b/q19/4mO+ZSfA8CeFACDKmgi4ZdU4wlDce/A/+36THvOaCDD8SfJT7xcARzr9gt96q+DJ9+fpd/hgnaMH/0nFYzb4SWQHgFhrI+CeHYFl2Wcwnp+LP3rwXzPqMa/d9jf8SWUHgEitdgCeOh9Qly6cu2VAXvzzgwz9c7Mf8/vlDxFAJAEAO7k0uG65mn7EYf+axGOGWTkFQKQ9tv8Zj9MAcJ3nAABAIAFAnL3O/zMv7wkSCQAACCQA4Arn/+fnZwjXCQAACCQAiOJcL9d4b5BGAABAIAEAFzh3XIefJVwmAAAgkAAghnO8vMZ7hCQCAAACCQB4wjnjevxM4TkBAACBBAAABBIARHBxF2t5r5BCAABAIAEAZ1wsVpefLfyVAACAQAKA8pzT5VbeMyQQAAAQSADAn5wjrs/PGH4QAAAQSABQmnO53Mt7h+oEAAAEEgCwODecxM8avhEAABBIAFCWc7hs5T1EZQIAAAIJAOI5J5zHzxwEAABEEgCU5NwtrXgvUZUAAIBAAoBozgXn8rMnnQAAgEACAAL98vunF/83UJ8AoBwXbV33y++fvg/7S/8tBC7znqIiAQAh1g53EQAZ3rx7//Fr7xcBLa1draVcBLZloCf8Ha39+/m8fNj3hcDB7ABAUS229O0GQF0CgFKcq/2m5eB2bcA33ltU81PvFwC0s+egPn3thNMCkMAOAJEqDrGjVunVdgMqvhdgDTsAMLkeA9luAMxPAFBG2jnaEVbiaSHwfvnD3QCU4RQATKjF8P+8fPj+nxFeD3AszwGgjIT7/1sN/kta7aDM+vfreQCksQMAE2h1K95Lw8tuAGQRAJRQ+fx/y+3+1v/uNZWfHVD5vUYWFwHCoFoN0HuH+eflw+Zhl3aRIMzENQCUUOn8f+/Bf0mLVW+lv3vXAVCBHQAYyN7n+bd+zS0hYDcAxiIAYAAjrvqvfX2nBaAGFwEyvZkvymp5df9R29LuFpj7PQcnAgA6mW3wX/reW1W+WwBGJwCIMcqW8xH39B+l2m7AKO8ROIJrAOBAVQb/Uy4ShPkIAKY2y7nYqoP/qaSLBH0wELNzCgB2VGm7f61qpwWgKg8CYmojPwAobfBfM+NDhDwQiAR2AKCxFqv+nlf3t2Y3AMbkGgCmNdr5/1ke5tND1YsEXQfAzOwAQAOz39N/FM8OgHEIAMrbc8WYeJHfVjNcJDjSLgPsxSkAuIPt/u2qnhaAWdgBYEo9z//b7m9r9tMCo12LAmsJAFjJdv9+ZjgtANV4DgBTOvr+f4P/WKM8O8DzAKjMDgC8wD39fdgNgP25CJDpHHHO1UV+/c10kaDnATAjOwDwhIv8xjL7RYIwKtcAMJ29zv87zz++HtcGuA6AqpwCIJ7t/nnMdFoARucUANFs98/JaQHYTgAwlVYXALqnf36jPTvAA4GYjVMARLHdX8/n5cPm4eu0AInsAFDSpV/ktvvr2nM3QBRQlR0AyrPqz+EiQVhPADCNW3+pG/y5ep0W8EAgZuI5AEzj6Ius/CKvwfsGLnMNAFzgl3gdrtuAywQAnDEs6vJzhb9yCoAp7L2Nazhk8X4COwDgl3UgP3NwFwDBDIFsLW4ZhJkJAOIY/JwTAqRyCoDhtfzFbPhzTcv3hphgBnYAiGDws4bdAJLYAaA8w59buR2UBG4DZEprVmh+gdOC9xpVCQCmdumXs1/G7MF7jWqcAqAUv5DZi/cW1dgBYHo+gY2jec9RgQAAgEBOAQBAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQKD/A/2HZ6IisraGAAAAAElFTkSuQmCC","base64")};
const SW_JS="const V=\"icon-stars-v7\";const SHELL=[\"/\",\"/manifest.json\",\"/icon-192.png\",\"/icon-512.png\"];\nself.addEventListener(\"install\",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});\nself.addEventListener(\"activate\",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});\nself.addEventListener(\"fetch\",e=>{const u=new URL(e.request.url);if(e.request.method!==\"GET\"||u.origin!==location.origin||u.pathname.startsWith(\"/socket.io\"))return;\ne.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match(\"/\"))))});\n";
const MANIFEST="{\"name\": \"ICON STARS\", \"short_name\": \"ICON STARS\", \"description\": \"ICON STARS - Showdown, Ranked, My Icons\", \"id\": \"/\", \"start_url\": \"/\", \"scope\": \"/\", \"display\": \"fullscreen\", \"display_override\": [\"fullscreen\", \"standalone\"], \"orientation\": \"landscape\", \"background_color\": \"#000000\", \"theme_color\": \"#000000\", \"icons\": [{\"src\": \"/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\", \"purpose\": \"any\"}, {\"src\": \"/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"any\"}, {\"src\": \"/icon-maskable.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"maskable\"}]}";
const cleanIc=d=>{const ok=d&&SIM.ICNM[d.id];return ok?{id:d.id,lvl:Math.max(0,Math.min(5,Math.floor(+d.lvl)||0)),g:Math.max(0,Math.min(4,Math.floor(+d.g)||0)),s:Math.max(0,Math.min(4,Math.floor(+d.s)||0))}:{id:"starry",lvl:0,g:0,s:0}};
const rndIc=()=>{const o=SIM.ICN[Math.floor(Math.random()*SIM.ICN.length)];return{id:o.id,lvl:Math.floor(Math.random()*6),g:Math.floor(Math.random()*5),s:Math.floor(Math.random()*5)}};
const GAME_HTML=fs.readFileSync(path.join(__dirname,"public","index.html"));

// ---- player profiles: resources are stored on the server per phone IP (plus a hidden device id so
// ---- two phones on the same Wi-Fi do not share one profile). Saved in players.json next to this file.
const DBF=path.join(__dirname,"players.json");let DB={};try{DB=JSON.parse(fs.readFileSync(DBF,"utf8"))}catch(e){}
let dbT=null;const saveDB=()=>{clearTimeout(dbT);dbT=setTimeout(()=>{try{fs.writeFileSync(DBF,JSON.stringify(DB,(k,x)=>k==="live"?undefined:x))}catch(e){console.log("could not write players.json")}},1000)};
const RESK=["tro","win","bolt","pur","coin","leaf","dia","xp","mb","wm","rp","usd","eyes","pk","plus","pc"],RESD={tro:0,win:0,bolt:0,pur:1000,coin:0,leaf:0,dia:99,xp:0,mb:0,wm:0,rp:0,usd:0,eyes:0,pk:0,plus:0,pc:0};
const ipOf=s=>{const h=s.handshake||{},f=((h.headers||{})["x-forwarded-for"]||"").split(",")[0].trim();return(f||h.address||"unknown").replace(/^::ffff:/,"")};
function getProfile(ip,tok){const list=DB[ip]||(DB[ip]=[]);let p=list.find(x=>x.tok===tok);if(p)return p;
 for(const k in DB){const i=DB[k].findIndex(x=>x.tok===tok);if(i>=0){p=DB[k].splice(i,1)[0];list.push(p);saveDB();return p}}
 if(list.length===1&&!list[0].live){p=list[0];p.tok=tok;saveDB();return p}
 p={tok,res:Object.assign({},RESD),st:{wins:0,claimed:0,day:""},name:"",w:"shotgun",saved:false,rk:{rc:[],mbx:{}},ic:null};list.push(p);return p}
function cleanSave(p,d){d=d||{};const r={};for(const k of RESK){const x=Math.floor(+((d.res||{})[k]));r[k]=isFinite(x)&&x>=0?Math.min(x,1e9):p.res[k]}p.res=r;
 const st=d.st||{};p.st={wins:Math.max(0,Math.min(5,Math.floor(+st.wins)||0)),claimed:Math.max(0,Math.min(5,Math.floor(+st.claimed)||0)),day:String(st.day||"").slice(0,10)};
 p.name=String(d.name||"").replace(/[^\p{L}\p{N} _.\-]/gu,"").slice(0,16);p.w=WK.includes(d.w)?d.w:"shotgun";const rk=d.rk||{};p.rk={rc:Array.isArray(rk.rc)?rk.rc.slice(0,600).map(x=>String(x).slice(0,16)):[],mbx:{}};for(const k of["classic","rare","superrare","epic","mythic","legendary","ultra","hyper"]){const v=Math.floor(+((rk.mbx||{})[k]));p.rk.mbx[k]=isFinite(v)&&v>0?Math.min(v,1e6):0}if(d.ic&&typeof d.ic=="object"){const o={sel:SIM.ICNM[d.ic.sel]?d.ic.sel:"starry",lv:{},g:{},s:{}};for(const k of Object.keys(SIM.ICNM)){o.lv[k]=Math.max(0,Math.min(5,Math.floor(+(d.ic.lv||{})[k])||0));o.g[k]=Math.max(0,Math.min(4,Math.floor(+(d.ic.g||{})[k])||0));o.s[k]=Math.max(0,Math.min(4,Math.floor(+(d.ic.s||{})[k])||0))}o.own={starry:1};for(const k of Object.keys(SIM.ICNM))if((d.ic.own||{})[k]||o.lv[k]>0)o.own[k]=1;o.own[o.sel]=1;p.ic=o}p.saved=true;saveDB()}
const PORT=process.env.PORT||3000,WAIT_MS=8000,MAX=10;
const BOTN=["Nova","Blaze","Zed","Pixel","Rex","Luna","Volt","Echo","Mika"],BOTC=["#35d0ff","#ff6a2a","#7be04a","#ff5cf0","#b07aff","#ffffff","#ff4a6a","#4af0c0","#d0d040"],HUMC=["#ffd23a","#4ab0ff","#ff8a4a","#9be86e","#ff6aa8","#c9a8ff","#7fe0ff","#ffb060","#a0ff90","#ff7a7a"];
/* ===== ACCOUNTS (no external packages): ID + email + in-game name + password; one account per ID and per email ===== */
const crypto=require("crypto");
const ACC_FILE=process.env.ACCOUNTS_FILE||path.join(__dirname,"accounts.json");
let ACCS=[];try{ACCS=JSON.parse(fs.readFileSync(ACC_FILE,"utf8"));if(!Array.isArray(ACCS))ACCS=[]}catch(e){ACCS=[]}
const accSaveFile=()=>{try{fs.writeFileSync(ACC_FILE,JSON.stringify(ACCS))}catch(e){console.log("accounts: could not write "+ACC_FILE)}};
const accFind=fn=>ACCS.find(fn);
const accMailOn=()=>!!process.env.RESEND_API_KEY;
const accMail=(to,subject,text)=>fetch(process.env.RESEND_URL||"https://api.resend.com/emails",{method:"POST",headers:{"Authorization":"Bearer "+process.env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:process.env.RESEND_FROM||"ICON STARS <onboarding@resend.dev>",to:[to],subject:subject,text:text})}).then(r=>r.ok).catch(()=>false);
const accNewCode=()=>String(Math.floor(100000+Math.random()*900000));
const accHash=(pw,salt)=>crypto.scryptSync(String(pw),salt,32).toString("hex");
const accSend=(res,code,obj)=>{res.writeHead(code,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});res.end(JSON.stringify(obj));return true};
function accBody(req,max,cb){let b="",big=false;req.on("data",c=>{if(big)return;b+=c;if(b.length>max){big=true;accSend(req.res||null,413,{error:"too big"});req.destroy()}});req.on("end",()=>{if(big)return;let j=null;try{j=JSON.parse(b||"{}")}catch(e){j=null}cb(j)})}
function accRoute(req,res){
 const u=req.url.split("?")[0],q=new URLSearchParams(req.url.split("?")[1]||"");
 if(u==="/acc/check"&&req.method==="GET"){const uid=(q.get("uid")||"").slice(0,50),em=(q.get("email")||"").trim().toLowerCase().slice(0,120);accSend(res,200,{uidTaken:!!(uid&&accFind(a=>a.uid===uid)),emailTaken:!!(em&&accFind(a=>a.email===em))});return true}
 if(u==="/acc/new"&&req.method==="POST"){req.res=res;accBody(req,2000000,j=>{
   if(!j)return accSend(res,400,{error:"json"});
   const uid=String(j.uid||"").trim().slice(0,50)||("ics"+crypto.randomBytes(4).toString("hex"));
   const email=String(j.email||"").trim().toLowerCase().slice(0,120);
   const name=String(j.name||"").trim().slice(0,16);
   const pw=String(j.password||"");
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return accSend(res,400,{error:"email"});
   if(name.length<1)return accSend(res,400,{error:"name"});
   if(pw.length<6||pw.length>64)return accSend(res,400,{error:"password"});
   if(accFind(a=>a.uid===uid))return accSend(res,409,{error:"uid"});
   if(accFind(a=>a.email===email))return accSend(res,409,{error:"email"});
   const salt=crypto.randomBytes(16).toString("hex"),token=crypto.randomBytes(24).toString("hex");
   const snap=typeof j.snap==="string"?j.snap.slice(0,1500000):"";
   if(accMailOn()){const code=accNewCode();
    accMail(email,"ICON STARS - your code","Your code is: "+code+"\n\nIt works for 15 minutes.").then(ok=>{
     if(!ok)return accSend(res,502,{error:"mail"});
     ACCS.push({uid,email,name,salt,hash:accHash(pw,salt),token:"",verified:false,code,codeExp:Date.now()+15*60000,snap,created:Date.now(),updated:Date.now()});accSaveFile();
     accSend(res,202,{uid,name,pending:true})});return}
   ACCS.push({uid,email,name,salt,hash:accHash(pw,salt),token,verified:true,snap,created:Date.now(),updated:Date.now()});accSaveFile();
   accSend(res,201,{uid,name,token})});return true}
 if(u==="/acc/login"&&req.method==="POST"){req.res=res;accBody(req,4096,j=>{
   if(!j)return accSend(res,400,{error:"json"});
   const rec=accFind(a=>a.uid===String(j.uid||""));
   if(!rec)return accSend(res,404,{error:"uid"});
   if(rec.verified===false)return accSend(res,403,{error:"verify"});
   const A=Buffer.from(accHash(j.password||"",rec.salt)),B=Buffer.from(rec.hash);
   if(A.length!==B.length||!crypto.timingSafeEqual(A,B))return accSend(res,401,{error:"password"});
   rec.token=crypto.randomBytes(24).toString("hex");accSaveFile();
   accSend(res,200,{uid:rec.uid,name:rec.name,token:rec.token,snap:rec.snap,updated:rec.updated})});return true}
 if(u==="/acc/save"&&req.method==="POST"){const tok=String(req.headers["x-token"]||"");req.res=res;accBody(req,2000000,j=>{
   const rec=tok.length>10?accFind(a=>a.token===tok):null;
   if(!rec)return accSend(res,401,{error:"token"});
   if(!j||typeof j.snap!=="string"||j.snap.length>1500000)return accSend(res,400,{error:"snap"});
   rec.snap=j.snap;rec.updated=Date.now();
   if(typeof j.name==="string"&&j.name.trim())rec.name=j.name.trim().slice(0,16);
   accSaveFile();accSend(res,200,{ok:true,updated:rec.updated})});return true}
 if(u==="/acc/verify"&&req.method==="POST"){req.res=res;accBody(req,2000,j=>{
   const rec=accFind(a=>a.uid===String((j&&j.uid)||""));
   if(!rec)return accSend(res,404,{error:"uid"});
   if(rec.verified!==false)return accSend(res,200,{uid:rec.uid,name:rec.name,token:rec.token,snap:rec.snap});
   if(Date.now()>(rec.codeExp||0))return accSend(res,401,{error:"expired"});
   if(String((j&&j.code)||"").trim()!==rec.code)return accSend(res,401,{error:"code"});
   rec.verified=true;rec.code="";rec.token=crypto.randomBytes(24).toString("hex");accSaveFile();
   accSend(res,200,{uid:rec.uid,name:rec.name,token:rec.token,snap:rec.snap})});return true}
 if(u==="/acc/resend"&&req.method==="POST"){req.res=res;accBody(req,2000,j=>{
   const rec=accFind(a=>a.uid===String((j&&j.uid)||""));
   if(!rec||rec.verified!==false)return accSend(res,404,{error:"uid"});
   rec.code=accNewCode();rec.codeExp=Date.now()+15*60000;accSaveFile();
   accMail(rec.email,"ICON STARS - your code","Your code is: "+rec.code+"\n\nIt works for 15 minutes.").then(ok=>{if(ok)accSend(res,200,{ok:true});else accSend(res,502,{error:"mail"})})});return true}
 if(u==="/acc/load"&&req.method==="GET"){const tok=String(req.headers["x-token"]||"");const rec=tok.length>10?accFind(a=>a.token===tok):null;
   if(!rec)return accSend(res,401,{error:"token"});
   accSend(res,200,{uid:rec.uid,name:rec.name,snap:rec.snap,updated:rec.updated});return true}
 return false}
/* ===== EXTRA ROUTES: friends, chat between friends, Ask Claude (needs ANTHROPIC_API_KEY), admin (needs ADMIN_CODE), feed ===== */
const MSGS={};const ASKS={};
const FEED=[{t:"Season 1 - Brawl Pass Plus is live",d:"2026-12-01"},{t:"New: Icon Streak prestige and Daily Rewards",d:"2026-12-03"},{t:"Ranked ladder: sub-ranks now play a sound",d:"2026-12-05"}];
const accTok=req=>{const tok=String(req.headers["x-token"]||"");return tok.length>10?accFind(a=>a.token===tok):null};
function extraRoute(req,res){
 const u=req.url.split("?")[0],q=new URLSearchParams(req.url.split("?")[1]||"");
 if(u==="/feed"&&req.method==="GET"){accSend(res,200,{items:FEED});return true}
 if(u==="/ask"&&req.method==="POST"){const ip=String(req.socket&&req.socket.remoteAddress||"");const now=Date.now();ASKS[ip]=(ASKS[ip]||[]).filter(t=>now-t<60000);
   if(ASKS[ip].length>=12){accSend(res,429,{error:"Too many questions. Wait a minute."});return true}
   accBody(req,20000,j=>{const question=String((j&&j.q)||"").trim().slice(0,500);if(!question)return accSend(res,400,{error:"empty"});
    const key=process.env.ANTHROPIC_API_KEY;if(!key)return accSend(res,503,{error:"Ask Claude is not set up yet (the server needs ANTHROPIC_API_KEY)."});
    ASKS[ip].push(now);
    fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01"},body:JSON.stringify({model:process.env.ASK_MODEL||"claude-haiku-5-5",max_tokens:400,system:"You are a friendly helper inside the game ICON STARS. Answer briefly and simply.",messages:[{role:"user",content:question}]})})
     .then(r=>r.json()).then(d=>{const txt=(d.content||[]).filter(c=>c.type==="text").map(c=>c.text).join("\n");accSend(res,200,{answer:txt||"(no answer)"})}).catch(()=>accSend(res,502,{error:"Could not reach Claude right now."}))});
   return true}
 if(u==="/acc/admin/list"&&req.method==="GET"){const code=String(req.headers["x-admin"]||"");const real=process.env.ADMIN_CODE||"";
   if(!real)return accSend(res,403,{error:"Admin is turned off on this server (ADMIN_CODE is not set)."});
   if(code!==real)return accSend(res,401,{error:"Wrong admin code."});
   accSend(res,200,{accounts:ACCS.map(a=>({uid:a.uid,name:a.name,email:a.email,created:a.created,updated:a.updated,snapBytes:(a.snap||"").length,friends:(a.friends||[]).length}))});return true}
 if(u==="/acc/friend"&&req.method==="POST"){const me=accTok(req);if(!me)return accSend(res,401,{error:"Log in first."});
   accBody(req,2000,j=>{const id=String((j&&j.uid)||"").trim();const other=accFind(a=>a.uid===id);
    if(!other)return accSend(res,404,{error:"No account with this ID."});if(other.uid===me.uid)return accSend(res,400,{error:"That is your own ID."});
    me.friends=me.friends||[];other.friends=other.friends||[];
    if(me.friends.indexOf(other.uid)<0)me.friends.push(other.uid);
    if(other.friends.indexOf(me.uid)<0)other.friends.push(me.uid);
    accSaveFile();accSend(res,200,{ok:true})});return true}
 if(u==="/acc/friends"&&req.method==="GET"){const me=accTok(req);if(!me)return accSend(res,401,{error:"Log in first."});
   accSend(res,200,{friends:(me.friends||[]).map(id=>{const f=accFind(a=>a.uid===id);return{uid:id,name:f?f.name:id}})});return true}
 if(u==="/acc/msg"&&req.method==="POST"){const me=accTok(req);if(!me)return accSend(res,401,{error:"Log in first."});
   accBody(req,4000,j=>{const to=String((j&&j.to)||""),text=String((j&&j.text)||"").trim().slice(0,200);
    if(!text)return accSend(res,400,{error:"empty"});if(!(me.friends||[]).includes(to))return accSend(res,403,{error:"Only friends can chat."});
    const key=[me.uid,to].sort().join("\u0001");MSGS[key]=(MSGS[key]||[]).concat([{from:me.uid,name:me.name,text:text,t:Date.now()}]).slice(-60);
    accSend(res,200,{ok:true})});return true}
 if(u==="/acc/msgs"&&req.method==="GET"){const me=accTok(req);if(!me)return accSend(res,401,{error:"Log in first."});
   const w=String(q.get("with")||"");if(!(me.friends||[]).includes(w))return accSend(res,403,{error:"Only friends can chat."});
   const key=[me.uid,w].sort().join("\u0001");accSend(res,200,{messages:MSGS[key]||[]});return true}
 return false}
const server=http.createServer((req,res)=>{
 if(req.url.startsWith("/art/")){const f=path.join(__dirname,"public","art",path.basename(req.url.split("?")[0]));
 const MIME={".jpg":"image/jpeg",".png":"image/png",".webp":"image/webp",".gif":"image/gif"};
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{"Content-Type":MIME[path.extname(f)]||"application/octet-stream","Cache-Control":"public, max-age=86400"});res.end(d)});return}
 
 if(req.url.startsWith("/acc/")&&accRoute(req,res))return;
 if((req.url.startsWith("/acc/")||req.url.startsWith("/ask")||req.url.startsWith("/feed"))&&extraRoute(req,res))return;
 if(req.url==="/health"){res.end("ok");return}
 if(req.url==="/version"){res.setHeader("Content-Type","application/json");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify({version:"lobby-98"}));return}
 if(req.url.startsWith("/lb")){const tok=decodeURIComponent((req.url.split("tok=")[1]||"")).slice(0,80),out=[];for(const ip in DB)for(const p of DB[ip]){if(!p||!p.saved||!p.name||p.tok===tok)continue;const r0=p.res||{},ic=p.ic||{},own=ic.own||{},lv=ic.lv||{},ids=Object.keys(own).filter(k=>own[k]);out.push({n:String(p.name).slice(0,16),t:r0.tro|0,w:r0.win|0,ic:ic.sel||"starry",o:ids.length,m:ids.filter(k=>(lv[k]|0)>=5).length,rp:r0.rp|0,top:ids.sort((a,b)=>(lv[b]|0)-(lv[a]|0)).slice(0,8).map(k=>[k,lv[k]|0])})}out.sort((a,b)=>b.t-a.t);res.writeHead(200,{"Content-Type":"application/json","Access-Control-Allow-Origin":"*","Cache-Control":"no-store"});res.end(JSON.stringify(out.slice(0,500)));return}
 if(req.url==="/manifest.json"||req.url==="/manifest.webmanifest"){res.writeHead(200,{"Content-Type":"application/manifest+json"});res.end(MANIFEST);return}
 if(req.url==="/sw.js"){res.writeHead(200,{"Content-Type":"application/javascript","Cache-Control":"no-cache","Service-Worker-Allowed":"/"});res.end(SW_JS);return}
 if(PNG[req.url]){res.writeHead(200,{"Content-Type":"image/png","Cache-Control":"public,max-age=86400"});res.end(PNG[req.url]);return}
 if(req.url==="/"||req.url.startsWith("/index.html")){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(GAME_HTML);return}
 res.writeHead(404);res.end();
});
const io=new Server(server,{cors:{origin:"*"}});
let waiting=null;const rooms=new Map(),where=new Map();
class Room{
 constructor(){this.id="r"+Math.random().toString(36).slice(2,9);this.names=new Map();this.S=null;this.timer=null;this.loop=null;this.tick=0;this.started=false;this.endT=null;rooms.set(this.id,this)}
 add(sock,name,w,ic){this.names.set(sock.id,{n:String(name||"Player").replace(/[^\p{L}\p{N} _.\-]/gu,"").slice(0,16)||"Player",ic:cleanIc(ic)});sock.join(this.id);where.set(sock.id,this);io.to(this.id).emit("lobby",this.names.size);
  if(this.names.size>=MAX)this.start();else if(!this.timer)this.timer=setTimeout(()=>this.start(),WAIT_MS)}
 start(){if(this.started)return;this.started=true;clearTimeout(this.timer);if(waiting===this)waiting=null;
  const S=this.S=SIM.create(),idx=[0,1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5);let i=0;
  for(const[id,inf]of this.names)S.addPlayer(id,inf.n,HUMC[i%10],false,idx[i++],null,inf.ic);
  for(let b=0;i<MAX;b++)S.addPlayer("b"+b,BOTN[b%9],BOTC[b%9],true,idx[i++],null,rndIc());
  S.start();const players=S.P.map(p=>[p.id,p.n,p.c,p.bot?1:0,p.w,{id:p.ic,lvl:p.lvl,g:p.icg,s:p.ics}]);
  for(const id of this.names.keys())io.to(id).emit("start",{you:id,players});
  this.loop=setInterval(()=>{S.step(1/30);this.tick++;if(this.tick%2===0)io.to(this.id).emit("s",S.snapshot());if(S.ph==="over"&&!this.endT)this.endT=setTimeout(()=>this.close(),5000)},1000/30)}
 remove(id){if(!this.names.delete(id))return;where.delete(id);if(this.started&&this.S)this.S.toBot(id);else io.to(this.id).emit("lobby",this.names.size);if(!this.names.size)this.close()}
 close(){clearTimeout(this.timer);clearInterval(this.loop);clearTimeout(this.endT);if(waiting===this)waiting=null;for(const id of this.names.keys())where.delete(id);rooms.delete(this.id)}
}
io.on("connection",sock=>{
 const tok=sock.handshake&&sock.handshake.auth&&sock.handshake.auth.tok;
 if(tok){const p=getProfile(ipOf(sock),String(tok).slice(0,64));p.live=(p.live||0)+1;p.ip=ipOf(sock);
  sock.emit("profile",{fresh:!p.saved,res:p.res,rk:p.rk||{rc:[],mbx:{}},st:p.st,name:p.name,w:p.w,ic:p.ic});
  sock.on("save",d=>cleanSave(p,d));sock.on("disconnect",()=>{p.live=Math.max(0,(p.live||1)-1)})}
 sock.on("join",d=>{const old=where.get(sock.id);if(old)old.remove(sock.id);if(!waiting||waiting.started)waiting=new Room();waiting.add(sock,d&&d.name,d&&d.w,d&&d.ic)});
 sock.on("i",d=>{const r=where.get(sock.id);if(r&&r.S)r.S.input(sock.id,d)});
 sock.on("f",a=>{const r=where.get(sock.id);if(r&&r.S&&a)r.S.fire(sock.id,a.a,a.d)});
 sock.on("ab",a=>{const r=where.get(sock.id);if(r&&r.S&&a&&typeof a.k=="string")r.S.ability(sock.id,a.k.slice(0,1),+a.a)});
 sock.on("leave",()=>{const r=where.get(sock.id);if(r)r.remove(sock.id)});
 sock.on("disconnect",()=>{const r=where.get(sock.id);if(r)r.remove(sock.id)});
});
server.listen(PORT,()=>console.log("ICON STARS server on port "+PORT));
