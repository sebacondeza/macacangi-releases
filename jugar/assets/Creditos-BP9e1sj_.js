import{r as l,j as e}from"./react-Caa_6pmN.js";import{es as G,et as V,eu as z,ev as I,ek as H,ec as M,R as k,bb as N,ei as U}from"./index-DjAA6OjC.js";import{P as Z}from"./paisajes-DszOShrY.js";const F="macacangi-news",$=10*60*1e3,L=3,q=(o,a)=>{const t=String(o).split(".").map(Number),r=String(a).split(".").map(Number);for(let i=0;i<3;i++)if((t[i]||0)!==(r[i]||0))return(t[i]||0)>(r[i]||0);return!1},J=o=>!(o!=null&&o.length)||q("0.1.64",o[0].version);function R(){try{return JSON.parse(localStorage.getItem(F)||"null")}catch{return null}}async function W(){const o=R();if(o&&Date.now()-o.at<$&&!J(o.items))return{items:o.items,error:null};let a;for(let t=0;t<L;t++)try{const r=await fetch(`https://api.github.com/repos/${z}/releases?per_page=5`,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!r.ok)throw new Error(`GitHub respondió HTTP ${r.status}`);const i=await r.json();if(!Array.isArray(i))throw new Error("GitHub devolvió un formato inesperado");const m=i.filter(d=>!d.draft&&!d.prerelease).map(d=>({version:(d.tag_name||"").replace(/^v/,""),date:d.published_at,body:d.body||"",url:d.html_url}));try{localStorage.setItem(F,JSON.stringify({at:Date.now(),items:m}))}catch{}return{items:m,error:null}}catch(r){a=r,t+1<L&&await new Promise(i=>setTimeout(i,350*(t+1)))}return{items:(o==null?void 0:o.items)||null,error:a}}function K({body:o}){const a=o.split(/\r?\n/).map(t=>t.trim()).filter(t=>t&&!/^#+\s*$/.test(t));return a.length?e.jsx("ul",{className:"news-notes",children:a.slice(0,8).map((t,r)=>e.jsx("li",{className:/^[-*]\s/.test(t)?"":"plain",children:t.replace(/^[-*]\s+/,"").replace(/^#+\s*/,"").replace(/\*\*|__|`/g,"")},r))}):null}const X=o=>o?new Date(o).toLocaleDateString("es-CL",{day:"numeric",month:"short",year:"numeric"}):"";function ue(){return e.jsxs("a",{className:"donate-btn",href:H,target:"_blank",rel:"noreferrer",title:"Si te gustó el juego, puedes invitarme una chela 🍺 (PayPal)",children:[e.jsx("span",{className:"donate-icon","aria-hidden":"true",children:"🍺"}),e.jsxs("span",{className:"donate-text",children:[e.jsx("b",{children:"Invítame una chela"}),e.jsx("small",{children:"Donar con PayPal"})]})]})}function Q(){return I(),null}function me({max:o=5}){const[a,t]=l.useState(()=>{var c;return((c=R())==null?void 0:c.items)||null}),[r,i]=l.useState(!a),[m,d]=l.useState(null),[g,f]=l.useState(null);return l.useEffect(()=>{var c;W().then(({items:h,error:n})=>{h&&t(h),n&&!(h!=null&&h.length)&&d(n.message),i(!1)}),(c=G)==null||c.info().then(h=>f(h.version))},[]),e.jsxs("div",{className:"news",children:[e.jsxs("h2",{className:"news-title",children:["📰 Noticias",g&&e.jsxs("small",{children:["Tienes la versión ",g]})]}),e.jsxs("div",{className:"news-list",children:[e.jsx(Q,{}),!(a!=null&&a.length)&&e.jsx("p",{className:"hint",children:r?"Cargando novedades…":m?`No se pudieron cargar las novedades (${m}). Igual puedes jugar.`:"Todavía no hay novedades publicadas. Igual puedes jugar."}),a==null?void 0:a.slice(0,o).map(c=>e.jsxs("div",{className:"news-item",children:[e.jsxs("div",{className:"news-head",children:[e.jsxs("b",{children:["Versión ",c.version]}),c.version===g&&e.jsx("span",{className:"you",children:"tu versión"}),e.jsx("small",{children:X(c.date)})]}),e.jsx(K,{body:c.body})]},c.version))]}),(a==null?void 0:a.length)>0&&e.jsx("a",{className:"news-more",href:V,target:"_blank",rel:"noreferrer",children:"Ver todas las versiones y descargas →"})]})}const ee=`Paisajes de la escena de victoria (src/components/resultados/paisajes.js)

Cada imagen es un dibujo hecho a partir de una foto de Wikimedia Commons: se recortó, se quitó el cielo y se repintó
con pocos colores. Los dibujos hechos de fotos CC BY-SA se comparten con la misma licencia de su foto.

paine.webp
  Foto: "Torres del Paine, Los Cuernos 01.jpg", de LBM1948
  https://commons.wikimedia.org/wiki/File:Torres_del_Paine,_Los_Cuernos_01.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

araucarias.webp
  Foto: "P.N.Nahuelbuta2.jpg", de Scott Zona
  https://commons.wikimedia.org/wiki/File:P.N.Nahuelbuta2.jpg
  Licencia CC BY 2.0: https://creativecommons.org/licenses/by/2.0/

portada.webp
  Foto: "Monumento Nacional La Portada, Antofagasta-Chile.JPG", de G.vera
  https://commons.wikimedia.org/wiki/File:Monumento_Nacional_La_Portada,_Antofagasta-Chile.JPG
  Licencia CC BY-SA 3.0: https://creativecommons.org/licenses/by-sa/3.0/

reloj.webp
  Foto: "Blumenuhr Viña del Mar 2018-12-01 (1).jpg", de Z thomas
  https://commons.wikimedia.org/wiki/File:Blumenuhr_Viña_del_Mar_2018-12-01_(1).jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

moai.webp
  Foto: "Ahu Tongariki 02.jpg", de LBM1948
  https://commons.wikimedia.org/wiki/File:Ahu_Tongariki_02.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

cerroalegre.webp
  Foto: "Ascensor El Peral 01.jpg", de Marcelo Ois Lagarde
  https://commons.wikimedia.org/wiki/File:Ascensor_El_Peral_01.jpg
  Licencia CC BY-SA 3.0: https://creativecommons.org/licenses/by-sa/3.0/

luna.webp
  Foto: "Anfiteatro, Valle de la Luna, San Pedro de Atacama, Chile, 2016-02-01, DD 153.JPG", de Diego Delso
  https://commons.wikimedia.org/wiki/File:Anfiteatro,_Valle_de_la_Luna,_San_Pedro_de_Atacama,_Chile,_2016-02-01,_DD_153.JPG
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

marmol.webp
  Foto: "Lago General Carrera - Capillas de Mármol 2.jpg", de Jpmorenosanchez
  https://commons.wikimedia.org/wiki/File:Lago_General_Carrera_-_Capillas_de_Mármol_2.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

osorno.webp
  Foto: "Vista del Volcán Osorno desde la playa de Ensenada.jpg", de Dazocar24
  https://commons.wikimedia.org/wiki/File:Vista_del_Volcán_Osorno_desde_la_playa_de_Ensenada.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

almas.webp
  Foto: "Muelle de las Almas.jpg", de Marcosbastias
  https://commons.wikimedia.org/wiki/File:Muelle_de_las_Almas.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

mano.webp
  Foto: "La Mano del Desierto, Panoramica.jpg", de Nicolas Valdes Ortega
  https://commons.wikimedia.org/wiki/File:La_Mano_del_Desierto,_Panoramica.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

palafitos.webp
  Foto: "Palafitos de Castro.jpg", de Christian Córdova
  https://commons.wikimedia.org/wiki/File:Palafitos_de_Castro.jpg
  Licencia CC BY 2.0: https://creativecommons.org/licenses/by/2.0/

costanera.webp
  Foto: "Costanera Center at evening.jpg", de javier
  https://commons.wikimedia.org/wiki/File:Costanera_Center_at_evening.jpg
  Licencia CC BY 2.0: https://creativecommons.org/licenses/by/2.0/

petrohue.webp
  Foto: "Saltos del Petrohué y Volcán Osorno.jpg", de Alexmrz
  https://commons.wikimedia.org/wiki/File:Saltos_del_Petrohué_y_Volcán_Osorno.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

faro.webp
  Foto: "Faro Monumental de La Serena. 08.12.2022.jpg", de Rjcastillo
  https://commons.wikimedia.org/wiki/File:Faro_Monumental_de_La_Serena._08.12.2022.jpg
  Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

`,oe=`Sonidos de Última Azotea. Grabaciones de Freesound (freesound.org), bajadas el 24-dic-2026.
Modificados: recortados, mezclados entre sí, nivelados y pasados a .ogg con tools/azotea/sfx/hace.py (ahí se ve qué grabación va en cada archivo).
Las líneas "CC BY" obligan a nombrar al autor: salen en los créditos del juego (creditosDatos.js las lee de aquí).
Formato: licencia | título | autor | enlace

CC BY 3.0 | Zombie Growl | 137SOUNDS | https://freesound.org/people/137SOUNDS/sounds/241269/
CC BY 4.0 | Heartbeat Loop | ayamahambho | https://freesound.org/people/ayamahambho/sounds/195312/
CC BY 4.0 | Grenade pin pull.flac | CGEffex | https://freesound.org/people/CGEffex/sounds/93837/
CC BY 3.0 | Close Combat Baseball Bat Head Hits Multiple | cjfilmmaker | https://freesound.org/people/cjfilmmaker/sounds/328317/
CC BY 4.0 | Monster Roar.wav | crislostaudio | https://freesound.org/people/crislostaudio/sounds/262292/
CC BY 4.0 | zombie groans.mp3 | damnsatinist | https://freesound.org/people/damnsatinist/sounds/557611/
CC BY 4.0 | Ammo Pick-Up | Dpoggioli | https://freesound.org/people/Dpoggioli/sounds/213607/
CC BY 4.0 | Explosion Outdoors (Medium) | EvanBoyerman | https://freesound.org/people/EvanBoyerman/sounds/753843/
CC BY 4.0 | Monster roar 10 | giddster | https://freesound.org/people/giddster/sounds/464943/
CC BY 4.0 | Zombie Growling | gneube | https://freesound.org/people/gneube/sounds/315847/
CC BY 4.0 | Explosion | Iwiploppenisse | https://freesound.org/people/Iwiploppenisse/sounds/156031/
CC BY 4.0 | Dropping Body on Hard Ground.wav | jjhouse4 | https://freesound.org/people/jjhouse4/sounds/203039/
CC BY 3.0 | male pain grunt.aif | MAJ061785 | https://freesound.org/people/MAJ061785/sounds/85553/
CC BY 4.0 | Deep Monster Roar.wav | MisterSegev | https://freesound.org/people/MisterSegev/sounds/207745/
CC BY 4.0 | Grenade bouncing | Patrick_Corra | https://freesound.org/people/Patrick_Corra/sounds/466453/
CC BY 4.0 | [SEMI-RAW] MP5 Shoot (5) Single.wav | smill.and.welson | https://freesound.org/people/smill.and.welson/sounds/698869/
CC0 1.0 | Sea Creature Roar | Bikkit99 | https://freesound.org/people/Bikkit99/sounds/837799/
CC0 1.0 | female-hurt-2.wav | birdOfTheNorth | https://freesound.org/people/birdOfTheNorth/sounds/577969/
CC0 1.0 | shotgun targetside.mp3 | cedarstudios | https://freesound.org/people/cedarstudios/sounds/148841/
CC0 1.0 | Gun Handling.wav | danhelbling | https://freesound.org/people/danhelbling/sounds/272394/
CC0 1.0 | 9mm Pistol Gunshots | DledeSOUND | https://freesound.org/people/DledeSOUND/sounds/731942/
CC0 1.0 | Distant Explosion.wav | ecfike | https://freesound.org/people/ecfike/sounds/132861/
CC0 1.0 | Brass bullet shell casing drop onto concrete, multiple takes | Eipeiknip | https://freesound.org/people/Eipeiknip/sounds/210102/
CC0 1.0 | body falls.wav | Ephisus | https://freesound.org/people/Ephisus/sounds/266346/
CC0 1.0 | Zombie Growl 01 | Ezcah | https://freesound.org/people/Ezcah/sounds/204821/
CC0 1.0 | boot steps on concrete foley | fedsmoker | https://freesound.org/people/fedsmoker/sounds/208531/
CC0 1.0 | Shotgun Fire | hyperix6 | https://freesound.org/people/hyperix6/sounds/660299/
CC0 1.0 | Glock 19 Handgun Pistol Slide Cocking Sounds | jackthemurray | https://freesound.org/people/jackthemurray/sounds/393734/
CC0 1.0 | Explosion Distant | Johnnyfarmer | https://freesound.org/people/Johnnyfarmer/sounds/209769/
CC0 1.0 | shotgun sounds | lensflare8642 | https://freesound.org/people/lensflare8642/sounds/145209/
CC0 1.0 | Pound of Flesh 3 | magnuswaker | https://freesound.org/people/magnuswaker/sounds/530117/
CC0 1.0 | empty shotgun shells/casings hitting ground bouncing | Metrolynn | https://freesound.org/people/Metrolynn/sounds/620929/
CC0 1.0 | male_hurt2.ogg | micahlg | https://freesound.org/people/micahlg/sounds/413178/
CC0 1.0 | male_hurt7.ogg | micahlg | https://freesound.org/people/micahlg/sounds/413183/
CC0 1.0 | 9mm pistol load and chamber | michorvath | https://freesound.org/people/michorvath/sounds/427593/
CC0 1.0 | 9mm pistol shot | michorvath | https://freesound.org/people/michorvath/sounds/427592/
CC0 1.0 | Distant Explosion | Mr_KeybOred | https://freesound.org/people/Mr_KeybOred/sounds/372086/
CC0 1.0 | Ripping Fabric.wav | MWsfx | https://freesound.org/people/MWsfx/sounds/573701/
CC0 1.0 | Bat Bludgeoning | pasdepoisson | https://freesound.org/people/pasdepoisson/sounds/201217/
CC0 1.0 | Helicopter Rotor Loop.flac | qubodup | https://freesound.org/people/qubodup/sounds/187681/
CC0 1.0 | Whoosh | qubodup | https://freesound.org/people/qubodup/sounds/60013/
CC0 1.0 | 12 Gauge Shell drop | rammbostein | https://freesound.org/people/rammbostein/sounds/436070/
CC0 1.0 | male pain sound effects.wav | rockittt | https://freesound.org/people/rockittt/sounds/442288/
CC0 1.0 | Cloth Rip Even Long | Rudmer_Rotteveel | https://freesound.org/people/Rudmer_Rotteveel/sounds/591527/
CC0 1.0 | Crackling Fire | samarobryn | https://freesound.org/people/samarobryn/sounds/414767/
CC0 1.0 | Storm_Boelo_Heavy_Wind_Gusts_3 | SignatureSoundsOrg | https://freesound.org/people/SignatureSoundsOrg/sounds/876000/
CC0 1.0 | Zombie Horde.mp3 | thegreatperson | https://freesound.org/people/thegreatperson/sounds/210826/
CC0 1.0 | Sirens, fire, police, close pass, distant, urban, CALGARY, 2011.wav | TRP | https://freesound.org/people/TRP/sounds/577312/
CC0 1.0 | Zombie growl noise 01.mp3 | Vaporpup | https://freesound.org/people/Vaporpup/sounds/565788/
CC0 1.0 | Swing Whoosh.wav | yutface | https://freesound.org/people/yutface/sounds/257015/
CC0 1.0 | rack 12-guage shotgun.mp3 | zekybomb | https://freesound.org/people/zekybomb/sounds/677662/
CC0 1.0 | Pump Action Shotgun Cycle | Zott820 | https://freesound.org/people/Zott820/sounds/370344/
CC0 1.0 | Monster / Banshee Scream | SypherZent | https://freesound.org/people/SypherZent/sounds/420682/
CC0 1.0 | Banshee scream | junkyard_001 | https://freesound.org/people/junkyard_001/sounds/575806/
`,se={paine:"Torres del Paine",araucarias:"Araucarias de Nahuelbuta",portada:"La Portada, Antofagasta",reloj:"Reloj de Flores, Viña del Mar",moai:"Ahu Tongariki, Rapa Nui",cerroalegre:"Ascensor El Peral, Valparaíso",luna:"Valle de la Luna, Atacama",marmol:"Capillas de Mármol",osorno:"Volcán Osorno",almas:"Muelle de las Almas, Chiloé",mano:"Mano del Desierto",palafitos:"Palafitos de Castro",costanera:"Costanera Center, Santiago",petrohue:"Saltos del Petrohué",faro:"Faro de La Serena"},Y=ee.split(/\r?\n(?=\S+\.webp\s*\r?\n)/).map(o=>{var f,c;const a=(f=o.match(/^(\S+)\.webp/))==null?void 0:f[1],[,t,r]=o.match(/Foto: "(.+)", de (.+)/)||[],[,i,m]=o.match(/Licencia (.+?): (https\S+)/)||[],d=(c=o.match(/https:\/\/commons\.wikimedia\.org\S+/))==null?void 0:c[0];if(!a||!t)return null;const g=t.replace(/\.\w+$/,"");return{clave:a,lugar:se[a]||g,titulo:g,autor:r.trim(),licencia:i,licenciaUrl:m,url:d}}).filter(Boolean),B=oe.split(/\r?\n/).map(o=>o.split(" | ")).filter(o=>o.length===4&&o[0].startsWith("CC")),ne=[...B.filter(o=>o[0].startsWith("CC BY")).map(([o,a,t,r])=>[a.replace(/\.(wav|mp3|ogg|flac|aif)$/i,""),`${t} (${o}, modificado)`,r]),["Dominio público (CC0)",[...new Set(B.filter(o=>o[0].startsWith("CC0")).map(o=>o[2]))].join(", "),"https://freesound.org"]],ae=[{titulo:"Sonidos",filas:[["Efectos","Kenney","https://www.kenney.nl"],["Disparos","kurt (OpenGameArt)","https://opengameart.org/content/gunshots"],["Zombis","artisticdude (OpenGameArt)","https://opengameart.org/content/zombies-sound-pack"],["Más zombis","Darsycho (OpenGameArt)","https://opengameart.org/content/zombie-moans"],["Instrumentos","FluidR3 GM, de midi-js-soundfonts (licencia MIT)","https://github.com/gleitz/midi-js-soundfonts"],["El Chacal","Melodías tradicionales y de Beethoven, Vivaldi, Offenbach y Grieg (dominio público)"],["Batería","Versilian Community Sample Library","https://github.com/sgossner/VCSL"]]},{titulo:"Sonidos de Última Azotea (Freesound)",filas:ne},{titulo:"Modelos y texturas",filas:[["Cuerpos base","AvatarSample A, B y C, de VRoid Project / pixiv Inc.","https://vroid.com"],["Infectados","MakeHuman y MPFB","http://www.makehumancommunity.org"],["Texturas","ambientCG","https://ambientcg.com"]]},{titulo:"Letras y herramientas",filas:[["Tipografías","Bangers, Anton, Barlow Condensed, Righteous, Cinzel, Cinzel Decorative, Nunito, Almendra, Alegreya y Sedgwick Ave Display"],["Modelado","Blender"],["Motor","three.js, React Three Fiber, drei y postprocessing"],["Programa","React, Zustand, Vite y Electron"],["Juego en línea","Trystero y SignalR"]]}],te=.07,re=6,ie=5,y=Y.map(o=>({...o,...Z.find(a=>a.clave===o.clave)})).filter(o=>o.url),le=Object.fromEntries(N.map(o=>[o.key,o.name])),P=o=>`./faces/${o}.webp`,x=({href:o,children:a})=>o?e.jsx("a",{href:o,target:"_blank",rel:"noreferrer",tabIndex:-1,children:a}):a;function he({ranking:o,puedeSaltar:a=!0,onSalir:t}){const r=l.useRef(),i=l.useRef(),m=l.useRef(),[d,g]=l.useState(0),[f,c]=l.useState(!1),[h]=l.useState(()=>M[Math.floor(Math.random()*M.length)]),n=l.useRef({y:0,apuro:!1,dedo:null,quieto:0}).current,D=l.useMemo(()=>{const s=new Set(o.map(p=>k(p.token)));return N.filter(p=>!s.has(p.key))},[]),w=l.useRef();w.current=s=>{f||(c(!0),setTimeout(()=>t(s),600))},l.useEffect(()=>{r.current.focus({preventScroll:!0});let s,p=performance.now();const C=u=>{s=requestAnimationFrame(C);const A=Math.min(.1,(u-p)/1e3);p=u;const S=r.current.clientHeight,E=S*.3,_=Math.max(1,E+m.current.offsetTop+m.current.offsetHeight/2-S/2);(n.dedo==null||n.apuro)&&(n.y+=S*te*A*(n.apuro?re:1)),n.y=Math.max(0,Math.min(_,n.y)),i.current.style.transform=`translate3d(0, ${(E-n.y).toFixed(2)}px, 0)`,g(Math.min(y.length-1,Math.floor(n.y/_*y.length))),n.quieto=n.y>=_?n.quieto+A:0,n.quieto>ie&&(cancelAnimationFrame(s),w.current(!1))};return s=requestAnimationFrame(C),()=>cancelAnimationFrame(s)},[]),l.useEffect(()=>{const s=u=>{if(u.key===" ")n.apuro=!0;else if(u.key==="ArrowDown")n.y+=r.current.clientHeight*.12;else if(u.key==="ArrowUp")n.y-=r.current.clientHeight*.12;else if(u.key==="Escape"&&a)w.current(!0);else return;u.preventDefault()},p=u=>{u.key===" "&&(n.apuro=!1)},C=()=>n.apuro=!1;return window.addEventListener("keydown",s),window.addEventListener("keyup",p),window.addEventListener("blur",C),()=>{window.removeEventListener("keydown",s),window.removeEventListener("keyup",p),window.removeEventListener("blur",C)}},[a]);const b=l.useRef();l.useEffect(()=>()=>clearTimeout(b.current),[]);const T=s=>{s.target.closest("a, button")||(n.dedo=s.clientY,clearTimeout(b.current),b.current=setTimeout(()=>n.apuro=!0,280))},O=s=>{n.dedo==null||n.apuro||Math.abs(s.clientY-n.dedo)<5&&!n.arrastra||(clearTimeout(b.current),n.arrastra=!0,n.y-=s.clientY-n.dedo,n.dedo=s.clientY)},v=()=>{clearTimeout(b.current),n.dedo=null,n.apuro=n.arrastra=!1},j=y[d];return e.jsxs("div",{ref:r,className:`creditos${f?" sale":""}`,role:"dialog","aria-modal":"true","aria-label":"Créditos",tabIndex:-1,onClick:s=>s.stopPropagation(),onWheel:s=>n.y+=s.deltaY,onPointerDown:T,onPointerMove:O,onPointerUp:v,onPointerCancel:v,onPointerLeave:v,children:[e.jsx("div",{className:"cred-vistas","aria-hidden":"true",children:y.map((s,p)=>Math.abs(p-d)<=1?e.jsx("div",{className:`cred-vista cielo-${s.cielo||0}${p<=d?" on":""}`,children:e.jsx("img",{src:s.url,alt:"",draggable:!1,style:{objectPosition:`${(s.foco??.5)*100}% 100%`}})},s.clave):null)}),e.jsxs("div",{className:"cred-texto",ref:i,children:[e.jsx(U,{size:"lg",mode:o.length?"fonda":void 0}),e.jsxs("p",{className:"cred-autor",children:["Un juego de ",e.jsx("b",{children:"GranSeba"})]}),o.length>0&&e.jsx("h2",{children:"Esta leyenda la jugaron"}),e.jsx("ul",{className:"cred-jugadores",children:o.map(s=>e.jsxs("li",{style:{"--c":s.color},children:[e.jsx("img",{src:P(k(s.token)),alt:"",draggable:!1}),e.jsx("b",{children:s.name}),e.jsxs("span",{children:[le[k(s.token)],e.jsx("br",{}),s.gulls||0," ",s.gulls===1?"gaviota":"gaviotas"," de oro"]})]},s.id))}),e.jsx("h2",{children:"Animaron la gala"}),e.jsxs("p",{className:"cred-nombres",children:["Micro, el grabador de sonidos",e.jsx("br",{}),"Antony Bondadosovich"]}),e.jsx("h2",{children:"Con la participación de"}),e.jsx("ul",{className:"cred-elenco",children:D.map(s=>e.jsxs("li",{children:[e.jsx("img",{src:P(s.key),alt:"",loading:"lazy",draggable:!1}),s.name]},s.key))}),e.jsx("h2",{children:"Paisajes de Chile"}),e.jsx("p",{className:"cred-nota",children:"Los fondos de la victoria y de la pantalla de inicio son dibujos hechos a partir de estas fotos de Wikimedia Commons: se recortaron, se les quitó el cielo y se repintaron. Los que vienen de fotos CC BY-SA se comparten con la misma licencia."}),e.jsx("ul",{className:"cred-fotos",children:Y.map(s=>e.jsxs("li",{children:[e.jsx("b",{children:s.lugar}),e.jsxs("span",{children:["Foto de ",s.autor,": ",e.jsxs(x,{href:s.url,children:["«",s.titulo,"»"]}),", ",e.jsx(x,{href:s.licenciaUrl,children:s.licencia})]})]},s.clave))}),ae.map(s=>e.jsxs("section",{children:[e.jsx("h2",{children:s.titulo}),e.jsx("dl",{children:s.filas.map(([p,C,u])=>e.jsxs("div",{children:[e.jsx("dt",{children:p}),e.jsx("dd",{children:e.jsx(x,{href:u,children:C})})]},p))})]},s.titulo)),e.jsxs("div",{className:"cred-final",ref:m,children:[e.jsx("strong",{children:"¡Gracias por jugar!"}),e.jsx("span",{children:h})]})]}),j&&e.jsxs("p",{className:"cred-pie",children:[e.jsx("b",{children:j.lugar}),"Foto original de ",j.autor,", ",j.licencia]},j.clave),a?e.jsx("button",{className:"ghost small cred-saltar","data-pad-back":"",onClick:()=>w.current(!0),children:"Saltar créditos ⏭"}):e.jsx("small",{className:"cred-saltar",children:"El anfitrión puede saltarlos"})]})}export{he as C,ue as D,me as N};
