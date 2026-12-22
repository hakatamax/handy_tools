var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function l(e,t,n,r){let[i,a]=u(r);return[t+e[0]*i+e[1]*a,n-e[0]*a+e[1]*i]}function u(e){let t=(e%360+360)%360;return t===0?[1,0]:t===90?[0,1]:t===180?[-1,0]:t===270?[0,-1]:[Math.cos(t*Math.PI/180),Math.sin(t*Math.PI/180)]}var d=(e,t,n,r)=>({p:e.p.map(e=>l(e,t,n,r)),r:e.r});function f(e,t=0){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let[t,o]of e.p)t<n&&(n=t),t>i&&(i=t),o<r&&(r=o),o>a&&(a=o);let o=e.r+t;return{x0:n-o,y0:r-o,x1:i+o,y1:a+o}}function p(e){let t={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(let n of e)t.x0=Math.min(t.x0,n.x0),t.y0=Math.min(t.y0,n.y0),t.x1=Math.max(t.x1,n.x1),t.y1=Math.max(t.y1,n.y1);return t}var m=(e,t,n=0)=>e.x0<t.x1+n&&t.x0<e.x1+n&&e.y0<t.y1+n&&t.y0<e.y1+n;function h(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=i*i+a*a,s=o?((e-n[0])*i+(t-n[1])*a)/o:0;return s=s<0?0:s>1?1:s,Math.hypot(e-n[0]-s*i,t-n[1]-s*a)}function g(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++)n[i][1]>t!=n[a][1]>t&&e<(n[a][0]-n[i][0])*(t-n[i][1])/(n[a][1]-n[i][1])+n[i][0]&&(r=!r);return r}function _(e,t,n){let r=n.p.length;if(r===1)return Math.hypot(e-n.p[0][0],t-n.p[0][1])-n.r;if(r>2&&g(e,t,n.p))return-n.r;let i=1/0;for(let a=0;a<(r===2?1:r);a++)i=Math.min(i,h(e,t,n.p[a],n.p[(a+1)%r]));return i-n.r}var v=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function y(e,t,n,r){return function(e,t,n,r){let i=v(n,r,e),a=v(n,r,t),o=v(e,t,n),s=v(e,t,r);return(i>0&&a<0||i<0&&a>0)&&(o>0&&s<0||o<0&&s>0)}(e,t,n,r)?0:Math.min(h(e[0],e[1],n,r),h(t[0],t[1],n,r),h(n[0],n[1],e,t),h(r[0],r[1],e,t))}function b(e,t){let n=e.p.length,r=t.p.length;if(n>2&&g(t.p[0][0],t.p[0][1],e.p)||r>2&&g(e.p[0][0],e.p[0][1],t.p))return-e.r-t.r;let i=1/0,a=n<3?1:n,o=r<3?1:r;for(let s=0;s<a;s++)for(let a=0;a<o;a++)i=Math.min(i,y(e.p[s],e.p[(s+1)%n],t.p[a],t.p[(a+1)%r]));return i-e.r-t.r}function x(e,t=0,n=.005){let r=e.r+t,i=e.p.length;if(r<=1e-9)return e.p.slice();let a=Math.max(8,Math.ceil(Math.PI/Math.acos(Math.max(0,1-n/Math.max(r,n*2)))/4)*4),o=r/Math.cos(Math.PI/a);if(i===1)return Array.from({length:a},(t,n)=>{let r=2*Math.PI*(n+.5)/a;return[e.p[0][0]+o*Math.cos(r),e.p[0][1]+o*Math.sin(r)]});let s=e.p;if(i>2){let e=0;for(let t=0;t<i;t++){let n=s[t],r=s[(t+1)%i];e+=n[0]*r[1]-n[1]*r[0]}e<0&&(s=s.slice().reverse())}let c=[];for(let e=0;e<i;e++){let t=s[(e+i-1)%i],n=s[e],o=s[(e+1)%i],l=Math.atan2(n[1]-t[1],n[0]-t[0])-Math.PI/2,u=Math.atan2(o[1]-n[1],o[0]-n[0])-Math.PI/2;for(;u<l-1e-9;)u+=2*Math.PI;let d=Math.max(1,Math.ceil((u-l)/(2*Math.PI)*a));for(let e=0;e<=d;e++){let t=l+(u-l)*e/d,i=e===0||e===d?r:r/Math.cos((u-l)/d/2);c.push([n[0]+i*Math.cos(t),n[1]+i*Math.sin(t)])}}return c}function S(e){let t=[[]],n=/"((?:[^"\\]|\\.)*)"|[()]|[^\s()"]+/g;for(let r;r=n.exec(e);)if(r[0]===`(`)t.push([]);else if(r[0]===`)`){let e=t.pop();if(!t.length)throw Error(`かっこの対応が合いません`);t[t.length-1].push(e)}else t[t.length-1].push(r[1]===void 0?r[0]:r[1]);if(t.length!==1)throw Error(`ファイルが途中で切れています`);return t[0]}var C=(e,t)=>e.filter(e=>Array.isArray(e)&&e[0]===t),w=(e,t)=>C(e,t)[0],T=e=>e?e.slice(1).map(Number).filter(e=>!isNaN(e)):[],E=e=>{let t=T(e);return[t[0]??0,t[1]??0]};function D(e,t,n=0){let r=e/2-n,i=t/2-n;return r<1e-6&&i<1e-6?{p:[[0,0]],r:n}:r<1e-6?{p:[[0,-i],[0,i]],r:n}:i<1e-6?{p:[[-r,0],[r,0]],r:n}:{p:[[-r,-i],[r,-i],[r,i],[-r,i]],r:n}}function O(e,t,n){let r=2*(e[0]*(t[1]-n[1])+t[0]*(n[1]-e[1])+n[0]*(e[1]-t[1]));if(Math.abs(r)<1e-9)return[e,n];let i=e=>e[0]*e[0]+e[1]*e[1],a=(i(e)*(t[1]-n[1])+i(t)*(n[1]-e[1])+i(n)*(e[1]-t[1]))/r,o=(i(e)*(n[0]-t[0])+i(t)*(e[0]-n[0])+i(n)*(t[0]-e[0]))/r,s=Math.atan2(e[1]-o,e[0]-a),c=Math.atan2(t[1]-o,t[0]-a),l=Math.atan2(n[1]-o,n[0]-a),u=e=>(e%(2*Math.PI)+2*Math.PI)%(2*Math.PI),d=u(c-s)<=u(l-s)?u(l-s):u(l-s)-2*Math.PI,f=Math.hypot(e[0]-a,e[1]-o),p=Math.max(2,Math.ceil(Math.abs(d)/.3));return Array.from({length:p+1},(e,t)=>{let n=s+d*t/p;return[a+f*Math.cos(n),o+f*Math.sin(n)]})}var k=e=>{let t=0;for(let n=0;n<e.length;n++){let r=e[(n+1)%e.length];t+=e[n][0]*r[1]-e[n][1]*r[0]}return t/2};function A(e){e=e.filter((t,n)=>{let r=e[(n+e.length-1)%e.length];return Math.hypot(t[0]-r[0],t[1]-r[1])>1e-6}),k(e)<0&&(e=e.slice().reverse());let t=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);if(e.every((n,r)=>t(e[r],e[(r+1)%e.length],e[(r+2)%e.length])>=-1e-9))return[e];let n=e.slice(),r=[],i=0;for(;n.length>3&&i++<2e3;){let e=!1;for(let i=0;i<n.length;i++){let a=n[(i+n.length-1)%n.length],o=n[i],s=n[(i+1)%n.length];if(!(t(a,o,s)<=1e-12)&&!n.some(e=>e!==a&&e!==o&&e!==s&&t(a,o,e)>=0&&t(o,s,e)>=0&&t(s,a,e)>=0)){r.push([a,o,s]),n.splice(i,1),e=!0;break}}if(!e)break}return n.length>=3&&r.push(n),r}function j(e){let t=S(e).find(e=>Array.isArray(e)&&(e[0]===`footprint`||e[0]===`module`));if(!t)throw Error(`KiCadのフットプリント（.kicad_mod）ではありません`);let n={name:String(t[1]).split(`:`).pop(),pads:[],silk:[],silkFill:[],fab:[],court:{x0:0,y0:0,x1:0,y1:0},body:{x0:0,y0:0,x1:0,y1:0},keepouts:[]},r=[];for(let e of t){if(!Array.isArray(e))continue;let t=String(e[0]);if(t.startsWith(`fp_`)&&t!==`fp_text`&&t!==`fp_text_box`){let i=String(w(e,`layer`)?.[1]??``),a=i===`F.SilkS`||i===`F.Silkscreen`?n.silk:i===`F.Fab`?n.fab:i===`F.CrtYd`||i===`F.Courtyard`?r:null;if(!a)continue;let o=T(w(e,`width`))[0]??T(w(w(e,`stroke`)??[],`width`))[0]??.12,s=[];if(t===`fp_line`)s=[E(w(e,`start`)),E(w(e,`end`))];else if(t===`fp_rect`){let t=E(w(e,`start`)),n=E(w(e,`end`));s=[t,[n[0],t[1]],n,[t[0],n[1]],t]}else if(t===`fp_circle`){let t=E(w(e,`center`)),n=E(w(e,`end`)),r=Math.hypot(n[0]-t[0],n[1]-t[1]);s=Array.from({length:25},(e,n)=>[t[0]+r*Math.cos(n*Math.PI/12),t[1]+r*Math.sin(n*Math.PI/12)])}else if(t===`fp_arc`){let t=E(w(e,`start`)),n=E(w(e,`end`)),r=w(e,`mid`),i=T(w(e,`angle`))[0];if(r)s=O(t,E(r),n);else{let e=Math.max(2,Math.ceil(Math.abs(i)/15));s=Array.from({length:e+1},(r,a)=>{let o=l([n[0]-t[0],n[1]-t[1]],0,0,-i*a/e);return[t[0]+o[0],t[1]+o[1]]})}}else if(t===`fp_poly`){s=C(w(e,`pts`)??[],`xy`).map(e=>E(e));let t=w(e,`fill`)?.[1];a===n.silk&&t!==`none`&&t!==`no`&&s.length>2&&n.silkFill.push(s),s=[...s,s[0]]}s.length>1&&a.push({p:s,w:o})}else if(t===`zone`&&w(e,`keepout`))for(let t of C(e,`polygon`))n.keepouts.push(C(w(t,`pts`)??[],`xy`).map(e=>E(e)));else if(t===`pad`){let t=String(e[2]),r=String(e[3]),i=T(w(e,`at`)),[a,o=a]=T(w(e,`size`)),[s,c,l=0]=i,u=(w(e,`layers`)??[]).slice(1).map(String),m=e=>u.includes(e)||u.includes(`*`+e.slice(1))||u.includes(`F&B`+e.slice(1)),h=t===`thru_hole`?`th`:t===`np_thru_hole`?`np`:`smd`,g,_=Math.min(a,o);if(r===`circle`)g=[{p:[[0,0]],r:a/2}];else if(r===`oval`)g=[D(a,o,_/2)];else if(r===`roundrect`)g=[D(a,o,Math.min(.5,T(w(e,`roundrect_rratio`))[0]??.25)*_)];else if(r===`trapezoid`){let[t=0,n=0]=T(w(e,`rect_delta`));g=[{p:[[-a/2-n/2,o/2+t/2],[-a/2+n/2,-o/2-t/2],[a/2-n/2,-o/2+t/2],[a/2+n/2,o/2-t/2]],r:0}]}else if(r===`custom`){g=[w(w(e,`options`)??[],`anchor`)?.[1]===`circle`?{p:[[0,0]],r:a/2}:D(a,o)];for(let t of w(e,`primitives`)??[]){if(!Array.isArray(t))continue;let e=(T(w(t,`width`))[0]??0)/2;if(t[0]===`gr_poly`)for(let n of A(C(w(t,`pts`)??[],`xy`).map(e=>E(e))))g.push({p:n,r:e});else if(t[0]===`gr_line`)g.push({p:[E(w(t,`start`)),E(w(t,`end`))],r:e});else if(t[0]===`gr_circle`){let n=E(w(t,`center`)),r=E(w(t,`end`));g.push({p:[n],r:Math.hypot(n[0]-r[0],n[1]-r[1])+e})}}}else g=[D(a,o)];let v=w(e,`drill`),y=[0,0],b;if(v){y=E(w(v,`offset`));let e=T(v.filter(e=>!Array.isArray(e)));if(e.length){let t=e[0],n=e[1]??e[0];b=d(D(t,n,Math.min(t,n)/2),s,c,l)}}let x=g.map(e=>d({p:e.p.map(e=>[e[0]+y[0],e[1]+y[1]]),r:e.r},s,c,l)),S=h===`np`,O=p(x.map(e=>f(e)));n.pads.push({num:S?``:String(e[1]),kind:h,copper:S&&b&&Math.max(a,o)<=f(b).x1-f(b).x0+.01?[]:x,at:[s,c],drill:b,front:m(`F.Cu`),back:m(`B.Cu`),maskF:m(`F.Mask`),maskB:m(`B.Mask`),paste:m(`F.Paste`),minDim:r===`custom`?Math.min(O.x1-O.x0,O.y1-O.y0):_,area:a*o})}}if(!n.pads.length)throw Error(`パッドが1つもない部品です`);let i=e=>p(e.map(e=>f({p:e.p,r:0}))),a=p(n.pads.map(e=>p([...e.copper,...e.drill?[e.drill]:[]].map(e=>f(e)))));return n.body=n.fab.length?i(n.fab):a,n.court=r.length?i(r):f({p:[[Math.min(a.x0,n.body.x0),Math.min(a.y0,n.body.y0)],[Math.max(a.x1,n.body.x1),Math.max(a.y1,n.body.y1)]],r:.25}),n}function M(e,t,n,r={}){let i=r.pad??1.7,a=r.drill??1,o=(e,t)=>({p:[e,t],w:.15}),{x0:s,y0:c,x1:l,y1:u}=n,f=[o([s,c],[l,c]),o([l,c],[l,u]),o([l,u],[s,u]),o([s,u],[s,c])];return{name:e,silk:f,silkFill:[],fab:f,body:n,keepouts:[],court:{x0:Math.min(s,...t.map(e=>e[1]-i/2))-.25,y0:Math.min(c,...t.map(e=>e[2]-i/2))-.25,x1:Math.max(l,...t.map(e=>e[1]+i/2))+.25,y1:Math.max(u,...t.map(e=>e[2]+i/2))+.25},pads:t.map(([e,t,n],o)=>({num:e,kind:`th`,at:[t,n],drill:{p:[[t,n]],r:a/2},copper:[o===0&&r.squareFirst!==!1?d(D(i,i),t,n,0):{p:[[t,n]],r:i/2}],front:!0,back:!0,maskF:!0,maskB:!0,paste:!1,minDim:i,area:i*i}))}}function N(e,t){let n=t/2+1.2,r=Array.from({length:25},(e,t)=>[(n+.2)*Math.cos(t*Math.PI/12),(n+.2)*Math.sin(t*Math.PI/12)]);return{name:e,silk:[{p:r,w:.15}],silkFill:[],fab:[],court:{x0:-n,y0:-n,x1:n,y1:n},body:{x0:-n,y0:-n,x1:n,y1:n},keepouts:[r.slice(0,24).map(e=>[e[0]*n/(n+.2),e[1]*n/(n+.2)])],pads:[{num:``,kind:`np`,at:[0,0],drill:{p:[[0,0]],r:t/2},copper:[],front:!1,back:!1,maskF:!0,maskB:!0,paste:!1,minDim:t,area:0}]}}var P={},F=(e,t,n,r,i,a=!1,o=.8,s)=>P[e]={fp:t,value:n,desc:r,lcsc:i,basic:a,h:o,pins:s},ee=`C_0603_1608Metric`,te=`C_0805_2012Metric`,ne=`LED_0603_1608Metric`;for(let[e,t,n]of[[`27`,`C25190`,0],[`33`,`C23140`,1],[`100`,`C22775`,1],[`220`,`C22962`,1],[`330`,`C23138`,1],[`470`,`C23179`,1],[`1k`,`C21190`,1],[`2k`,`C22975`,1],[`2.2k`,`C4190`,1],[`4.7k`,`C23162`,1],[`5.1k`,`C23186`,1],[`10k`,`C25804`,1],[`22k`,`C31850`,1],[`47k`,`C25819`,1],[`100k`,`C25803`,1],[`1M`,`C22935`,1]])F(`R`+e,`R_0603_1608Metric`,e+`Ω`,`抵抗 `+e+`Ω 1%`,t,!!n,.5);for(let[e,t,n,r]of[[`15pF`,`C1644`,ee,`50V`],[`22pF`,`C1653`,ee,`50V`],[`33pF`,`C1663`,ee,`50V`],[`10nF`,`C57112`,ee,`50V`],[`100nF`,`C14663`,ee,`50V`],[`1uF`,`C15849`,ee,`50V`],[`4.7uF`,`C19666`,ee,`16V`],[`10uF`,`C15850`,te,`25V`],[`22uF`,`C45783`,te,`25V`]])F(`C`+e,n,e,`コンデンサ `+e+` `+r,t,!0,n===te?1.25:.8);var re={1:`K(-)`,2:`A(+)`};F(`LEDred`,ne,`赤`,`LED 赤 0603`,`C2286`,!0,.6,re),F(`LEDgreen`,ne,`緑`,`LED 緑 0603`,`C72043`,!1,.6,re),F(`LEDblue`,ne,`青`,`LED 青 0603`,`C72041`,!1,.6,re),F(`LEDwhite`,ne,`白`,`LED 白 0603`,`C2290`,!0,.6,re),F(`SS34`,`D_SMA`,`SS34`,`ショットキーダイオード 3A`,`C8678`,!0,2.3,re),F(`1N4148`,`D_SOD-123`,`1N4148W`,`スイッチングダイオード`,`C81598`,!0,1.2,re);var ie={1:`G`,2:`S`,3:`D`};F(`AO3400A`,`SOT-23`,`AO3400A`,`NチャネルMOSFET 30V`,`C20917`,!0,1.1,ie),F(`AO3401A`,`SOT-23`,`AO3401A`,`PチャネルMOSFET 30V`,`C15127`,!0,1.1,ie),F(`AMS1117`,`SOT-223-3_TabPin2`,`AMS1117-3.3`,`3.3Vレギュレータ 1A`,`C6186`,!0,1.7,{1:`GND`,2:`OUT`,3:`IN`}),F(`ME6211`,`SOT-23-5`,`ME6211C33`,`3.3V低損失レギュレータ 500mA`,`C82942`,!1,1.1,{1:`IN`,2:`GND`,3:`CE`,4:`NC`,5:`OUT`}),F(`MCP73831`,`SOT-23-5`,`MCP73831`,`リチウム電池 充電IC`,`C424093`,!1,1.1,{1:`STAT`,2:`GND`,3:`BAT`,4:`VDD`,5:`PROG`}),F(`USBC`,`USB_C_Receptacle_HRO_TYPE-C-31-M-12`,`USB-C`,`USB Type-C コネクタ 16ピン`,`C165948`,!1,3.2,{A1:`GND`,A4:`VBUS`,A5:`CC1`,A6:`D+`,A7:`D-`,A8:`SBU1`,A9:`VBUS`,A12:`GND`,B1:`GND`,B4:`VBUS`,B5:`CC2`,B6:`D+`,B7:`D-`,B8:`SBU2`,B9:`VBUS`,B12:`GND`,S1:`シェル`}),F(`BTN`,`SW_Push_1P1T_XKB_TS-1187A`,`ボタン`,`タクトスイッチ 5.1mm角`,`C318884`,!0,1.5),F(`QWIIC`,`JST_SH_SM04B-SRSS-TB_1x04-1MP_P1.00mm_Horizontal`,`I2C`,`JST SH 4ピン（Qwiic/STEMMA QT）`,`C160404`,!1,3,{1:`GND`,2:`3.3V`,3:`SDA`,4:`SCL`,MP:`固定`}),F(`BATCON`,`JST_PH_S2B-PH-SM4-TB_1x02-1MP_P2.00mm_Horizontal`,`電池`,`JST PH 2ピン（電池用）`,`C295747`,!1,6,{1:`+`,2:`-`,MP:`固定`}),F(`WS2812`,`LED_WS2812B_PLCC4_5.0x5.0mm_P3.2mm`,`WS2812B`,`フルカラーLED`,`C2761795`,!1,1.6,{1:`VDD`,2:`DOUT`,3:`GND`,4:`DIN`}),F(`BME280`,`Bosch_LGA-8_2.5x2.5mm_P0.65mm_ClockwisePinNumbering`,`BME280`,`温度・湿度・気圧センサー`,`C92489`,!1,.95,{1:`GND`,2:`CSB`,3:`SDA`,4:`SCL`,5:`SDO`,6:`VDDIO`,7:`GND`,8:`VDD`}),F(`MAX98357`,`TQFN-16-1EP_3x3mm_P0.5mm_EP1.23x1.23mm`,`MAX98357A`,`I2S スピーカーアンプ 3W`,`C910544`,!1,.8,{1:`DIN`,2:`GAIN`,3:`GND`,4:`SD`,5:`NC`,6:`NC`,7:`VDD`,8:`VDD`,9:`OUT+`,10:`OUT-`,11:`GND`,12:`NC`,13:`NC`,14:`LRC`,15:`GND`,16:`BCLK`,17:`GND`}),F(`MICROSD`,`microSD_HC_Hirose_DM3AT-SF-PEJM5`,`microSD`,`microSDカードソケット`,`C114218`,!1,1.7,{1:`DAT2`,2:`CS`,3:`MOSI`,4:`VDD`,5:`SCK`,6:`GND`,7:`MISO`,8:`DAT1`,9:`検出`,10:`検出`,11:`シェル`}),F(`FLASH`,`SOIC-8_5.23x5.23mm_P1.27mm`,`W25Q128`,`フラッシュメモリ 16MB`,`C97521`,!0,2,{1:`CS`,2:`IO1`,3:`IO2`,4:`GND`,5:`IO0`,6:`CLK`,7:`IO3`,8:`VCC`}),F(`XTAL12`,`Crystal_SMD_3225-4Pin_3.2x2.5mm`,`12MHz`,`水晶振動子 12MHz`,`C9002`,!0,.8,{1:`X1`,2:`GND`,3:`X2`,4:`GND`}),F(`L3u3`,`L_Abracon_AOTA-B201610S`,`3.3uH`,`RP2350専用インダクタ（印のある側が1.1V）`,`C42411119`,!1,1,{1:`1.1V（印）`,2:`LX`});var I=/^ピンヘッダ_(\d+)x(\d+)$/,L=`GP0.GP1.GND.GP2.GP3.GP4.GP5.GND.GP6.GP7.GP8.GP9.GND.GP10.GP11.GP12.GP13.GND.GP14.GP15.GP16.GP17.GND.GP18.GP19.GP20.GP21.GND.GP22.RUN.GP26.GP27.GND.GP28.VREF.3V3.3V3_EN.GND.VSYS.VBUS`.split(`.`),ae=[`D0`,`D1`,`D2`,`D3`,`D4`,`D5`,`D6`,`D7`,`D8`,`D9`,`D10`,`3V3`,`GND`,`5V`],oe=e=>Object.fromEntries(e.map((e,t)=>[String(t+1),e])),se=e=>Object.fromEntries(Object.entries(e)),ce={1:`3V3`,2:`EN`,3:`IO4`,4:`IO5`,5:`IO6`,6:`IO7`,7:`IO8`,8:`IO9`,9:`GND`,10:`IO10`,11:`IO20`,12:`IO21`,13:`IO18`,14:`IO19`,15:`IO3`,16:`IO2`,17:`IO1`,18:`IO0`,19:`GND`},le={1:`GND`,2:`3V3`,3:`EN`,4:`IO4`,5:`IO5`,6:`IO6`,7:`IO7`,8:`IO15`,9:`IO16`,10:`IO17`,11:`IO18`,12:`IO8`,13:`IO19`,14:`IO20`,15:`IO3`,16:`IO46`,17:`IO9`,18:`IO10`,19:`IO11`,20:`IO12`,21:`IO13`,22:`IO14`,23:`IO21`,24:`IO47`,25:`IO48`,26:`IO45`,27:`IO0`,28:`IO35`,29:`IO36`,30:`IO37`,31:`IO38`,32:`IO39`,33:`IO40`,34:`IO41`,35:`IO42`,36:`RXD0`,37:`TXD0`,38:`IO2`,39:`IO1`,40:`GND`,41:`GND`},ue=`IOVDD.GP0.GP1.GP2.GP3.GP4.GP5.GP6.GP7.IOVDD.GP8.GP9.GP10.GP11.GP12.GP13.GP14.GP15.TESTEN.XIN.XOUT.IOVDD.DVDD.SWCLK.SWD.RUN.GP16.GP17.GP18.GP19.GP20.GP21.IOVDD.GP22.GP23.GP24.GP25.GP26.GP27.GP28.GP29.IOVDD.ADC_AVDD.VREG_IN.VREG_OUT.USB_DM.USB_DP.USB_VDD.IOVDD.DVDD.QSPI_SD3.QSPI_SCLK.QSPI_SD0.QSPI_SD2.QSPI_SD1.QSPI_SS.GND`.split(`.`),de=`IOVDD.GP0.GP1.GP2.GP3.DVDD.GP4.GP5.GP6.GP7.IOVDD.GP8.GP9.GP10.GP11.GP12.GP13.GP14.GP15.IOVDD.XIN.XOUT.DVDD.SWCLK.SWDIO.RUN.GP16.GP17.GP18.IOVDD.GP19.GP20.GP21.GP22.GP23.GP24.GP25.IOVDD.DVDD.GP26.GP27.GP28.GP29.ADC_AVDD.IOVDD.VREG_AVDD.VREG_PGND.VREG_LX.VREG_VIN.VREG_FB.USB_DM.USB_DP.USB_OTP_VDD.QSPI_IOVDD.QSPI_SD3.QSPI_SCLK.QSPI_SD0.QSPI_SD2.QSPI_SD1.QSPI_SS.GND`.split(`.`),fe=`PD3.PD4.GND.VCC.GND.VCC.PB6.PB7.PD5.PD6.PD7.PB0.PB1.PB2.PB3.PB4.PB5.AVCC.ADC6.AREF.GND.ADC7.PC0.PC1.PC2.PC3.PC4.PC5.RESET.PD0.PD1.PD2`.split(`.`),pe=[{id:`c3`,name:`ESP32-C3`,sub:`Wi-Fi・BLE。小さくて安い定番`,lcsc:`C2934560`,fp:`ESP32-C3-WROOM-02`,h:3.2,pins:se(ce),io:[`IO4`,`IO5`,`IO6`,`IO7`,`IO10`,`IO3`,`IO1`,`IO0`,`IO20`,`IO21`],i2c:[`IO4`,`IO5`],spi:[`IO6`,`IO7`,`IO10`],usb:[`IO19`,`IO18`],gnd:`9`,v33:`1`,edge:{side:`top`,out:`up`,off:13.1},note:`USB-Cをつなぐだけで書き込めます。IO2・IO8・IO9は起動に使うため、自動割り当てから外しています。`},{id:`s3`,name:`ESP32-S3`,sub:`Wi-Fi・BLE。ピンが多く高性能`,lcsc:`C2913202`,fp:`ESP32-S3-WROOM-1`,h:3.2,pins:se(le),io:[`IO4`,`IO5`,`IO6`,`IO7`,`IO15`,`IO16`,`IO17`,`IO18`,`IO8`,`IO9`,`IO10`,`IO11`,`IO12`,`IO13`,`IO14`,`IO21`,`IO47`,`IO48`,`IO38`,`IO39`,`IO40`,`IO41`,`IO42`,`IO2`,`IO1`],i2c:[`IO8`,`IO9`],spi:[`IO12`,`IO11`,`IO13`],usb:[`IO20`,`IO19`],gnd:`1`,v33:`2`,edge:{side:`top`,out:`up`,off:12.75},note:`N16R8（フラッシュ16MB・PSRAM 8MB）です。IO35〜37は内部のメモリが使うので割り当てません。`},{id:`rp2040`,name:`RP2040`,sub:`Picoと同じICを直接載せる`,lcsc:`C2040`,fp:`QFN-56-1EP_7x7mm_P0.4mm_EP3.2x3.2mm_ThermalVias`,h:.9,pins:oe(ue),io:`GP0.GP1.GP2.GP3.GP4.GP5.GP6.GP7.GP8.GP9.GP10.GP11.GP12.GP13.GP14.GP15.GP16.GP17.GP18.GP19.GP20.GP21.GP22.GP25.GP26.GP27.GP28.GP29`.split(`.`),i2c:[`GP4`,`GP5`],spi:[`GP18`,`GP19`,`GP16`],usb:[`USB_DP`,`USB_DM`],gnd:`57`,v33:`1`,note:`細かいICなので、JLCPCBの部品実装を使うのが前提です。フラッシュと水晶も一緒に入ります。`},{id:`rp2350`,name:`RP2350`,sub:`Pico 2と同じICを直接載せる`,lcsc:`C42411118`,fp:`QFN-60-1EP_7x7mm_P0.4mm_EP3.4x3.4mm_ThermalVias`,h:.9,pins:oe(de),io:`GP0.GP1.GP2.GP3.GP4.GP5.GP6.GP7.GP8.GP9.GP10.GP11.GP12.GP13.GP14.GP15.GP16.GP17.GP18.GP19.GP20.GP21.GP22.GP25.GP26.GP27.GP28.GP29`.split(`.`),i2c:[`GP4`,`GP5`],spi:[`GP18`,`GP19`,`GP16`],usb:[`USB_DP`,`USB_DM`],gnd:`61`,v33:`1`,note:`小型のRP2350A（GPIO 30本）です。JLCPCBの部品実装を使うのが前提です。内蔵電源のまわりは公式設計にならった並びで固定し、マイコンと一緒に動きます。初期のA2版は内蔵プルダウンが弱いので、入力を下げるときは8.2kΩ以下の抵抗を外に付けてください。`},{id:`avr`,name:`ATmega328P`,sub:`Arduino Unoと同じマイコン`,lcsc:`C14877`,fp:`TQFP-32_7x7mm_P0.8mm`,h:1.2,pins:oe(fe),io:[`PD2`,`PD3`,`PD4`,`PD5`,`PD6`,`PD7`,`PB0`,`PB1`,`PB2`,`PC0`,`PC1`,`PC2`,`PC3`,`PC4`,`PC5`,`PB3`,`PB4`,`PB5`],i2c:[`PC4`,`PC5`],spi:[`PB5`,`PB3`,`PB4`],gnd:`3`,v33:`4`,note:`3.3V・内蔵8MHzで動かす構成です。最初に6ピンのISP端子からブートローダーを書き込んでください。USBは給電だけです。`},{id:`pico`,name:`Raspberry Pi Pico / Pico 2`,sub:`ピンソケットに挿す`,lcsc:``,fp:`Picoソケット`,h:9,pins:oe(L),io:`GP0.GP1.GP2.GP3.GP4.GP5.GP6.GP7.GP8.GP9.GP10.GP11.GP12.GP13.GP14.GP15.GP16.GP17.GP18.GP19.GP20.GP21.GP22.GP26.GP27.GP28`.split(`.`),i2c:[`GP4`,`GP5`],spi:[`GP18`,`GP19`,`GP16`],module:!0,gnd:`3`,v33:`36`,edge:{side:`top`,out:`up`,off:25.5},note:`Pico、Pico W、Pico 2を挿せます。本体は自分ではんだ付けするかソケットに挿します。電源とUSBはPico側を使います。`},{id:`xiao`,name:`Seeed XIAO`,sub:`ピンソケットに挿す`,lcsc:``,fp:`XIAOソケット`,h:7,pins:oe(ae),io:[`D0`,`D1`,`D2`,`D3`,`D4`,`D5`,`D6`,`D7`,`D8`,`D9`,`D10`],i2c:[`D4`,`D5`],spi:[`D8`,`D10`,`D9`],module:!0,gnd:`13`,v33:`12`,edge:{side:`top`,out:`up`,off:10.5},note:`XIAOシリーズ（ESP32C3、RP2040など）を挿せます。電源とUSBはXIAO側を使います。`},{id:`none`,name:`マイコンなし`,sub:`変換基板や電源だけの基板に`,lcsc:``,fp:``,h:0,pins:{},io:[],i2c:[``,``],spi:[``,``,``],module:!0,gnd:``,v33:``,note:`部品を自由に置いて、パッドどうしをつないで作ります。`}],me=e=>pe.find(t=>t.id===e)??pe[pe.length-1],he={},ge=new Map;function _e(e,t={}){let n=Object.hasOwn(t,e),r=n?`u:`+e+`:`+t[e].length:e,i=ge.get(r);return i||(i=ve(e,n?t[e]:Object.hasOwn(he,e)?he[e]:void 0),ge.set(r,i)),i}function ve(e,t){if(t!==void 0){let n=j(t);return e.startsWith(`ESP32-`)&&(n.keepouts=n.keepouts.map(e=>e.map(([e,t])=>[Math.max(-12,Math.min(12,e)),Math.max(n.body.y0,t)])),n.court={x0:-10.1,y0:n.body.y0,x1:10.1,y1:Math.max(...n.pads.map(e=>e.at[1]))+1.4}),n}let n=I.exec(e);if(n){let t=+n[1],r=+n[2],i=[];for(let e=0;e<r;e++)for(let n=0;n<t;n++)i.push([String(e*t+n+1),(n-(t-1)/2)*2.54,(e-(r-1)/2)*2.54]);return M(e,i,{x0:-t*1.27,y0:-r*1.27,x1:t*1.27,y1:r*1.27})}let r=(t,n,r,i)=>{let a=[];for(let e=0;e<t;e++)a.push([String(e+1),-n/2,(e-(t-1)/2)*2.54]);for(let e=0;e<t;e++)a.push([String(t+e+1),n/2,((t-1)/2-e)*2.54]);return M(e,a,{x0:-r/2,y0:-i/2,x1:r/2,y1:i/2})};if(e===`Picoソケット`)return r(20,17.78,21,51);if(e===`XIAOソケット`)return r(7,15.24,17.8,21);let i=/^ねじ穴_M([\d.]+)$/.exec(e);if(i)return N(e,{2:2.2,"2.5":2.7,3:3.2}[i[1]]??+i[1]+.2);throw Error(`部品の形が見つかりません: `+e)}var ye=[[/^SOT-/,180],[/QFN-/,270],[/^TQFP-|^LQFP-/,270],[/^SOIC-|^SOP-|^TSSOP-|^MSOP-|^SSOP-/,270],[/^LED_WS2812B_PLCC4/,180],[/^Bosch_LGA-/,90],[/^USB_C_Receptacle_HRO/,180],[/^ESP32-/,270],[/^JST_PH_S/,180],[/^CP_Elec_|^C_Elec_|^CP_EIA/,180]],be=e=>ye.find(([t])=>t.test(e))?.[1]??0,R=(e,t,n,r,i)=>({k:e,part:`R`+t,ref:`R`,nets:{1:n,2:r},hint:i}),z=(e,t,n,r,i=`GND`)=>({k:e,part:`C`+t,ref:`C`,nets:{1:n,2:i},hint:r}),B=(e,t,n=`1`,r=1)=>({near:{key:e,pad:t,self:n,w:r}}),xe=(e,t=`個`)=>e.map(e=>[String(e),e+t]),V=[{type:`usb`,name:`USB-C 給電`,sub:`5Vを受けて3.3Vも作る`,multi:!1,power:!0,parts:(e,t,n)=>[{k:`J`,part:`USBC`,ref:`J`,nets:{A1:`GND`,A12:`GND`,B1:`GND`,B12:`GND`,A4:`5V`,A9:`5V`,B4:`5V`,B9:`5V`,A5:`CC1`,B5:`CC2`,A6:`USB_D+`,B6:`USB_D+`,A7:`USB_D-`,B7:`USB_D-`,S1:`GND`},hint:{edge:{side:`left`,out:`down`,off:3.65}}},R(`R1`,`5.1k`,`CC1`,`GND`,B(`J`,`A5`)),R(`R2`,`5.1k`,`CC2`,`GND`,B(`J`,`B5`)),...n.v5===`5V`?[{k:`U`,part:`AMS1117`,ref:`U`,nets:{1:`GND`,2:`3V3`,3:`5V`},hint:B(`J`,`B4`,`3`,.5)},z(`C1`,`10uF`,`5V`,B(`U`,`3`)),z(`C2`,`22uF`,`3V3`,B(`U`,`2`))]:[]]},{type:`battery`,name:`リチウム電池`,sub:`USB-Cで充電、抜くと電池で動く`,multi:!1,power:!0,parts:()=>[{k:`J`,part:`BATCON`,ref:`BT`,nets:{1:`BAT`,2:`GND`,MP:`GND`},hint:{edge:{side:`any`,out:`down`,off:4.4}}},{k:`U`,part:`MCP73831`,ref:`U`,nets:{1:`CHG`,2:`GND`,3:`BAT`,4:`5V`,5:`PROG`},hint:B(`J`,`1`,`3`,.5)},R(`R1`,`2k`,`PROG`,`GND`,B(`U`,`5`)),z(`C1`,`4.7uF`,`5V`,B(`U`,`4`)),z(`C2`,`4.7uF`,`BAT`,B(`U`,`3`)),{k:`D1`,part:`LEDred`,ref:`D`,value:`充電中`,nets:{1:`CHG`,2:`CHG_A`},hint:B(`U`,`1`)},R(`R2`,`1k`,`5V`,`CHG_A`,B(`D1`,`2`,`2`)),{k:`Q`,part:`AO3401A`,ref:`Q`,nets:{1:`5V`,2:`VSYS`,3:`BAT`},hint:B(`U`,`3`,`3`,.5)},R(`R3`,`100k`,`5V`,`GND`,B(`Q`,`1`)),{k:`D2`,part:`SS34`,ref:`D`,nets:{1:`VSYS`,2:`5V`},hint:B(`Q`,`2`)},{k:`U2`,part:`ME6211`,ref:`U`,nets:{1:`VSYS`,2:`GND`,3:`VSYS`,5:`3V3`},hint:B(`Q`,`2`,`1`,.5)},z(`C3`,`10uF`,`VSYS`,B(`U2`,`1`)),z(`C4`,`22uF`,`3V3`,B(`U2`,`5`))]},{type:`led`,name:`LED`,sub:`抵抗つき。ピンをHIGHで点灯`,multi:!0,opts:[{id:`color`,label:`色`,def:`red`,choices:[[`red`,`赤`],[`green`,`緑`],[`blue`,`青`],[`white`,`白`]]}],ports:()=>[{id:`io`,label:`LED`}],parts:(e,t,n)=>[R(`R`,`1k`,t(`io`),n.id+`_A`,B(`D`,`2`,`2`)),{k:`D`,part:`LED`+e.color,ref:`D`,nets:{1:`GND`,2:n.id+`_A`}}]},{type:`button`,name:`ボタン`,sub:`押すとGNDにつながる`,multi:!0,ports:()=>[{id:`io`,label:`ボタン`}],parts:(e,t)=>[{k:`S`,part:`BTN`,ref:`SW`,nets:{1:t(`io`),2:`GND`}}]},{type:`i2c`,name:`I2Cコネクタ`,sub:`センサーや画面をケーブルでつなぐ`,multi:!0,ports:()=>[{id:`sda`,label:`SDA`,bus:`SDA`},{id:`scl`,label:`SCL`,bus:`SCL`}],parts:(e,t,n)=>[{k:`J`,part:`QWIIC`,ref:`J`,nets:{1:`GND`,2:`3V3`,3:t(`sda`),4:t(`scl`),MP:`GND`},hint:{edge:{side:`any`,out:`down`,off:2.575}}},...Se(n,t(`sda`),t(`scl`),`J`,`3`,`4`)]},{type:`bme280`,name:`温湿度・気圧センサー`,sub:`BME280（I2C 0x76）`,multi:!1,ports:()=>[{id:`sda`,label:`SDA`,bus:`SDA`},{id:`scl`,label:`SCL`,bus:`SCL`}],parts:(e,t,n)=>[{k:`U`,part:`BME280`,ref:`U`,nets:{1:`GND`,2:`3V3`,3:t(`sda`),4:t(`scl`),5:`GND`,6:`3V3`,7:`GND`,8:`3V3`}},z(`C`,`100nF`,`3V3`,B(`U`,`8`)),...Se(n,t(`sda`),t(`scl`),`U`,`3`,`4`)]},{type:`oled`,name:`OLED画面`,sub:`0.96インチI2C・4ピン（GND VCC SCL SDA）`,multi:!1,ports:()=>[{id:`sda`,label:`SDA`,bus:`SDA`},{id:`scl`,label:`SCL`,bus:`SCL`}],parts:(e,t,n)=>[{k:`J`,fp:`ピンヘッダ_1x4`,value:`OLED`,desc:`OLED用ピンソケット 1x4`,ref:`J`,h:8.5,nets:{1:`GND`,2:`3V3`,3:t(`scl`),4:t(`sda`)},pins:{1:`GND`,2:`VCC`,3:`SCL`,4:`SDA`},hint:{edge:{side:`any`,out:`down`,off:0}}},...Se(n,t(`sda`),t(`scl`),`J`,`4`,`3`)]},{type:`ws2812`,name:`フルカラーLED`,sub:`WS2812B。1本の線で何個でも`,multi:!1,opts:[{id:`n`,label:`個数`,def:`1`,choices:xe([1,2,3,4,6,8])}],ports:()=>[{id:`din`,label:`フルカラーLED`}],parts:(e,t,n)=>Array.from({length:+e.n},(r,i)=>[{k:`D`+(i+1),part:`WS2812`,ref:`D`,nets:{1:n.v5,3:`GND`,4:i?n.id+`_`+i:t(`din`),...i<e.n-1?{2:n.id+`_`+(i+1)}:{}}},z(`C`+(i+1),`100nF`,n.v5,B(`D`+(i+1),`1`))]).flat()},{type:`speaker`,name:`スピーカーアンプ`,sub:`MAX98357A（I2S・モノラル3W）`,multi:!1,ports:()=>[{id:`bclk`,label:`BCLK`},{id:`lrc`,label:`LRC`},{id:`din`,label:`DIN`}],parts:(e,t,n)=>[{k:`U`,part:`MAX98357`,ref:`U`,nets:{1:t(`din`),3:`GND`,4:`3V3`,7:n.v5,8:n.v5,9:n.id+`_P`,10:n.id+`_N`,11:`GND`,14:t(`lrc`),15:`GND`,16:t(`bclk`),17:`GND`}},z(`C1`,`10uF`,n.v5,B(`U`,`7`)),z(`C2`,`100nF`,n.v5,B(`U`,`8`)),{k:`J`,fp:`ピンヘッダ_1x2`,value:`スピーカー`,desc:`ピンヘッダ 1x2 2.54mm`,ref:`J`,h:8.5,nets:{1:n.id+`_P`,2:n.id+`_N`},pins:{1:`+`,2:`-`},hint:B(`U`,`9`,`1`,.5)}]},{type:`microsd`,name:`microSDカード`,sub:`SPI接続`,multi:!1,ports:()=>[{id:`cs`,label:`CS`},{id:`sck`,label:`SCK`,bus:`SCK`},{id:`mosi`,label:`MOSI`,bus:`MOSI`},{id:`miso`,label:`MISO`,bus:`MISO`}],parts:(e,t)=>[{k:`J`,part:`MICROSD`,ref:`J`,nets:{2:t(`cs`),3:t(`mosi`),4:`3V3`,5:t(`sck`),6:`GND`,7:t(`miso`),11:`GND`},hint:{edge:{side:`any`,out:`down`,off:8.3}}},R(`R`,`10k`,`3V3`,t(`cs`),B(`J`,`2`,`2`)),z(`C`,`10uF`,`3V3`,B(`J`,`4`))]},{type:`mosfet`,name:`モーター・LEDテープ出力`,sub:`MOSFETで5V負荷をON/OFF`,multi:!0,ports:()=>[{id:`io`,label:`出力ON/OFF`}],parts:(e,t,n)=>[{k:`Q`,part:`AO3400A`,ref:`Q`,nets:{1:n.id+`_G`,2:`GND`,3:n.id+`_OUT`}},R(`R1`,`100`,t(`io`),n.id+`_G`,B(`Q`,`1`,`2`)),R(`R2`,`10k`,n.id+`_G`,`GND`,B(`Q`,`1`)),{k:`D`,part:`SS34`,ref:`D`,nets:{1:n.v5,2:n.id+`_OUT`},hint:B(`Q`,`3`,`2`)},{k:`J`,fp:`ピンヘッダ_1x2`,value:`出力`,desc:`ピンヘッダ 1x2 2.54mm`,ref:`J`,h:8.5,nets:{1:n.v5,2:n.id+`_OUT`},pins:{1:`+`,2:`-`},hint:{edge:{side:`any`,out:`down`,off:1.77}}}]},{type:`header`,name:`ピンヘッダ`,sub:`電源と空きピンを外に出す`,multi:!0,opts:[{id:`n`,label:`ピン数`,def:`8`,choices:xe([4,6,8,10,12,14,16,20],`ピン`)}],ports:e=>Array.from({length:e.n-2},(e,t)=>({id:`p`+(t+3),label:t+3+`番ピン`,free:!0})),parts:(e,t)=>{let n={1:`GND`,2:`3V3`};for(let r=3;r<=+e.n;r++)n[r]=t(`p`+r);return[{k:`J`,fp:`ピンヘッダ_1x`+e.n,value:`ピンヘッダ`,desc:`ピンヘッダ 1x${e.n} 2.54mm`,ref:`J`,h:8.5,nets:n,hint:{edge:{side:`any`,out:`down`,off:0}}}]}},{type:`holes`,name:`ねじ穴`,sub:`四隅に開ける`,multi:!1,opts:[{id:`m`,label:`ねじ`,def:`3`,choices:[[`2`,`M2`],[`2.5`,`M2.5`],[`3`,`M3`]]}],parts:e=>[0,1,2,3].map(t=>({k:`H`+(t+1),fp:`ねじ穴_M`+e.m,value:`M`+e.m,desc:`取り付け穴`,ref:`H`,nets:{},hint:{corner:t}}))}];function Se(e,t,n,r,i,a){return!t||!n||!e.first(`pull:`+t)?[]:[R(`Ra`,`4.7k`,`3V3`,t,B(r,i,`2`,.5)),R(`Rb`,`4.7k`,`3V3`,n,B(r,a,`2`,.5))]}var H=e=>V.find(t=>t.type===e),U=(e,t)=>[{k:`U2`,part:`FLASH`,ref:`U`,nets:{1:`QSPI_CS`,2:`QSPI_1`,3:`QSPI_2`,4:`GND`,5:`QSPI_0`,6:`QSPI_CLK`,7:`QSPI_3`,8:`3V3`},hint:B(`U`,e.flash,`6`,1.2)},z(`C`+t,`100nF`,`3V3`,B(`U2`,`8`)),{k:`Y`,part:`XTAL12`,ref:`Y`,nets:{1:`XIN`,2:`GND`,3:`XO2`,4:`GND`},hint:B(`U`,e.xin,`1`,1.5)},R(`R3`,`1k`,`XOUT`,`XO2`,B(`U`,e.xout)),z(`C`+(t+1),`33pF`,`XIN`,B(`Y`,`1`)),z(`C`+(t+2),`33pF`,`XO2`,B(`Y`,`3`)),R(`R4`,`1k`,`QSPI_CS`,`BOOT`,B(`U2`,`1`)),R(`R5`,`10k`,`3V3`,`QSPI_CS`,B(`U2`,`1`,`2`)),Ce(`S`,`BOOT`,`BOOT`,B(`R4`,`2`,`1`,.4)),R(`R6`,`10k`,`3V3`,`RUN`,B(`U`,e.run,`2`)),Ce(`S2`,`RUN`,`RESET`,B(`R6`,`2`,`1`,.4)),{k:`J`,fp:`ピンヘッダ_1x3`,value:`デバッグ`,desc:`ピンヘッダ 1x3（SWCLK GND SWDIO）`,ref:`J`,h:8.5,nets:{1:`SWCLK`,2:`GND`,3:`SWDIO`},pins:{1:`SWCLK`,2:`GND`,3:`SWDIO`}}],Ce=(e,t,n,r)=>({k:e,part:`BTN`,value:n,ref:`SW`,nets:{1:t,2:`GND`},hint:r});function we(e,t){if(!e.fp)return[];let n={GND:`GND`,"3V3":`3V3`,IOVDD:`3V3`,VCC:`3V3`,AVCC:`3V3`,AREF:`AREF`,EN:`EN`,RESET:`RESET`,RUN:`RUN`,TESTEN:`GND`,DVDD:`1V1`,VREG_OUT:`1V1`,VREG_IN:`3V3`,ADC_AVDD:`3V3`,USB_VDD:`3V3`,VREG_AVDD:`AVDD`,VREG_PGND:`GND`,VREG_LX:`LX`,VREG_VIN:`3V3`,VREG_FB:`1V1`,USB_OTP_VDD:`3V3`,QSPI_IOVDD:`3V3`,"5V":`5V`,VBUS:`5V`},r={};for(let[i,a]of Object.entries(e.pins)){let e=n[a]??t(a);e&&(r[i]=e)}let i={k:`U`,fp:e.fp,value:e.name.split(` /`)[0],desc:e.name,lcsc:e.lcsc,ref:`U`,nets:r,pins:e.pins,h:e.h,hint:e.edge?{edge:e.edge}:{}},a=Ce;if(e.id===`c3`)return Object.assign(r,{7:`BOOT2`,8:`BOOT`,16:`BOOT3`}),[i,z(`C1`,`22uF`,`3V3`,B(`U`,`1`)),z(`C2`,`100nF`,`3V3`,B(`U`,`1`,`1`,1.5)),R(`R1`,`10k`,`3V3`,`EN`,B(`U`,`2`,`2`)),z(`C3`,`1uF`,`EN`,B(`U`,`2`)),R(`R2`,`10k`,`3V3`,`BOOT2`,B(`U`,`7`,`2`)),R(`R3`,`10k`,`3V3`,`BOOT3`,B(`U`,`16`,`2`)),R(`R4`,`10k`,`3V3`,`BOOT`,B(`U`,`8`,`2`)),a(`S1`,`EN`,`RESET`,B(`U`,`2`,`1`,.3)),a(`S2`,`BOOT`,`BOOT`,B(`U`,`8`,`1`,.3))];if(e.id===`s3`)return r[27]=`BOOT`,[i,z(`C1`,`22uF`,`3V3`,B(`U`,`2`)),z(`C2`,`100nF`,`3V3`,B(`U`,`2`,`1`,1.5)),R(`R1`,`10k`,`3V3`,`EN`,B(`U`,`3`,`2`)),z(`C3`,`1uF`,`EN`,B(`U`,`3`)),a(`S1`,`EN`,`RESET`,B(`U`,`3`,`1`,.3)),a(`S2`,`BOOT`,`BOOT`,B(`U`,`27`,`1`,.3))];if(e.id===`rp2350`){Object.assign(r,{21:`XIN`,22:`XOUT`,24:`SWCLK`,25:`SWDIO`,51:`USB_M`,52:`USB_P`,55:`QSPI_3`,56:`QSPI_CLK`,57:`QSPI_0`,58:`QSPI_2`,59:`QSPI_1`,60:`QSPI_CS`});let e=(e,t,n)=>({rigid:{key:`U`,x:e,y:t,rot:n}});return[i,z(`C1`,`4.7uF`,`3V3`,e(2,-4.6,0)),z(`C2`,`4.7uF`,`1V1`,e(2,-5.75,0)),{k:`L1`,part:`L3u3`,ref:`L`,nets:{1:`1V1`,2:`LX`},hint:e(2,-7.2,0)},z(`C3`,`4.7uF`,`AVDD`,e(4.2,-5.05,90)),R(`R7`,`33`,`AVDD`,`3V3`,e(5.75,-5.05,90)),...[`1`,`11`,`20`,`30`,`38`,`45`,`53`].map((e,t)=>z(`C`+(t+4),`100nF`,`3V3`,B(`U`,e,`1`,1.5))),...[`6`,`23`,`39`].map((e,t)=>z(`C`+(t+11),`100nF`,`1V1`,B(`U`,e,`1`,1.5))),R(`R1`,`27`,`USB_P`,`USB_D+`,B(`U`,`52`)),R(`R2`,`27`,`USB_M`,`USB_D-`,B(`U`,`51`)),...U({flash:`57`,xin:`21`,xout:`22`,run:`26`},14)]}if(e.id===`rp2040`)return Object.assign(r,{20:`XIN`,21:`XOUT`,24:`SWCLK`,25:`SWDIO`,46:`USB_M`,47:`USB_P`,51:`QSPI_3`,52:`QSPI_CLK`,53:`QSPI_0`,54:`QSPI_2`,55:`QSPI_1`,56:`QSPI_CS`}),[i,...[`1`,`10`,`22`,`33`,`42`,`49`].map((e,t)=>z(`C`+(t+1),`100nF`,`3V3`,B(`U`,e,`1`,1.5))),z(`C7`,`1uF`,`3V3`,B(`U`,`44`,`1`,1.5)),z(`C8`,`1uF`,`1V1`,B(`U`,`45`,`1`,1.5)),z(`C9`,`100nF`,`1V1`,B(`U`,`23`,`1`,1.5)),z(`C10`,`100nF`,`1V1`,B(`U`,`50`,`1`,1.5)),R(`R1`,`27`,`USB_P`,`USB_D+`,B(`U`,`47`)),R(`R2`,`27`,`USB_M`,`USB_D-`,B(`U`,`46`)),...U({flash:`53`,xin:`20`,xout:`21`,run:`26`},11)];if(e.id===`avr`){Object.assign(r,{30:`RX`,31:`TX`});let e=e=>t(e)||e;return Object.assign(r,{15:e(`PB3`),16:e(`PB4`),17:e(`PB5`)}),[i,z(`C1`,`100nF`,`3V3`,B(`U`,`4`)),z(`C2`,`100nF`,`3V3`,B(`U`,`6`)),z(`C3`,`100nF`,`3V3`,B(`U`,`18`)),z(`C4`,`100nF`,`AREF`,B(`U`,`20`)),R(`R1`,`10k`,`3V3`,`RESET`,B(`U`,`29`,`2`)),a(`S1`,`RESET`,`RESET`,B(`U`,`29`,`1`,.3)),z(`C5`,`100nF`,`DTR`,B(`J2`,`6`),`RESET`),{k:`J1`,fp:`ピンヘッダ_2x3`,value:`ISP`,desc:`ピンヘッダ 2x3（ISP書き込み）`,ref:`J`,h:8.5,nets:{1:e(`PB4`),2:`3V3`,3:e(`PB5`),4:e(`PB3`),5:`RESET`,6:`GND`},pins:{1:`MISO`,2:`VCC`,3:`SCK`,4:`MOSI`,5:`RST`,6:`GND`}},{k:`J2`,fp:`ピンヘッダ_1x6`,value:`シリアル`,desc:`ピンヘッダ 1x6（USBシリアル変換用）`,ref:`J`,h:8.5,nets:{1:`GND`,2:`GND`,4:`RX`,5:`TX`,6:`DTR`},pins:{1:`GND`,2:`CTS`,3:`空き`,4:`RX←TXO`,5:`TX→RXI`,6:`DTR`},hint:{edge:{side:`any`,out:`down`,off:0}}}]}return[i]}var Te={gap:.15,track:.2,power:.5,viaD:.6,viaDrill:.3,edge:.3};function Ee(){return{format:`pcb-tool`,version:1,name:`新しい基板`,board:{w:50,h:40,r:2,auto:!0},mcu:`c3`,blocks:[{id:`usb`,type:`usb`,opt:{}},{id:`holes`,type:`holes`,opt:{m:`3`}}],pinMap:{},links:[],cuts:[],parts:[],tracks:[],vias:[],labels:[],rules:{...Te},pour:!0,userFps:{}}}function et(e,t){let n=H(t),r=t;if(n.multi){let n=1;for(;e.blocks.some(e=>e.id===t+n);)n++;r=t+n}return e.blocks.some(e=>e.id===r)||(t===`battery`&&!e.blocks.some(e=>e.type===`usb`)&&e.blocks.unshift({id:`usb`,type:`usb`,opt:{}}),e.blocks.push({id:r,type:t,opt:Object.fromEntries((n.opts??[]).map(e=>[e.id,e.def]))})),r}function tt(e,t){e.blocks=e.blocks.filter(e=>e.id!==t&&(t!==`usb`||e.type!==`battery`));for(let n of Object.keys(e.pinMap))n.startsWith(t+`/`)&&delete e.pinMap[n]}function nt(e){let t=me(e.mcu),n=[],r=new Set,i=e.blocks.flatMap(e=>(H(e.type).ports?.(e.opt)??[]).map(t=>({key:e.id+`/`+t.id,block:e.id,port:t}))),a={SDA:t.i2c[0],SCL:t.i2c[1],SCK:t.spi[0],MOSI:t.spi[1],MISO:t.spi[2]},o=new Set(i.filter(e=>e.port.bus).map(e=>e.port.bus));for(let t of i)t.port.bus&&e.pinMap[t.key]&&(a[t.port.bus]=e.pinMap[t.key]);for(let e of o)a[e]&&a[e]!==`-`&&r.add(a[e]);for(let t of i){let n=e.pinMap[t.key];n&&n!==`-`&&r.add(n)}for(let n of e.links)for(let e of n)e.startsWith(`mcu/U.`)&&r.add(t.pins[e.slice(6)]);let s=()=>{let e=t.io.find(e=>!r.has(e));return e&&r.add(e),e??``},c=t=>{let r=e.pinMap[t.key];if(t.port.bus)return n.push({...t,pin:a[t.port.bus]===`-`?``:a[t.port.bus],auto:!i.some(n=>n.port.bus===t.port.bus&&e.pinMap[n.key])});n.push({...t,pin:r===`-`?``:r||s(),auto:!r})};return i.filter(e=>!e.port.free).forEach(c),i.filter(e=>e.port.free).forEach(c),i.map(e=>n.find(t=>t.key===e.key))}function rt(e){let t=me(e.mcu),n=nt(e),r=new Map(e.parts.map(e=>[e.key,e])),i=new Map,a=new Map;for(let e of n){if(!e.pin){a.set(e.key,e.port.free?``:e.block+`_`+e.port.id);continue}let t=i.get(e.pin);t||(t=e.port.bus??(e.port.free?e.pin:(e.block+(e.port.id===`io`?``:`_`+e.port.id)).toUpperCase()),i.set(e.pin,t)),a.set(e.key,t)}let o=e.blocks.some(e=>e.type===`battery`)?`VSYS`:`5V`,s=new Set,c=e=>({v5:o,id:e.toUpperCase(),first:e=>!s.has(e)&&!!s.add(e)}),l=t.usb&&e.blocks.some(e=>e.type===`usb`)&&!t.id.startsWith(`rp2`)?{[t.usb[0]]:`USB_D+`,[t.usb[1]]:`USB_D-`}:{},u=we(t,e=>i.get(e)??l[e]??``).map(e=>[`mcu`,e]);for(let t of e.blocks)for(let e of H(t.type).parts(t.opt,e=>a.get(t.id+`/`+e)??``,c(t.id)))u.push([t.id,e]);let d=t.module&&t.id!==`none`?u.filter(([e,t])=>!(e===`usb`&&[`U`,`C1`,`C2`].includes(t.k))):u,f={},p=[];for(let[e,t]of d){let n=t.part?P[t.part]:void 0,i=e+`/`+t.k,a=r.get(i),o=t.fp??n.fp,s=t.lcsc??n?.lcsc??``;f[t.ref]=(f[t.ref]??0)+1;let c=t.hint?structuredClone(t.hint):{};c.near&&(c.near.key=e+`/`+c.near.key),c.rigid&&(c.rigid.key=e+`/`+c.rigid.key);let l=a&&a.fp===o;p.push({key:i,ref:t.ref+f[t.ref],fp:o,value:t.value??n?.value??``,desc:t.desc??n?.desc??``,lcsc:l&&a.value===(t.value??n?.value??``)?a.lcsc:s,mount:l?a.mount:!!s,x:l?a.x:NaN,y:l?a.y:NaN,rot:l?a.rot:0,rotFix:l?a.rotFix:be(o),lock:l?a.lock:void 0,nets:Object.fromEntries(Object.entries(t.nets).filter(([,e])=>e)),pins:t.pins??n?.pins??{},hint:c,h:t.h??n?.h??1})}for(let t of e.parts)t.key.startsWith(`free/`)&&(f[it(t.ref)]=(f[it(t.ref)]??0)+1,p.push({...t,ref:it(t.ref)+f[it(t.ref)],nets:{}}));e.parts=p,ot(e)}var it=e=>e.replace(/\d+$/,``)||`U`,at=[`GND`,`3V3`,`5V`,`VSYS`,`BAT`];function ot(e){let t=t=>{let n=t.lastIndexOf(`.`),r=e.parts.find(e=>e.key===t.slice(0,n));return r&&_e(r.fp,e.userFps).pads.some(e=>e.num===t.slice(n+1))?{q:r,n:t.slice(n+1)}:null};for(let n of e.cuts){let e=t(n);e&&delete e.q.nets[e.n]}let n=1;e.links=e.links.filter(([e,n])=>t(e)&&t(n));for(let[r,i]of e.links){let a=t(r),o=t(i),s=a.q.nets[a.n],c=o.q.nets[o.n];if(s&&c&&s!==c){let t=at.includes(c)&&!at.includes(s)?c:s,n=t===s?c:s;for(let r of e.parts)for(let e in r.nets)r.nets[e]===n&&(r.nets[e]=t)}else{let t=s||c;if(!(t||=[a.q.pins[a.n],o.q.pins[o.n]].find(t=>t&&/^(SDA|SCL|SCK|MOSI|MISO)$/.test(t)&&!e.parts.some(e=>Object.values(e.nets).includes(t)))??``)){let r=new Set(e.parts.flatMap(e=>Object.values(e.nets)));for(;r.has(`線`+n);)n++;t=`線`+n}a.q.nets[a.n]=t,o.q.nets[o.n]=t}}}function st(e,t,n,r,i){let a=1;for(;e.parts.some(e=>e.key===`free/`+a);)a++;let o=P[t],s=i?.ref??(t.startsWith(`R`)?`R`:/^C\d/.test(t)?`C`:t.startsWith(`LED`)?`D`:`U`),c=i?.fp??o.fp,l={key:`free/`+a,ref:s+`1`,fp:c,value:o?.value??``,desc:o?.desc??``,lcsc:o?.lcsc??``,mount:!!(i?.lcsc??o?.lcsc),rot:0,rotFix:be(c),nets:{},pins:o?.pins??{},hint:{},h:o?.h??2,...i,x:n,y:r};return e.parts.push(l),rt(e),e.parts.find(e=>e.key===l.key)}function ct(e,t){e.links=e.links.filter(e=>e[0]!==t&&e[1]!==t),e.cuts.includes(t)||e.cuts.push(t),rt(e)}function lt(e){let t=JSON.parse(e);if(t?.format!==`pcb-tool`)throw Error(`このアプリの基板ファイルではありません`);let n={...Ee(),...t};n.rules={...Te,...t.rules};for(let e of n.parts)e.x??=NaN,e.y??=NaN;return n.blocks=n.blocks.filter(e=>V.some(t=>t.type===e.type)),n}function ut(e,t){return _e(t.fp,e.userFps).pads.map(e=>{let n=e.copper.map(e=>d(e,t.x,t.y,t.rot)),r=e.drill&&d(e.drill,t.x,t.y,t.rot),i=[...n,...r?[r]:[]];return{part:t,pad:e,num:e.num,net:t.nets[e.num]??``,at:l(e.at,t.x,t.y,t.rot),copper:n,drill:r,front:e.front,back:e.back,box:p(i.map(e=>f(e)))}})}var dt=e=>e.parts.filter(e=>!isNaN(e.x)).flatMap(t=>ut(e,t)),ft=(e,t)=>f(d({p:[[e.x0,e.y0],[e.x1,e.y0],[e.x1,e.y1],[e.x0,e.y1]],r:0},t.x,t.y,t.rot)),pt=(e,t)=>ft(_e(t.fp,e.userFps).court,t),mt=e=>e.parts.filter(e=>!isNaN(e.x)).flatMap(t=>_e(t.fp,e.userFps).keepouts.map(e=>e.map(e=>l(e,t.x,t.y,t.rot))));function ht(e){let{w:t,h:n}=e.board,r=Math.min(e.board.r,t/2,n/2);if(r<.01)return[[0,0],[t,0],[t,n],[0,n]];let i=[];for(let[e,a,o]of[[t-r,r,-90],[t-r,n-r,0],[r,n-r,90],[r,r,180]])for(let t=0;t<=12;t++){let n=(o+90*t/12)*Math.PI/180;i.push([e+r*Math.cos(n),a+r*Math.sin(n)])}return i}var gt=e=>/^(5V|3V3|VSYS|BAT|1V1)$/.test(e)||/_OUT$/.test(e),_t=e=>{let t=new Map;for(let n of e.parts)for(let r of _e(n.fp,e.userFps).pads){let e=r.num&&n.nets[r.num];e&&t.set(e,(t.get(e)??0)+1)}return t};function vt(e,t){for(let n of e.parts){let e=n.hint.rigid;e&&e.key===t.key&&!n.lock&&([n.x,n.y]=l([e.x,e.y],t.x,t.y,t.rot),n.rot=(t.rot+e.rot)%360)}}var yt=e=>e.hint.rigid&&!e.lock?e.hint.rigid.key:e.key;function bt(e,t=!1){e.tracks=t?e.tracks.filter(e=>e.manual):[],e.vias=t?e.vias.filter(e=>e.manual):[]}function xt(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var St=c(o(((e,t)=>{var n;(function(){var e={};e.version=`6.4.2.2`,e.use_lines=!0,e.use_xyz=!1;var r=!1;t!==void 0&&t.exports?(t.exports=e,r=!0):(typeof n==`function`&&n.amd&&n(e),typeof document<`u`?window.ClipperLib=e:self.ClipperLib=e);var i;if(r){var a=`chrome`;i=`Netscape`}else{var a=navigator.userAgent.toString().toLowerCase();i=navigator.appName}var o={};o.chrome=+(a.indexOf(`chrome`)!=-1&&a.indexOf(`chromium`)==-1),o.chromium=a.indexOf(`chromium`)==-1?0:1,o.safari=+(a.indexOf(`safari`)!=-1&&a.indexOf(`chrome`)==-1&&a.indexOf(`chromium`)==-1),o.firefox=a.indexOf(`firefox`)==-1?0:1,o.firefox17=a.indexOf(`firefox/17`)==-1?0:1,o.firefox15=a.indexOf(`firefox/15`)==-1?0:1,o.firefox3=a.indexOf(`firefox/3`)==-1?0:1,o.opera=a.indexOf(`opera`)==-1?0:1,o.msie10=a.indexOf(`msie 10`)==-1?0:1,o.msie9=a.indexOf(`msie 9`)==-1?0:1,o.msie8=a.indexOf(`msie 8`)==-1?0:1,o.msie7=a.indexOf(`msie 7`)==-1?0:1,o.msie=a.indexOf(`msie `)==-1?0:1,e.biginteger_used=null;var s;function c(t,n,r){e.biginteger_used=1,t!=null&&(typeof t==`number`&&n===void 0?this.fromInt(t):typeof t==`number`?this.fromNumber(t,n,r):n==null&&typeof t!=`string`?this.fromString(t,256):this.fromString(t,n))}function l(){return new c(null,void 0,void 0)}i==`Microsoft Internet Explorer`?(c.prototype.am=function(e,t,n,r,i,a){for(var o=t&32767,s=t>>15;--a>=0;){var c=this[e]&32767,l=this[e++]>>15,u=s*c+l*o;c=o*c+((u&32767)<<15)+n[r]+(i&0x3fffffff),i=(c>>>30)+(u>>>15)+s*l+(i>>>30),n[r++]=c&0x3fffffff}return i},s=30):i==`Netscape`?(c.prototype.am=function(e,t,n,r,i,a){for(var o=t&16383,s=t>>14;--a>=0;){var c=this[e]&16383,l=this[e++]>>14,u=s*c+l*o;c=o*c+((u&16383)<<14)+n[r]+i,i=(c>>28)+(u>>14)+s*l,n[r++]=c&0xfffffff}return i},s=28):(c.prototype.am=function(e,t,n,r,i,a){for(;--a>=0;){var o=t*this[e++]+n[r]+i;i=Math.floor(o/67108864),n[r++]=o&67108863}return i},s=26),c.prototype.DB=s,c.prototype.DM=(1<<s)-1,c.prototype.DV=1<<s,c.prototype.FV=2**52,c.prototype.F1=52-s,c.prototype.F2=2*s-52;for(var u=`0123456789abcdefghijklmnopqrstuvwxyz`,d=[],f=48,p=0;p<=9;++p)d[f++]=p;for(f=97,p=10;p<36;++p)d[f++]=p;for(f=65,p=10;p<36;++p)d[f++]=p;function m(e){return u.charAt(e)}function h(e,t){return d[e.charCodeAt(t)]??-1}function g(e){var t=l();return t.fromInt(e),t}function _(e){var t=1,n;return(n=e>>>16)!=0&&(e=n,t+=16),(n=e>>8)!=0&&(e=n,t+=8),(n=e>>4)!=0&&(e=n,t+=4),(n=e>>2)!=0&&(e=n,t+=2),(n=e>>1)!=0&&(e=n,t+=1),t}function v(e){this.m=e}v.prototype.convert=function(e){return e.s<0||e.compareTo(this.m)>=0?e.mod(this.m):e},v.prototype.revert=function(e){return e},v.prototype.reduce=function(e){e.divRemTo(this.m,null,e)},v.prototype.mulTo=function(e,t,n){e.multiplyTo(t,n),this.reduce(n)},v.prototype.sqrTo=function(e,t){e.squareTo(t),this.reduce(t)};function y(e){this.m=e,this.mp=e.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<e.DB-15)-1,this.mt2=2*e.t}y.prototype.convert=function(e){var t=l();return e.abs().dlShiftTo(this.m.t,t),t.divRemTo(this.m,null,t),e.s<0&&t.compareTo(c.ZERO)>0&&this.m.subTo(t,t),t},y.prototype.revert=function(e){var t=l();return e.copyTo(t),this.reduce(t),t},y.prototype.reduce=function(e){for(;e.t<=this.mt2;)e[e.t++]=0;for(var t=0;t<this.m.t;++t){var n=e[t]&32767,r=n*this.mpl+((n*this.mph+(e[t]>>15)*this.mpl&this.um)<<15)&e.DM;for(n=t+this.m.t,e[n]+=this.m.am(0,r,e,t,0,this.m.t);e[n]>=e.DV;)e[n]-=e.DV,e[++n]++}e.clamp(),e.drShiftTo(this.m.t,e),e.compareTo(this.m)>=0&&e.subTo(this.m,e)},y.prototype.mulTo=function(e,t,n){e.multiplyTo(t,n),this.reduce(n)},y.prototype.sqrTo=function(e,t){e.squareTo(t),this.reduce(t)},c.prototype.copyTo=function(e){for(var t=this.t-1;t>=0;--t)e[t]=this[t];e.t=this.t,e.s=this.s},c.prototype.fromInt=function(e){this.t=1,this.s=e<0?-1:0,e>0?this[0]=e:e<-1?this[0]=e+this.DV:this.t=0},c.prototype.fromString=function(e,t){var n;if(t==16)n=4;else if(t==8)n=3;else if(t==256)n=8;else if(t==2)n=1;else if(t==32)n=5;else if(t==4)n=2;else{this.fromRadix(e,t);return}this.t=0,this.s=0;for(var r=e.length,i=!1,a=0;--r>=0;){var o=n==8?e[r]&255:h(e,r);o<0?e.charAt(r)==`-`&&(i=!0):(i=!1,a==0?this[this.t++]=o:a+n>this.DB?(this[this.t-1]|=(o&(1<<this.DB-a)-1)<<a,this[this.t++]=o>>this.DB-a):this[this.t-1]|=o<<a,(a+=n)>=this.DB&&(a-=this.DB))}n==8&&e[0]&128&&(this.s=-1,a>0&&(this[this.t-1]|=(1<<this.DB-a)-1<<a)),this.clamp(),i&&c.ZERO.subTo(this,this)},c.prototype.clamp=function(){for(var e=this.s&this.DM;this.t>0&&this[this.t-1]==e;)--this.t},c.prototype.dlShiftTo=function(e,t){for(var n=this.t-1;n>=0;--n)t[n+e]=this[n];for(n=e-1;n>=0;--n)t[n]=0;t.t=this.t+e,t.s=this.s},c.prototype.drShiftTo=function(e,t){for(var n=e;n<this.t;++n)t[n-e]=this[n];t.t=Math.max(this.t-e,0),t.s=this.s},c.prototype.lShiftTo=function(e,t){for(var n=e%this.DB,r=this.DB-n,i=(1<<r)-1,a=Math.floor(e/this.DB),o=this.s<<n&this.DM,s=this.t-1;s>=0;--s)t[s+a+1]=this[s]>>r|o,o=(this[s]&i)<<n;for(s=a-1;s>=0;--s)t[s]=0;t[a]=o,t.t=this.t+a+1,t.s=this.s,t.clamp()},c.prototype.rShiftTo=function(e,t){t.s=this.s;var n=Math.floor(e/this.DB);if(n>=this.t)t.t=0;else{var r=e%this.DB,i=this.DB-r,a=(1<<r)-1;t[0]=this[n]>>r;for(var o=n+1;o<this.t;++o)t[o-n-1]|=(this[o]&a)<<i,t[o-n]=this[o]>>r;r>0&&(t[this.t-n-1]|=(this.s&a)<<i),t.t=this.t-n,t.clamp()}},c.prototype.subTo=function(e,t){for(var n=0,r=0,i=Math.min(e.t,this.t);n<i;)r+=this[n]-e[n],t[n++]=r&this.DM,r>>=this.DB;if(e.t<this.t){for(r-=e.s;n<this.t;)r+=this[n],t[n++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;n<e.t;)r-=e[n],t[n++]=r&this.DM,r>>=this.DB;r-=e.s}t.s=r<0?-1:0,r<-1?t[n++]=this.DV+r:r>0&&(t[n++]=r),t.t=n,t.clamp()},c.prototype.multiplyTo=function(e,t){var n=this.abs(),r=e.abs(),i=n.t;for(t.t=i+r.t;--i>=0;)t[i]=0;for(i=0;i<r.t;++i)t[i+n.t]=n.am(0,r[i],t,i,0,n.t);t.s=0,t.clamp(),this.s!=e.s&&c.ZERO.subTo(t,t)},c.prototype.squareTo=function(e){for(var t=this.abs(),n=e.t=2*t.t;--n>=0;)e[n]=0;for(n=0;n<t.t-1;++n){var r=t.am(n,t[n],e,2*n,0,1);(e[n+t.t]+=t.am(n+1,2*t[n],e,2*n+1,r,t.t-n-1))>=t.DV&&(e[n+t.t]-=t.DV,e[n+t.t+1]=1)}e.t>0&&(e[e.t-1]+=t.am(n,t[n],e,2*n,0,1)),e.s=0,e.clamp()},c.prototype.divRemTo=function(e,t,n){var r=e.abs();if(!(r.t<=0)){var i=this.abs();if(i.t<r.t)t?.fromInt(0),n!=null&&this.copyTo(n);else{n??=l();var a=l(),o=this.s,s=e.s,u=this.DB-_(r[r.t-1]);u>0?(r.lShiftTo(u,a),i.lShiftTo(u,n)):(r.copyTo(a),i.copyTo(n));var d=a.t,f=a[d-1];if(f!=0){var p=f*(1<<this.F1)+(d>1?a[d-2]>>this.F2:0),m=this.FV/p,h=(1<<this.F1)/p,g=1<<this.F2,v=n.t,y=v-d,b=t??l();for(a.dlShiftTo(y,b),n.compareTo(b)>=0&&(n[n.t++]=1,n.subTo(b,n)),c.ONE.dlShiftTo(d,b),b.subTo(a,a);a.t<d;)a[a.t++]=0;for(;--y>=0;){var x=n[--v]==f?this.DM:Math.floor(n[v]*m+(n[v-1]+g)*h);if((n[v]+=a.am(0,x,n,y,0,d))<x)for(a.dlShiftTo(y,b),n.subTo(b,n);n[v]<--x;)n.subTo(b,n)}t!=null&&(n.drShiftTo(d,t),o!=s&&c.ZERO.subTo(t,t)),n.t=d,n.clamp(),u>0&&n.rShiftTo(u,n),o<0&&c.ZERO.subTo(n,n)}}}},c.prototype.invDigit=function(){if(this.t<1)return 0;var e=this[0];if(!(e&1))return 0;var t=e&3;return t=t*(2-(e&15)*t)&15,t=t*(2-(e&255)*t)&255,t=t*(2-((e&65535)*t&65535))&65535,(t=t*(2-e*t%this.DV)%this.DV)>0?this.DV-t:-t},c.prototype.isEven=function(){return(this.t>0?this[0]&1:this.s)==0},c.prototype.exp=function(e,t){if(e>0xffffffff||e<1)return c.ONE;var n=l(),r=l(),i=t.convert(this),a=_(e)-1;for(i.copyTo(n);--a>=0;)if(t.sqrTo(n,r),(e&1<<a)>0)t.mulTo(r,i,n);else{var o=n;n=r,r=o}return t.revert(n)},c.prototype.toString=function(e){if(this.s<0)return`-`+this.negate().toString(e);var t;if(e==16)t=4;else if(e==8)t=3;else if(e==2)t=1;else if(e==32)t=5;else if(e==4)t=2;else return this.toRadix(e);var n=(1<<t)-1,r,i=!1,a=``,o=this.t,s=this.DB-o*this.DB%t;if(o-->0)for(s<this.DB&&(r=this[o]>>s)>0&&(i=!0,a=m(r));o>=0;)s<t?(r=(this[o]&(1<<s)-1)<<t-s,r|=this[--o]>>(s+=this.DB-t)):(r=this[o]>>(s-=t)&n,s<=0&&(s+=this.DB,--o)),r>0&&(i=!0),i&&(a+=m(r));return i?a:`0`},c.prototype.negate=function(){var e=l();return c.ZERO.subTo(this,e),e},c.prototype.abs=function(){return this.s<0?this.negate():this},c.prototype.compareTo=function(e){var t=this.s-e.s;if(t!=0)return t;var n=this.t;if((t=n-e.t)!=0)return this.s<0?-t:t;for(;--n>=0;)if((t=this[n]-e[n])!=0)return t;return 0},c.prototype.bitLength=function(){return this.t<=0?0:this.DB*(this.t-1)+_(this[this.t-1]^this.s&this.DM)},c.prototype.mod=function(e){var t=l();return this.abs().divRemTo(e,null,t),this.s<0&&t.compareTo(c.ZERO)>0&&e.subTo(t,t),t},c.prototype.modPowInt=function(e,t){var n=e<256||t.isEven()?new v(t):new y(t);return this.exp(e,n)},c.ZERO=g(0),c.ONE=g(1);function b(e,t){return e&t}function x(e,t){return e|t}function S(e,t){return e^t}function C(e,t){return e&~t}function w(e){if(e==0)return-1;var t=0;return e&65535||(e>>=16,t+=16),e&255||(e>>=8,t+=8),e&15||(e>>=4,t+=4),e&3||(e>>=2,t+=2),e&1||++t,t}function T(e){for(var t=0;e!=0;)e&=e-1,++t;return t}function E(){}function D(e){return e}E.prototype.convert=D,E.prototype.revert=D,E.prototype.mulTo=function(e,t,n){e.multiplyTo(t,n)},E.prototype.sqrTo=function(e,t){e.squareTo(t)};function O(e){this.r2=l(),this.q3=l(),c.ONE.dlShiftTo(2*e.t,this.r2),this.mu=this.r2.divide(e),this.m=e}O.prototype.convert=function(e){if(e.s<0||e.t>2*this.m.t)return e.mod(this.m);if(e.compareTo(this.m)<0)return e;var t=l();return e.copyTo(t),this.reduce(t),t},O.prototype.revert=function(e){return e},O.prototype.reduce=function(e){for(e.drShiftTo(this.m.t-1,this.r2),e.t>this.m.t+1&&(e.t=this.m.t+1,e.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);e.compareTo(this.r2)<0;)e.dAddOffset(1,this.m.t+1);for(e.subTo(this.r2,e);e.compareTo(this.m)>=0;)e.subTo(this.m,e)},O.prototype.mulTo=function(e,t,n){e.multiplyTo(t,n),this.reduce(n)},O.prototype.sqrTo=function(e,t){e.squareTo(t),this.reduce(t)};var k=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],A=(1<<26)/k[k.length-1];c.prototype.chunkSize=function(e){return Math.floor(Math.LN2*this.DB/Math.log(e))},c.prototype.toRadix=function(e){if(e??=10,this.signum()==0||e<2||e>36)return`0`;var t=this.chunkSize(e),n=e**+t,r=g(n),i=l(),a=l(),o=``;for(this.divRemTo(r,i,a);i.signum()>0;)o=(n+a.intValue()).toString(e).substr(1)+o,i.divRemTo(r,i,a);return a.intValue().toString(e)+o},c.prototype.fromRadix=function(e,t){this.fromInt(0),t??=10;for(var n=this.chunkSize(t),r=t**+n,i=!1,a=0,o=0,s=0;s<e.length;++s){var l=h(e,s);l<0?e.charAt(s)==`-`&&this.signum()==0&&(i=!0):(o=t*o+l,++a>=n&&(this.dMultiply(r),this.dAddOffset(o,0),o=a=0))}a>0&&(this.dMultiply(t**+a),this.dAddOffset(o,0)),i&&c.ZERO.subTo(this,this)},c.prototype.fromNumber=function(e,t,n){if(typeof t==`number`){if(e<2)this.fromInt(1);else for(this.fromNumber(e,n),this.testBit(e-1)||this.bitwiseTo(c.ONE.shiftLeft(e-1),x,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(t);)this.dAddOffset(2,0),this.bitLength()>e&&this.subTo(c.ONE.shiftLeft(e-1),this)}else{var r=[],i=e&7;r.length=(e>>3)+1,t.nextBytes(r),i>0?r[0]&=(1<<i)-1:r[0]=0,this.fromString(r,256)}},c.prototype.bitwiseTo=function(e,t,n){var r,i,a=Math.min(e.t,this.t);for(r=0;r<a;++r)n[r]=t(this[r],e[r]);if(e.t<this.t){for(i=e.s&this.DM,r=a;r<this.t;++r)n[r]=t(this[r],i);n.t=this.t}else{for(i=this.s&this.DM,r=a;r<e.t;++r)n[r]=t(i,e[r]);n.t=e.t}n.s=t(this.s,e.s),n.clamp()},c.prototype.changeBit=function(e,t){var n=c.ONE.shiftLeft(e);return this.bitwiseTo(n,t,n),n},c.prototype.addTo=function(e,t){for(var n=0,r=0,i=Math.min(e.t,this.t);n<i;)r+=this[n]+e[n],t[n++]=r&this.DM,r>>=this.DB;if(e.t<this.t){for(r+=e.s;n<this.t;)r+=this[n],t[n++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;n<e.t;)r+=e[n],t[n++]=r&this.DM,r>>=this.DB;r+=e.s}t.s=r<0?-1:0,r>0?t[n++]=r:r<-1&&(t[n++]=this.DV+r),t.t=n,t.clamp()},c.prototype.dMultiply=function(e){this[this.t]=this.am(0,e-1,this,0,0,this.t),++this.t,this.clamp()},c.prototype.dAddOffset=function(e,t){if(e!=0){for(;this.t<=t;)this[this.t++]=0;for(this[t]+=e;this[t]>=this.DV;)this[t]-=this.DV,++t>=this.t&&(this[this.t++]=0),++this[t]}},c.prototype.multiplyLowerTo=function(e,t,n){var r=Math.min(this.t+e.t,t);for(n.s=0,n.t=r;r>0;)n[--r]=0;for(var i=n.t-this.t;r<i;++r)n[r+this.t]=this.am(0,e[r],n,r,0,this.t);for(i=Math.min(e.t,t);r<i;++r)this.am(0,e[r],n,r,0,t-r);n.clamp()},c.prototype.multiplyUpperTo=function(e,t,n){--t;var r=n.t=this.t+e.t-t;for(n.s=0;--r>=0;)n[r]=0;for(r=Math.max(t-this.t,0);r<e.t;++r)n[this.t+r-t]=this.am(t-r,e[r],n,0,0,this.t+r-t);n.clamp(),n.drShiftTo(1,n)},c.prototype.modInt=function(e){if(e<=0)return 0;var t=this.DV%e,n=this.s<0?e-1:0;if(this.t>0){if(t==0)n=this[0]%e;else for(var r=this.t-1;r>=0;--r)n=(t*n+this[r])%e}return n},c.prototype.millerRabin=function(e){var t=this.subtract(c.ONE),n=t.getLowestSetBit();if(n<=0)return!1;var r=t.shiftRight(n);(e=e+1>>1)>k.length&&(e=k.length);for(var i=l(),a=0;a<e;++a){i.fromInt(k[Math.floor(Math.random()*k.length)]);var o=i.modPow(r,this);if(o.compareTo(c.ONE)!=0&&o.compareTo(t)!=0){for(var s=1;s++<n&&o.compareTo(t)!=0;)if((o=o.modPowInt(2,this)).compareTo(c.ONE)==0)return!1;if(o.compareTo(t)!=0)return!1}}return!0},c.prototype.clone=function(){var e=l();return this.copyTo(e),e},c.prototype.intValue=function(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else if(this.t==1)return this[0];else if(this.t==0)return 0;return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]},c.prototype.byteValue=function(){return this.t==0?this.s:this[0]<<24>>24},c.prototype.shortValue=function(){return this.t==0?this.s:this[0]<<16>>16},c.prototype.signum=function(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1},c.prototype.toByteArray=function(){var e=this.t,t=[];t[0]=this.s;var n=this.DB-e*this.DB%8,r,i=0;if(e-->0)for(n<this.DB&&(r=this[e]>>n)!=(this.s&this.DM)>>n&&(t[i++]=r|this.s<<this.DB-n);e>=0;)n<8?(r=(this[e]&(1<<n)-1)<<8-n,r|=this[--e]>>(n+=this.DB-8)):(r=this[e]>>(n-=8)&255,n<=0&&(n+=this.DB,--e)),r&128&&(r|=-256),i==0&&(this.s&128)!=(r&128)&&++i,(i>0||r!=this.s)&&(t[i++]=r);return t},c.prototype.equals=function(e){return this.compareTo(e)==0},c.prototype.min=function(e){return this.compareTo(e)<0?this:e},c.prototype.max=function(e){return this.compareTo(e)>0?this:e},c.prototype.and=function(e){var t=l();return this.bitwiseTo(e,b,t),t},c.prototype.or=function(e){var t=l();return this.bitwiseTo(e,x,t),t},c.prototype.xor=function(e){var t=l();return this.bitwiseTo(e,S,t),t},c.prototype.andNot=function(e){var t=l();return this.bitwiseTo(e,C,t),t},c.prototype.not=function(){for(var e=l(),t=0;t<this.t;++t)e[t]=this.DM&~this[t];return e.t=this.t,e.s=~this.s,e},c.prototype.shiftLeft=function(e){var t=l();return e<0?this.rShiftTo(-e,t):this.lShiftTo(e,t),t},c.prototype.shiftRight=function(e){var t=l();return e<0?this.lShiftTo(-e,t):this.rShiftTo(e,t),t},c.prototype.getLowestSetBit=function(){for(var e=0;e<this.t;++e)if(this[e]!=0)return e*this.DB+w(this[e]);return this.s<0?this.t*this.DB:-1},c.prototype.bitCount=function(){for(var e=0,t=this.s&this.DM,n=0;n<this.t;++n)e+=T(this[n]^t);return e},c.prototype.testBit=function(e){var t=Math.floor(e/this.DB);return t>=this.t?this.s!=0:!!(this[t]&1<<e%this.DB)},c.prototype.setBit=function(e){return this.changeBit(e,x)},c.prototype.clearBit=function(e){return this.changeBit(e,C)},c.prototype.flipBit=function(e){return this.changeBit(e,S)},c.prototype.add=function(e){var t=l();return this.addTo(e,t),t},c.prototype.subtract=function(e){var t=l();return this.subTo(e,t),t},c.prototype.multiply=function(e){var t=l();return this.multiplyTo(e,t),t},c.prototype.divide=function(e){var t=l();return this.divRemTo(e,t,null),t},c.prototype.remainder=function(e){var t=l();return this.divRemTo(e,null,t),t},c.prototype.divideAndRemainder=function(e){var t=l(),n=l();return this.divRemTo(e,t,n),[t,n]},c.prototype.modPow=function(e,t){var n=e.bitLength(),r,i=g(1),a;if(n<=0)return i;r=n<18?1:n<48?3:n<144?4:n<768?5:6,a=n<8?new v(t):t.isEven()?new O(t):new y(t);var o=[],s=3,c=r-1,u=(1<<r)-1;if(o[1]=a.convert(this),r>1){var d=l();for(a.sqrTo(o[1],d);s<=u;)o[s]=l(),a.mulTo(d,o[s-2],o[s]),s+=2}var f=e.t-1,p,m=!0,h=l(),b;for(n=_(e[f])-1;f>=0;){for(n>=c?p=e[f]>>n-c&u:(p=(e[f]&(1<<n+1)-1)<<c-n,f>0&&(p|=e[f-1]>>this.DB+n-c)),s=r;!(p&1);)p>>=1,--s;if((n-=s)<0&&(n+=this.DB,--f),m)o[p].copyTo(i),m=!1;else{for(;s>1;)a.sqrTo(i,h),a.sqrTo(h,i),s-=2;s>0?a.sqrTo(i,h):(b=i,i=h,h=b),a.mulTo(h,o[p],i)}for(;f>=0&&!(e[f]&1<<n);)a.sqrTo(i,h),b=i,i=h,h=b,--n<0&&(n=this.DB-1,--f)}return a.revert(i)},c.prototype.modInverse=function(e){var t=e.isEven();if(this.isEven()&&t||e.signum()==0)return c.ZERO;for(var n=e.clone(),r=this.clone(),i=g(1),a=g(0),o=g(0),s=g(1);n.signum()!=0;){for(;n.isEven();)n.rShiftTo(1,n),t?(i.isEven()&&a.isEven()||(i.addTo(this,i),a.subTo(e,a)),i.rShiftTo(1,i)):a.isEven()||a.subTo(e,a),a.rShiftTo(1,a);for(;r.isEven();)r.rShiftTo(1,r),t?(o.isEven()&&s.isEven()||(o.addTo(this,o),s.subTo(e,s)),o.rShiftTo(1,o)):s.isEven()||s.subTo(e,s),s.rShiftTo(1,s);n.compareTo(r)>=0?(n.subTo(r,n),t&&i.subTo(o,i),a.subTo(s,a)):(r.subTo(n,r),t&&o.subTo(i,o),s.subTo(a,s))}if(r.compareTo(c.ONE)!=0)return c.ZERO;if(s.compareTo(e)>=0)return s.subtract(e);if(s.signum()<0)s.addTo(e,s);else return s;return s.signum()<0?s.add(e):s},c.prototype.pow=function(e){return this.exp(e,new E)},c.prototype.gcd=function(e){var t=this.s<0?this.negate():this.clone(),n=e.s<0?e.negate():e.clone();if(t.compareTo(n)<0){var r=t;t=n,n=r}var i=t.getLowestSetBit(),a=n.getLowestSetBit();if(a<0)return t;for(i<a&&(a=i),a>0&&(t.rShiftTo(a,t),n.rShiftTo(a,n));t.signum()>0;)(i=t.getLowestSetBit())>0&&t.rShiftTo(i,t),(i=n.getLowestSetBit())>0&&n.rShiftTo(i,n),t.compareTo(n)>=0?(t.subTo(n,t),t.rShiftTo(1,t)):(n.subTo(t,n),n.rShiftTo(1,n));return a>0&&n.lShiftTo(a,n),n},c.prototype.isProbablePrime=function(e){var t,n=this.abs();if(n.t==1&&n[0]<=k[k.length-1]){for(t=0;t<k.length;++t)if(n[0]==k[t])return!0;return!1}if(n.isEven())return!1;for(t=1;t<k.length;){for(var r=k[t],i=t+1;i<k.length&&r<A;)r*=k[i++];for(r=n.modInt(r);t<i;)if(r%k[t++]==0)return!1}return n.millerRabin(e)},c.prototype.square=function(){var e=l();return this.squareTo(e),e};var j=c;j.prototype.IsNegative=function(){return this.compareTo(j.ZERO)==-1},j.op_Equality=function(e,t){return e.compareTo(t)==0},j.op_Inequality=function(e,t){return e.compareTo(t)!=0},j.op_GreaterThan=function(e,t){return e.compareTo(t)>0},j.op_LessThan=function(e,t){return e.compareTo(t)<0},j.op_Addition=function(e,t){return new j(e,void 0,void 0).add(new j(t,void 0,void 0))},j.op_Subtraction=function(e,t){return new j(e,void 0,void 0).subtract(new j(t,void 0,void 0))},j.Int128Mul=function(e,t){return new j(e,void 0,void 0).multiply(new j(t,void 0,void 0))},j.op_Division=function(e,t){return e.divide(t)},j.prototype.ToDouble=function(){return parseFloat(this.toString())};var M=function(e,t){var n;if(Object.getOwnPropertyNames===void 0){for(n in t.prototype)(e.prototype[n]===void 0||e.prototype[n]===Object.prototype[n])&&(e.prototype[n]=t.prototype[n]);for(n in t)e[n]===void 0&&(e[n]=t[n]);e.$baseCtor=t}else{for(var r=Object.getOwnPropertyNames(t.prototype),i=0;i<r.length;i++)Object.getOwnPropertyDescriptor(e.prototype,r[i])===void 0&&Object.defineProperty(e.prototype,r[i],Object.getOwnPropertyDescriptor(t.prototype,r[i]));for(n in t)e[n]===void 0&&(e[n]=t[n]);e.$baseCtor=t}};e.Path=function(){return[]},e.Path.prototype.push=Array.prototype.push,e.Paths=function(){return[]},e.Paths.prototype.push=Array.prototype.push,e.DoublePoint=function(){var e=arguments;this.X=0,this.Y=0,e.length===1?(this.X=e[0].X,this.Y=e[0].Y):e.length===2&&(this.X=e[0],this.Y=e[1])},e.DoublePoint0=function(){this.X=0,this.Y=0},e.DoublePoint0.prototype=e.DoublePoint.prototype,e.DoublePoint1=function(e){this.X=e.X,this.Y=e.Y},e.DoublePoint1.prototype=e.DoublePoint.prototype,e.DoublePoint2=function(e,t){this.X=e,this.Y=t},e.DoublePoint2.prototype=e.DoublePoint.prototype,e.PolyNode=function(){this.m_Parent=null,this.m_polygon=new e.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},e.PolyNode.prototype.IsHoleNode=function(){for(var e=!0,t=this.m_Parent;t!==null;)e=!e,t=t.m_Parent;return e},e.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},e.PolyNode.prototype.Contour=function(){return this.m_polygon},e.PolyNode.prototype.AddChild=function(e){var t=this.m_Childs.length;this.m_Childs.push(e),e.m_Parent=this,e.m_Index=t},e.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},e.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},e.PolyNode.prototype.Childs=function(){return this.m_Childs},e.PolyNode.prototype.Parent=function(){return this.m_Parent},e.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},e.PolyTree=function(){this.m_AllPolys=[],e.PolyNode.call(this)},e.PolyTree.prototype.Clear=function(){for(var e=0,t=this.m_AllPolys.length;e<t;e++)this.m_AllPolys[e]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},e.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},e.PolyTree.prototype.Total=function(){var e=this.m_AllPolys.length;return e>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&e--,e},M(e.PolyTree,e.PolyNode),e.Math_Abs_Int64=e.Math_Abs_Int32=e.Math_Abs_Double=function(e){return Math.abs(e)},e.Math_Max_Int32_Int32=function(e,t){return Math.max(e,t)},e.Cast_Int32=o.msie||o.opera||o.safari?function(e){return e|0}:function(e){return~~e},Number.toInteger===void 0&&(Number.toInteger=null),e.Cast_Int64=o.chrome?function(e){return e<-0x80000000||e>0x7fffffff?e<0?Math.ceil(e):Math.floor(e):~~e}:o.firefox&&typeof Number.toInteger==`function`?function(e){return Number.toInteger(e)}:o.msie7||o.msie8?function(e){return parseInt(e,10)}:o.msie?function(e){return e<-0x80000000||e>0x7fffffff?e<0?Math.ceil(e):Math.floor(e):e|0}:function(e){return e<0?Math.ceil(e):Math.floor(e)},e.Clear=function(e){e.length=0},e.PI=3.141592653589793,e.PI2=6.283185307179586,e.IntPoint=function(){var t=arguments,n=t.length;if(this.X=0,this.Y=0,e.use_xyz){if(this.Z=0,n===3)this.X=t[0],this.Y=t[1],this.Z=t[2];else if(n===2)this.X=t[0],this.Y=t[1],this.Z=0;else if(n===1){if(t[0]instanceof e.DoublePoint){var r=t[0];this.X=e.Clipper.Round(r.X),this.Y=e.Clipper.Round(r.Y),this.Z=0}else{var i=t[0];i.Z===void 0&&(i.Z=0),this.X=i.X,this.Y=i.Y,this.Z=i.Z}}else this.X=0,this.Y=0,this.Z=0}else if(n===2)this.X=t[0],this.Y=t[1];else if(n===1){if(t[0]instanceof e.DoublePoint){var r=t[0];this.X=e.Clipper.Round(r.X),this.Y=e.Clipper.Round(r.Y)}else{var i=t[0];this.X=i.X,this.Y=i.Y}}else this.X=0,this.Y=0},e.IntPoint.op_Equality=function(e,t){return e.X===t.X&&e.Y===t.Y},e.IntPoint.op_Inequality=function(e,t){return e.X!==t.X||e.Y!==t.Y},e.IntPoint0=function(){this.X=0,this.Y=0,e.use_xyz&&(this.Z=0)},e.IntPoint0.prototype=e.IntPoint.prototype,e.IntPoint1=function(t){this.X=t.X,this.Y=t.Y,e.use_xyz&&(this.Z=t.Z===void 0?0:t.Z)},e.IntPoint1.prototype=e.IntPoint.prototype,e.IntPoint1dp=function(t){this.X=e.Clipper.Round(t.X),this.Y=e.Clipper.Round(t.Y),e.use_xyz&&(this.Z=0)},e.IntPoint1dp.prototype=e.IntPoint.prototype,e.IntPoint2=function(t,n,r){this.X=t,this.Y=n,e.use_xyz&&(this.Z=r===void 0?0:r)},e.IntPoint2.prototype=e.IntPoint.prototype,e.IntRect=function(){var e=arguments,t=e.length;if(t===4)this.left=e[0],this.top=e[1],this.right=e[2],this.bottom=e[3];else if(t===1){var n=e[0];this.left=n.left,this.top=n.top,this.right=n.right,this.bottom=n.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},e.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},e.IntRect0.prototype=e.IntRect.prototype,e.IntRect1=function(e){this.left=e.left,this.top=e.top,this.right=e.right,this.bottom=e.bottom},e.IntRect1.prototype=e.IntRect.prototype,e.IntRect4=function(e,t,n,r){this.left=e,this.top=t,this.right=n,this.bottom=r},e.IntRect4.prototype=e.IntRect.prototype,e.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},e.PolyType={ptSubject:0,ptClip:1},e.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},e.JoinType={jtSquare:0,jtRound:1,jtMiter:2},e.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},e.EdgeSide={esLeft:0,esRight:1},e.Direction={dRightToLeft:0,dLeftToRight:1},e.TEdge=function(){this.Bot=new e.IntPoint0,this.Curr=new e.IntPoint0,this.Top=new e.IntPoint0,this.Delta=new e.IntPoint0,this.Dx=0,this.PolyTyp=e.PolyType.ptSubject,this.Side=e.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},e.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new e.IntPoint0},e.MyIntersectNodeSort=function(){},e.MyIntersectNodeSort.Compare=function(e,t){var n=t.Pt.Y-e.Pt.Y;return n>0?1:n<0?-1:0},e.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},e.Scanbeam=function(){this.Y=0,this.Next=null},e.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},e.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},e.OutPt=function(){this.Idx=0,this.Pt=new e.IntPoint0,this.Next=null,this.Prev=null},e.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new e.IntPoint0},e.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=[],this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},e.ClipperBase.horizontal=-0x20000000000000,e.ClipperBase.Skip=-2,e.ClipperBase.Unassigned=-1,e.ClipperBase.tolerance=1e-20,e.ClipperBase.loRange=47453132,e.ClipperBase.hiRange=0xfffffffffffff,e.ClipperBase.near_zero=function(t){return t>-e.ClipperBase.tolerance&&t<e.ClipperBase.tolerance},e.ClipperBase.IsHorizontal=function(e){return e.Delta.Y===0},e.ClipperBase.prototype.PointIsVertex=function(t,n){var r=n;do{if(e.IntPoint.op_Equality(r.Pt,t))return!0;r=r.Next}while(r!==n);return!1},e.ClipperBase.prototype.PointOnLineSegment=function(e,t,n,r){return r?e.X===t.X&&e.Y===t.Y||e.X===n.X&&e.Y===n.Y||e.X>t.X==e.X<n.X&&e.Y>t.Y==e.Y<n.Y&&j.op_Equality(j.Int128Mul(e.X-t.X,n.Y-t.Y),j.Int128Mul(n.X-t.X,e.Y-t.Y)):e.X===t.X&&e.Y===t.Y||e.X===n.X&&e.Y===n.Y||e.X>t.X==e.X<n.X&&e.Y>t.Y==e.Y<n.Y&&(e.X-t.X)*(n.Y-t.Y)===(n.X-t.X)*(e.Y-t.Y)},e.ClipperBase.prototype.PointOnPolygon=function(e,t,n){for(var r=t;;){if(this.PointOnLineSegment(e,r.Pt,r.Next.Pt,n))return!0;if((r=r.Next)===t)break}return!1},e.ClipperBase.prototype.SlopesEqual=e.ClipperBase.SlopesEqual=function(){var t=arguments,n=t.length,r,i,a,o,s,c;return n===3?(r=t[0],i=t[1],t[2]?j.op_Equality(j.Int128Mul(r.Delta.Y,i.Delta.X),j.Int128Mul(r.Delta.X,i.Delta.Y)):e.Cast_Int64(r.Delta.Y*i.Delta.X)===e.Cast_Int64(r.Delta.X*i.Delta.Y)):n===4?(a=t[0],o=t[1],s=t[2],t[3]?j.op_Equality(j.Int128Mul(a.Y-o.Y,o.X-s.X),j.Int128Mul(a.X-o.X,o.Y-s.Y)):e.Cast_Int64((a.Y-o.Y)*(o.X-s.X))-e.Cast_Int64((a.X-o.X)*(o.Y-s.Y))===0):(a=t[0],o=t[1],s=t[2],c=t[3],t[4]?j.op_Equality(j.Int128Mul(a.Y-o.Y,s.X-c.X),j.Int128Mul(a.X-o.X,s.Y-c.Y)):e.Cast_Int64((a.Y-o.Y)*(s.X-c.X))-e.Cast_Int64((a.X-o.X)*(s.Y-c.Y))===0)},e.ClipperBase.SlopesEqual3=function(t,n,r){return r?j.op_Equality(j.Int128Mul(t.Delta.Y,n.Delta.X),j.Int128Mul(t.Delta.X,n.Delta.Y)):e.Cast_Int64(t.Delta.Y*n.Delta.X)===e.Cast_Int64(t.Delta.X*n.Delta.Y)},e.ClipperBase.SlopesEqual4=function(t,n,r,i){return i?j.op_Equality(j.Int128Mul(t.Y-n.Y,n.X-r.X),j.Int128Mul(t.X-n.X,n.Y-r.Y)):e.Cast_Int64((t.Y-n.Y)*(n.X-r.X))-e.Cast_Int64((t.X-n.X)*(n.Y-r.Y))===0},e.ClipperBase.SlopesEqual5=function(t,n,r,i,a){return a?j.op_Equality(j.Int128Mul(t.Y-n.Y,r.X-i.X),j.Int128Mul(t.X-n.X,r.Y-i.Y)):e.Cast_Int64((t.Y-n.Y)*(r.X-i.X))-e.Cast_Int64((t.X-n.X)*(r.Y-i.Y))===0},e.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var t=0,n=this.m_edges.length;t<n;++t){for(var r=0,i=this.m_edges[t].length;r<i;++r)this.m_edges[t][r]=null;e.Clear(this.m_edges[t])}e.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},e.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var e=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=e}this.m_CurrentLM=null},e.ClipperBase.prototype.RangeTest=function(t,n){n.Value?(t.X>e.ClipperBase.hiRange||t.Y>e.ClipperBase.hiRange||-t.X>e.ClipperBase.hiRange||-t.Y>e.ClipperBase.hiRange)&&e.Error(`Coordinate outside allowed range in RangeTest().`):(t.X>e.ClipperBase.loRange||t.Y>e.ClipperBase.loRange||-t.X>e.ClipperBase.loRange||-t.Y>e.ClipperBase.loRange)&&(n.Value=!0,this.RangeTest(t,n))},e.ClipperBase.prototype.InitEdge=function(t,n,r,i){t.Next=n,t.Prev=r,t.Curr.X=i.X,t.Curr.Y=i.Y,e.use_xyz&&(t.Curr.Z=i.Z),t.OutIdx=-1},e.ClipperBase.prototype.InitEdge2=function(t,n){t.Curr.Y>=t.Next.Curr.Y?(t.Bot.X=t.Curr.X,t.Bot.Y=t.Curr.Y,e.use_xyz&&(t.Bot.Z=t.Curr.Z),t.Top.X=t.Next.Curr.X,t.Top.Y=t.Next.Curr.Y,e.use_xyz&&(t.Top.Z=t.Next.Curr.Z)):(t.Top.X=t.Curr.X,t.Top.Y=t.Curr.Y,e.use_xyz&&(t.Top.Z=t.Curr.Z),t.Bot.X=t.Next.Curr.X,t.Bot.Y=t.Next.Curr.Y,e.use_xyz&&(t.Bot.Z=t.Next.Curr.Z)),this.SetDx(t),t.PolyTyp=n},e.ClipperBase.prototype.FindNextLocMin=function(t){for(var n;;){for(;e.IntPoint.op_Inequality(t.Bot,t.Prev.Bot)||e.IntPoint.op_Equality(t.Curr,t.Top);)t=t.Next;if(t.Dx!==e.ClipperBase.horizontal&&t.Prev.Dx!==e.ClipperBase.horizontal)break;for(;t.Prev.Dx===e.ClipperBase.horizontal;)t=t.Prev;for(n=t;t.Dx===e.ClipperBase.horizontal;)t=t.Next;if(t.Top.Y!==t.Prev.Bot.Y){n.Prev.Bot.X<t.Bot.X&&(t=n);break}}return t},e.ClipperBase.prototype.ProcessBound=function(t,n){var r,i=t,a;if(i.OutIdx===e.ClipperBase.Skip){if(t=i,n){for(;t.Top.Y===t.Next.Bot.Y;)t=t.Next;for(;t!==i&&t.Dx===e.ClipperBase.horizontal;)t=t.Prev}else{for(;t.Top.Y===t.Prev.Bot.Y;)t=t.Prev;for(;t!==i&&t.Dx===e.ClipperBase.horizontal;)t=t.Next}if(t===i)i=n?t.Next:t.Prev;else{t=n?i.Next:i.Prev;var o=new e.LocalMinima;o.Next=null,o.Y=t.Bot.Y,o.LeftBound=null,o.RightBound=t,t.WindDelta=0,i=this.ProcessBound(t,n),this.InsertLocalMinima(o)}return i}if(t.Dx===e.ClipperBase.horizontal&&((r=n?t.Prev:t.Next).Dx===e.ClipperBase.horizontal?r.Bot.X!==t.Bot.X&&r.Top.X!==t.Bot.X&&this.ReverseHorizontal(t):r.Bot.X!==t.Bot.X&&this.ReverseHorizontal(t)),r=t,n){for(;i.Top.Y===i.Next.Bot.Y&&i.Next.OutIdx!==e.ClipperBase.Skip;)i=i.Next;if(i.Dx===e.ClipperBase.horizontal&&i.Next.OutIdx!==e.ClipperBase.Skip){for(a=i;a.Prev.Dx===e.ClipperBase.horizontal;)a=a.Prev;a.Prev.Top.X>i.Next.Top.X&&(i=a.Prev)}for(;t!==i;)t.NextInLML=t.Next,t.Dx===e.ClipperBase.horizontal&&t!==r&&t.Bot.X!==t.Prev.Top.X&&this.ReverseHorizontal(t),t=t.Next;t.Dx===e.ClipperBase.horizontal&&t!==r&&t.Bot.X!==t.Prev.Top.X&&this.ReverseHorizontal(t),i=i.Next}else{for(;i.Top.Y===i.Prev.Bot.Y&&i.Prev.OutIdx!==e.ClipperBase.Skip;)i=i.Prev;if(i.Dx===e.ClipperBase.horizontal&&i.Prev.OutIdx!==e.ClipperBase.Skip){for(a=i;a.Next.Dx===e.ClipperBase.horizontal;)a=a.Next;(a.Next.Top.X===i.Prev.Top.X||a.Next.Top.X>i.Prev.Top.X)&&(i=a.Next)}for(;t!==i;)t.NextInLML=t.Prev,t.Dx===e.ClipperBase.horizontal&&t!==r&&t.Bot.X!==t.Next.Top.X&&this.ReverseHorizontal(t),t=t.Prev;t.Dx===e.ClipperBase.horizontal&&t!==r&&t.Bot.X!==t.Next.Top.X&&this.ReverseHorizontal(t),i=i.Prev}return i},e.ClipperBase.prototype.AddPath=function(t,n,r){e.use_lines?!r&&n===e.PolyType.ptClip&&e.Error(`AddPath: Open paths must be subject.`):r||e.Error(`AddPath: Open paths have been disabled.`);var i=t.length-1;if(r)for(;i>0&&e.IntPoint.op_Equality(t[i],t[0]);)--i;for(;i>0&&e.IntPoint.op_Equality(t[i],t[i-1]);)--i;if(r&&i<2||!r&&i<1)return!1;for(var a=[],o=0;o<=i;o++)a.push(new e.TEdge);var s=!0;a[1].Curr.X=t[1].X,a[1].Curr.Y=t[1].Y,e.use_xyz&&(a[1].Curr.Z=t[1].Z);var c={Value:this.m_UseFullRange};this.RangeTest(t[0],c),this.m_UseFullRange=c.Value,c.Value=this.m_UseFullRange,this.RangeTest(t[i],c),this.m_UseFullRange=c.Value,this.InitEdge(a[0],a[1],a[i],t[0]),this.InitEdge(a[i],a[0],a[i-1],t[i]);for(var o=i-1;o>=1;--o)c.Value=this.m_UseFullRange,this.RangeTest(t[o],c),this.m_UseFullRange=c.Value,this.InitEdge(a[o],a[o+1],a[o-1],t[o]);for(var l=a[0],u=l,d=l;;)if(u.Curr===u.Next.Curr&&(r||u.Next!==l)){if(u===u.Next)break;u===l&&(l=u.Next),d=u=this.RemoveEdge(u)}else{if(u.Prev===u.Next)break;if(r&&e.ClipperBase.SlopesEqual4(u.Prev.Curr,u.Curr,u.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Curr,u.Curr,u.Next.Curr)))u===l&&(l=u.Next),u=this.RemoveEdge(u),d=u=u.Prev;else if((u=u.Next)===d||!r&&u.Next===l)break}if(!r&&u===u.Next||r&&u.Prev===u.Next)return!1;r||(this.m_HasOpenPaths=!0,l.Prev.OutIdx=e.ClipperBase.Skip),u=l;do this.InitEdge2(u,n),u=u.Next,s&&u.Curr.Y!==l.Curr.Y&&(s=!1);while(u!==l);if(s){if(r)return!1;u.Prev.OutIdx=e.ClipperBase.Skip;var f=new e.LocalMinima;for(f.Next=null,f.Y=u.Bot.Y,f.LeftBound=null,f.RightBound=u,f.RightBound.Side=e.EdgeSide.esRight,f.RightBound.WindDelta=0;u.Bot.X!==u.Prev.Top.X&&this.ReverseHorizontal(u),u.Next.OutIdx!==e.ClipperBase.Skip;)u.NextInLML=u.Next,u=u.Next;return this.InsertLocalMinima(f),this.m_edges.push(a),!0}this.m_edges.push(a);var p,m=null;for(e.IntPoint.op_Equality(u.Prev.Bot,u.Prev.Top)&&(u=u.Next);(u=this.FindNextLocMin(u))!==m;){m===null&&(m=u);var f=new e.LocalMinima;f.Next=null,f.Y=u.Bot.Y,u.Dx<u.Prev.Dx?(f.LeftBound=u.Prev,f.RightBound=u,p=!1):(f.LeftBound=u,f.RightBound=u.Prev,p=!0),f.LeftBound.Side=e.EdgeSide.esLeft,f.RightBound.Side=e.EdgeSide.esRight,r?f.LeftBound.Next===f.RightBound?f.LeftBound.WindDelta=-1:f.LeftBound.WindDelta=1:f.LeftBound.WindDelta=0,f.RightBound.WindDelta=-f.LeftBound.WindDelta,(u=this.ProcessBound(f.LeftBound,p)).OutIdx===e.ClipperBase.Skip&&(u=this.ProcessBound(u,p));var h=this.ProcessBound(f.RightBound,!p);h.OutIdx===e.ClipperBase.Skip&&(h=this.ProcessBound(h,!p)),f.LeftBound.OutIdx===e.ClipperBase.Skip?f.LeftBound=null:f.RightBound.OutIdx===e.ClipperBase.Skip&&(f.RightBound=null),this.InsertLocalMinima(f),p||(u=h)}return!0},e.ClipperBase.prototype.AddPaths=function(e,t,n){for(var r=!1,i=0,a=e.length;i<a;++i)this.AddPath(e[i],t,n)&&(r=!0);return r},e.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(t,n,r){return e.IntPoint.op_Equality(t,r)||e.IntPoint.op_Equality(t,n)||e.IntPoint.op_Equality(r,n)?!1:t.X===r.X?n.Y>t.Y==n.Y<r.Y:n.X>t.X==n.X<r.X},e.ClipperBase.prototype.RemoveEdge=function(e){e.Prev.Next=e.Next,e.Next.Prev=e.Prev;var t=e.Next;return e.Prev=null,t},e.ClipperBase.prototype.SetDx=function(t){t.Delta.X=t.Top.X-t.Bot.X,t.Delta.Y=t.Top.Y-t.Bot.Y,t.Dx=t.Delta.Y===0?e.ClipperBase.horizontal:t.Delta.X/t.Delta.Y},e.ClipperBase.prototype.InsertLocalMinima=function(e){if(this.m_MinimaList===null)this.m_MinimaList=e;else if(e.Y>=this.m_MinimaList.Y)e.Next=this.m_MinimaList,this.m_MinimaList=e;else{for(var t=this.m_MinimaList;t.Next!==null&&e.Y<t.Next.Y;)t=t.Next;e.Next=t.Next,t.Next=e}},e.ClipperBase.prototype.PopLocalMinima=function(e,t){return t.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===e&&(this.m_CurrentLM=this.m_CurrentLM.Next,!0)},e.ClipperBase.prototype.ReverseHorizontal=function(t){var n=t.Top.X;t.Top.X=t.Bot.X,t.Bot.X=n,e.use_xyz&&(n=t.Top.Z,t.Top.Z=t.Bot.Z,t.Bot.Z=n)},e.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var t=this.m_MinimaList;t!==null;){this.InsertScanbeam(t.Y);var n=t.LeftBound;n!==null&&(n.Curr.X=n.Bot.X,n.Curr.Y=n.Bot.Y,e.use_xyz&&(n.Curr.Z=n.Bot.Z),n.OutIdx=e.ClipperBase.Unassigned),(n=t.RightBound)!==null&&(n.Curr.X=n.Bot.X,n.Curr.Y=n.Bot.Y,e.use_xyz&&(n.Curr.Z=n.Bot.Z),n.OutIdx=e.ClipperBase.Unassigned),t=t.Next}this.m_ActiveEdges=null}},e.ClipperBase.prototype.InsertScanbeam=function(t){if(this.m_Scanbeam===null)this.m_Scanbeam=new e.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=t;else if(t>this.m_Scanbeam.Y){var n=new e.Scanbeam;n.Y=t,n.Next=this.m_Scanbeam,this.m_Scanbeam=n}else{for(var r=this.m_Scanbeam;r.Next!==null&&t<=r.Next.Y;)r=r.Next;if(t===r.Y)return;var i=new e.Scanbeam;i.Y=t,i.Next=r.Next,r.Next=i}},e.ClipperBase.prototype.PopScanbeam=function(e){return this.m_Scanbeam===null?(e.v=0,!1):(e.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},e.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},e.ClipperBase.prototype.CreateOutRec=function(){var t=new e.OutRec;return t.Idx=e.ClipperBase.Unassigned,t.IsHole=!1,t.IsOpen=!1,t.FirstLeft=null,t.Pts=null,t.BottomPt=null,t.PolyNode=null,this.m_PolyOuts.push(t),t.Idx=this.m_PolyOuts.length-1,t},e.ClipperBase.prototype.DisposeOutRec=function(e){var t=this.m_PolyOuts[e];t.Pts=null,t=null,this.m_PolyOuts[e]=null},e.ClipperBase.prototype.UpdateEdgeIntoAEL=function(t){t.NextInLML===null&&e.Error(`UpdateEdgeIntoAEL: invalid call`);var n=t.PrevInAEL,r=t.NextInAEL;return t.NextInLML.OutIdx=t.OutIdx,n===null?this.m_ActiveEdges=t.NextInLML:n.NextInAEL=t.NextInLML,r!==null&&(r.PrevInAEL=t.NextInLML),t.NextInLML.Side=t.Side,t.NextInLML.WindDelta=t.WindDelta,t.NextInLML.WindCnt=t.WindCnt,t.NextInLML.WindCnt2=t.WindCnt2,t=t.NextInLML,t.Curr.X=t.Bot.X,t.Curr.Y=t.Bot.Y,t.PrevInAEL=n,t.NextInAEL=r,e.ClipperBase.IsHorizontal(t)||this.InsertScanbeam(t.Top.Y),t},e.ClipperBase.prototype.SwapPositionsInAEL=function(e,t){if(e.NextInAEL!==e.PrevInAEL&&t.NextInAEL!==t.PrevInAEL){if(e.NextInAEL===t){var n=t.NextInAEL;n!==null&&(n.PrevInAEL=e);var r=e.PrevInAEL;r!==null&&(r.NextInAEL=t),t.PrevInAEL=r,t.NextInAEL=e,e.PrevInAEL=t,e.NextInAEL=n}else if(t.NextInAEL===e){var i=e.NextInAEL;i!==null&&(i.PrevInAEL=t);var a=t.PrevInAEL;a!==null&&(a.NextInAEL=e),e.PrevInAEL=a,e.NextInAEL=t,t.PrevInAEL=e,t.NextInAEL=i}else{var o=e.NextInAEL,s=e.PrevInAEL;e.NextInAEL=t.NextInAEL,e.NextInAEL!==null&&(e.NextInAEL.PrevInAEL=e),e.PrevInAEL=t.PrevInAEL,e.PrevInAEL!==null&&(e.PrevInAEL.NextInAEL=e),t.NextInAEL=o,t.NextInAEL!==null&&(t.NextInAEL.PrevInAEL=t),t.PrevInAEL=s,t.PrevInAEL!==null&&(t.PrevInAEL.NextInAEL=t)}e.PrevInAEL===null?this.m_ActiveEdges=e:t.PrevInAEL===null&&(this.m_ActiveEdges=t)}},e.ClipperBase.prototype.DeleteFromAEL=function(e){var t=e.PrevInAEL,n=e.NextInAEL;(t!==null||n!==null||e===this.m_ActiveEdges)&&(t===null?this.m_ActiveEdges=n:t.NextInAEL=n,n!==null&&(n.PrevInAEL=t),e.NextInAEL=null,e.PrevInAEL=null)},e.Clipper=function(t){t===void 0&&(t=0),this.m_PolyOuts=null,this.m_ClipType=e.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=e.PolyFillType.pftEvenOdd,this.m_SubjFillType=e.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,e.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=[],this.m_IntersectNodeComparer=e.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=[],this.m_Joins=[],this.m_GhostJoins=[],this.ReverseSolution=!!(1&t),this.StrictlySimple=!!(2&t),this.PreserveCollinear=!!(4&t),e.use_xyz&&(this.ZFillFunction=null)},e.Clipper.ioReverseSolution=1,e.Clipper.ioStrictlySimple=2,e.Clipper.ioPreserveCollinear=4,e.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),e.ClipperBase.prototype.Clear.call(this))},e.Clipper.prototype.InsertMaxima=function(t){var n=new e.Maxima;if(n.X=t,this.m_Maxima===null)this.m_Maxima=n,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(t<this.m_Maxima.X)n.Next=this.m_Maxima,n.Prev=null,this.m_Maxima=n;else{for(var r=this.m_Maxima;r.Next!==null&&t>=r.Next.X;)r=r.Next;if(t===r.X)return;n.Next=r.Next,n.Prev=r,r.Next!==null&&(r.Next.Prev=n),r.Next=n}},e.Clipper.prototype.Execute=function(){var t=arguments,n=t.length,r=t[1]instanceof e.PolyTree;if(n===4&&!r){var i=t[0],a=t[1],o=t[2],s=t[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&e.Error(`Error: PolyTree struct is needed for open path clipping.`),this.m_ExecuteLocked=!0,e.Clear(a),this.m_SubjFillType=o,this.m_ClipFillType=s,this.m_ClipType=i,this.m_UsingPolyTree=!1;try{var c=this.ExecuteInternal();c&&this.BuildResult(a)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return c}if(n===4&&r){var i=t[0],l=t[1],o=t[2],s=t[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=o,this.m_ClipFillType=s,this.m_ClipType=i,this.m_UsingPolyTree=!0;try{var c=this.ExecuteInternal();c&&this.BuildResult2(l)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return c}if(n===2&&!r){var i=t[0],a=t[1];return this.Execute(i,a,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}if(n===2&&r){var i=t[0],l=t[1];return this.Execute(i,l,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}},e.Clipper.prototype.FixHoleLinkage=function(e){if(!(e.FirstLeft===null||e.IsHole!==e.FirstLeft.IsHole&&e.FirstLeft.Pts!==null)){for(var t=e.FirstLeft;t!==null&&(t.IsHole===e.IsHole||t.Pts===null);)t=t.FirstLeft;e.FirstLeft=t}},e.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var e={},t={};if(!this.PopScanbeam(e))return!1;for(this.InsertLocalMinimaIntoAEL(e.v);this.PopScanbeam(t)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(t.v))return!1;this.ProcessEdgesAtTopOfScanbeam(t.v),e.v=t.v,this.InsertLocalMinimaIntoAEL(e.v)}for(var n,r=0,i=this.m_PolyOuts.length;r<i;r++)(n=this.m_PolyOuts[r]).Pts===null||n.IsOpen||(n.IsHole^this.ReverseSolution)==this.Area$1(n)>0&&this.ReversePolyPtLinks(n.Pts);for(this.JoinCommonEdges(),r=0,i=this.m_PolyOuts.length;r<i;r++)(n=this.m_PolyOuts[r]).Pts!==null&&(n.IsOpen?this.FixupOutPolyline(n):this.FixupOutPolygon(n));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},e.Clipper.prototype.DisposeAllPolyPts=function(){for(var t=0,n=this.m_PolyOuts.length;t<n;++t)this.DisposeOutRec(t);e.Clear(this.m_PolyOuts)},e.Clipper.prototype.AddJoin=function(t,n,r){var i=new e.Join;i.OutPt1=t,i.OutPt2=n,i.OffPt.X=r.X,i.OffPt.Y=r.Y,e.use_xyz&&(i.OffPt.Z=r.Z),this.m_Joins.push(i)},e.Clipper.prototype.AddGhostJoin=function(t,n){var r=new e.Join;r.OutPt1=t,r.OffPt.X=n.X,r.OffPt.Y=n.Y,e.use_xyz&&(r.OffPt.Z=n.Z),this.m_GhostJoins.push(r)},e.Clipper.prototype.SetZ=function(t,n,r){if(this.ZFillFunction!==null){if(t.Z!==0||this.ZFillFunction===null)return;e.IntPoint.op_Equality(t,n.Bot)?t.Z=n.Bot.Z:e.IntPoint.op_Equality(t,n.Top)?t.Z=n.Top.Z:e.IntPoint.op_Equality(t,r.Bot)?t.Z=r.Bot.Z:e.IntPoint.op_Equality(t,r.Top)?t.Z=r.Top.Z:this.ZFillFunction(n.Bot,n.Top,r.Bot,r.Top,t)}},e.Clipper.prototype.InsertLocalMinimaIntoAEL=function(t){for(var n={},r,i;this.PopLocalMinima(t,n);){r=n.v.LeftBound,i=n.v.RightBound;var a=null;if(r===null?(this.InsertEdgeIntoAEL(i,null),this.SetWindingCount(i),this.IsContributing(i)&&(a=this.AddOutPt(i,i.Bot))):i===null?(this.InsertEdgeIntoAEL(r,null),this.SetWindingCount(r),this.IsContributing(r)&&(a=this.AddOutPt(r,r.Bot)),this.InsertScanbeam(r.Top.Y)):(this.InsertEdgeIntoAEL(r,null),this.InsertEdgeIntoAEL(i,r),this.SetWindingCount(r),i.WindCnt=r.WindCnt,i.WindCnt2=r.WindCnt2,this.IsContributing(r)&&(a=this.AddLocalMinPoly(r,i,r.Bot)),this.InsertScanbeam(r.Top.Y)),i!==null&&(e.ClipperBase.IsHorizontal(i)?(i.NextInLML!==null&&this.InsertScanbeam(i.NextInLML.Top.Y),this.AddEdgeToSEL(i)):this.InsertScanbeam(i.Top.Y)),r!==null&&i!==null){if(a!==null&&e.ClipperBase.IsHorizontal(i)&&this.m_GhostJoins.length>0&&i.WindDelta!==0)for(var o=0,s=this.m_GhostJoins.length;o<s;o++){var c=this.m_GhostJoins[o];this.HorzSegmentsOverlap(c.OutPt1.Pt.X,c.OffPt.X,i.Bot.X,i.Top.X)&&this.AddJoin(c.OutPt1,a,c.OffPt)}if(r.OutIdx>=0&&r.PrevInAEL!==null&&r.PrevInAEL.Curr.X===r.Bot.X&&r.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(r.PrevInAEL.Curr,r.PrevInAEL.Top,r.Curr,r.Top,this.m_UseFullRange)&&r.WindDelta!==0&&r.PrevInAEL.WindDelta!==0){var l=this.AddOutPt(r.PrevInAEL,r.Bot);this.AddJoin(a,l,r.Top)}if(r.NextInAEL!==i){if(i.OutIdx>=0&&i.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(i.PrevInAEL.Curr,i.PrevInAEL.Top,i.Curr,i.Top,this.m_UseFullRange)&&i.WindDelta!==0&&i.PrevInAEL.WindDelta!==0){var l=this.AddOutPt(i.PrevInAEL,i.Bot);this.AddJoin(a,l,i.Top)}var u=r.NextInAEL;if(u!==null)for(;u!==i;)this.IntersectEdges(i,u,r.Curr),u=u.NextInAEL}}}},e.Clipper.prototype.InsertEdgeIntoAEL=function(e,t){if(this.m_ActiveEdges===null)e.PrevInAEL=null,e.NextInAEL=null,this.m_ActiveEdges=e;else if(t===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,e))e.PrevInAEL=null,e.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=e,this.m_ActiveEdges=e;else{for(t===null&&(t=this.m_ActiveEdges);t.NextInAEL!==null&&!this.E2InsertsBeforeE1(t.NextInAEL,e);)t=t.NextInAEL;e.NextInAEL=t.NextInAEL,t.NextInAEL!==null&&(t.NextInAEL.PrevInAEL=e),e.PrevInAEL=t,t.NextInAEL=e}},e.Clipper.prototype.E2InsertsBeforeE1=function(t,n){return n.Curr.X===t.Curr.X?n.Top.Y>t.Top.Y?n.Top.X<e.Clipper.TopX(t,n.Top.Y):t.Top.X>e.Clipper.TopX(n,t.Top.Y):n.Curr.X<t.Curr.X},e.Clipper.prototype.IsEvenOddFillType=function(t){return t.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType===e.PolyFillType.pftEvenOdd:this.m_ClipFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsEvenOddAltFillType=function(t){return t.PolyTyp===e.PolyType.ptSubject?this.m_ClipFillType===e.PolyFillType.pftEvenOdd:this.m_SubjFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsContributing=function(t){var n,r;switch(t.PolyTyp===e.PolyType.ptSubject?(n=this.m_SubjFillType,r=this.m_ClipFillType):(n=this.m_ClipFillType,r=this.m_SubjFillType),n){case e.PolyFillType.pftEvenOdd:if(t.WindDelta===0&&t.WindCnt!==1)return!1;break;case e.PolyFillType.pftNonZero:if(Math.abs(t.WindCnt)!==1)return!1;break;case e.PolyFillType.pftPositive:if(t.WindCnt!==1)return!1;break;default:if(t.WindCnt!==-1)return!1}switch(this.m_ClipType){case e.ClipType.ctIntersection:switch(r){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return t.WindCnt2!==0;case e.PolyFillType.pftPositive:return t.WindCnt2>0;default:return t.WindCnt2<0}case e.ClipType.ctUnion:switch(r){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return t.WindCnt2===0;case e.PolyFillType.pftPositive:return t.WindCnt2<=0;default:return t.WindCnt2>=0}case e.ClipType.ctDifference:if(t.PolyTyp===e.PolyType.ptSubject)switch(r){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return t.WindCnt2===0;case e.PolyFillType.pftPositive:return t.WindCnt2<=0;default:return t.WindCnt2>=0}else switch(r){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return t.WindCnt2!==0;case e.PolyFillType.pftPositive:return t.WindCnt2>0;default:return t.WindCnt2<0}case e.ClipType.ctXor:if(t.WindDelta===0)switch(r){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return t.WindCnt2===0;case e.PolyFillType.pftPositive:return t.WindCnt2<=0;default:return t.WindCnt2>=0}}return!0},e.Clipper.prototype.SetWindingCount=function(t){for(var n=t.PrevInAEL;n!==null&&(n.PolyTyp!==t.PolyTyp||n.WindDelta===0);)n=n.PrevInAEL;if(n===null){var r=t.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;t.WindCnt=t.WindDelta===0?r===e.PolyFillType.pftNegative?-1:1:t.WindDelta,t.WindCnt2=0,n=this.m_ActiveEdges}else if(t.WindDelta===0&&this.m_ClipType!==e.ClipType.ctUnion)t.WindCnt=1,t.WindCnt2=n.WindCnt2,n=n.NextInAEL;else if(this.IsEvenOddFillType(t)){if(t.WindDelta===0){for(var i=!0,a=n.PrevInAEL;a!==null;)a.PolyTyp===n.PolyTyp&&a.WindDelta!==0&&(i=!i),a=a.PrevInAEL;t.WindCnt=+!i}else t.WindCnt=t.WindDelta;t.WindCnt2=n.WindCnt2,n=n.NextInAEL}else t.WindCnt=n.WindCnt*n.WindDelta<0?Math.abs(n.WindCnt)>1?n.WindDelta*t.WindDelta<0?n.WindCnt:n.WindCnt+t.WindDelta:t.WindDelta===0?1:t.WindDelta:t.WindDelta===0?n.WindCnt<0?n.WindCnt-1:n.WindCnt+1:n.WindDelta*t.WindDelta<0?n.WindCnt:n.WindCnt+t.WindDelta,t.WindCnt2=n.WindCnt2,n=n.NextInAEL;if(this.IsEvenOddAltFillType(t))for(;n!==t;)n.WindDelta!==0&&(t.WindCnt2=+(t.WindCnt2===0)),n=n.NextInAEL;else for(;n!==t;)t.WindCnt2+=n.WindDelta,n=n.NextInAEL},e.Clipper.prototype.AddEdgeToSEL=function(e){this.m_SortedEdges===null?(this.m_SortedEdges=e,e.PrevInSEL=null,e.NextInSEL=null):(e.NextInSEL=this.m_SortedEdges,e.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=e,this.m_SortedEdges=e)},e.Clipper.prototype.PopEdgeFromSEL=function(e){if(e.v=this.m_SortedEdges,e.v===null)return!1;var t=e.v;return this.m_SortedEdges=e.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),t.NextInSEL=null,t.PrevInSEL=null,!0},e.Clipper.prototype.CopyAELToSEL=function(){var e=this.m_ActiveEdges;for(this.m_SortedEdges=e;e!==null;)e.PrevInSEL=e.PrevInAEL,e.NextInSEL=e.NextInAEL,e=e.NextInAEL},e.Clipper.prototype.SwapPositionsInSEL=function(e,t){if((e.NextInSEL!==null||e.PrevInSEL!==null)&&(t.NextInSEL!==null||t.PrevInSEL!==null)){if(e.NextInSEL===t){var n=t.NextInSEL;n!==null&&(n.PrevInSEL=e);var r=e.PrevInSEL;r!==null&&(r.NextInSEL=t),t.PrevInSEL=r,t.NextInSEL=e,e.PrevInSEL=t,e.NextInSEL=n}else if(t.NextInSEL===e){var n=e.NextInSEL;n!==null&&(n.PrevInSEL=t);var r=t.PrevInSEL;r!==null&&(r.NextInSEL=e),e.PrevInSEL=r,e.NextInSEL=t,t.PrevInSEL=e,t.NextInSEL=n}else{var n=e.NextInSEL,r=e.PrevInSEL;e.NextInSEL=t.NextInSEL,e.NextInSEL!==null&&(e.NextInSEL.PrevInSEL=e),e.PrevInSEL=t.PrevInSEL,e.PrevInSEL!==null&&(e.PrevInSEL.NextInSEL=e),t.NextInSEL=n,t.NextInSEL!==null&&(t.NextInSEL.PrevInSEL=t),t.PrevInSEL=r,t.PrevInSEL!==null&&(t.PrevInSEL.NextInSEL=t)}e.PrevInSEL===null?this.m_SortedEdges=e:t.PrevInSEL===null&&(this.m_SortedEdges=t)}},e.Clipper.prototype.AddLocalMaxPoly=function(e,t,n){this.AddOutPt(e,n),t.WindDelta===0&&this.AddOutPt(t,n),e.OutIdx===t.OutIdx?(e.OutIdx=-1,t.OutIdx=-1):e.OutIdx<t.OutIdx?this.AppendPolygon(e,t):this.AppendPolygon(t,e)},e.Clipper.prototype.AddLocalMinPoly=function(t,n,r){var i,a,o;if(e.ClipperBase.IsHorizontal(n)||t.Dx>n.Dx?(i=this.AddOutPt(t,r),n.OutIdx=t.OutIdx,t.Side=e.EdgeSide.esLeft,n.Side=e.EdgeSide.esRight,a=t,o=a.PrevInAEL===n?n.PrevInAEL:a.PrevInAEL):(i=this.AddOutPt(n,r),t.OutIdx=n.OutIdx,t.Side=e.EdgeSide.esRight,n.Side=e.EdgeSide.esLeft,a=n,o=a.PrevInAEL===t?t.PrevInAEL:a.PrevInAEL),o!==null&&o.OutIdx>=0&&o.Top.Y<r.Y&&a.Top.Y<r.Y){var s=e.Clipper.TopX(o,r.Y),c=e.Clipper.TopX(a,r.Y);if(s===c&&a.WindDelta!==0&&o.WindDelta!==0&&e.ClipperBase.SlopesEqual5(new e.IntPoint2(s,r.Y),o.Top,new e.IntPoint2(c,r.Y),a.Top,this.m_UseFullRange)){var l=this.AddOutPt(o,r);this.AddJoin(i,l,a.Top)}}return i},e.Clipper.prototype.AddOutPt=function(t,n){if(t.OutIdx<0){var r=this.CreateOutRec();r.IsOpen=t.WindDelta===0;var i=new e.OutPt;return r.Pts=i,i.Idx=r.Idx,i.Pt.X=n.X,i.Pt.Y=n.Y,e.use_xyz&&(i.Pt.Z=n.Z),i.Next=i,i.Prev=i,r.IsOpen||this.SetHoleState(t,r),t.OutIdx=r.Idx,i}var r=this.m_PolyOuts[t.OutIdx],a=r.Pts,o=t.Side===e.EdgeSide.esLeft;if(o&&e.IntPoint.op_Equality(n,a.Pt))return a;if(!o&&e.IntPoint.op_Equality(n,a.Prev.Pt))return a.Prev;var i=new e.OutPt;return i.Idx=r.Idx,i.Pt.X=n.X,i.Pt.Y=n.Y,e.use_xyz&&(i.Pt.Z=n.Z),i.Next=a,i.Prev=a.Prev,i.Prev.Next=i,a.Prev=i,o&&(r.Pts=i),i},e.Clipper.prototype.GetLastOutPt=function(t){var n=this.m_PolyOuts[t.OutIdx];return t.Side===e.EdgeSide.esLeft?n.Pts:n.Pts.Prev},e.Clipper.prototype.SwapPoints=function(t,n){var r=new e.IntPoint1(t.Value);t.Value.X=n.Value.X,t.Value.Y=n.Value.Y,e.use_xyz&&(t.Value.Z=n.Value.Z),n.Value.X=r.X,n.Value.Y=r.Y,e.use_xyz&&(n.Value.Z=r.Z)},e.Clipper.prototype.HorzSegmentsOverlap=function(e,t,n,r){var i;return e>t&&(i=e,e=t,t=i),n>r&&(i=n,n=r,r=i),e<r&&n<t},e.Clipper.prototype.SetHoleState=function(e,t){for(var n=e.PrevInAEL,r=null;n!==null;)n.OutIdx>=0&&n.WindDelta!==0&&(r===null?r=n:r.OutIdx===n.OutIdx&&(r=null)),n=n.PrevInAEL;r===null?(t.FirstLeft=null,t.IsHole=!1):(t.FirstLeft=this.m_PolyOuts[r.OutIdx],t.IsHole=!t.FirstLeft.IsHole)},e.Clipper.prototype.GetDx=function(t,n){return t.Y===n.Y?e.ClipperBase.horizontal:(n.X-t.X)/(n.Y-t.Y)},e.Clipper.prototype.FirstIsBottomPt=function(t,n){for(var r=t.Prev;e.IntPoint.op_Equality(r.Pt,t.Pt)&&r!==t;)r=r.Prev;var i=Math.abs(this.GetDx(t.Pt,r.Pt));for(r=t.Next;e.IntPoint.op_Equality(r.Pt,t.Pt)&&r!==t;)r=r.Next;var a=Math.abs(this.GetDx(t.Pt,r.Pt));for(r=n.Prev;e.IntPoint.op_Equality(r.Pt,n.Pt)&&r!==n;)r=r.Prev;var o=Math.abs(this.GetDx(n.Pt,r.Pt));for(r=n.Next;e.IntPoint.op_Equality(r.Pt,n.Pt)&&r!==n;)r=r.Next;var s=Math.abs(this.GetDx(n.Pt,r.Pt));return Math.max(i,a)===Math.max(o,s)&&Math.min(i,a)===Math.min(o,s)?this.Area(t)>0:i>=o&&i>=s||a>=o&&a>=s},e.Clipper.prototype.GetBottomPt=function(t){for(var n=null,r=t.Next;r!==t;)r.Pt.Y>t.Pt.Y?(t=r,n=null):r.Pt.Y===t.Pt.Y&&r.Pt.X<=t.Pt.X&&(r.Pt.X<t.Pt.X?(n=null,t=r):r.Next!==t&&r.Prev!==t&&(n=r)),r=r.Next;if(n!==null)for(;n!==r;)for(this.FirstIsBottomPt(r,n)||(t=n),n=n.Next;e.IntPoint.op_Inequality(n.Pt,t.Pt);)n=n.Next;return t},e.Clipper.prototype.GetLowermostRec=function(e,t){e.BottomPt===null&&(e.BottomPt=this.GetBottomPt(e.Pts)),t.BottomPt===null&&(t.BottomPt=this.GetBottomPt(t.Pts));var n=e.BottomPt,r=t.BottomPt;return n.Pt.Y>r.Pt.Y?e:n.Pt.Y<r.Pt.Y?t:n.Pt.X<r.Pt.X?e:n.Pt.X>r.Pt.X||n.Next===n?t:r.Next===r||this.FirstIsBottomPt(n,r)?e:t},e.Clipper.prototype.OutRec1RightOfOutRec2=function(e,t){do if((e=e.FirstLeft)===t)return!0;while(e!==null);return!1},e.Clipper.prototype.GetOutRec=function(e){for(var t=this.m_PolyOuts[e];t!==this.m_PolyOuts[t.Idx];)t=this.m_PolyOuts[t.Idx];return t},e.Clipper.prototype.AppendPolygon=function(t,n){var r=this.m_PolyOuts[t.OutIdx],i=this.m_PolyOuts[n.OutIdx],a=this.OutRec1RightOfOutRec2(r,i)?i:this.OutRec1RightOfOutRec2(i,r)?r:this.GetLowermostRec(r,i),o=r.Pts,s=o.Prev,c=i.Pts,l=c.Prev;t.Side===e.EdgeSide.esLeft?n.Side===e.EdgeSide.esLeft?(this.ReversePolyPtLinks(c),c.Next=o,o.Prev=c,s.Next=l,l.Prev=s,r.Pts=l):(l.Next=o,o.Prev=l,c.Prev=s,s.Next=c,r.Pts=c):n.Side===e.EdgeSide.esRight?(this.ReversePolyPtLinks(c),s.Next=l,l.Prev=s,c.Next=o,o.Prev=c):(s.Next=c,c.Prev=s,o.Prev=l,l.Next=o),r.BottomPt=null,a===i&&(i.FirstLeft!==r&&(r.FirstLeft=i.FirstLeft),r.IsHole=i.IsHole),i.Pts=null,i.BottomPt=null,i.FirstLeft=r;var u=t.OutIdx,d=n.OutIdx;t.OutIdx=-1,n.OutIdx=-1;for(var f=this.m_ActiveEdges;f!==null;){if(f.OutIdx===d){f.OutIdx=u,f.Side=t.Side;break}f=f.NextInAEL}i.Idx=r.Idx},e.Clipper.prototype.ReversePolyPtLinks=function(e){if(e!==null){var t=e,n;do n=t.Next,t.Next=t.Prev,t.Prev=n,t=n;while(t!==e)}},e.Clipper.SwapSides=function(e,t){var n=e.Side;e.Side=t.Side,t.Side=n},e.Clipper.SwapPolyIndexes=function(e,t){var n=e.OutIdx;e.OutIdx=t.OutIdx,t.OutIdx=n},e.Clipper.prototype.IntersectEdges=function(t,n,r){var i=t.OutIdx>=0,a=n.OutIdx>=0;if(e.use_xyz&&this.SetZ(r,t,n),e.use_lines&&(t.WindDelta===0||n.WindDelta===0)){if(t.WindDelta===0&&n.WindDelta===0)return;t.PolyTyp===n.PolyTyp&&t.WindDelta!==n.WindDelta&&this.m_ClipType===e.ClipType.ctUnion?t.WindDelta===0?a&&(this.AddOutPt(t,r),i&&(t.OutIdx=-1)):i&&(this.AddOutPt(n,r),a&&(n.OutIdx=-1)):t.PolyTyp!==n.PolyTyp&&(t.WindDelta===0&&Math.abs(n.WindCnt)===1&&(this.m_ClipType!==e.ClipType.ctUnion||n.WindCnt2===0)?(this.AddOutPt(t,r),i&&(t.OutIdx=-1)):n.WindDelta===0&&Math.abs(t.WindCnt)===1&&(this.m_ClipType!==e.ClipType.ctUnion||t.WindCnt2===0)&&(this.AddOutPt(n,r),a&&(n.OutIdx=-1)))}else{if(t.PolyTyp===n.PolyTyp){if(this.IsEvenOddFillType(t)){var o=t.WindCnt;t.WindCnt=n.WindCnt,n.WindCnt=o}else t.WindCnt+n.WindDelta===0?t.WindCnt=-t.WindCnt:t.WindCnt+=n.WindDelta,n.WindCnt-t.WindDelta===0?n.WindCnt=-n.WindCnt:n.WindCnt-=t.WindDelta}else this.IsEvenOddFillType(n)?t.WindCnt2=+(t.WindCnt2===0):t.WindCnt2+=n.WindDelta,this.IsEvenOddFillType(t)?n.WindCnt2=+(n.WindCnt2===0):n.WindCnt2-=t.WindDelta;var s,c,l,u;t.PolyTyp===e.PolyType.ptSubject?(s=this.m_SubjFillType,l=this.m_ClipFillType):(s=this.m_ClipFillType,l=this.m_SubjFillType),n.PolyTyp===e.PolyType.ptSubject?(c=this.m_SubjFillType,u=this.m_ClipFillType):(c=this.m_ClipFillType,u=this.m_SubjFillType);var d,f;switch(s){case e.PolyFillType.pftPositive:d=t.WindCnt;break;case e.PolyFillType.pftNegative:d=-t.WindCnt;break;default:d=Math.abs(t.WindCnt)}switch(c){case e.PolyFillType.pftPositive:f=n.WindCnt;break;case e.PolyFillType.pftNegative:f=-n.WindCnt;break;default:f=Math.abs(n.WindCnt)}if(i&&a)d!==0&&d!==1||f!==0&&f!==1||t.PolyTyp!==n.PolyTyp&&this.m_ClipType!==e.ClipType.ctXor?this.AddLocalMaxPoly(t,n,r):(this.AddOutPt(t,r),this.AddOutPt(n,r),e.Clipper.SwapSides(t,n),e.Clipper.SwapPolyIndexes(t,n));else if(i)(f===0||f===1)&&(this.AddOutPt(t,r),e.Clipper.SwapSides(t,n),e.Clipper.SwapPolyIndexes(t,n));else if(a)(d===0||d===1)&&(this.AddOutPt(n,r),e.Clipper.SwapSides(t,n),e.Clipper.SwapPolyIndexes(t,n));else if((d===0||d===1)&&(f===0||f===1)){var p,m;switch(l){case e.PolyFillType.pftPositive:p=t.WindCnt2;break;case e.PolyFillType.pftNegative:p=-t.WindCnt2;break;default:p=Math.abs(t.WindCnt2)}switch(u){case e.PolyFillType.pftPositive:m=n.WindCnt2;break;case e.PolyFillType.pftNegative:m=-n.WindCnt2;break;default:m=Math.abs(n.WindCnt2)}if(t.PolyTyp!==n.PolyTyp)this.AddLocalMinPoly(t,n,r);else if(d===1&&f===1)switch(this.m_ClipType){case e.ClipType.ctIntersection:p>0&&m>0&&this.AddLocalMinPoly(t,n,r);break;case e.ClipType.ctUnion:p<=0&&m<=0&&this.AddLocalMinPoly(t,n,r);break;case e.ClipType.ctDifference:(t.PolyTyp===e.PolyType.ptClip&&p>0&&m>0||t.PolyTyp===e.PolyType.ptSubject&&p<=0&&m<=0)&&this.AddLocalMinPoly(t,n,r);break;case e.ClipType.ctXor:this.AddLocalMinPoly(t,n,r)}else e.Clipper.SwapSides(t,n)}}},e.Clipper.prototype.DeleteFromSEL=function(e){var t=e.PrevInSEL,n=e.NextInSEL;(t!==null||n!==null||e===this.m_SortedEdges)&&(t===null?this.m_SortedEdges=n:t.NextInSEL=n,n!==null&&(n.PrevInSEL=t),e.NextInSEL=null,e.PrevInSEL=null)},e.Clipper.prototype.ProcessHorizontals=function(){for(var e={};this.PopEdgeFromSEL(e);)this.ProcessHorizontal(e.v)},e.Clipper.prototype.GetHorzDirection=function(t,n){t.Bot.X<t.Top.X?(n.Left=t.Bot.X,n.Right=t.Top.X,n.Dir=e.Direction.dLeftToRight):(n.Left=t.Top.X,n.Right=t.Bot.X,n.Dir=e.Direction.dRightToLeft)},e.Clipper.prototype.ProcessHorizontal=function(t){var n={Dir:null,Left:null,Right:null};this.GetHorzDirection(t,n);for(var r=n.Dir,i=n.Left,a=n.Right,o=t.WindDelta===0,s=t,c=null;s.NextInLML!==null&&e.ClipperBase.IsHorizontal(s.NextInLML);)s=s.NextInLML;s.NextInLML===null&&(c=this.GetMaximaPair(s));var l=this.m_Maxima;if(l!==null){if(r===e.Direction.dLeftToRight){for(;l!==null&&l.X<=t.Bot.X;)l=l.Next;l!==null&&l.X>=s.Top.X&&(l=null)}else{for(;l.Next!==null&&l.Next.X<t.Bot.X;)l=l.Next;l.X<=s.Top.X&&(l=null)}}for(var u=null;;){for(var d=t===s,f=this.GetNextInAEL(t,r);f!==null;){if(l!==null){if(r===e.Direction.dLeftToRight)for(;l!==null&&l.X<f.Curr.X;)t.OutIdx>=0&&!o&&this.AddOutPt(t,new e.IntPoint2(l.X,t.Bot.Y)),l=l.Next;else for(;l!==null&&l.X>f.Curr.X;)t.OutIdx>=0&&!o&&this.AddOutPt(t,new e.IntPoint2(l.X,t.Bot.Y)),l=l.Prev}if(r===e.Direction.dLeftToRight&&f.Curr.X>a||r===e.Direction.dRightToLeft&&f.Curr.X<i||f.Curr.X===t.Top.X&&t.NextInLML!==null&&f.Dx<t.NextInLML.Dx)break;if(t.OutIdx>=0&&!o){e.use_xyz&&(r===e.Direction.dLeftToRight?this.SetZ(f.Curr,t,f):this.SetZ(f.Curr,f,t)),u=this.AddOutPt(t,f.Curr);for(var p=this.m_SortedEdges;p!==null;){if(p.OutIdx>=0&&this.HorzSegmentsOverlap(t.Bot.X,t.Top.X,p.Bot.X,p.Top.X)){var m=this.GetLastOutPt(p);this.AddJoin(m,u,p.Top)}p=p.NextInSEL}this.AddGhostJoin(u,t.Bot)}if(f===c&&d){t.OutIdx>=0&&this.AddLocalMaxPoly(t,c,t.Top),this.DeleteFromAEL(t),this.DeleteFromAEL(c);return}if(r===e.Direction.dLeftToRight){var h=new e.IntPoint2(f.Curr.X,t.Curr.Y);this.IntersectEdges(t,f,h)}else{var h=new e.IntPoint2(f.Curr.X,t.Curr.Y);this.IntersectEdges(f,t,h)}var g=this.GetNextInAEL(f,r);this.SwapPositionsInAEL(t,f),f=g}if(t.NextInLML===null||!e.ClipperBase.IsHorizontal(t.NextInLML))break;(t=this.UpdateEdgeIntoAEL(t)).OutIdx>=0&&this.AddOutPt(t,t.Bot),n={Dir:r,Left:i,Right:a},this.GetHorzDirection(t,n),r=n.Dir,i=n.Left,a=n.Right}if(t.OutIdx>=0&&u===null){u=this.GetLastOutPt(t);for(var p=this.m_SortedEdges;p!==null;){if(p.OutIdx>=0&&this.HorzSegmentsOverlap(t.Bot.X,t.Top.X,p.Bot.X,p.Top.X)){var m=this.GetLastOutPt(p);this.AddJoin(m,u,p.Top)}p=p.NextInSEL}this.AddGhostJoin(u,t.Top)}if(t.NextInLML!==null){if(t.OutIdx>=0){if(u=this.AddOutPt(t,t.Top),(t=this.UpdateEdgeIntoAEL(t)).WindDelta===0)return;var _=t.PrevInAEL,g=t.NextInAEL;if(_!==null&&_.Curr.X===t.Bot.X&&_.Curr.Y===t.Bot.Y&&_.WindDelta===0&&_.OutIdx>=0&&_.Curr.Y>_.Top.Y&&e.ClipperBase.SlopesEqual3(t,_,this.m_UseFullRange)){var m=this.AddOutPt(_,t.Bot);this.AddJoin(u,m,t.Top)}else if(g!==null&&g.Curr.X===t.Bot.X&&g.Curr.Y===t.Bot.Y&&g.WindDelta!==0&&g.OutIdx>=0&&g.Curr.Y>g.Top.Y&&e.ClipperBase.SlopesEqual3(t,g,this.m_UseFullRange)){var m=this.AddOutPt(g,t.Bot);this.AddJoin(u,m,t.Top)}}else t=this.UpdateEdgeIntoAEL(t)}else t.OutIdx>=0&&this.AddOutPt(t,t.Top),this.DeleteFromAEL(t)},e.Clipper.prototype.GetNextInAEL=function(t,n){return n===e.Direction.dLeftToRight?t.NextInAEL:t.PrevInAEL},e.Clipper.prototype.IsMinima=function(e){return e!==null&&e.Prev.NextInLML!==e&&e.Next.NextInLML!==e},e.Clipper.prototype.IsMaxima=function(e,t){return e!==null&&e.Top.Y===t&&e.NextInLML===null},e.Clipper.prototype.IsIntermediate=function(e,t){return e.Top.Y===t&&e.NextInLML!==null},e.Clipper.prototype.GetMaximaPair=function(t){return e.IntPoint.op_Equality(t.Next.Top,t.Top)&&t.Next.NextInLML===null?t.Next:e.IntPoint.op_Equality(t.Prev.Top,t.Top)&&t.Prev.NextInLML===null?t.Prev:null},e.Clipper.prototype.GetMaximaPairEx=function(t){var n=this.GetMaximaPair(t);return n===null||n.OutIdx===e.ClipperBase.Skip||n.NextInAEL===n.PrevInAEL&&!e.ClipperBase.IsHorizontal(n)?null:n},e.Clipper.prototype.ProcessIntersections=function(t){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(t),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,e.Error(`ProcessIntersections error`)}return this.m_SortedEdges=null,!0},e.Clipper.prototype.BuildIntersectList=function(t){if(this.m_ActiveEdges!==null){var n=this.m_ActiveEdges;for(this.m_SortedEdges=n;n!==null;)n.PrevInSEL=n.PrevInAEL,n.NextInSEL=n.NextInAEL,n.Curr.X=e.Clipper.TopX(n,t),n=n.NextInAEL;for(var r=!0;r&&this.m_SortedEdges!==null;){for(r=!1,n=this.m_SortedEdges;n.NextInSEL!==null;){var i=n.NextInSEL,a=new e.IntPoint0;if(n.Curr.X>i.Curr.X){this.IntersectPoint(n,i,a),a.Y<t&&(a=new e.IntPoint2(e.Clipper.TopX(n,t),t));var o=new e.IntersectNode;o.Edge1=n,o.Edge2=i,o.Pt.X=a.X,o.Pt.Y=a.Y,e.use_xyz&&(o.Pt.Z=a.Z),this.m_IntersectList.push(o),this.SwapPositionsInSEL(n,i),r=!0}else n=i}if(n.PrevInSEL!==null)n.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},e.Clipper.prototype.EdgesAdjacent=function(e){return e.Edge1.NextInSEL===e.Edge2||e.Edge1.PrevInSEL===e.Edge2},e.Clipper.IntersectNodeSort=function(e,t){return t.Pt.Y-e.Pt.Y},e.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var e=this.m_IntersectList.length,t=0;t<e;t++){if(!this.EdgesAdjacent(this.m_IntersectList[t])){for(var n=t+1;n<e&&!this.EdgesAdjacent(this.m_IntersectList[n]);)n++;if(n===e)return!1;var r=this.m_IntersectList[t];this.m_IntersectList[t]=this.m_IntersectList[n],this.m_IntersectList[n]=r}this.SwapPositionsInSEL(this.m_IntersectList[t].Edge1,this.m_IntersectList[t].Edge2)}return!0},e.Clipper.prototype.ProcessIntersectList=function(){for(var e=0,t=this.m_IntersectList.length;e<t;e++){var n=this.m_IntersectList[e];this.IntersectEdges(n.Edge1,n.Edge2,n.Pt),this.SwapPositionsInAEL(n.Edge1,n.Edge2)}this.m_IntersectList.length=0};var N=function(e){return e<0?Math.ceil(e-.5):Math.round(e)},P=function(e){return e<0?Math.ceil(e-.5):Math.floor(e+.5)},F=function(e){return e<0?-Math.round(Math.abs(e)):Math.round(e)},ee=function(e){return e<0?(e-=.5)<-0x80000000?Math.ceil(e):e|0:(e+=.5)>0x7fffffff?Math.floor(e):e|0};o.msie?e.Clipper.Round=N:o.chromium?e.Clipper.Round=F:o.safari?e.Clipper.Round=ee:e.Clipper.Round=P,e.Clipper.TopX=function(t,n){return n===t.Top.Y?t.Top.X:t.Bot.X+e.Clipper.Round(t.Dx*(n-t.Bot.Y))},e.Clipper.prototype.IntersectPoint=function(t,n,r){r.X=0,r.Y=0;var i,a;if(t.Dx===n.Dx)r.Y=t.Curr.Y,r.X=e.Clipper.TopX(t,r.Y);else{if(t.Delta.X===0)r.X=t.Bot.X,e.ClipperBase.IsHorizontal(n)?r.Y=n.Bot.Y:(a=n.Bot.Y-n.Bot.X/n.Dx,r.Y=e.Clipper.Round(r.X/n.Dx+a));else if(n.Delta.X===0)r.X=n.Bot.X,e.ClipperBase.IsHorizontal(t)?r.Y=t.Bot.Y:(i=t.Bot.Y-t.Bot.X/t.Dx,r.Y=e.Clipper.Round(r.X/t.Dx+i));else{i=t.Bot.X-t.Bot.Y*t.Dx,a=n.Bot.X-n.Bot.Y*n.Dx;var o=(a-i)/(t.Dx-n.Dx);r.Y=e.Clipper.Round(o),r.X=Math.abs(t.Dx)<Math.abs(n.Dx)?e.Clipper.Round(t.Dx*o+i):e.Clipper.Round(n.Dx*o+a)}if(r.Y<t.Top.Y||r.Y<n.Top.Y){if(t.Top.Y>n.Top.Y)return r.Y=t.Top.Y,r.X=e.Clipper.TopX(n,t.Top.Y),r.X<t.Top.X;r.Y=n.Top.Y,r.X=Math.abs(t.Dx)<Math.abs(n.Dx)?e.Clipper.TopX(t,r.Y):e.Clipper.TopX(n,r.Y)}r.Y>t.Curr.Y&&(r.Y=t.Curr.Y,r.X=Math.abs(t.Dx)>Math.abs(n.Dx)?e.Clipper.TopX(n,r.Y):e.Clipper.TopX(t,r.Y))}},e.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(t){for(var n=this.m_ActiveEdges;n!==null;){var r=this.IsMaxima(n,t);if(r){var i=this.GetMaximaPairEx(n);r=i===null||!e.ClipperBase.IsHorizontal(i)}if(r){this.StrictlySimple&&this.InsertMaxima(n.Top.X);var a=n.PrevInAEL;this.DoMaxima(n),n=a===null?this.m_ActiveEdges:a.NextInAEL}else{if(this.IsIntermediate(n,t)&&e.ClipperBase.IsHorizontal(n.NextInLML)?((n=this.UpdateEdgeIntoAEL(n)).OutIdx>=0&&this.AddOutPt(n,n.Bot),this.AddEdgeToSEL(n)):(n.Curr.X=e.Clipper.TopX(n,t),n.Curr.Y=t),e.use_xyz&&(n.Top.Y===t?n.Curr.Z=n.Top.Z:n.Bot.Y===t?n.Curr.Z=n.Bot.Z:n.Curr.Z=0),this.StrictlySimple){var a=n.PrevInAEL;if(n.OutIdx>=0&&n.WindDelta!==0&&a!==null&&a.OutIdx>=0&&a.Curr.X===n.Curr.X&&a.WindDelta!==0){var o=new e.IntPoint1(n.Curr);e.use_xyz&&this.SetZ(o,a,n);var s=this.AddOutPt(a,o),c=this.AddOutPt(n,o);this.AddJoin(s,c,o)}}n=n.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,n=this.m_ActiveEdges;n!==null;){if(this.IsIntermediate(n,t)){var s=null;n.OutIdx>=0&&(s=this.AddOutPt(n,n.Top)),n=this.UpdateEdgeIntoAEL(n);var a=n.PrevInAEL,l=n.NextInAEL;if(a!==null&&a.Curr.X===n.Bot.X&&a.Curr.Y===n.Bot.Y&&s!==null&&a.OutIdx>=0&&a.Curr.Y===a.Top.Y&&e.ClipperBase.SlopesEqual5(n.Curr,n.Top,a.Curr,a.Top,this.m_UseFullRange)&&n.WindDelta!==0&&a.WindDelta!==0){var c=this.AddOutPt(ePrev2,n.Bot);this.AddJoin(s,c,n.Top)}else if(l!==null&&l.Curr.X===n.Bot.X&&l.Curr.Y===n.Bot.Y&&s!==null&&l.OutIdx>=0&&l.Curr.Y===l.Top.Y&&e.ClipperBase.SlopesEqual5(n.Curr,n.Top,l.Curr,l.Top,this.m_UseFullRange)&&n.WindDelta!==0&&l.WindDelta!==0){var c=this.AddOutPt(l,n.Bot);this.AddJoin(s,c,n.Top)}}n=n.NextInAEL}},e.Clipper.prototype.DoMaxima=function(t){var n=this.GetMaximaPairEx(t);if(n===null)t.OutIdx>=0&&this.AddOutPt(t,t.Top),this.DeleteFromAEL(t);else{for(var r=t.NextInAEL;r!==null&&r!==n;)this.IntersectEdges(t,r,t.Top),this.SwapPositionsInAEL(t,r),r=t.NextInAEL;t.OutIdx===-1&&n.OutIdx===-1?(this.DeleteFromAEL(t),this.DeleteFromAEL(n)):t.OutIdx>=0&&n.OutIdx>=0?(t.OutIdx>=0&&this.AddLocalMaxPoly(t,n,t.Top),this.DeleteFromAEL(t),this.DeleteFromAEL(n)):e.use_lines&&t.WindDelta===0?(t.OutIdx>=0&&(this.AddOutPt(t,t.Top),t.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(t),n.OutIdx>=0&&(this.AddOutPt(n,t.Top),n.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(n)):e.Error(`DoMaxima error`)}},e.Clipper.ReversePaths=function(e){for(var t=0,n=e.length;t<n;t++)e[t].reverse()},e.Clipper.Orientation=function(t){return e.Clipper.Area(t)>=0},e.Clipper.prototype.PointCount=function(e){if(e===null)return 0;var t=0,n=e;do t++,n=n.Next;while(n!==e);return t},e.Clipper.prototype.BuildResult=function(t){e.Clear(t);for(var n=0,r=this.m_PolyOuts.length;n<r;n++){var i=this.m_PolyOuts[n];if(i.Pts!==null){var a=i.Pts.Prev,o=this.PointCount(a);if(!(o<2)){for(var s=Array(o),c=0;c<o;c++)s[c]=a.Pt,a=a.Prev;t.push(s)}}}},e.Clipper.prototype.BuildResult2=function(t){t.Clear();for(var n=0,r=this.m_PolyOuts.length;n<r;n++){var i=this.m_PolyOuts[n],a=this.PointCount(i.Pts);if(!(i.IsOpen&&a<2||!i.IsOpen&&a<3)){this.FixHoleLinkage(i);var o=new e.PolyNode;t.m_AllPolys.push(o),i.PolyNode=o,o.m_polygon.length=a;for(var s=i.Pts.Prev,c=0;c<a;c++)o.m_polygon[c]=s.Pt,s=s.Prev}}for(var n=0,r=this.m_PolyOuts.length;n<r;n++){var i=this.m_PolyOuts[n];i.PolyNode!==null&&(i.IsOpen?(i.PolyNode.IsOpen=!0,t.AddChild(i.PolyNode)):i.FirstLeft!==null&&i.FirstLeft.PolyNode!==null?i.FirstLeft.PolyNode.AddChild(i.PolyNode):t.AddChild(i.PolyNode))}},e.Clipper.prototype.FixupOutPolyline=function(t){for(var n=t.Pts,r=n.Prev;n!==r;)if(n=n.Next,e.IntPoint.op_Equality(n.Pt,n.Prev.Pt)){n===r&&(r=n.Prev);var i=n.Prev;i.Next=n.Next,n.Next.Prev=i,n=i}n===n.Prev&&(t.Pts=null)},e.Clipper.prototype.FixupOutPolygon=function(t){var n=null;t.BottomPt=null;for(var r=t.Pts,i=this.PreserveCollinear||this.StrictlySimple;;){if(r.Prev===r||r.Prev===r.Next){t.Pts=null;return}if(e.IntPoint.op_Equality(r.Pt,r.Next.Pt)||e.IntPoint.op_Equality(r.Pt,r.Prev.Pt)||e.ClipperBase.SlopesEqual4(r.Prev.Pt,r.Pt,r.Next.Pt,this.m_UseFullRange)&&(!i||!this.Pt2IsBetweenPt1AndPt3(r.Prev.Pt,r.Pt,r.Next.Pt)))n=null,r.Prev.Next=r.Next,r.Next.Prev=r.Prev,r=r.Prev;else if(r===n)break;else n===null&&(n=r),r=r.Next}t.Pts=r},e.Clipper.prototype.DupOutPt=function(t,n){var r=new e.OutPt;return r.Pt.X=t.Pt.X,r.Pt.Y=t.Pt.Y,e.use_xyz&&(r.Pt.Z=t.Pt.Z),r.Idx=t.Idx,n?(r.Next=t.Next,r.Prev=t,t.Next.Prev=r,t.Next=r):(r.Prev=t.Prev,r.Next=t,t.Prev.Next=r,t.Prev=r),r},e.Clipper.prototype.GetOverlap=function(e,t,n,r,i){return e<t?n<r?(i.Left=Math.max(e,n),i.Right=Math.min(t,r)):(i.Left=Math.max(e,r),i.Right=Math.min(t,n)):n<r?(i.Left=Math.max(t,n),i.Right=Math.min(e,r)):(i.Left=Math.max(t,r),i.Right=Math.min(e,n)),i.Left<i.Right},e.Clipper.prototype.JoinHorz=function(t,n,r,i,a,o){var s=t.Pt.X>n.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight,c=r.Pt.X>i.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight;if(s===c)return!1;if(s===e.Direction.dLeftToRight){for(;t.Next.Pt.X<=a.X&&t.Next.Pt.X>=t.Pt.X&&t.Next.Pt.Y===a.Y;)t=t.Next;o&&t.Pt.X!==a.X&&(t=t.Next),n=this.DupOutPt(t,!o),e.IntPoint.op_Inequality(n.Pt,a)&&(t=n,t.Pt.X=a.X,t.Pt.Y=a.Y,e.use_xyz&&(t.Pt.Z=a.Z),n=this.DupOutPt(t,!o))}else{for(;t.Next.Pt.X>=a.X&&t.Next.Pt.X<=t.Pt.X&&t.Next.Pt.Y===a.Y;)t=t.Next;!o&&t.Pt.X!==a.X&&(t=t.Next),n=this.DupOutPt(t,o),e.IntPoint.op_Inequality(n.Pt,a)&&(t=n,t.Pt.X=a.X,t.Pt.Y=a.Y,e.use_xyz&&(t.Pt.Z=a.Z),n=this.DupOutPt(t,o))}if(c===e.Direction.dLeftToRight){for(;r.Next.Pt.X<=a.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===a.Y;)r=r.Next;o&&r.Pt.X!==a.X&&(r=r.Next),i=this.DupOutPt(r,!o),e.IntPoint.op_Inequality(i.Pt,a)&&(r=i,r.Pt.X=a.X,r.Pt.Y=a.Y,e.use_xyz&&(r.Pt.Z=a.Z),i=this.DupOutPt(r,!o))}else{for(;r.Next.Pt.X>=a.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===a.Y;)r=r.Next;!o&&r.Pt.X!==a.X&&(r=r.Next),i=this.DupOutPt(r,o),e.IntPoint.op_Inequality(i.Pt,a)&&(r=i,r.Pt.X=a.X,r.Pt.Y=a.Y,e.use_xyz&&(r.Pt.Z=a.Z),i=this.DupOutPt(r,o))}return s===e.Direction.dLeftToRight===o?(t.Prev=r,r.Next=t,n.Next=i,i.Prev=n):(t.Next=r,r.Prev=t,n.Prev=i,i.Next=n),!0},e.Clipper.prototype.JoinPoints=function(t,n,r){var i=t.OutPt1,a=new e.OutPt,o=t.OutPt2,s=new e.OutPt,c=t.OutPt1.Pt.Y===t.OffPt.Y;if(c&&e.IntPoint.op_Equality(t.OffPt,t.OutPt1.Pt)&&e.IntPoint.op_Equality(t.OffPt,t.OutPt2.Pt)){if(n!==r)return!1;for(a=t.OutPt1.Next;a!==i&&e.IntPoint.op_Equality(a.Pt,t.OffPt);)a=a.Next;var l=a.Pt.Y>t.OffPt.Y;for(s=t.OutPt2.Next;s!==o&&e.IntPoint.op_Equality(s.Pt,t.OffPt);)s=s.Next;return l===s.Pt.Y>t.OffPt.Y?!1:l?(a=this.DupOutPt(i,!1),s=this.DupOutPt(o,!0),i.Prev=o,o.Next=i,a.Next=s,s.Prev=a,t.OutPt1=i,t.OutPt2=a,!0):(a=this.DupOutPt(i,!0),s=this.DupOutPt(o,!1),i.Next=o,o.Prev=i,a.Prev=s,s.Next=a,t.OutPt1=i,t.OutPt2=a,!0)}if(c){for(a=i;i.Prev.Pt.Y===i.Pt.Y&&i.Prev!==a&&i.Prev!==o;)i=i.Prev;for(;a.Next.Pt.Y===a.Pt.Y&&a.Next!==i&&a.Next!==o;)a=a.Next;if(a.Next===i||a.Next===o)return!1;for(s=o;o.Prev.Pt.Y===o.Pt.Y&&o.Prev!==s&&o.Prev!==a;)o=o.Prev;for(;s.Next.Pt.Y===s.Pt.Y&&s.Next!==o&&s.Next!==i;)s=s.Next;if(s.Next===o||s.Next===i)return!1;var u={Left:null,Right:null};if(!this.GetOverlap(i.Pt.X,a.Pt.X,o.Pt.X,s.Pt.X,u))return!1;var d=u.Left,f=u.Right,p=new e.IntPoint0,m;return i.Pt.X>=d&&i.Pt.X<=f?(p.X=i.Pt.X,p.Y=i.Pt.Y,e.use_xyz&&(p.Z=i.Pt.Z),m=i.Pt.X>a.Pt.X):o.Pt.X>=d&&o.Pt.X<=f?(p.X=o.Pt.X,p.Y=o.Pt.Y,e.use_xyz&&(p.Z=o.Pt.Z),m=o.Pt.X>s.Pt.X):a.Pt.X>=d&&a.Pt.X<=f?(p.X=a.Pt.X,p.Y=a.Pt.Y,e.use_xyz&&(p.Z=a.Pt.Z),m=a.Pt.X>i.Pt.X):(p.X=s.Pt.X,p.Y=s.Pt.Y,e.use_xyz&&(p.Z=s.Pt.Z),m=s.Pt.X>o.Pt.X),t.OutPt1=i,t.OutPt2=o,this.JoinHorz(i,a,o,s,p,m)}for(a=i.Next;e.IntPoint.op_Equality(a.Pt,i.Pt)&&a!==i;)a=a.Next;var h=a.Pt.Y>i.Pt.Y||!e.ClipperBase.SlopesEqual4(i.Pt,a.Pt,t.OffPt,this.m_UseFullRange);if(h){for(a=i.Prev;e.IntPoint.op_Equality(a.Pt,i.Pt)&&a!==i;)a=a.Prev;if(a.Pt.Y>i.Pt.Y||!e.ClipperBase.SlopesEqual4(i.Pt,a.Pt,t.OffPt,this.m_UseFullRange))return!1}for(s=o.Next;e.IntPoint.op_Equality(s.Pt,o.Pt)&&s!==o;)s=s.Next;var g=s.Pt.Y>o.Pt.Y||!e.ClipperBase.SlopesEqual4(o.Pt,s.Pt,t.OffPt,this.m_UseFullRange);if(g){for(s=o.Prev;e.IntPoint.op_Equality(s.Pt,o.Pt)&&s!==o;)s=s.Prev;if(s.Pt.Y>o.Pt.Y||!e.ClipperBase.SlopesEqual4(o.Pt,s.Pt,t.OffPt,this.m_UseFullRange))return!1}return a===i||s===o||a===s||n===r&&h===g?!1:h?(a=this.DupOutPt(i,!1),s=this.DupOutPt(o,!0),i.Prev=o,o.Next=i,a.Next=s,s.Prev=a,t.OutPt1=i,t.OutPt2=a,!0):(a=this.DupOutPt(i,!0),s=this.DupOutPt(o,!1),i.Next=o,o.Prev=i,a.Prev=s,s.Next=a,t.OutPt1=i,t.OutPt2=a,!0)},e.Clipper.GetBounds=function(t){for(var n=0,r=t.length;n<r&&t[n].length===0;)n++;if(n===r)return new e.IntRect(0,0,0,0);var i=new e.IntRect;for(i.left=t[n][0].X,i.right=i.left,i.top=t[n][0].Y,i.bottom=i.top;n<r;n++)for(var a=0,o=t[n].length;a<o;a++)t[n][a].X<i.left?i.left=t[n][a].X:t[n][a].X>i.right&&(i.right=t[n][a].X),t[n][a].Y<i.top?i.top=t[n][a].Y:t[n][a].Y>i.bottom&&(i.bottom=t[n][a].Y);return i},e.Clipper.prototype.GetBounds2=function(t){var n=t,r=new e.IntRect;for(r.left=t.Pt.X,r.right=t.Pt.X,r.top=t.Pt.Y,r.bottom=t.Pt.Y,t=t.Next;t!==n;)t.Pt.X<r.left&&(r.left=t.Pt.X),t.Pt.X>r.right&&(r.right=t.Pt.X),t.Pt.Y<r.top&&(r.top=t.Pt.Y),t.Pt.Y>r.bottom&&(r.bottom=t.Pt.Y),t=t.Next;return r},e.Clipper.PointInPolygon=function(e,t){var n=0,r=t.length;if(r<3)return 0;for(var i=t[0],a=1;a<=r;++a){var o=a===r?t[0]:t[a];if(o.Y===e.Y&&(o.X===e.X||i.Y===e.Y&&o.X>e.X==i.X<e.X))return-1;if(i.Y<e.Y!=o.Y<e.Y){if(i.X>=e.X){if(o.X>e.X)n=1-n;else{var s=(i.X-e.X)*(o.Y-e.Y)-(o.X-e.X)*(i.Y-e.Y);if(s===0)return-1;s>0==o.Y>i.Y&&(n=1-n)}}else if(o.X>e.X){var s=(i.X-e.X)*(o.Y-e.Y)-(o.X-e.X)*(i.Y-e.Y);if(s===0)return-1;s>0==o.Y>i.Y&&(n=1-n)}}i=o}return n},e.Clipper.prototype.PointInPolygon=function(e,t){var n=0,r=t,i=e.X,a=e.Y,o=t.Pt.X,s=t.Pt.Y;do{t=t.Next;var c=t.Pt.X,l=t.Pt.Y;if(l===a&&(c===i||s===a&&c>i==o<i))return-1;if(s<a!=l<a){if(o>=i){if(c>i)n=1-n;else{var u=(o-i)*(l-a)-(c-i)*(s-a);if(u===0)return-1;u>0==l>s&&(n=1-n)}}else if(c>i){var u=(o-i)*(l-a)-(c-i)*(s-a);if(u===0)return-1;u>0==l>s&&(n=1-n)}}o=c,s=l}while(r!==t);return n},e.Clipper.prototype.Poly2ContainsPoly1=function(e,t){var n=e;do{var r=this.PointInPolygon(n.Pt,t);if(r>=0)return r>0;n=n.Next}while(n!==e);return!0},e.Clipper.prototype.FixupFirstLefts1=function(t,n){for(var r,i,a=0,o=this.m_PolyOuts.length;a<o;a++)r=this.m_PolyOuts[a],i=e.Clipper.ParseFirstLeft(r.FirstLeft),r.Pts!==null&&i===t&&this.Poly2ContainsPoly1(r.Pts,n.Pts)&&(r.FirstLeft=n)},e.Clipper.prototype.FixupFirstLefts2=function(t,n){for(var r=n.FirstLeft,i,a,o=0,s=this.m_PolyOuts.length;o<s;o++)(i=this.m_PolyOuts[o]).Pts!==null&&i!==n&&i!==t&&((a=e.Clipper.ParseFirstLeft(i.FirstLeft))===r||a===t||a===n)&&(this.Poly2ContainsPoly1(i.Pts,t.Pts)?i.FirstLeft=t:this.Poly2ContainsPoly1(i.Pts,n.Pts)?i.FirstLeft=n:(i.FirstLeft===t||i.FirstLeft===n)&&(i.FirstLeft=r))},e.Clipper.prototype.FixupFirstLefts3=function(t,n){for(var r,i,a=0,o=this.m_PolyOuts.length;a<o;a++)r=this.m_PolyOuts[a],i=e.Clipper.ParseFirstLeft(r.FirstLeft),r.Pts!==null&&i===t&&(r.FirstLeft=n)},e.Clipper.ParseFirstLeft=function(e){for(;e!==null&&e.Pts===null;)e=e.FirstLeft;return e},e.Clipper.prototype.JoinCommonEdges=function(){for(var e=0,t=this.m_Joins.length;e<t;e++){var n=this.m_Joins[e],r=this.GetOutRec(n.OutPt1.Idx),i=this.GetOutRec(n.OutPt2.Idx);if(r.Pts!==null&&i.Pts!==null&&!(r.IsOpen||i.IsOpen)){var a=r===i?r:this.OutRec1RightOfOutRec2(r,i)?i:this.OutRec1RightOfOutRec2(i,r)?r:this.GetLowermostRec(r,i);this.JoinPoints(n,r,i)&&(r===i?(r.Pts=n.OutPt1,r.BottomPt=null,i=this.CreateOutRec(),i.Pts=n.OutPt2,this.UpdateOutPtIdxs(i),this.Poly2ContainsPoly1(i.Pts,r.Pts)?(i.IsHole=!r.IsHole,i.FirstLeft=r,this.m_UsingPolyTree&&this.FixupFirstLefts2(i,r),(i.IsHole^this.ReverseSolution)==this.Area$1(i)>0&&this.ReversePolyPtLinks(i.Pts)):this.Poly2ContainsPoly1(r.Pts,i.Pts)?(i.IsHole=r.IsHole,r.IsHole=!i.IsHole,i.FirstLeft=r.FirstLeft,r.FirstLeft=i,this.m_UsingPolyTree&&this.FixupFirstLefts2(r,i),(r.IsHole^this.ReverseSolution)==this.Area$1(r)>0&&this.ReversePolyPtLinks(r.Pts)):(i.IsHole=r.IsHole,i.FirstLeft=r.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(r,i))):(i.Pts=null,i.BottomPt=null,i.Idx=r.Idx,r.IsHole=a.IsHole,a===i&&(r.FirstLeft=i.FirstLeft),i.FirstLeft=r,this.m_UsingPolyTree&&this.FixupFirstLefts3(i,r)))}}},e.Clipper.prototype.UpdateOutPtIdxs=function(e){var t=e.Pts;do t.Idx=e.Idx,t=t.Prev;while(t!==e.Pts)},e.Clipper.prototype.DoSimplePolygons=function(){for(var t=0;t<this.m_PolyOuts.length;){var n=this.m_PolyOuts[t++],r=n.Pts;if(!(r===null||n.IsOpen))do{for(var i=r.Next;i!==n.Pts;){if(e.IntPoint.op_Equality(r.Pt,i.Pt)&&i.Next!==r&&i.Prev!==r){var a=r.Prev,o=i.Prev;r.Prev=o,o.Next=r,i.Prev=a,a.Next=i,n.Pts=r;var s=this.CreateOutRec();s.Pts=i,this.UpdateOutPtIdxs(s),this.Poly2ContainsPoly1(s.Pts,n.Pts)?(s.IsHole=!n.IsHole,s.FirstLeft=n,this.m_UsingPolyTree&&this.FixupFirstLefts2(s,n)):this.Poly2ContainsPoly1(n.Pts,s.Pts)?(s.IsHole=n.IsHole,n.IsHole=!s.IsHole,s.FirstLeft=n.FirstLeft,n.FirstLeft=s,this.m_UsingPolyTree&&this.FixupFirstLefts2(n,s)):(s.IsHole=n.IsHole,s.FirstLeft=n.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(n,s)),i=r}i=i.Next}r=r.Next}while(r!==n.Pts)}},e.Clipper.Area=function(e){if(!Array.isArray(e))return 0;var t=e.length;if(t<3)return 0;for(var n=0,r=0,i=t-1;r<t;++r)n+=(e[i].X+e[r].X)*(e[i].Y-e[r].Y),i=r;return-n*.5},e.Clipper.prototype.Area=function(e){var t=e;if(e===null)return 0;var n=0;do n+=(e.Prev.Pt.X+e.Pt.X)*(e.Prev.Pt.Y-e.Pt.Y),e=e.Next;while(e!==t);return n*.5},e.Clipper.prototype.Area$1=function(e){return this.Area(e.Pts)},e.Clipper.SimplifyPolygon=function(t,n){var r=[],i=new e.Clipper(0);return i.StrictlySimple=!0,i.AddPath(t,e.PolyType.ptSubject,!0),i.Execute(e.ClipType.ctUnion,r,n,n),r},e.Clipper.SimplifyPolygons=function(t,n){n===void 0&&(n=e.PolyFillType.pftEvenOdd);var r=[],i=new e.Clipper(0);return i.StrictlySimple=!0,i.AddPaths(t,e.PolyType.ptSubject,!0),i.Execute(e.ClipType.ctUnion,r,n,n),r},e.Clipper.DistanceSqrd=function(e,t){var n=e.X-t.X,r=e.Y-t.Y;return n*n+r*r},e.Clipper.DistanceFromLineSqrd=function(e,t,n){var r=t.Y-n.Y,i=n.X-t.X,a=r*t.X+i*t.Y;return(a=r*e.X+i*e.Y-a)*a/(r*r+i*i)},e.Clipper.SlopesNearCollinear=function(t,n,r,i){return Math.abs(t.X-n.X)>Math.abs(t.Y-n.Y)?t.X>n.X==t.X<r.X?e.Clipper.DistanceFromLineSqrd(t,n,r)<i:n.X>t.X==n.X<r.X?e.Clipper.DistanceFromLineSqrd(n,t,r)<i:e.Clipper.DistanceFromLineSqrd(r,t,n)<i:t.Y>n.Y==t.Y<r.Y?e.Clipper.DistanceFromLineSqrd(t,n,r)<i:n.Y>t.Y==n.Y<r.Y?e.Clipper.DistanceFromLineSqrd(n,t,r)<i:e.Clipper.DistanceFromLineSqrd(r,t,n)<i},e.Clipper.PointsAreClose=function(e,t,n){var r=e.X-t.X,i=e.Y-t.Y;return r*r+i*i<=n},e.Clipper.ExcludeOp=function(e){var t=e.Prev;return t.Next=e.Next,e.Next.Prev=t,t.Idx=0,t},e.Clipper.CleanPolygon=function(t,n){n===void 0&&(n=1.415);var r=t.length;if(r===0)return[];for(var i=Array(r),a=0;a<r;++a)i[a]=new e.OutPt;for(var a=0;a<r;++a)i[a].Pt=t[a],i[a].Next=i[(a+1)%r],i[a].Next.Prev=i[a],i[a].Idx=0;for(var o=n*n,s=i[0];s.Idx===0&&s.Next!==s.Prev;)e.Clipper.PointsAreClose(s.Pt,s.Prev.Pt,o)?(s=e.Clipper.ExcludeOp(s),r--):e.Clipper.PointsAreClose(s.Prev.Pt,s.Next.Pt,o)?(e.Clipper.ExcludeOp(s.Next),s=e.Clipper.ExcludeOp(s),r-=2):e.Clipper.SlopesNearCollinear(s.Prev.Pt,s.Pt,s.Next.Pt,o)?(s=e.Clipper.ExcludeOp(s),r--):(s.Idx=1,s=s.Next);r<3&&(r=0);for(var c=Array(r),a=0;a<r;++a)c[a]=new e.IntPoint1(s.Pt),s=s.Next;return i=null,c},e.Clipper.CleanPolygons=function(t,n){for(var r=Array(t.length),i=0,a=t.length;i<a;i++)r[i]=e.Clipper.CleanPolygon(t[i],n);return r},e.Clipper.Minkowski=function(t,n,r,i){var a=+!!i,o=t.length,s=n.length,c=[];if(r)for(var l=0;l<s;l++){for(var u=Array(o),d=0,f=t.length,p=t[d];d<f;d++,p=t[d])u[d]=new e.IntPoint2(n[l].X+p.X,n[l].Y+p.Y);c.push(u)}else for(var l=0;l<s;l++){for(var u=Array(o),d=0,f=t.length,p=t[d];d<f;d++,p=t[d])u[d]=new e.IntPoint2(n[l].X-p.X,n[l].Y-p.Y);c.push(u)}for(var m=[],l=0;l<s-1+a;l++)for(var d=0;d<o;d++){var h=[];h.push(c[l%s][d%o]),h.push(c[(l+1)%s][d%o]),h.push(c[(l+1)%s][(d+1)%o]),h.push(c[l%s][(d+1)%o]),e.Clipper.Orientation(h)||h.reverse(),m.push(h)}return m},e.Clipper.MinkowskiSum=function(t,n,r){if(n[0]instanceof Array){for(var i=n,a=new e.Paths,o=new e.Clipper,s=0;s<i.length;++s){var c=e.Clipper.Minkowski(t,i[s],!0,r);if(o.AddPaths(c,e.PolyType.ptSubject,!0),r){var l=e.Clipper.TranslatePath(i[s],t[0]);o.AddPath(l,e.PolyType.ptClip,!0)}}return o.Execute(e.ClipType.ctUnion,a,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),a}var l=n,i=e.Clipper.Minkowski(t,l,!0,r),o=new e.Clipper;return o.AddPaths(i,e.PolyType.ptSubject,!0),o.Execute(e.ClipType.ctUnion,i,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),i},e.Clipper.TranslatePath=function(t,n){for(var r=new e.Path,i=0;i<t.length;i++)r.push(new e.IntPoint2(t[i].X+n.X,t[i].Y+n.Y));return r},e.Clipper.MinkowskiDiff=function(t,n){var r=e.Clipper.Minkowski(t,n,!1,!0),i=new e.Clipper;return i.AddPaths(r,e.PolyType.ptSubject,!0),i.Execute(e.ClipType.ctUnion,r,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),r},e.Clipper.PolyTreeToPaths=function(t){var n=[];return e.Clipper.AddPolyNodeToPaths(t,e.Clipper.NodeType.ntAny,n),n},e.Clipper.AddPolyNodeToPaths=function(t,n,r){var i=!0;switch(n){case e.Clipper.NodeType.ntOpen:return;case e.Clipper.NodeType.ntClosed:i=!t.IsOpen}t.m_polygon.length>0&&i&&r.push(t.m_polygon);for(var a=0,o=t.Childs(),s=o.length,c=o[a];a<s;a++,c=o[a])e.Clipper.AddPolyNodeToPaths(c,n,r)},e.Clipper.OpenPathsFromPolyTree=function(t){for(var n=new e.Paths,r=0,i=t.ChildCount();r<i;r++)t.Childs()[r].IsOpen&&n.push(t.Childs()[r].m_polygon);return n},e.Clipper.ClosedPathsFromPolyTree=function(t){var n=new e.Paths;return e.Clipper.AddPolyNodeToPaths(t,e.Clipper.NodeType.ntClosed,n),n},M(e.Clipper,e.ClipperBase),e.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},e.ClipperOffset=function(t,n){t===void 0&&(t=2),n===void 0&&(n=e.ClipperOffset.def_arc_tolerance),this.m_destPolys=new e.Paths,this.m_srcPoly=new e.Path,this.m_destPoly=new e.Path,this.m_normals=[],this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new e.IntPoint0,this.m_polyNodes=new e.PolyNode,this.MiterLimit=t,this.ArcTolerance=n,this.m_lowest.X=-1},e.ClipperOffset.two_pi=6.28318530717959,e.ClipperOffset.def_arc_tolerance=.25,e.ClipperOffset.prototype.Clear=function(){e.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},e.ClipperOffset.Round=e.Clipper.Round,e.ClipperOffset.prototype.AddPath=function(t,n,r){var i=t.length-1;if(!(i<0)){var a=new e.PolyNode;if(a.m_jointype=n,a.m_endtype=r,r===e.EndType.etClosedLine||r===e.EndType.etClosedPolygon)for(;i>0&&e.IntPoint.op_Equality(t[0],t[i]);)i--;a.m_polygon.push(t[0]);for(var o=0,s=0,c=1;c<=i;c++)e.IntPoint.op_Inequality(a.m_polygon[o],t[c])&&(o++,a.m_polygon.push(t[c]),t[c].Y>a.m_polygon[s].Y||t[c].Y===a.m_polygon[s].Y&&t[c].X<a.m_polygon[s].X)&&(s=o);if(!(r===e.EndType.etClosedPolygon&&o<2)&&(this.m_polyNodes.AddChild(a),r===e.EndType.etClosedPolygon)){if(this.m_lowest.X<0)this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,s);else{var l=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(a.m_polygon[s].Y>l.Y||a.m_polygon[s].Y===l.Y&&a.m_polygon[s].X<l.X)&&(this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,s))}}}},e.ClipperOffset.prototype.AddPaths=function(e,t,n){for(var r=0,i=e.length;r<i;r++)this.AddPath(e[r],t,n)},e.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!e.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var t=0;t<this.m_polyNodes.ChildCount();t++){var n=this.m_polyNodes.Childs()[t];(n.m_endtype===e.EndType.etClosedPolygon||n.m_endtype===e.EndType.etClosedLine&&e.Clipper.Orientation(n.m_polygon))&&n.m_polygon.reverse()}else for(var t=0;t<this.m_polyNodes.ChildCount();t++){var n=this.m_polyNodes.Childs()[t];n.m_endtype===e.EndType.etClosedLine&&!e.Clipper.Orientation(n.m_polygon)&&n.m_polygon.reverse()}},e.ClipperOffset.GetUnitNormal=function(t,n){var r=n.X-t.X,i=n.Y-t.Y;if(r===0&&i===0)return new e.DoublePoint2(0,0);var a=1/Math.sqrt(r*r+i*i);return r*=a,i*=a,new e.DoublePoint2(i,-r)},e.ClipperOffset.prototype.DoOffset=function(t){if(this.m_destPolys=[],this.m_delta=t,e.ClipperBase.near_zero(t))for(var n=0;n<this.m_polyNodes.ChildCount();n++){var r=this.m_polyNodes.Childs()[n];r.m_endtype===e.EndType.etClosedPolygon&&this.m_destPolys.push(r.m_polygon)}else{this.m_miterLim=this.MiterLimit>2?2/(this.MiterLimit*this.MiterLimit):.5;var i=this.ArcTolerance<=0?e.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(t)*e.ClipperOffset.def_arc_tolerance?Math.abs(t)*e.ClipperOffset.def_arc_tolerance:this.ArcTolerance,a=3.14159265358979/Math.acos(1-i/Math.abs(t));this.m_sin=Math.sin(e.ClipperOffset.two_pi/a),this.m_cos=Math.cos(e.ClipperOffset.two_pi/a),this.m_StepsPerRad=a/e.ClipperOffset.two_pi,t<0&&(this.m_sin=-this.m_sin);for(var n=0;n<this.m_polyNodes.ChildCount();n++){var r=this.m_polyNodes.Childs()[n];this.m_srcPoly=r.m_polygon;var o=this.m_srcPoly.length;if(!(o===0||t<=0&&(o<3||r.m_endtype!==e.EndType.etClosedPolygon))){if(this.m_destPoly=[],o===1){if(r.m_jointype===e.JoinType.jtRound)for(var s=1,c=0,l=1;l<=a;l++){this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+s*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y+c*t)));var u=s;s=s*this.m_cos-this.m_sin*c,c=u*this.m_sin+c*this.m_cos}else for(var s=-1,c=-1,l=0;l<4;++l)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+s*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y+c*t))),s<0?s=1:c<0?c=1:s=-1;this.m_destPolys.push(this.m_destPoly)}else{this.m_normals.length=0;for(var l=0;l<o-1;l++)this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[l],this.m_srcPoly[l+1]));if(r.m_endtype===e.EndType.etClosedLine||r.m_endtype===e.EndType.etClosedPolygon?this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[o-1],this.m_srcPoly[0])):this.m_normals.push(new e.DoublePoint1(this.m_normals[o-2])),r.m_endtype===e.EndType.etClosedPolygon){for(var d=o-1,l=0;l<o;l++)d=this.OffsetPoint(l,d,r.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(r.m_endtype===e.EndType.etClosedLine){for(var d=o-1,l=0;l<o;l++)d=this.OffsetPoint(l,d,r.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=[];for(var f=this.m_normals[o-1],l=o-1;l>0;l--)this.m_normals[l]=new e.DoublePoint2(-this.m_normals[l-1].X,-this.m_normals[l-1].Y);this.m_normals[0]=new e.DoublePoint2(-f.X,-f.Y),d=0;for(var l=o-1;l>=0;l--)d=this.OffsetPoint(l,d,r.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var d=0,l=1;l<o-1;++l)d=this.OffsetPoint(l,d,r.m_jointype);var p;if(r.m_endtype===e.EndType.etOpenButt){var l=o-1;p=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[l].X+this.m_normals[l].X*t),e.ClipperOffset.Round(this.m_srcPoly[l].Y+this.m_normals[l].Y*t)),this.m_destPoly.push(p),p=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[l].X-this.m_normals[l].X*t),e.ClipperOffset.Round(this.m_srcPoly[l].Y-this.m_normals[l].Y*t)),this.m_destPoly.push(p)}else{var l=o-1;d=o-2,this.m_sinA=0,this.m_normals[l]=new e.DoublePoint2(-this.m_normals[l].X,-this.m_normals[l].Y),r.m_endtype===e.EndType.etOpenSquare?this.DoSquare(l,d):this.DoRound(l,d)}for(var l=o-1;l>0;l--)this.m_normals[l]=new e.DoublePoint2(-this.m_normals[l-1].X,-this.m_normals[l-1].Y);this.m_normals[0]=new e.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),d=o-1;for(var l=d-1;l>0;--l)d=this.OffsetPoint(l,d,r.m_jointype);r.m_endtype===e.EndType.etOpenButt?(p=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*t)),this.m_destPoly.push(p),p=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*t),e.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*t)),this.m_destPoly.push(p)):(d=1,this.m_sinA=0,r.m_endtype===e.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}}}},e.ClipperOffset.prototype.Execute=function(){var t=arguments;if(t[0]instanceof e.PolyTree){var n=t[0],r=t[1];n.Clear(),this.FixOrientations(),this.DoOffset(r);var i=new e.Clipper(0);if(i.AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),r>0)i.Execute(e.ClipType.ctUnion,n,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else{var a=e.Clipper.GetBounds(this.m_destPolys),o=new e.Path;if(o.push(new e.IntPoint2(a.left-10,a.bottom+10)),o.push(new e.IntPoint2(a.right+10,a.bottom+10)),o.push(new e.IntPoint2(a.right+10,a.top-10)),o.push(new e.IntPoint2(a.left-10,a.top-10)),i.AddPath(o,e.PolyType.ptSubject,!0),i.ReverseSolution=!0,i.Execute(e.ClipType.ctUnion,n,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),n.ChildCount()===1&&n.Childs()[0].ChildCount()>0){var s=n.Childs()[0];n.Childs()[0]=s.Childs()[0],n.Childs()[0].m_Parent=n;for(var c=1;c<s.ChildCount();c++)n.AddChild(s.Childs()[c])}else n.Clear()}}else{var n=t[0],r=t[1];e.Clear(n),this.FixOrientations(),this.DoOffset(r);var i=new e.Clipper(0);if(i.AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),r>0)i.Execute(e.ClipType.ctUnion,n,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else{var a=e.Clipper.GetBounds(this.m_destPolys),o=new e.Path;o.push(new e.IntPoint2(a.left-10,a.bottom+10)),o.push(new e.IntPoint2(a.right+10,a.bottom+10)),o.push(new e.IntPoint2(a.right+10,a.top-10)),o.push(new e.IntPoint2(a.left-10,a.top-10)),i.AddPath(o,e.PolyType.ptSubject,!0),i.ReverseSolution=!0,i.Execute(e.ClipType.ctUnion,n,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),n.length>0&&n.splice(0,1)}}},e.ClipperOffset.prototype.OffsetPoint=function(t,n,r){if(this.m_sinA=this.m_normals[n].X*this.m_normals[t].Y-this.m_normals[t].X*this.m_normals[n].Y,Math.abs(this.m_sinA*this.m_delta)<1){if(this.m_normals[n].X*this.m_normals[t].X+this.m_normals[t].Y*this.m_normals[n].Y>0)return this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[n].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[n].Y*this.m_delta))),n}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[n].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[n].Y*this.m_delta))),this.m_destPoly.push(new e.IntPoint1(this.m_srcPoly[t])),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[t].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[t].Y*this.m_delta)));else switch(r){case e.JoinType.jtMiter:var i=1+(this.m_normals[t].X*this.m_normals[n].X+this.m_normals[t].Y*this.m_normals[n].Y);i>=this.m_miterLim?this.DoMiter(t,n,i):this.DoSquare(t,n);break;case e.JoinType.jtSquare:this.DoSquare(t,n);break;case e.JoinType.jtRound:this.DoRound(t,n)}return n=t},e.ClipperOffset.prototype.DoSquare=function(t,n){var r=Math.tan(Math.atan2(this.m_sinA,this.m_normals[n].X*this.m_normals[t].X+this.m_normals[n].Y*this.m_normals[t].Y)/4);this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_delta*(this.m_normals[n].X-this.m_normals[n].Y*r)),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_delta*(this.m_normals[n].Y+this.m_normals[n].X*r)))),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_delta*(this.m_normals[t].X+this.m_normals[t].Y*r)),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_delta*(this.m_normals[t].Y-this.m_normals[t].X*r))))},e.ClipperOffset.prototype.DoMiter=function(t,n,r){var i=this.m_delta/r;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+(this.m_normals[n].X+this.m_normals[t].X)*i),e.ClipperOffset.Round(this.m_srcPoly[t].Y+(this.m_normals[n].Y+this.m_normals[t].Y)*i)))},e.ClipperOffset.prototype.DoRound=function(t,n){for(var r=Math.atan2(this.m_sinA,this.m_normals[n].X*this.m_normals[t].X+this.m_normals[n].Y*this.m_normals[t].Y),i=Math.max(e.Cast_Int32(e.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(r))),1),a=this.m_normals[n].X,o=this.m_normals[n].Y,s,c=0;c<i;++c)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+a*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+o*this.m_delta))),s=a,a=a*this.m_cos-this.m_sin*o,o=s*this.m_sin+o*this.m_cos;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[t].X+this.m_normals[t].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[t].Y+this.m_normals[t].Y*this.m_delta)))},e.Error=function(e){try{throw Error(e)}catch(e){alert(e.message)}},e.JS={},e.JS.AreaOfPolygon=function(t,n){return n||=1,e.Clipper.Area(t)/(n*n)},e.JS.AreaOfPolygons=function(t,n){n||=1;for(var r=0,i=0;i<t.length;i++)r+=e.Clipper.Area(t[i]);return r/(n*n)},e.JS.BoundsOfPath=function(t,n){return e.JS.BoundsOfPaths([t],n)},e.JS.BoundsOfPaths=function(t,n){n||=1;var r=e.Clipper.GetBounds(t);return r.left/=n,r.bottom/=n,r.right/=n,r.top/=n,r},e.JS.Clean=function(t,n){if(!(t instanceof Array))return[];var r=t[0]instanceof Array,t=e.JS.Clone(t);if(typeof n!=`number`||n===null)return e.Error(`Delta is not a number in Clean().`),t;if(t.length===0||t.length===1&&t[0].length===0||n<0)return t;r||(t=[t]);for(var i=t.length,a,o,s,c,l,u,d,f=[],p=0;p<i;p++)if(o=t[p],(a=o.length)!==0){if(a<3)s=o,f.push(s);else{for(s=o,c=n*n,l=o[0],d=u=1;d<a;d++)(o[d].X-l.X)*(o[d].X-l.X)+(o[d].Y-l.Y)*(o[d].Y-l.Y)<=c||(s[u]=o[d],l=o[d],u++);l=o[u-1],(o[0].X-l.X)*(o[0].X-l.X)+(o[0].Y-l.Y)*(o[0].Y-l.Y)<=c&&u--,u<a&&s.splice(u,a-u),s.length&&f.push(s)}}return!r&&f.length?f=f[0]:!r&&f.length===0?f=[]:r&&f.length===0&&(f=[[]]),f},e.JS.Clone=function(e){if(!(e instanceof Array)||e.length===0)return[];if(e.length===1&&e[0].length===0)return[[]];var t=e[0]instanceof Array;t||(e=[e]);var n=e.length,r,i,a,o,s=Array(n);for(i=0;i<n;i++){for(r=e[i].length,o=Array(r),a=0;a<r;a++)o[a]={X:e[i][a].X,Y:e[i][a].Y};s[i]=o}return t||(s=s[0]),s},e.JS.Lighten=function(t,n){if(!(t instanceof Array))return[];if(typeof n!=`number`||n===null)return e.Error(`Tolerance is not a number in Lighten().`),e.JS.Clone(t);if(t.length===0||t.length===1&&t[0].length===0||n<0)return e.JS.Clone(t);var r=t[0]instanceof Array;r||(t=[t]);var i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b=t.length,x=n*n,S=[];for(i=0;i<b;i++)if(o=t[i],(l=o.length)!==0){for(s=0;s<1e6;s++){for(c=[],l=o.length,o[l-1].X!==o[0].X||o[l-1].Y!==o[0].Y?(m=1,o.push({X:o[0].X,Y:o[0].Y}),l=o.length):m=0,p=[],a=0;a<l-2;a++)u=o[a],f=o[a+1],d=o[a+2],v=u.X,y=u.Y,h=d.X-v,g=d.Y-y,(h!==0||g!==0)&&((_=((f.X-v)*h+(f.Y-y)*g)/(h*h+g*g))>1?(v=d.X,y=d.Y):_>0&&(v+=h*_,y+=g*_)),h=f.X-v,g=f.Y-y,h*h+g*g<=x&&(p[a+1]=1,a++);for(c.push({X:o[0].X,Y:o[0].Y}),a=1;a<l-1;a++)p[a]||c.push({X:o[a].X,Y:o[a].Y});if(c.push({X:o[l-1].X,Y:o[l-1].Y}),m&&o.pop(),p.length)o=c;else break}l=c.length,c[l-1].X===c[0].X&&c[l-1].Y===c[0].Y&&c.pop(),c.length>2&&S.push(c)}return r||(S=S[0]),S===void 0&&(S=[]),S},e.JS.PerimeterOfPath=function(e,t,n){if(e===void 0)return 0;var r=Math.sqrt,i=0,a,o,s=0,c=0,l=0,u=0,d=e.length;if(d<2)return 0;for(t&&(e[d]=e[0],d++);--d;)a=e[d],s=a.X,c=a.Y,o=e[d-1],l=o.X,u=o.Y,i+=r((s-l)*(s-l)+(c-u)*(c-u));return t&&e.pop(),i/n},e.JS.PerimeterOfPaths=function(t,n,r){r||=1;for(var i=0,a=0;a<t.length;a++)i+=e.JS.PerimeterOfPath(t[a],n,r);return i},e.JS.ScaleDownPath=function(e,t){var n,r;for(t||=1,n=e.length;n--;)r=e[n],r.X/=t,r.Y/=t},e.JS.ScaleDownPaths=function(e,t){var n,r,i;for(t||=1,n=e.length;n--;)for(r=e[n].length;r--;)i=e[n][r],i.X/=t,i.Y/=t},e.JS.ScaleUpPath=function(e,t){var n,r,i=Math.round;for(t||=1,n=e.length;n--;)r=e[n],r.X=i(r.X*t),r.Y=i(r.Y*t)},e.JS.ScaleUpPaths=function(e,t){var n,r,i,a=Math.round;for(t||=1,n=e.length;n--;)for(r=e[n].length;r--;)i=e[n][r],i.X=a(i.X*t),i.Y=a(i.Y*t)},e.ExPolygons=function(){return[]},e.ExPolygon=function(){this.outer=null,this.holes=null},e.JS.AddOuterPolyNodeToExPolygons=function(t,n){var r=new e.ExPolygon;r.outer=t.Contour();var i=t.Childs(),a=i.length;r.holes=Array(a);for(var o,s,c=0,l,u,d;c<a;c++)for(o=i[c],r.holes[c]=o.Contour(),l=0,u=o.Childs(),d=u.length;l<d;l++)s=u[l],e.JS.AddOuterPolyNodeToExPolygons(s,n);n.push(r)},e.JS.ExPolygonsToPaths=function(t){var n,r,i,a,o=new e.Paths;for(n=0,i=t.length;n<i;n++)for(o.push(t[n].outer),r=0,a=t[n].holes.length;r<a;r++)o.push(t[n].holes[r]);return o},e.JS.PolyTreeToExPolygons=function(t){for(var n=new e.ExPolygons,r,i=0,a=t.Childs(),o=a.length;i<o;i++)r=a[i],e.JS.AddOuterPolyNodeToExPolygons(r,n);return n}})()}))(),1),Ct=1e4,wt=St.default,Tt=e=>{let t=e.map(([e,t])=>({X:Math.round(e*Ct),Y:Math.round(t*Ct)}));return wt.Clipper.Orientation(t)||t.reverse(),t},Et=e=>e.map(e=>[e.X/Ct,e.Y/Ct]);function en(e,t,n){let r=new wt.Clipper,i=new wt.Paths;return r.AddPaths(t,wt.PolyType.ptSubject,!0),n.length&&r.AddPaths(n,wt.PolyType.ptClip,!0),r.Execute(e,i,wt.PolyFillType.pftNonZero,wt.PolyFillType.pftNonZero),i}var tn=(e,t)=>{let n=new wt.ClipperOffset(2,.005*Ct),r=new wt.Paths;return n.AddPaths(e,t<0?wt.JoinType.jtMiter:wt.JoinType.jtRound,wt.EndType.etClosedPolygon),n.Execute(r,t*Ct),r};function nn(e){if(!e.pour)return[];let t=Math.max(e.rules.gap,.2),n=dt(e),r=tn([Tt(ht(e))],-e.rules.edge);if(!n.some(e=>e.net===`GND`))return[];let i=mt(e).map(Tt),a=[];for(let o of[0,1]){let s=[...i],c=[],u=[],d=[];for(let e of n){if(e.pad.kind===`np`&&e.drill&&s.push(Tt(x(e.drill,.25))),!(o?e.back:e.front))continue;if(e.net!==`GND`){for(let n of e.copper)s.push(Tt(x(n,t)));continue}if(d.push(...e.copper),e.pad.area>6||e.pad.kind===`th`&&e.pad.minDim<.9)continue;for(let t of e.copper)c.push(Tt(x(t,.25)));let n=Math.min(.4,Math.max(.2,e.pad.minDim*.8))/2,r=e.at,i=Math.max(e.box.x1-e.box.x0,e.box.y1-e.box.y0)+1;for(let t of[0,90,180,270]){let a=l([1,0],0,0,t),o=0;for(;o<i&&e.copper.some(e=>_(r[0]+a[0]*o,r[1]+a[1]*o,e)<0);)o+=.02;u.push(Tt([[0,-n],[o+.5,-n],[o+.5,n],[0,n]].map(e=>l(e,r[0],r[1],t))))}}for(let n of e.tracks)if(n.layer===o){let e=n.pts.slice(1).map((e,t)=>({p:[n.pts[t],e],r:n.w/2}));if(n.net===`GND`)d.push(...e);else for(let n of e)s.push(Tt(x(n,t)))}for(let n of e.vias){let e={p:[[n.x,n.y]],r:n.d/2};n.net===`GND`?d.push(e):s.push(Tt(x(e,t)))}let f=en(wt.ClipType.ctDifference,r,en(wt.ClipType.ctUnion,s,[])),p=en(wt.ClipType.ctDifference,f,en(wt.ClipType.ctUnion,c,[]));p=en(wt.ClipType.ctIntersection,tn(tn(p,-.1),.1),f),p=en(wt.ClipType.ctUnion,[...p,...en(wt.ClipType.ctIntersection,u,f)],[]);let m=new wt.Clipper,h=new wt.PolyTree;m.AddPaths(p,wt.PolyType.ptSubject,!0),m.Execute(wt.ClipType.ctUnion,h,wt.PolyFillType.pftNonZero,wt.PolyFillType.pftNonZero);let g=e=>{for(let t of e.Childs()){let e={layer:o,outer:Et(t.Contour()),holes:t.Childs().map(e=>Et(e.Contour()))};d.some(t=>an(e,t))&&a.push(e);for(let e of t.Childs())g(e)}};g(h)}return a}var rn=(e,t,n)=>g(t,n,e.outer)&&!e.holes.some(e=>g(t,n,e));function an(e,t){let n=t.p[0],r=t.p[t.p.length-1];return rn(e,(n[0]+r[0])/2,(n[1]+r[1])/2)?!0:t.p.some(t=>rn(e,t[0],t[1]))||x(t,-Math.min(.01,t.r/2)).some(t=>rn(e,t[0],t[1]))}function on(e){let t=[],n=(e,n,r,i)=>t.push({s:e,box:f(e),layer:n,net:r,what:i,i:t.length});dt(e).forEach((e,t)=>{if(e.front||e.back)for(let r of e.copper)n(r,e.front&&e.back?2:+!e.front,e.net||`#`+t,e.part.ref+`-`+(e.part.pins[e.num]??e.num))});for(let t of e.tracks)for(let e=1;e<t.pts.length;e++)n({p:[t.pts[e-1],t.pts[e]],r:t.w/2},t.layer,t.net,`${t.net}の線`);for(let t of e.vias)n({p:[[t.x,t.y]],r:t.d/2},2,t.net,`${t.net}のビア`);return t}var sn=e=>[e.p.reduce((e,t)=>e+t[0],0)/e.p.length,e.p.reduce((e,t)=>e+t[1],0)/e.p.length];function cn(e,t=nn(e)){let n=[],r=e.rules,{w:i,h:a}=e.board,o=dt(e),s=on(e),c=.001,l=(e,t,r,i,a)=>{n.filter(e=>e.kind===t).length<30&&n.push({level:e,kind:t,msg:r,x:i?.[0],y:i?.[1],fix:a})};for(let t of e.parts)isNaN(t.x)&&l(`error`,`配置`,`${t.ref}（${t.value}）がまだ置かれていません`,void 0,`「自動で並べる」を押してください`);let u=s.slice().sort((e,t)=>e.box.x0-t.box.x0),d=Math.max(.1,r.gap);for(let e=0;e<u.length;e++)for(let t=e+1;t<u.length&&u[t].box.x0<u[e].box.x1+d;t++){let n=u[e],i=u[t];if(n.net===i.net||n.layer!==2&&i.layer!==2&&n.layer!==i.layer||!m(n.box,i.box,d)||n.net[0]===`#`&&i.net[0]===`#`&&n.what===i.what)continue;let a=b(n.s,i.s),o=n.what.includes(`-`)&&i.what.includes(`-`)&&n.what.split(`-`)[0]===i.what.split(`-`)[0]?.1:r.gap;a<=0?l(`error`,`ショート`,`${n.what} と ${i.what} が触れています`,sn(n.s),`配線をやり直してください`):a<o-c&&l(`error`,`すき間`,`${n.what} と ${i.what} の間が ${a.toFixed(3)}mm（${o}mm以上必要）`,sn(n.s))}for(let e of t){let t=f({p:e.outer,r:0});for(let n of s){if(n.net===`GND`||n.layer!==2&&n.layer!==e.layer||!m(n.box,t,d))continue;if(an(e,n.s)){l(`error`,`ショート`,`${n.what} がGNDベタに触れています`,sn(n.s));continue}let i=1/0,a=n.s.p.length;for(let t of[e.outer,...e.holes])for(let e=0;e<t.length;e++){let r=t[e],o=t[(e+1)%t.length];if(m({x0:Math.min(r[0],o[0]),x1:Math.max(r[0],o[0]),y0:Math.min(r[1],o[1]),y1:Math.max(r[1],o[1])},n.box,d))for(let e=0;e<Math.max(1,a<3?1:a);e++)i=Math.min(i,y(r,o,n.s.p[e],n.s.p[(e+1)%a]))}i-n.s.r<r.gap-c&&l(`error`,`すき間`,`${n.what} とGNDベタの間が ${(i-n.s.r).toFixed(3)}mm`,sn(n.s))}}for(let t of e.tracks)t.w<.099&&l(`error`,`線の太さ`,`${t.net} の線が ${t.w}mm（0.1mm以上必要）`,t.pts[0]);for(let t of e.vias)t.drill<.149||t.d-t.drill<.099?l(`error`,`ビア`,`ビアの大きさ ${t.d}/${t.drill}mm は作れません`,[t.x,t.y]):t.drill<.199&&l(`warn`,`ビア`,`ビアの穴が0.2mm未満です。追加料金になることがあります`,[t.x,t.y]);let p=ht(e),h=mt(e),g=e=>{let t=1/0,n=e.p.length;for(let r=0;r<p.length;r++)for(let i=0;i<(n<3?1:n);i++)t=Math.min(t,y(p[r],p[(r+1)%p.length],e.p[i],e.p[(i+1)%n]));let r=sn(e);return r[0]<0||r[1]<0||r[0]>i||r[1]>a?-1:t-e.r};for(let t of s)(t.box.x0<.7||t.box.y0<.7||t.box.x1>i-.7||t.box.y1>a-.7||e.board.r>1)&&g(t.s)<.199&&l(`error`,`基板端`,`${t.what} が基板の端に近すぎます（0.2mm以上あける）`,sn(t.s));for(let e of s)if(!e.what.includes(`-`))for(let t of h)(b(e.s,{p:t,r:0})<-.001||b(e.s,{p:t,r:0})===0&&e.s.r===0)&&l(`error`,`禁止エリア`,`${e.what} が、銅を置けない場所（アンテナや部品の下）を通っています`,sn(e.s));let _=[...o.filter(e=>e.drill).map(e=>({s:e.drill,np:e.pad.kind===`np`,via:!1,ref:e.part.ref,net:``})),...e.vias.map(e=>({s:{p:[[e.x,e.y]],r:e.drill/2},np:!1,via:!0,ref:``,net:e.net}))];for(let e=0;e<_.length;e++)for(let t=e+1;t<_.length;t++){let n=_[e],r=_[t];(n.via||r.via||n.ref!==r.ref)&&b(n.s,r.s)<(n.via&&r.via?.2:.25)-c&&l(`error`,`穴`,`穴どうしが近すぎます（${n.ref||`ビア`} と ${r.ref||`ビア`}）`,sn(n.s))}for(let e of _)if(e.np)for(let t of s)t.what.split(`-`)[0]!==e.ref&&b(e.s,t.s)<.199&&l(`error`,`穴`,`${e.ref} の穴に ${t.what} が近すぎます`,sn(e.s));let v=e.parts.filter(e=>!isNaN(e.x)).map(t=>({q:t,b:pt(e,t)}));for(let e=0;e<v.length;e++)for(let t=e+1;t<v.length;t++)yt(v[e].q)!==yt(v[t].q)&&m(v[e].b,v[t].b,-.05)&&l(`warn`,`重なり`,`${v[e].q.ref} と ${v[t].q.ref} が重なっています`,[v[e].q.x,v[e].q.y],`どちらかを動かしてください`);let x=s.length+t.length,S=Array.from({length:x},(e,t)=>t),C=e=>{for(;S[e]!==e;)e=S[e]=S[S[e]];return e},w=new Map;for(let e of s)(w.get(e.net)??w.set(e.net,[]).get(e.net)).push(e);let T=[];for(let[e,n]of w){if(e[0]===`#`)continue;for(let e=0;e<n.length;e++)for(let t=e+1;t<n.length;t++)(n[e].layer===2||n[t].layer===2||n[e].layer===n[t].layer)&&m(n[e].box,n[t].box)&&b(n[e].s,n[t].s)<-1e-4&&(S[C(n[e].i)]=C(n[t].i));e===`GND`&&t.forEach((e,t)=>{let r=f({p:e.outer,r:0});for(let i of n)(i.layer===2||i.layer===e.layer)&&m(i.box,r)&&an(e,i.s)&&(S[C(i.i)]=C(s.length+t))});let r=new Map;for(let e of n)if(e.what.includes(`-`)){let t=C(e.i);(r.get(t)??r.set(t,[]).get(t)).push(e)}let i=[...r.values()].sort((e,t)=>t.length-e.length),a=i.length?i[0].slice():[];for(let t of i.slice(1)){let n=1/0,r=null;for(let e of t)for(let t of a){let i=sn(e.s),a=sn(t.s),o=Math.hypot(i[0]-a[0],i[1]-a[1]);o<n&&(n=o,r=[e,t])}T.push([sn(r[0].s),sn(r[1].s),e]),l(`error`,`未配線`,`${e}：${r[0].what} と ${r[1].what} がまだつながっていません`,sn(r[0].s),`「自動配線」を押すか、手で線を引いてください`),a.push(...t)}}for(let t of e.parts)t.mount&&!/^C\d+$/.test(t.lcsc)&&l(`error`,`部品番号`,`${t.ref}（${t.value}）を実装する設定ですが、JLCPCBの部品番号がありません`,[t.x,t.y],`部品番号（Cから始まる番号）を入れるか、実装を「しない」にしてください`);let E=e.parts.filter(e=>!e.mount&&!e.fp.startsWith(`ねじ穴`));E.length&&l(`info`,`自分で付ける部品`,E.map(e=>`${e.ref} ${e.value}`).join(`、`)+` は自分ではんだ付けします`),(i<10||a<10)&&l(`warn`,`大きさ`,`10mm未満の基板は、部品実装を頼めないことがあります`),(i>100||a>100)&&l(`info`,`大きさ`,`100×100mmを超えると、基板の値段が上がります`);for(let t of e.parts)Object.keys(t.nets).length===0&&_e(t.fp,e.userFps).pads.some(e=>e.num)&&l(`warn`,`つながっていない部品`,`${t.ref}（${t.value}）は、どこにもつながっていません`,[t.x,t.y]);return{issues:n,errors:n.filter(e=>e.level===`error`).length,warns:n.filter(e=>e.level===`warn`).length,open:T,fills:t}}var ln={down:{bottom:0,right:90,top:180,left:270},up:{top:0,left:90,bottom:180,right:270}};function un(e){let t=0,n=0,r=0,i=0;for(let a of e.parts){let o=_e(a.fp,e.userFps),s=o.court,c=s.x1-s.x0,l=s.y1-s.y0;t+=(c+.8)*(l+.8),o.keepouts.length&&a.key===`mcu/U`&&(t+=60),a.key===`mcu/U`?(n=Math.max(n,c+(l>30?8:14)),r=Math.max(r,l+4)):a.hint.edge&&(i+=Math.max(c,l))}t*=1.35;let a=Math.max(n,Math.sqrt(t*1.3),25),o=Math.max(r,t/a,20);for(;2*(a+o)<i*1.35+(n?30:10);)a+=2,o+=2;let s=e=>Math.ceil(e/5)*5;return{w:s(a),h:s(o)}}function dn(e,t=1,n,r=!1,i=1){e.board.auto&&!r&&Object.assign(e.board,un(e));let{w:a,h:o}=e.board,s=xt(t),c=new Map,u=new Map(e.parts.map((e,t)=>[e.key,t])),d=e.parts.map(t=>{let n=_e(t.fp,e.userFps),i=n.pads.filter(e=>e.num&&t.nets[e.num]).map(e=>{let n=t.nets[e.num];return c.has(n)||c.set(n,c.size),{net:c.get(n),at:e.at}}),a=t.key===`mcu/U`?n.keepouts.map(e=>f({p:e,r:0})):[],o,s=t.hint.near;if(s&&u.has(s.key)){let t=_e(e.parts[u.get(s.key)].fp,e.userFps).pads.find(e=>e.num===s.pad),r=n.pads.find(e=>e.num===(s.self??`1`));t&&r&&(o={i:u.get(s.key),a:t.at,b:r.at,w:s.w??1})}return{q:t,w:1,court:n.court,keep:a,pins:i,box:n.court,kbox:[],fixed:!!t.lock&&!isNaN(t.x)||r&&!isNaN(t.x)||!!t.hint.rigid&&!t.lock,kids:[],near:o}}),p=t=>{let n=t.hint.edge,r=_e(t.fp,e.userFps),i=n.off;if(n.off)for(let t of r.pads)for(let r of t.copper){let t=f(r);i=Math.max(i,(n.out===`down`?t.y1:-t.y0)+e.rules.edge+.05)}return i},m=[...c.keys()],h=m.map(e=>e===`GND`?0:e===`3V3`?.12:/^(5V|VSYS)$/.test(e)?.3:1),g=m.map(()=>[]);d.forEach((e,t)=>new Set(e.pins.map(e=>e.net)).forEach(e=>g[e].push(t)));let _=d.map(e=>yt(e.q));for(let e of d){let t=e.q.hint.rigid;t&&!e.q.lock&&(!r||isNaN(e.q.x))&&u.has(t.key)&&d[u.get(t.key)].kids.push(e)}let v=t=>{t.box=ft(t.court,t.q),t.kbox=t.keep.map(e=>ft(e,t.q)),t.kids.length&&(vt(e,t.q),t.kids.forEach(v))},y=e=>Math.round(e*4)/4,b=(e,t,n)=>{let r=e.q.hint.edge,i=ln[r.out][t];if(e.q.rot=i,r.off===0){let r=e.court,i=(r.x1-r.x0)/2,s=(r.y1-r.y0)/2,c=t===`top`||t===`bottom`;e.q.rot=c?90:0;let l=c?a:o,u=y(s+.2+n*Math.max(0,l-2*s-.4)),d=i+.6;e.q.x=c?u:t===`left`?d:a-d,e.q.y=c?t===`top`?d:o-d:u;return}let s=ft(e.court,{x:0,y:0,rot:i}),c=t===`top`||t===`bottom`,l=c?-s.x0:-s.y0,u=c?a-s.x1:o-s.y1,d=y(l+.2+n*Math.max(0,u-l-.4)),f=p(e.q);e.q.x=c?d:t===`left`?f:a-f,e.q.y=c?t===`top`?f:o-f:d},x=e=>{let t=e.q.hint.edge.side;return t===`top`?[`top`]:t===`left`?[`left`]:[`left`,`right`,`bottom`,`top`]},S=e=>{if(e.q.hint.edge){let t=x(e);return b(e,t[s()*t.length|0],e.q.key===`mcu/U`?.5:s())}e.q.rot=(s()*4|0)*90;let t=ft(e.court,{x:0,y:0,rot:e.q.rot});e.q.x=y(-t.x0+.5+s()*Math.max(0,a-(t.x1-t.x0)-1)),e.q.y=y(-t.y0+.5+s()*Math.max(0,o-(t.y1-t.y0)-1))},C=(e,t)=>{let n=e.near,r=d[n.i].q,i=l(n.a,r.x,r.y,r.rot);e.q.rot=(s()*4|0)*90;let a=l(n.b,0,0,e.q.rot);e.q.x=y(i[0]-a[0]+(s()-.5)*t),e.q.y=y(i[1]-a[1]+(s()-.5)*t)};for(let e of d){if(e.q.hint.rigid&&!e.q.lock)continue;let t=e.q.hint.corner;if(t!==void 0){if(!e.fixed){let n=e.court.x1+.3;e.q.x=t%2?a-n:n,e.q.y=t>1?o-n:n,e.fixed=!0}}else e.fixed||S(e);v(e)}for(let e of d)e.near&&!e.fixed&&!e.q.hint.edge&&(C(e,8),v(e));let w=(e,t,n)=>{let r=Math.min(e.x1,t.x1)-Math.max(e.x0,t.x0)+n,i=Math.min(e.y1,t.y1)-Math.max(e.y0,t.y0)+n;return r>0&&i>0?r*i+Math.min(r,i):0},T=e=>{let t=d[e],n=0,r=Math.max(0,.3-t.box.x0)+Math.max(0,.3-t.box.y0)+Math.max(0,t.box.x1-a+.3)+Math.max(0,t.box.y1-o+.3);t.q.hint.edge?n+=Math.max(0,-t.box.x0-3)+Math.max(0,t.box.x1-a-3)+Math.max(0,-t.box.y0-3)+Math.max(0,t.box.y1-o-3):n+=r*6;for(let r=0;r<d.length;r++){if(r===e||_[e]===_[r])continue;let i=d[r];n+=w(t.box,i.box,.25);for(let e of t.kbox)i.q.hint.corner===void 0&&(n+=w(e,i.box,0));for(let e of i.kbox)t.q.hint.corner===void 0&&(n+=w(e,t.box,0))}return n},E=e=>{if(!h[e])return 0;let t=1e9,n=-1e9,r=1e9,i=-1e9;for(let a of g[e]){let o=d[a];for(let a of o.pins){if(a.net!==e)continue;let[s,c]=l(a.at,o.q.x,o.q.y,o.q.rot);s<t&&(t=s),s>n&&(n=s),c<r&&(r=c),c>i&&(i=c)}}return h[e]*(n-t+i-r)},D=e=>{let t=d[e].near;if(!t)return 0;let n=d[t.i].q,r=d[e].q,i=l(t.a,n.x,n.y,n.rot),a=l(t.b,r.x,r.y,r.rot);return Math.hypot(i[0]-a[0],i[1]-a[1])*2*t.w},O=d.map((e,t)=>d.flatMap((e,n)=>e.near?.i===t?[n]:[])),k=d.map(e=>e.kids.map(e=>d.indexOf(e))),A=(e,t)=>{let n=T(e)*t+D(e);for(let t of O[e])n+=D(t);for(let r of k[e])n+=T(r)*t;for(let t of new Set([e,...k[e]].flatMap(e=>d[e].pins.map(e=>e.net))))n+=E(t);return n},j=d.map((e,t)=>t).filter(e=>!d[e].fixed);if(j.length){let e=(6e4+j.length*5e3)*i;for(let t=0;t<e;t++){let r=t/e,i=25*.004**r,c=1.5+40*r*r,u=j[s()*j.length|0],f=d[u],p=f.q,m=[p.x,p.y,p.rot],h=A(u,c),g=s(),_=1+(1-r)*12,b=-1,x=[];if(p.hint.edge){if(g<.25)S(f);else{let e=p.hint.edge.off===0?p.rot===90:Math.abs(l([0,1],0,0,p.rot)[1])>.5,t=y((s()-.5)*_)||.25;e?p.x+=t:p.y+=t;let n=ft(f.court,p);if(e?n.x0<.2||n.x1>a-.2:n.y0<.2||n.y1>o-.2){[p.x,p.y]=m;continue}}}else if(f.near&&g<.35)C(f,2+_);else if(g<.5)p.rot=(p.rot+90*(1+(s()*3|0)))%360;else if(g<.58)S(f);else if(g<.64&&j.length>1){b=j[s()*j.length|0];let e=d[b].q;if(b===u||e.hint.edge){b=-1;continue}x=[e.x,e.y];let t=A(b,c);[p.x,p.y,e.x,e.y]=[e.x,e.y,p.x,p.y],v(f),v(d[b]);let n=A(u,c)+A(b,c)-h-t;n>0&&s()>=Math.exp(-n/i)&&([p.x,p.y]=m,[e.x,e.y]=x,v(f),v(d[b]));continue}else p.x=y(p.x+(s()-.5)*_),p.y=y(p.y+(s()-.5)*_);v(f);let w=A(u,c)-h;w>0&&s()>=Math.exp(-w/i)&&([p.x,p.y,p.rot]=m,v(f)),n&&t%2e4==0&&n(r)}}return d.reduce((e,t,n)=>e+T(n),0)/2}function fn(e,t=3,n,r=1){let i=1/0,a=[],o=0,s=e.board.auto,c=e.parts.map(e=>[e.x,e.y,e.rot]);s&&Object.assign(e.board,un(e)),e.board.auto=!1;for(let l=0;l<(s?6:1);l++){i=1/0;for(let s=0;s<t;s++){e.parts.forEach((e,t)=>{e.lock?[e.x,e.y,e.rot]=c[t]:[e.x,e.y,e.rot]=[NaN,NaN,c[t][2]]});let u=dn(e,11+s*97+l*7,e=>n?.((s+e)/t),!1,r),d=u*1e3+pn(e);d<i&&(i=d,o=u,a=e.parts.map(e=>[e.x,e.y,e.rot]))}if(o<.05)break;s&&(e.board.w<=e.board.h*1.3?e.board.w+=5:e.board.h+=5)}return e.parts.forEach((e,t)=>[e.x,e.y,e.rot]=a[t]),e.board.auto=s,o}function pn(e){let t=new Map;for(let n of e.parts)for(let r of _e(n.fp,e.userFps).pads){let e=r.num&&n.nets[r.num];if(!e||e===`GND`)continue;let i=l(r.at,n.x,n.y,n.rot);(t.get(e)??t.set(e,[]).get(e)).push({x0:i[0],x1:i[0],y0:i[1],y1:i[1]})}let n=0;for(let e of t.values()){let t=p(e);n+=t.x1-t.x0+t.y1-t.y0}return n}var mn=/^(GND|AGND|VSS|PGND|EP|A1|K\(-\))$/i,hn=/^(VDD|VCC|VDDIO|AVCC|IOVDD|USB_VDD|ADC_AVDD|VREG_IN|3V3|3\.3V|DVDD)$/i,gn=(e,t)=>e.key+`.`+t;function _n(e){let t=[],n=e.parts,r=new Map;for(let e of n)for(let[t,n]of Object.entries(e.nets))(r.get(n)??r.set(n,[]).get(n)).push({q:e,n:t});let i=(e,t)=>t.test(e.fp),a=/^R_/,o=/^C_/,s=(e,t)=>{let n=r.get(e)?.find(e=>e.q!==t);return n&&gn(n.q,n.n)},c=(e,t,r)=>n.filter(n=>i(n,e)&&Object.values(n.nets).includes(t)&&Object.values(n.nets).includes(r)),l=e=>n.filter(t=>i(t,a)&&Object.values(t.nets).includes(e)),u=e=>{t.some(t=>t.id===e.id)||t.push(e)},d=new Set,f=me(e.mcu),p=n.find(e=>e.key===`mcu/U`),m=e=>{let t=p&&Object.keys(f.pins).find(t=>f.pins[t]===e);return t&&!p.nets[t]?gn(p,t):void 0},h=()=>{let e=f.io.find(e=>!f.i2c.includes(e)&&!f.spi.includes(e)&&!d.has(`io`+e)&&m(e));return e&&d.add(`io`+e),e};for(let t of n){if(i(t,a)||i(t,o)||t.fp.startsWith(`ねじ穴`))continue;let n=isNaN(t.x)?[]:ut(e,t),p=Object.entries(t.pins),g=p.length>2&&!/ヘッダ|ソケット|^JST|^USB|microSD|Push/.test(t.fp);if(t.key.startsWith(`free/`))for(let[e,n]of p){if(t.nets[e])continue;let i=mn.test(n)||n===`シェル`||n===`固定`?`GND`:hn.test(n)?`3V3`:/^VBUS$/.test(n)?`5V`:n===`IN`?r.has(`VSYS`)?`VSYS`:`5V`:n===`SDA`?`SDA`:n===`SCL`?`SCL`:n===`CSB`?`3V3`:n===`SDO`&&t.value===`BME280`?`GND`:``,a=i&&(s(i,t)??(i===`SDA`?m(f.i2c[0]):i===`SCL`?m(f.i2c[1]):void 0));a&&u({id:`join:${gn(t,e)}`,key:t.key,title:`${t.ref} の ${n} を ${i} につなぐ`,why:i===`GND`?`全部の部品は、GNDでつながっている必要があります`:/SDA|SCL/.test(i)?`I2Cの部品は、同じ2本の線にまとめてつなげます`:`ここから電気をもらって動きます`,join:[gn(t,e),a]})}if(g||/WS2812/.test(t.fp))for(let[r,i]of p){let a=t.nets[r];if(!a||a===`GND`||!(hn.test(i)||i===`IN`||i===`OUT`&&/SOT-223|SOT-23-5/.test(t.fp)))continue;let l=n.find(e=>e.num===r)?.at;if(!l||c(o,a,`GND`).some(n=>ut(e,n).some(e=>e.net===a&&Math.hypot(e.at[0]-l[0],e.at[1]-l[1])<(/SOT|QFN-56|ESP32/.test(t.fp)?9:5)))||d.has(t.key+a))continue;d.add(t.key+a);let f=s(`GND`,t);if(!f)continue;let p=i===`IN`||i===`OUT`;u({id:`cap:${gn(t,r)}`,key:t.key,title:`${t.ref} の ${i} のそばに ${p?i===`IN`?`10uF`:`22uF`:`100nF`} のコンデンサ`,why:p?`レギュレータの出力を安定させるために必要です`:`急に電気を使ったときの電圧のゆれを、すぐそばで吸い取ります`,part:p?i===`IN`?`C10uF`:`C22uF`:`C100nF`,pins:[[`1`,gn(t,r)],[`2`,f]],near:gn(t,r)})}if(/^LED_0603/.test(t.fp)){let e=t.nets[2],n=t.nets[1];if(![e,n].some(e=>e&&![`GND`,`3V3`,`5V`,`VSYS`].includes(e)&&l(e).length>0)){if(!n){let n=s(`GND`,t);n&&e!==`GND`&&u({id:`join:${gn(t,`1`)}`,key:t.key,title:`${t.ref} の K(-) を GND につなぐ`,why:`LEDは、＋から−の向きにだけ電気が流れます`,join:[gn(t,`1`),n]})}let r=e?void 0:h();u({id:`led:${t.key}`,key:t.key,title:`${t.ref} に 1kΩ の抵抗を入れて${r?` ${r} につなぐ`:`つなぐ`}`,why:`抵抗がないと電気が流れすぎて、LEDやマイコンが壊れます`,part:`R1k`,pins:[[`2`,gn(t,`2`)],...e?[[`1`,`@`+e]]:r?[[`1`,m(r)]]:[]],near:gn(t,`2`)})}}if(/^USB_C/.test(t.fp))for(let e of[`A5`,`B5`]){let n=t.nets[e];if(n&&c(a,n,`GND`).length)continue;let r=s(`GND`,t)??gn(t,`A1`);u({id:`cc:${gn(t,e)}`,key:t.key,title:`${t.ref} の ${t.pins[e]} に 5.1kΩ の抵抗`,why:`これがないと、C-Cケーブルや一部の充電器から電気が来ません`,part:`R5.1k`,pins:[[`1`,gn(t,e)],[`2`,r]],near:gn(t,e)})}if(/^SOT-23$/.test(t.fp)&&t.pins[1]===`G`&&t.value===`AO3400A`){let e=t.nets[1],n=t.nets[2];if(e&&!c(a,e,n||`GND`).length){let e=s(`GND`,t);e&&u({id:`gate:${t.key}`,key:t.key,title:`${t.ref} の G に 10kΩ のプルダウン`,why:`マイコンが起動するまでの間、勝手にONになるのを防ぎます`,part:`R10k`,pins:[[`1`,gn(t,`1`)],[`2`,e]],near:gn(t,`1`)})}}for(let[e,n]of p)if(/^(EN|RESET|RUN)$/.test(n)&&t.nets[e]&&!t.fp.includes(`ソケット`)&&!c(a,t.nets[e],`3V3`).length){let r=s(`3V3`,t);r&&u({id:`pu:${gn(t,e)}`,key:t.key,title:`${t.ref} の ${n} に 10kΩ のプルアップ`,why:`このピンが浮いていると、勝手にリセットがかかることがあります`,part:`R10k`,pins:[[`2`,gn(t,e)],[`1`,r]],near:gn(t,e)})}if(t.value===`MCP73831`&&(!t.nets[5]||!l(t.nets[5]).length)){let e=s(`GND`,t);e&&u({id:`prog:${t.key}`,key:t.key,title:`${t.ref} の PROG に 2kΩ の抵抗`,why:`充電の電流を約500mAに決めます。小さい電池（500mAh未満）では5.1kΩなど大きめに変えてください`,part:`R2k`,pins:[[`1`,gn(t,`5`)],[`2`,e]],near:gn(t,`5`)})}if(/^Crystal/.test(t.fp))for(let e of[`1`,`3`]){let n=t.nets[e];if(n&&!c(o,n,`GND`).length){let n=s(`GND`,t);n&&u({id:`xt:${gn(t,e)}`,key:t.key,title:`${t.ref} の ${t.pins[e]} に 33pF のコンデンサ`,why:`水晶が正しい速さで動くために必要です`,part:`C33pF`,pins:[[`1`,gn(t,e)],[`2`,n]],near:gn(t,e)})}}}for(let e of[`SDA`,`SCL`]){let t=r.get(e);if(!t||t.length<2||c(a,e,`3V3`).length)continue;let n=t.find(e=>!e.q.key.startsWith(`mcu/`))??t[0],i=s(`3V3`,n.q);i&&u({id:`i2c:`+e,key:n.q.key,title:`${e} に 4.7kΩ のプルアップ`,why:`I2Cの線は、抵抗で3.3Vに引っぱっておかないと通信できません`,part:`R4.7k`,pins:[[`2`,gn(n.q,n.n)],[`1`,i]],near:gn(n.q,n.n)})}return t}function W(e,t={},...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e.startsWith(`on`)?a.addEventListener(e.slice(2),n):e===`class`?a.className+=` `+n:e in a&&e!==`list`&&typeof n!=`string`?a[e]=n:a.setAttribute(e,n===!0?``:String(n)));let o=e=>{Array.isArray(e)?e.forEach(o):e!=null&&e!==!1&&a.append(e instanceof Node?e:String(e))};return o(n),a}var vn=(e,t,n,r={})=>{let i=W(`select`,{...r,onchange:e=>n(e.target.value)},t.map(([e,t])=>W(`option`,{value:e},t)));return i.value=e,i},yn=(e,t,n)=>W(`input`,{type:`number`,value:String(e),min:n.min??``,max:n.max??``,step:n.step??1,"aria-label":n.label,onchange:r=>{let i=r.target,a=parseFloat(i.value);isNaN(a)&&(a=e),n.min!==void 0&&(a=Math.max(n.min,a)),n.max!==void 0&&(a=Math.min(n.max,a)),i.value=String(a),t(a)}});function bn(e,t=!1){document.querySelector(`.toast`)?.remove();let n=W(`div.toast`,{class:t?`bad`:``,role:`status`},e);document.body.append(n),setTimeout(()=>n.remove(),t?7e3:3500)}function xn(e,t,n=[[`閉じる`,null]],r=!1){let i=W(`dialog`,{class:r?`wide`:``,"aria-label":e});return i.append(W(`h2`,{},e),W(`div.dlg-body`,{},t),W(`div.dlg-foot`,{},n.map(([e,t,n])=>W(`button`,{class:n?`pri`:``,onclick:()=>{t?.()!==!1&&i.close()}},e)))),i.addEventListener(`close`,()=>i.remove()),document.body.append(i),i.showModal(),i}function Sn(e,t,n=`application/octet-stream`){let r=W(`a`,{href:URL.createObjectURL(new Blob([t],{type:n})),download:e});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),1e4)}var Cn=e=>new Promise(t=>{let n=W(`input`,{type:`file`,accept:e});n.onchange=()=>t(n.files?.[0]??null),n.oncancel=()=>t(null),n.click()}),wn=`1.1.0`,Tn=class extends EventTarget{fps;p=Ee();sel=null;net=null;tool=`select`;look=`real`;side=0;layout=`B`;step=0;report=null;busy=null;autoReroute=!0;autoTips=!0;tips=[];off=new Set;preview=null;dismissed=``;dirty=!1;goto=null;undoS=[];redoS=[];last=``;extra=null;w;job=0;wait=new Map;constructor(e){super(),this.fps=e}start(){this.spawn(),rt(this.p),this.last=JSON.stringify(this.p)}spawn(){this.w=new Worker(new URL(new URL(`worker-Dv0N4rld.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.w.postMessage({id:0,op:`init`,fps:this.fps()}),this.w.onmessage=e=>{let{id:t,prog:n,p:r,report:i,error:a,extra:o}=e.data,s=this.wait.get(t);s&&(n?s.quiet||(this.busy={msg:n[0],f:n[1]},this.emit(`busy`)):(this.wait.delete(t),a?(this.busy=null,bn(`処理に失敗しました：`+a,!0),s.ok(null),this.emit()):(t===this.job&&(this.report=i),o&&(this.extra={...o,report:i}),s.ok(r))))}}emit(e=`change`){this.dispatchEvent(new Event(e))}commit(e={}){let t=JSON.stringify(this.p);if(t!==this.last){e.merge||this.undoS.push(this.last),this.undoS.length>80&&this.undoS.shift(),this.redoS=[],this.last=t,this.dirty=!0;try{localStorage.setItem(`pcbt-last`,t)}catch{}}this.preview=null,this.tips=_n(this.p),this.emit(),e.check!==!1&&this.recheck()}load(e){this.p=lt(e),this.last=e,this.sel=null,this.preview=null,this.tips=_n(this.p),this.emit(),this.recheck()}undo(){let e=this.undoS.pop();e&&!this.busy&&(this.redoS.push(this.last),this.load(e))}redo(){let e=this.redoS.pop();e&&!this.busy&&(this.undoS.push(this.last),this.load(e))}get canUndo(){return this.undoS.length>0}get canRedo(){return this.redoS.length>0}open(e){this.undoS.push(this.last),this.p=e,this.last=JSON.stringify(e),this.sel=null,this.net=null,this.dirty=!1,this.preview=null,this.tips=_n(e),this.emit(),this.recheck()}run(e,t=!1,n={}){let r=++this.job;return new Promise(i=>{this.wait.set(r,{ok:i,quiet:t}),this.w.postMessage({id:r,op:e,p:this.p,...n})})}async recheck(){if(this.busy)return;let e=this.job+1;await this.run(`check`,!0)&&e===this.job&&this.emit(`report`)}async heavy(e,t=!1){if(this.busy)return!1;this.busy={msg:`準備しています`,f:0},this.emit(`busy`);let n=await this.run(e);if(!this.busy||(this.busy=null,this.emit(`busy`),!n))return!1;Object.assign(this.p,{parts:n.parts,tracks:n.tracks,vias:n.vias,board:n.board});let r=this.report;return this.commit({check:!1,merge:t}),this.report=r,this.emit(`report`),!0}async propose(e=!1){if(this.busy||this.p.parts.some(e=>isNaN(e.x)))return;let t=this.tips.filter(e=>!this.off.has(e.id)).map(e=>e.id),n=this.tips.map(e=>e.id).join();if(e&&(n===this.dismissed||!t.length))return;if(!t.length&&this.p.tracks.length&&!this.report?.open.length){this.preview=null,this.emit();return}this.busy={msg:`おすすめを考えています`,f:0},this.emit(`busy`);let r=this.report,i=new Set(this.p.tracks.map(e=>e.net)),a=new Set(this.p.tracks.map(e=>JSON.stringify([e.layer,e.pts]))),o=await this.run(`tips`,!1,{off:this.off});if(this.busy){if(this.busy=null,this.report=r,o){let e=this.extra,t=new Set(o.parts.filter(t=>e.added.includes(t.key)).flatMap(e=>Object.values(e.nets)));for(let e of o.tracks)i.has(e.net)||t.add(e.net);this.preview={p:o,added:e.added,bad:e.bad,done:e.done,fresh:new Set(o.tracks.flatMap((e,n)=>t.has(e.net)&&!a.has(JSON.stringify([e.layer,e.pts]))?[n]:[])),report:e.report,nets:t}}this.emit(`busy`)}}accept(){let e=this.preview;e&&(this.preview=null,Object.assign(this.p,{parts:e.p.parts,links:e.p.links,cuts:e.p.cuts,tracks:e.p.tracks,vias:e.p.vias}),this.commit({check:!1}),this.report=e.report,this.emit(`report`),bn(`おすすめを入れました。元に戻すこともできます`))}dismiss(){this.preview=null,this.dismissed=this.tips.map(e=>e.id).join(),this.emit()}async design(){await this.heavy(`design`)&&this.say()}async route(e=!1){if(this.p.parts.some(e=>isNaN(e.x)))return this.design();await this.heavy(`route`,e)&&(!e||this.report?.errors)&&this.say()}say(){let e=this.report;e.errors?bn(`できましたが、直す所が ${e.errors} 件あります。「チェック」を見てください`,!0):bn(`配線できました。エラーはありません`)}cancel(){if(this.busy){this.w.terminate();for(let e of this.wait.values())e.ok(null);this.wait.clear(),this.busy=null,this.spawn(),this.emit(`busy`),this.emit(),bn(`中止しました`)}}rebuilt(){let e=this.p.tracks.length>0;rt(this.p),bt(this.p,!0);let t=new Set(this.p.parts.flatMap(e=>Object.values(e.nets)));this.p.tracks=this.p.tracks.filter(e=>t.has(e.net)),this.p.vias=this.p.vias.filter(e=>t.has(e.net)),this.p.parts.some(e=>isNaN(e.x))&&(this.p.board.auto&&!e||dn(this.p,5,void 0,!0)>.05)&&(this.p.parts.forEach(e=>{e.lock||(e.x=NaN)}),this.p.vias=[],this.p.tracks=[],fn(this.p,1,void 0,.15)),this.commit()}part(e=this.sel){return this.p.parts.find(t=>t.key===e)}fp(e){return _e(e,this.p.userFps)}checkNow(){return this.report=cn(this.p)}},G,En=e=>G=new Tn(e),er=Uint8Array,tr=Uint16Array,nr=Int32Array,rr=new er([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ir=new er([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ar=new er([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),or=function(e,t){for(var n=new tr(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new nr(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},sr=or(rr,2),cr=sr.b,lr=sr.r;cr[28]=258,lr[258]=28;var ur=or(ir,0);ur.b;for(var dr=ur.r,fr=new tr(32768),pr=0;pr<32768;++pr){var mr=(pr&43690)>>1|(pr&21845)<<1;mr=(mr&52428)>>2|(mr&13107)<<2,mr=(mr&61680)>>4|(mr&3855)<<4,fr[pr]=((mr&65280)>>8|(mr&255)<<8)>>1}for(var hr=(function(e,t,n){for(var r=e.length,i=0,a=new tr(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new tr(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new tr(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[fr[d]>>c]=l}else for(s=new tr(r),i=0;i<r;++i)e[i]&&(s[i]=fr[o[e[i]-1]++]>>15-e[i]);return s}),gr=new er(288),pr=0;pr<144;++pr)gr[pr]=8;for(var pr=144;pr<256;++pr)gr[pr]=9;for(var pr=256;pr<280;++pr)gr[pr]=7;for(var pr=280;pr<288;++pr)gr[pr]=8;for(var _r=new er(32),pr=0;pr<32;++pr)_r[pr]=5;var vr=hr(gr,9,0),yr=hr(_r,5,0),br=function(e){return(e+7)/8|0},xr=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new er(e.subarray(t,n))},Sr=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],Cr=function(e,t,n){var r=Error(t||Sr[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Cr),!n)throw r;return r},wr=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},Tr=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},Er=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new er(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new tr(p+1),h=ei(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new er(m),l:h}},ei=function(e,t,n){return e.s==-1?Math.max(ei(e.l,t,n+1),ei(e.r,t,n+1)):t[e.s]=n},ti=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new tr(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},ni=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},ri=function(e,t,n){var r=n.length,i=br(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},ii=function(e,t,n,r,i,a,o,s,c,l,u){wr(t,u++,n),++i[256];for(var d=Er(i,15),f=d.t,p=d.l,m=Er(a,15),h=m.t,g=m.l,_=ti(f),v=_.c,y=_.n,b=ti(h),x=b.c,S=b.n,C=new tr(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=Er(C,7),E=T.t,D=T.l,O=19;O>4&&!E[ar[O-1]];--O);var k=l+5<<3,A=ni(i,gr)+ni(a,_r)+o,j=ni(i,f)+ni(a,h)+o+14+3*O+ni(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return ri(t,u,e.subarray(c,c+l));var M,N,P,F;if(wr(t,u,1+(j<A)),u+=2,j<A){M=hr(f,p,0),N=f,P=hr(h,g,0),F=h;var ee=hr(E,D,0);wr(t,u,y-257),wr(t,u+5,S-1),wr(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)wr(t,u+3*w,E[ar[w]]);u+=3*O;for(var te=[v,x],ne=0;ne<2;++ne)for(var re=te[ne],w=0;w<re.length;++w){var ie=re[w]&31;wr(t,u,ee[ie]),u+=E[ie],ie>15&&(wr(t,u,re[w]>>5&127),u+=re[w]>>12)}}else M=vr,N=gr,P=yr,F=_r;for(var w=0;w<s;++w){var I=r[w];if(I>255){var ie=I>>18&31;Tr(t,u,M[ie+257]),u+=N[ie+257],ie>7&&(wr(t,u,I>>23&31),u+=rr[ie]);var L=I&31;Tr(t,u,P[L]),u+=F[L],L>3&&(Tr(t,u,I>>5&8191),u+=ir[L])}else Tr(t,u,M[I]),u+=N[I]}return Tr(t,u,M[256]),u+N[256]},ai=new nr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),oi=new er(0),si=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new er(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=ai[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new tr(32768),_=a.h||new tr(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new nr(25e3),S=new tr(288),C=new tr(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var k=b(E),A=E&32767,j=_[k];if(g[A]=j,_[k]=A,d<=E){var M=o-E;if((w>7e3||D>24576)&&(M>423||!l)){u=ii(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var N=0;N<286;++N)S[N]=0;for(var N=0;N<30;++N)C[N]=0}var P=2,F=0,ee=m,te=A-j&32767;if(M>2&&k==b(E-te))for(var ne=Math.min(p,M)-1,re=Math.min(32767,E),ie=Math.min(258,M);te<=re&&--ee&&A!=j;){if(e[E+P]==e[E+P-te]){for(var I=0;I<ie&&e[E+I]==e[E+I-te];++I);if(I>P){if(P=I,F=te,I>ne)break;for(var L=Math.min(te,I-2),ae=0,N=0;N<L;++N){var oe=E-te+N&32767,se=oe-g[oe]&32767;se>ae&&(ae=se,j=oe)}}}A=j,j=g[A],te+=A-j&32767}if(F){x[D++]=268435456|lr[P]<<18|dr[F];var ce=lr[P]&31,le=dr[F]&31;T+=rr[ce]+ir[le],++S[257+ce],++C[le],d=E+P,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=ii(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var ue=Math.max(o,d+l),E=d;E<ue;E+=65535){var de=E+65535;de>=o&&(c[u/8|0]=l,de=o),u=ri(c,u+1,e.subarray(E,de))}a.i=o}return xr(s,0,r+br(u)+i)},ci=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),li=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=ci[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},ui=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new er(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return si(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},di=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},fi=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},pi=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256};function mi(e,t){return ui(e,t||{},0,0)}var hi=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=di(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new er(0),s],hi(a,o,n,r))}},gi=typeof TextEncoder<`u`&&new TextEncoder,_i=typeof TextDecoder<`u`&&new TextDecoder;try{_i.decode(oi,{stream:!0})}catch{}function vi(e,t){if(t){for(var n=new er(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(gi)return gi.encode(e);for(var i=e.length,a=new er(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new er(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return xr(a,0,o)}var yi=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&Cr(9),t},bi=function(e,t,n){return Math.max(e,t,n)>0xffffffff?n<0?20:28:0},xi=function(e,t,n,r,i,a,o,s){var c=r.length,l=s&&s.length,u=n.extra,d=n.size;u&&u[1]&&Cr(9),fi(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Cr(10),fi(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a>=0){var m=bi(d,a,o);if(m){var h=new er(m-4);u=di(u||{},{1:h}),pi(h,0,d),pi(h,8,a),o>=0&&(pi(h,16,o),o=0xffffffff),d=a=0xffffffff}fi(e,t,n.crc),fi(e,t+4,a),fi(e,t+8,d)}for(var g in fi(e,t+12,c),fi(e,t+14,yi(u)),t+=16,o>=0&&(fi(e,t,l),fi(e,t+6,n.attrs),fi(e,t+10,o),t+=14),e.set(r,t),t+=c,u){var _=u[g],v=_.length;fi(e,t,+g),fi(e,t+2,v),e.set(_,t+4),t+=4+v}return l&&(e.set(s,t),t+=l),t},Si=function(e,t){return e>65535||t>0xffffffff?98:22},Ci=function(e,t,n,r,i,a){(r>65535||a>0xffffffff)&&(fi(e,t,0x6064b50),e[t+4]=44,e[t+12]=e[t+14]=45,pi(e,t+24,r),pi(e,t+32,r),pi(e,t+40,i),pi(e,t+48,a),fi(e,t+56,0x7064b50),pi(e,t+64,t+n),e[t+72]=1,r=65535,i=a=0xffffffff,t+=76),fi(e,t,0x6054b50),fi(e,t+8,r),fi(e,t+10,r),fi(e,t+12,i),fi(e,t+16,a)};function wi(e,t){t||={};var n=Object.create(null),r=[];hi(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=vi(o),f=d.length,p=l.comment,m=p&&vi(p),h=m?m.length:0,g=yi(l.extra);f>65535&&Cr(11),h>65535&&Cr(15);var _=u?mi(c,l):c,v=_.length,y=li();y.p(c),r.push(di(l,{size:c.length,crc:y.d(),c:_,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u}));var b=30+f+g+bi(c.length,v,-1)+v;a+=b+46+f+g+bi(c.length,v,i)+h,i+=b}for(var x=new er(a+Si(r.length,i)),S=i,C=a-i,w=0;w<r.length;++w){var d=r[w];x.set(d.c,xi(x,d.o,d,d.f,d.u,d.c.length,-1)),i=xi(x,i,d,d.f,d.u,d.c.length,d.o,d.m)}return Ci(x,i,0,r.length,C,S),x}var Ti={A:`06 02 20 42 46|04 44`,B:`06 00 30 41 42 33 03|33 44 45 36 06`,C:`41 30 10 01 05 16 36 45`,D:`06 00 30 41 45 36 06`,E:`40 00 06 46|03 33`,F:`40 00 06|03 33`,G:`41 30 10 01 05 16 36 45 43 23`,H:`00 06|40 46|03 43`,I:`10 30|20 26|16 36`,J:`40 45 36 16 05`,K:`00 06|40 03 46`,L:`00 06 46`,M:`06 00 23 40 46`,N:`06 00 46 40`,O:`10 30 41 45 36 16 05 01 10`,P:`06 00 30 41 42 33 03`,Q:`10 30 41 45 36 16 05 01 10|24 46`,R:`06 00 30 41 42 33 03|23 46`,S:`41 30 10 01 02 13 33 44 45 36 16 05`,T:`00 40|20 26`,U:`00 05 16 36 45 40`,V:`00 26 40`,W:`00 16 23 36 40`,X:`00 46|40 06`,Y:`00 23 40|23 26`,Z:`00 40 06 46`,0:`10 30 41 45 36 16 05 01 10|05 41`,1:`11 20 26|16 36`,2:`01 10 30 41 42 06 46`,3:`01 10 30 41 42 33 13|33 44 45 36 16 05`,4:`36 30 04 44`,5:`40 00 02 32 43 45 36 06`,6:`40 20 02 05 16 36 45 44 33 03`,7:`00 40 16`,8:`10 30 41 42 33 13 02 01 10|13 04 05 16 36 45 44 33`,9:`43 13 02 01 10 30 41 44 26 06`,"+":`21 25|03 43`,"-":`03 43`,".":`26 25`,_:`06 46`,"/":`06 40`,":":`22 21|26 25`,"(":`30 21 25 36`,")":`10 21 25 16`,"#":`11 15|31 35|02 42|04 44`,"!":`20 24|26 25`,"?":`01 10 30 41 42 23 24|26 25`,"=":`02 42|04 44`,"*":`21 25|02 44|42 04`," ":``};function Ei(e,t,n=Math.max(.15,t*.15)){let r=t/6,i=[],a=e.toUpperCase().replace(/Ω/g,``),o=5.6,s=a.length*o-1.6;return[...a].forEach((e,t)=>{for(let a of(Ti[e]??Ti[`?`]).split(`|`)){if(!a)continue;let e=a.split(` `).map(e=>[(+e[0]+t*o-s/2)*r,(e[1]-3)*r]);i.push({p:e,w:n})}}),i}var ea=(e,t)=>(e.length*5.6-1.6)*t/6+.15;function ta(e){let t=e.parts.filter(e=>!isNaN(e.x)),n=[],{w:r,h:i}=e.board,a=dt(e).filter(e=>e.front||e.drill).map(e=>({x0:e.box.x0-.12,y0:e.box.y0-.12,x1:e.box.x1+.12,y1:e.box.y1+.12})),o=t.filter(e=>!e.fp.startsWith(`ねじ穴`)).map(t=>({q:t,b:pt(e,t)})),s=[];for(let t of e.labels)t.side===0&&s.push(ra(t));let c=(e,t)=>e.x0>.3&&e.y0>.3&&e.x1<r-.3&&e.y1<i-.3&&!a.some(t=>m(t,e))&&!s.some(t=>m(t,e,.1))&&!o.some(n=>n.q.key!==t&&m(n.b,e,-.15)),u=(e,t,r,i,a,o)=>{let l=ea(e,a)/2,u=a/2+.1,d=i%180?{x0:t-u,x1:t+u,y0:r-l,y1:r+l}:{x0:t-l,x1:t+l,y0:r-u,y1:r+u};return c(d,o)?(s.push(d),n.push({text:e,x:t,y:r,rot:i,size:a}),!0):!1};for(let n of t)if(/^ピンヘッダ_1x/.test(n.fp)||n.key.endsWith(`battery/J`))for(let t of ut(e,n)){let e=(n.pins[t.num]&&/^[\x20-\x7e]+$/.test(n.pins[t.num])?n.pins[t.num]:t.net).replace(/^MCU_/,``);if(!e||!/^[\x20-\x7e]+$/.test(e)||t.num===`MP`)continue;let a=ea(e,1)/2,o=Math.abs(l([1,0],0,0,n.rot)[1])>.5,s=(t.box.x1-t.box.x0)/2+.6,c=(t.box.y1-t.box.y0)/2+.6;o?u(e,t.at[0],t.at[1]+(n.y>i/2?-1:1)*(c+a),90,1,n.key)||u(e,t.at[0],t.at[1]-(n.y>i/2?-1:1)*(c+a),90,1,n.key):u(e,t.at[0]+(n.x>r/2?-1:1)*(s+a),t.at[1],0,1,n.key)||u(e,t.at[0]-(n.x>r/2?-1:1)*(s+a),t.at[1],0,1,n.key)}for(let n of t){if(n.fp.startsWith(`ねじ穴`))continue;let t=pt(e,n),r=ea(n.ref,1)/2,i=(t.x0+t.x1)/2,a=(t.y0+t.y1)/2,o=.65,s=t.x1-t.x0>9&&t.y1-t.y0>7,c=[];for(let e of[0,1,-1,2,-2])c.push([i+e,t.y0-o,0],[i+e,t.y1+o,0],[t.x1+.15+r,a+e*.7,0],[t.x0-.15-r,a+e*.7,0],[t.x0-o,a+e,90],[t.x1+o,a+e,90]);s&&c.push([i,a,0]),c.some(([e,t,r])=>u(n.ref,e,t,r,1,n.key))}return n}var na=new Map,ra=e=>{let t=(na.get(e.text)?.w??[...e.text].length*.7)*e.size;return f({p:[[-t/2,-e.size/2],[t/2,-e.size/2],[t/2,e.size/2],[-t/2,e.size/2]].map(t=>l(t,e.x,e.y,e.rot)),r:0})};function ia(e,t){let n=[],r=[];if(t===0){let t=t=>t.p.some(([t,n])=>t>0&&n>0&&t<e.board.w&&n<e.board.h);for(let i of e.parts)if(!isNaN(i.x)){let a=_e(i.fp,e.userFps);for(let e of a.silk){let r={p:e.p.map(e=>l(e,i.x,i.y,i.rot)),w:Math.max(.15,e.w)};t(r)&&n.push(r)}for(let e of a.silkFill)r.push(e.map(e=>l(e,i.x,i.y,i.rot)));i.fp===`L_Abracon_AOTA-B201610S`&&r.push(Array.from({length:12},(e,t)=>l([-1.6+.2*Math.cos(t*Math.PI/6),.2*Math.sin(t*Math.PI/6)],i.x,i.y,i.rot)))}for(let t of ta(e))for(let e of Ei(t.text,t.size))n.push({p:e.p.map(e=>l(e,t.x,t.y,t.rot)),w:e.w})}for(let i of e.labels)if(i.side===t){let e=t?-1:1,a=na.get(i.text);if(a)for(let t of a.polys)r.push(t.map(([t,n])=>l([t*i.size*e,n*i.size],i.x,i.y,i.rot)));else for(let t of Ei(i.text,i.size))n.push({p:t.p.map(([t,n])=>l([t*e,n],i.x,i.y,i.rot)),w:t.w})}return{lines:n,polys:r}}var aa=.05,oa=class{H;fn;neg;ap=new Map;mac=[];defs=[];body=[];cur=-1;pol=`D`;constructor(e,t,n=!1){this.H=e,this.fn=t,this.neg=n}xy(e){return`X${Math.round(e[0]*1e6)}Y${Math.round((this.H-e[1])*1e6)}`}use(e,t){let n=this.ap.get(e);n||(n=10+this.ap.size,this.ap.set(e,n),t(n)),n!==this.cur&&(this.body.push(`D${n}*`),this.cur=n)}f(e){return String(Math.round(e*1e5)/1e5)}polarity(e){e!==this.pol&&(this.body.push(`%LP${e}*%`),this.pol=e)}flash(e,t=0){let n=e.r+t;if(e.p.length===1){this.use(`C`+this.f(n*2),e=>this.defs.push(`%ADD${e}C,${this.f(n*2)}*%`)),this.body.push(this.xy(e.p[0])+`D03*`);return}let r=f(e,0),i=[(r.x0+r.x1)/2,(r.y0+r.y1)/2],a=r.x1-r.x0+2*t,o=r.y1-r.y0+2*t;if(e.p.length===4&&e.p.every((t,n)=>{let r=e.p[(n+1)%4];return Math.abs(t[0]-r[0])<1e-6||Math.abs(t[1]-r[1])<1e-6})&&e.r<1e-6){let e=`R,${this.f(a)}X${this.f(o)}`;this.use(e,t=>this.defs.push(`%ADD${t}${e}*%`))}else if(e.p.length===2&&(Math.abs(e.p[0][0]-e.p[1][0])<1e-6||Math.abs(e.p[0][1]-e.p[1][1])<1e-6)){let e=`O,${this.f(a)}X${this.f(o)}`;this.use(e,t=>this.defs.push(`%ADD${t}${e}*%`))}else{let n=x(e,t,.002).map(e=>[e[0]-i[0],i[1]-e[1]]),r=n.map(e=>this.f(e[0])+`,`+this.f(e[1])).join(`,`);this.use(`M`+r,e=>{this.mac.push(`%AMP${e}*
4,1,${n.length},
${[...n,n[0]].map(e=>this.f(e[0])+`,`+this.f(e[1])).join(`,
`)},
0*%`),this.defs.push(`%ADD${e}P${e}*%`)})}this.body.push(this.xy(i)+`D03*`)}line(e,t){this.use(`C`+this.f(t),e=>this.defs.push(`%ADD${e}C,${this.f(t)}*%`)),this.body.push(this.xy(e[0])+`D02*`,...e.slice(1).map(e=>this.xy(e)+`D01*`))}region(e){this.body.push(`G36*`,this.xy(e[0])+`D02*`,...e.slice(1).map(e=>this.xy(e)+`D01*`),this.xy(e[0])+`D01*`,`G37*`)}toString(){return[`%TF.GenerationSoftware,BoardMaker,PCB,1.0*%`,`%TF.FileFunction,${this.fn}*%`,`%TF.FilePolarity,${this.neg?`Negative`:`Positive`}*%`,`%FSLAX46Y46*%`,`%MOMM*%`,`%LPD*%`,`G01*`,`G75*`,...this.mac,...this.defs,...this.body,`M02*`,``].join(`
`)}};function sa(e,t){let n=e.board.h,r=dt(e),i={},a=ua(e);for(let o of[0,1]){let s=new oa(n,o?`Copper,L2,Bot`:`Copper,L1,Top`);for(let e of t.filter(e=>e.layer===o).sort((e,t)=>ca(t)-ca(e)))s.polarity(`D`),s.region(e.outer),e.holes.length&&(s.polarity(`C`),e.holes.forEach(e=>s.region(e)));s.polarity(`D`);for(let t of e.tracks)t.layer===o&&s.line(t.pts,t.w);for(let e of r)(o?e.back:e.front)&&e.copper.forEach(e=>s.flash(e));for(let t of e.vias)s.flash({p:[[t.x,t.y]],r:t.d/2});i[a+(o?`.GBL`:`.GTL`)]=s+``;let c=new oa(n,o?`Soldermask,Bot`:`Soldermask,Top`,!0);for(let e of r)(o?e.pad.maskB:e.pad.maskF)&&(e.copper.length?e.copper:[e.drill]).forEach(e=>c.flash(e,aa));i[a+(o?`.GBS`:`.GTS`)]=c+``;let l=new oa(n,o?`Legend,Bot`:`Legend,Top`),u=ia(e,o);u.lines.forEach(e=>l.line(e.p,e.w)),u.polys.forEach(e=>l.region(e)),i[a+(o?`.GBO`:`.GTO`)]=l+``}let o=new oa(n,`Paste,Top`);for(let e of r)e.pad.paste&&e.copper.forEach(e=>o.flash(e));i[a+`.GTP`]=o+``;let s=new oa(n,`Profile,NP`),c=ht(e);s.line([...c,c[0]],.1),i[a+`.GKO`]=s+``;let l=[...r.filter(e=>e.drill&&e.pad.kind===`th`).map(e=>e.drill),...e.vias.map(e=>({p:[[e.x,e.y]],r:e.drill/2}))];i[a+`-PTH.DRL`]=la(l,n,`Plated,1,2,PTH`);let u=r.filter(e=>e.pad.kind===`np`).map(e=>e.drill);return u.length&&(i[a+`-NPTH.DRL`]=la(u,n,`NonPlated,1,2,NPTH`)),i}var ca=e=>{let t=f({p:e.outer,r:0});return(t.x1-t.x0)*(t.y1-t.y0)};function la(e,t,n){let r=new Map;for(let t of e){let e=(t.r*2).toFixed(3);(r.get(e)??r.set(e,[]).get(e)).push(t)}let i=[...r.keys()].sort((e,t)=>+e-t),a=e=>`X${e[0].toFixed(3)}Y${(t-e[1]).toFixed(3)}`;return[`M48`,`; #@! TF.FileFunction,${n}`,`FMAT,2`,`METRIC,TZ`,...i.map((e,t)=>`T${t+1}C${e}`),`%`,`G90`,`G05`,...i.flatMap((e,t)=>[`T${t+1}`,...r.get(e).map(e=>e.p.length===2?a(e.p[0])+`G85`+a(e.p[1]):a(e.p[0]))]),`M30`,``].join(`
`)}var ua=e=>e.name.normalize(`NFKC`).replace(/[^A-Za-z0-9_-]+/g,`_`).replace(/^_+|_+$/g,``)||`board`,da=(e,t,n)=>{let r=Object.entries(P).find(([,e])=>e.lcsc===t),i=r?.[0],a=(r?.[1].value??e).replace(/Ω/g,`ohm`).replace(/[µμ]/g,`u`);return/^[\x20-\x7e]+$/.test(a)?a:i??(n.replace(/[^\x20-\x7e]+/g,` `).trim()||`PART`)},fa=e=>/[",\n]/.test(e)?`"`+e.replace(/"/g,`""`)+`"`:e;function pa(e){let t=new Map;for(let n of e.parts)if(n.mount&&n.lcsc){let e=n.lcsc+`|`+n.fp;(t.get(e)??t.set(e,{c:da(n.value,n.lcsc,n.desc),fp:n.fp.replace(/[^\x20-\x7e]+/g,``)||`custom`,l:n.lcsc,r:[]}).get(e)).r.push(n.ref)}return[`Comment,Designator,Footprint,JLCPCB Part #`,...[...t.values()].map(e=>[e.c,e.r.join(`,`),e.fp,e.l].map(fa).join(`,`))].join(`\r
`)+`\r
`}function ma(e){return[`Designator,Mid X,Mid Y,Layer,Rotation`,...e.parts.filter(e=>e.mount&&e.lcsc).map(t=>[t.ref,t.x.toFixed(4),(e.board.h-t.y).toFixed(4),`Top`,((t.rot+t.rotFix)%360+360)%360].join(`,`))].join(`\r
`)+`\r
`}function ha(e,t){return wi(Object.fromEntries(Object.entries(sa(e,t)).map(([e,t])=>[e,vi(t)])))}function ga(e,t,n){let r=ua(e);return wi({"1-gerber.zip":ha(e,t),"2-BOM.csv":vi(pa(e)),"3-CPL.csv":vi(ma(e)),"README.txt":vi(`﻿`+n.replace(/\n/g,`\r
`)),[`${r}.pcbt`]:vi(JSON.stringify(e))})}function _a(e,t){return t===`LX`?.3:gt(t)?e.rules.power:e.rules.track}function va(e){let t=[];for(let n of e){let e=t.length;if(!(e&&t[e-1][0]===n[0]&&t[e-1][1]===n[1])){if(e>1){let r=t[e-2],i=t[e-1];if(Math.abs((i[0]-r[0])*(n[1]-i[1])-(i[1]-r[1])*(n[0]-i[0]))<1e-9&&(i[0]-r[0])*(n[0]-i[0])+(i[1]-r[1])*(n[1]-i[1])>0){t[e-1]=n;continue}}t.push(n)}}return t}function ya(e,t,n=0){let r=t.r+n;t.p.length===1?(e.beginPath(),e.arc(t.p[0][0],t.p[0][1],Math.max(0,r),0,7),e.fill()):(e.beginPath(),t.p.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),t.p.length>2&&(e.closePath(),e.fill()),r>0&&(e.lineWidth=r*2,e.lineJoin=`round`,e.lineCap=`round`,e.stroke()))}var ba=(e,t)=>t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1]));function xa(e,t){e.beginPath(),ba(e,ht(t)),e.closePath()}var Sa=(e,t)=>{e.fillStyle=t,e.strokeStyle=t};function Ca(e,t){e.beginPath();for(let n of[t.outer,...t.holes])ba(e,n),e.closePath();e.fill(`evenodd`)}function wa(e,t,n,r){e.lineCap=e.lineJoin=`round`;for(let i of t.tracks)i.layer===n&&(e.strokeStyle=r(i.net),e.lineWidth=i.w,e.beginPath(),ba(e,i.pts),e.stroke())}function Ta(e,t,n,r){let i=ia(t,n);Sa(e,r),e.lineCap=e.lineJoin=`round`;for(let t of i.lines)e.lineWidth=t.w,e.beginPath(),ba(e,t.p),e.stroke();for(let t of i.polys)e.beginPath(),ba(e,t),e.fill()}function Ea(e,t,n,r,i){e.save(),xa(e,t),Sa(e,`#0d5c38`),e.fill(),e.clip(),Sa(e,`#1b7a4b`);for(let t of n)t.layer===r&&Ca(e,t);wa(e,t,r,()=>`#238a57`);let a=dt(t);Sa(e,`#238a57`);for(let n of t.vias)ya(e,{p:[[n.x,n.y]],r:n.d/2});Sa(e,`#e6c767`);for(let t of a)if(r?t.back&&t.pad.maskB:t.front&&t.pad.maskF)for(let n of t.copper)ya(e,n);Ta(e,t,r,`#f5f5ef`),Sa(e,`#101a14`);for(let t of a)t.drill&&ya(e,t.drill);for(let n of t.vias)e.fillStyle=`#0a3f27`,ya(e,{p:[[n.x,n.y]],r:n.drill/2});if(e.restore(),i&&r===0)for(let n of t.parts)isNaN(n.x)||to(e,t,n)}function eo(e){return/^R_/.test(e.fp)?`#1c1c1e`:/^C_/.test(e.fp)?`#b98d62`:/^L_/.test(e.fp)?`#4a4d52`:/^LED_0603/.test(e.fp)?{赤:`#ff4b3e`,緑:`#35d46a`,青:`#4a8dff`,白:`#fffbe6`,充電中:`#ff4b3e`}[e.value]??`#ffb13e`:/WS2812/.test(e.fp)?`#f4f4f0`:/USB|microSD|ESP32/.test(e.fp)?`#c2c7cc`:/^JST/.test(e.fp)?`#efe9da`:/Crystal/.test(e.fp)?`#cfd3d6`:/Push/.test(e.fp)?`#c9ccd0`:/ソケット|ヘッダ/.test(e.fp)?`#222326`:`#25272b`}function to(e,t,n){let r=_e(n.fp,t.userFps),i=r.body;if(n.fp.startsWith(`ねじ穴`))return;e.save(),e.translate(n.x,n.y),e.rotate(-n.rot*Math.PI/180);let a=(t,n,r,i,a,o)=>{e.fillStyle=o,e.beginPath(),e.roundRect(t,n,r,i,a),e.fill()},o=i.x1-i.x0,s=i.y1-i.y0,c=eo(n);if(/ヘッダ|ソケット/.test(n.fp)){(n.fp===`Picoソケット`||n.fp===`XIAOソケット`)&&a(i.x0,i.y0,o,s,1,`#1a6b4577`),e.fillStyle=`#26282b`;for(let t of r.pads)e.fillRect(t.at[0]-1.2,t.at[1]-1.2,2.4,2.4);e.fillStyle=`#e6c767`;for(let t of r.pads)e.fillRect(t.at[0]-.32,t.at[1]-.32,.64,.64)}else if(/^ESP32/.test(n.fp)){a(i.x0,i.y0,o,s,.2,`#1d1f22`);let n=i.y0+6.2;a(i.x0+.8,n,o-1.6,s-7.2,.4,`#c9cdd1`),e.strokeStyle=`#d9b84c`,e.lineWidth=.5,e.beginPath();let r=i.x0+1.2,c=i.y0+4.8;e.moveTo(r,c);for(let t=0;t<6;t++)c=t%2?i.y0+4.8:i.y0+1,e.lineTo(r,c),r+=2.4,e.lineTo(r,c);e.stroke(),e.fillStyle=`#4a4f55`,e.font=`600 1.9px "Yu Gothic UI",sans-serif`,e.textAlign=`center`,e.fillText(me(t.mcu).name,0,n+5)}else if(/^[RC]_0/.test(n.fp)||/^LED_0603/.test(n.fp))a(i.x0,i.y0,o,s,.05,`#d5d7da`),a(i.x0+o*.2,i.y0,o*.6,s,0,c);else if(/WS2812/.test(n.fp))a(i.x0,i.y0,o,s,.3,c),e.fillStyle=`#d8dce8`,e.beginPath(),e.arc(0,0,o*.38,0,7),e.fill(),e.fillStyle=`#555`,e.fillRect(-.4,-.4,.8,.8);else if(/Push/.test(n.fp))a(i.x0+.6,i.y0,o-1.2,s,.4,c),e.fillStyle=`#333`,e.beginPath(),e.arc(0,0,1.25,0,7),e.fill();else if(/microSD/.test(n.fp))a(i.x0,i.y0,o,16.1,.4,c);else if(a(i.x0,i.y0,o,s,.2,c),c===`#25272b`){e.fillStyle=`#8d9299`,e.beginPath();let t=r.pads.find(e=>e.num===`1`),n=Math.min(o,s);e.arc(t&&t.at[0]<0?i.x0+n*.16:i.x1-n*.16,t&&t.at[1]<0?i.y0+n*.16:i.y1-n*.16,n*.06,0,7),e.fill()}e.restore()}function no(e,t,n,r,i,a){xa(e,t),e.fillStyle=a?`#0b1017`:`#fbfcfd`,e.fill();let o=e=>e?`#3b7be0`:`#d9483f`,s=+!r,c=(r,a)=>{e.globalAlpha=a*.22,Sa(e,o(r));for(let t of n)t.layer===r&&Ca(e,t);e.globalAlpha=a*(i?.45:.9),wa(e,t,r,e=>e===i?`#f2a413`:o(r))};if(c(s,.55),c(r,1),e.globalAlpha=1,i){e.save();for(let n of[s,r]){e.lineCap=e.lineJoin=`round`,e.strokeStyle=`#f2a413`;for(let a of t.tracks)a.net===i&&a.layer===n&&(e.globalAlpha=n===r?1:.6,e.lineWidth=a.w,e.beginPath(),ba(e,a.pts),e.stroke())}e.restore()}Ta(e,t,r,a?`#c9d2dc`:`#66727c`);for(let n of dt(t))if(!(n.front||n.back))n.drill&&(Sa(e,a?`#3a4452`:`#b9c2c9`),ya(e,n.drill));else{Sa(e,n.net&&n.net===i?`#f2a413`:n.pad.kind===`th`?`#b98f2f`:n.back?`#3b7be0`:`#c9574f`);for(let t of n.copper)ya(e,t);n.drill&&(Sa(e,a?`#0b1017`:`#fff`),ya(e,n.drill))}for(let n of t.vias)Sa(e,n.net===i?`#f2a413`:`#8b98a5`),ya(e,{p:[[n.x,n.y]],r:n.d/2}),Sa(e,a?`#0b1017`:`#fff`),ya(e,{p:[[n.x,n.y]],r:n.drill/2});xa(e,t),e.strokeStyle=a?`#d6dee6`:`#2b3a44`,e.lineWidth=.15,e.stroke()}function ro(e){if(na.has(e))return;let t=document.createElement(`canvas`),n=t.getContext(`2d`,{willReadFrequently:!0}),r=`700 56px "Yu Gothic UI","Meiryo","Noto Sans CJK JP",sans-serif`;n.font=r;let i=Math.ceil(n.measureText(e).width)+16;t.width=Math.max(1,i),t.height=84,n.font=r,n.textBaseline=`middle`,n.fillText(e,8,t.height/2);let a=n.getImageData(0,0,t.width,t.height).data,o=t.height,s=0,c=t.width,l=0,u=(e,n)=>e>=0&&e<t.width&&a[(n*t.width+e)*4+3]>127;for(let e=0;e<t.height;e++)for(let n=0;n<t.width;n++)u(n,e)&&(c=Math.min(c,n),l=Math.max(l,n+1),o=Math.min(o,e),s=Math.max(s,e+1));if(l<=c){na.set(e,{w:.5,polys:[]});return}let d=1/56,f=(c+l)/2,p=(o+s)/2,m=[],h=new Map;for(let e=o;e<=s;e++){let t=new Map;if(e<s){for(let n=c;n<l;n++)if(u(n,e)&&!u(n-1,e)){let r=n;for(;u(r,e);)r++;let i=n+`,`+r;t.set(i,h.get(i)??e)}}for(let[n,r]of h)if(!t.has(n)){let[t,i]=n.split(`,`).map(Number),a=(e,t)=>[(e-f)*d,(t-p)*d];m.push([a(t,r),a(i,r),a(i,e+.05),a(t,e+.05)])}h=t}na.set(e,{w:(l-c)*d,polys:m})}var io=()=>G.p.labels.forEach(e=>ro(e.text));function ao(e,t){let n=e?{...e}:{id:``,text:``,x:t?.[0]??G.p.board.w/2,y:t?.[1]??G.p.board.h-4,size:2,rot:0,side:G.side},r=W(`input`,{type:`text`,value:n.text,maxlength:60,"aria-label":`文字`,oninput:e=>n.text=e.target.value});xn(e?`文字を直す`:`基板に文字を入れる`,[W(`label.row`,{},`文字`,r),W(`label.row`,{},`高さ (mm)`,yn(n.size,e=>n.size=e,{min:1,max:20,step:.5,label:`高さ`})),W(`label.row`,{},`面`,vn(String(n.side),[[`0`,`表`],[`1`,`裏`]],e=>n.side=+e)),W(`p.note`,{},`日本語も入れられます。漢字は高さ2mm以上にすると、つぶれずに印刷されます。`)],[[`やめる`,null],[`決定`,()=>{if(n.text=n.text.trim(),!n.text)return bn(`文字を入れてください`,!0),!1;ro(n.text),e?Object.assign(e,n):(n.id=`t`+Date.now(),G.p.labels.push(n),G.sel=`label:`+n.id),G.tool=`select`,G.commit()},!0]]),r.focus()}var oo={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},so={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},co=1e3,lo=1001,uo=1002,fo=1003,po=1004,mo=1005,ho=1006,go=1007,_o=1008,vo=1009,yo=1010,bo=1011,xo=1012,So=1013,Co=1014,wo=1015,To=1016,Eo=1017,es=1018,ts=1020,ns=35902,rs=35899,is=1021,as=1022,os=1023,ss=1026,cs=1027,ls=1028,us=1029,ds=1030,fs=1031,ps=1033,ms=33776,hs=33777,gs=33778,_s=33779,vs=35840,ys=35841,bs=35842,xs=35843,Ss=36196,Cs=37492,ws=37496,Ts=37488,Es=37489,ec=37490,tc=37491,nc=37808,rc=37809,ic=37810,ac=37811,oc=37812,sc=37813,cc=37814,lc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,hc=37821,gc=36492,_c=36494,vc=36495,yc=36283,bc=36284,xc=36285,Sc=36286,Cc=2300,wc=2301,Tc=2302,Ec=2303,el=2400,tl=2401,nl=2402,rl=3200,il=`srgb`,al=`srgb-linear`,ol=`linear`,sl=`srgb`,cl=7680,ll=35044,ul=2e3;function dl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function fl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pl(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ml(){let e=pl(`canvas`);return e.style.display=`block`,e}var hl={};function gl(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _l(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=_l(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function q(...e){e=_l(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vl(...e){let t=e.join(` `);t in hl||(hl[t]=!0,K(...e))}function yl(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var bl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Sl=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Cl=1234567,wl=Math.PI/180,Tl=180/Math.PI;function El(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Sl[e&255]+Sl[e>>8&255]+Sl[e>>16&255]+Sl[e>>24&255]+`-`+Sl[t&255]+Sl[t>>8&255]+`-`+Sl[t>>16&15|64]+Sl[t>>24&255]+`-`+Sl[n&63|128]+Sl[n>>8&255]+`-`+Sl[n>>16&255]+Sl[n>>24&255]+Sl[r&255]+Sl[r>>8&255]+Sl[r>>16&255]+Sl[r>>24&255]).toLowerCase()}function J(e,t,n){return Math.max(t,Math.min(n,e))}function eu(e,t){return(e%t+t)%t}function tu(e,t,n){return(1-n)*e+n*t}function nu(e){return 2**Math.floor(Math.log2(e))}function ru(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function iu(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ru(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function au(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ru(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ou={DEG2RAD:wl,RAD2DEG:Tl,generateUUID:El,clamp:J,euclideanModulo:eu,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:tu,damp:function(e,t,n,r){return tu(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(eu(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Cl=e);let t=Cl+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*wl},radToDeg:function(e){return e*Tl},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:nu,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:K(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:au,denormalize:iu},Y=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(J(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},su=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(J(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(J(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cu=new X,lu=new su,Z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(uu.makeScale(e,t)),this}rotate(e){return vl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(uu.makeRotation(-e)),this}translate(e,t){return vl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uu=new Z,du=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),pu=function(){let e={enabled:!0,workingColorSpace:al,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=mu(e.r),e.g=mu(e.g),e.b=mu(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=hu(e.r),e.g=hu(e.g),e.b=hu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ol:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[al]:{primaries:t,whitePoint:r,transfer:ol,toXYZ:du,fromXYZ:fu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:il},outputColorSpaceConfig:{drawingBufferColorSpace:il}},[il]:{primaries:t,whitePoint:r,transfer:sl,toXYZ:du,fromXYZ:fu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:il}}}),e}();function mu(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function hu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var gu,_u=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gu===void 0&&(gu=pl(`canvas`)),gu.width=e.width,gu.height=e.height;let t=gu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=gu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pl(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=mu(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(mu(t[e]/255)*255):t[e]=mu(t[e]);return{data:t,width:e.width,height:e.height}}return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},vu=0,yu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=El(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(bu(r[t].image)):e.push(bu(r[t]))}else e=bu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function bu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_u.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var xu=0,Su=new X,Cu=class e extends xl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=lo,i=lo,a=ho,o=_o,s=os,c=vo,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=El(),this.name=``,this.source=new yu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case co:e.x-=Math.floor(e.x);break;case lo:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case co:e.y-=Math.floor(e.y);break;case lo:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cu.DEFAULT_IMAGE=null,Cu.DEFAULT_MAPPING=300,Cu.DEFAULT_ANISOTROPY=1;var wu=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=J(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this.w=J(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this.w=J(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends xl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ho,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wu(0,0,e,t),this.scissorTest=!1,this.viewport=new wu(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Cu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ho,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eu=class extends Tu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ed=class extends Cu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fo,this.minFilter=fo,this.wrapR=lo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},td=class extends Cu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fo,this.minFilter=fo,this.wrapR=lo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nd=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rd.setFromMatrixColumn(e,0).length(),i=1/rd.setFromMatrixColumn(e,1).length(),a=1/rd.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ad,e,od)}lookAt(e,t,n){let r=this.elements;return ld.subVectors(e,t),ld.lengthSq()===0&&(ld.z=1),ld.normalize(),sd.crossVectors(n,ld),sd.lengthSq()===0&&(Math.abs(n.z)===1?ld.x+=1e-4:ld.z+=1e-4,ld.normalize(),sd.crossVectors(n,ld)),sd.normalize(),cd.crossVectors(ld,sd),r[0]=sd.x,r[4]=cd.x,r[8]=ld.x,r[1]=sd.y,r[5]=cd.y,r[9]=ld.y,r[2]=sd.z,r[6]=cd.z,r[10]=ld.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rd.set(r[0],r[1],r[2]).length(),o=rd.set(r[4],r[5],r[6]).length(),s=rd.set(r[8],r[9],r[10]).length();i<0&&(a=-a),id.copy(this);let c=1/a,l=1/o,u=1/s;return id.elements[0]*=c,id.elements[1]*=c,id.elements[2]*=c,id.elements[4]*=l,id.elements[5]*=l,id.elements[6]*=l,id.elements[8]*=u,id.elements[9]*=u,id.elements[10]*=u,t.setFromRotationMatrix(id),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ul,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ul,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rd=new X,id=new nd,ad=new X(0,0,0),od=new X(1,1,1),sd=new X,cd=new X,ld=new X,ud=new nd,dd=new su,fd=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(J(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-J(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(J(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-J(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(J(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-J(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fd.DEFAULT_ORDER=`XYZ`;var pd=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},md=0,hd=new X,gd=new su,_d=new nd,vd=new X,yd=new X,bd=new X,xd=new su,Sd=new X(1,0,0),Cd=new X(0,1,0),wd=new X(0,0,1),Td={type:`added`},Ed={type:`removed`},ef={type:`childadded`,child:null},tf={type:`childremoved`,child:null},nf=!0,rf=!0,af=class e extends xl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=El(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new fd,r=new su,i=new X(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nd},normalMatrix:{value:new Z}}),this.matrix=new nd,this.matrixWorld=new nd,this.matrixAutoUpdate=nf,this.matrixWorldAutoUpdate=rf,this.matrixWorldNeedsUpdate=!1,this.layers=new pd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gd.setFromAxisAngle(e,t),this.quaternion.multiply(gd),this}rotateOnWorldAxis(e,t){return gd.setFromAxisAngle(e,t),this.quaternion.premultiply(gd),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_d.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vd.copy(e):vd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yd.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_d.lookAt(yd,vd,this.up):_d.lookAt(vd,yd,this.up),this.quaternion.setFromRotationMatrix(_d),r&&(_d.extractRotation(r.matrixWorld),gd.setFromRotationMatrix(_d),this.quaternion.premultiply(gd.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(q(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),ef.child=e,this.dispatchEvent(ef),ef.child=null):q(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ed),tf.child=e,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_d.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_d.multiply(e.parent.matrixWorld)),e.applyMatrix4(_d),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),ef.child=e,this.dispatchEvent(ef),ef.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yd,e,bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yd,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),nf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),nf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),rf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),rf=e}};af.DEFAULT_UP=new X(0,1,0);var of=class extends af{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sf={type:`move`},cf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new of,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new of,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new of,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new of;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lf={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},uf={h:0,s:0,l:0},df={h:0,s:0,l:0};function ff(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var pf=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=il){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pu.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pu.workingColorSpace){return this.r=e,this.g=t,this.b=n,pu.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pu.workingColorSpace){if(e=eu(e,1),t=J(t,0,1),n=J(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ff(i,r,e+1/3),this.g=ff(i,r,e),this.b=ff(i,r,e-1/3)}return pu.colorSpaceToWorking(this,r),this}setStyle(e,t=il){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=il){let n=lf[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mu(e.r),this.g=mu(e.g),this.b=mu(e.b),this}copyLinearToSRGB(e){return this.r=hu(e.r),this.g=hu(e.g),this.b=hu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=il){return pu.workingToColorSpace(mf.copy(this),e),Math.round(J(mf.r*255,0,255))*65536+Math.round(J(mf.g*255,0,255))*256+Math.round(J(mf.b*255,0,255))}getHexString(e=il){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pu.workingColorSpace){pu.workingToColorSpace(mf.copy(this),t);let n=mf.r,r=mf.g,i=mf.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=pu.workingColorSpace){return pu.workingToColorSpace(mf.copy(this),t),e.r=mf.r,e.g=mf.g,e.b=mf.b,e}getStyle(e=il){pu.workingToColorSpace(mf.copy(this),e);let t=mf.r,n=mf.g,r=mf.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(uf),this.setHSL(uf.h+e,uf.s+t,uf.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(uf),e.getHSL(df),uf.s===0&&(uf.h=df.h),df.s===0&&(df.h=uf.h);let n=tu(uf.h,df.h,t),r=tu(uf.s,df.s,t),i=tu(uf.l,df.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mf=new pf;pf.NAMES=lf;var hf=class extends af{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fd,this.environmentIntensity=1,this.environmentRotation=new fd,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gf=new X,_f=new X,vf=new X,yf=new X,bf=new X,xf=new X,Sf=new X,Cf=new X,wf=new X,Tf=new X,Ef=new wu,ep=new wu,tp=new wu,np=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gf.subVectors(e,t),r.cross(gf);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gf.subVectors(r,t),_f.subVectors(n,t),vf.subVectors(e,t);let a=gf.dot(gf),o=gf.dot(_f),s=gf.dot(vf),c=_f.dot(_f),l=_f.dot(vf),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yf)!==null&&yf.x>=0&&yf.y>=0&&yf.x+yf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yf.x),s.addScaledVector(a,yf.y),s.addScaledVector(o,yf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ef.setScalar(0),ep.setScalar(0),tp.setScalar(0),Ef.fromBufferAttribute(e,t),ep.fromBufferAttribute(e,n),tp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ef,i.x),a.addScaledVector(ep,i.y),a.addScaledVector(tp,i.z),a}static isFrontFacing(e,t,n,r){return gf.subVectors(n,t),_f.subVectors(e,t),gf.cross(_f).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gf.subVectors(this.c,this.b),_f.subVectors(this.a,this.b),gf.cross(_f).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bf.subVectors(r,n),xf.subVectors(i,n),Cf.subVectors(e,n);let s=bf.dot(Cf),c=xf.dot(Cf);if(s<=0&&c<=0)return t.copy(n);wf.subVectors(e,r);let l=bf.dot(wf),u=xf.dot(wf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bf,a);Tf.subVectors(e,i);let f=bf.dot(Tf),p=xf.dot(Tf);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xf,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sf.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sf,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bf,a).addScaledVector(xf,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rp=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ap.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ap.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ap.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ap):ap.fromBufferAttribute(r,t),ap.applyMatrix4(e.matrixWorld),this.expandByPoint(ap);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),op.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),op.copy(e.boundingBox)),op.applyMatrix4(e.matrixWorld),this.union(op)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ap),ap.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pp),mp.subVectors(this.max,pp),sp.subVectors(e.a,pp),cp.subVectors(e.b,pp),lp.subVectors(e.c,pp),!vp(_p,sp,cp,lp,mp)))return!1;up.subVectors(cp,sp),dp.subVectors(lp,cp),fp.subVectors(sp,lp);let t=[0,-up.z,up.y,0,-dp.z,dp.y,0,-fp.z,fp.y,up.z,0,-up.x,dp.z,0,-dp.x,fp.z,0,-fp.x,-up.y,up.x,0,-dp.y,dp.x,0,-fp.y,fp.x,0];return vp(t,sp,cp,lp,mp)?(hp.crossVectors(up,dp),t=[hp.x,hp.y,hp.z],vp(t,sp,cp,lp,mp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ap).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ap).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ip[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ip[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ip[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ip[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ip[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ip[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ip[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ip[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ip)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ip=[new X,new X,new X,new X,new X,new X,new X,new X],ap=new X,op=new rp,sp=new X,cp=new X,lp=new X,up=new X,dp=new X,fp=new X,pp=new X,mp=new X,hp=new X,gp=new X,_p=[1,0,0,0,1,0,0,0,1];function vp(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gp.fromArray(e,a);let o=i.x*Math.abs(gp.x)+i.y*Math.abs(gp.y)+i.z*Math.abs(gp.z),s=t.dot(gp),c=n.dot(gp),l=r.dot(gp);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var yp=new X,bp=new Y,xp=0,Sp=class extends xl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=wo,this.version=0,this._normalizationScale=e===void 0?void 0:ru(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.applyMatrix3(e),this.setXY(t,bp.x,bp.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yp.fromBufferAttribute(this,t),yp.applyMatrix3(e),this.setXYZ(t,yp.x,yp.y,yp.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yp.fromBufferAttribute(this,t),yp.applyMatrix4(e),this.setXYZ(t,yp.x,yp.y,yp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yp.fromBufferAttribute(this,t),yp.applyNormalMatrix(e),this.setXYZ(t,yp.x,yp.y,yp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yp.fromBufferAttribute(this,t),yp.transformDirection(e),this.setXYZ(t,yp.x,yp.y,yp.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?iu(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?au(e,this.array):Math.round(e*t)}},Cp=class extends Sp{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wp=class extends Sp{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Tp=class extends Sp{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ep=new rp,em=new X,tm=new X,nm=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ep.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;em.subVectors(e,this.center);let t=em.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(em,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(em.copy(e.center).add(tm)),this.expandByPoint(em.copy(e.center).sub(tm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rm=0,im=new nd,am=new af,om=new X,sm=new rp,cm=new rp,lm=new X,um=new X,dm=new X,fm=class e extends xl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=El(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(dl(e)?wp:Cp)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return im.makeRotationFromQuaternion(e),this.applyMatrix4(im),this}rotateX(e){return im.makeRotationX(e),this.applyMatrix4(im),this}rotateY(e){return im.makeRotationY(e),this.applyMatrix4(im),this}rotateZ(e){return im.makeRotationZ(e),this.applyMatrix4(im),this}translate(e,t,n){return im.makeTranslation(e,t,n),this.applyMatrix4(im),this}scale(e,t,n){return im.makeScale(e,t,n),this.applyMatrix4(im),this}lookAt(e){return am.lookAt(e),am.updateMatrix(),this.applyMatrix4(am.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(om).negate(),this.translate(om.x,om.y,om.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Tp(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rp);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sm.setFromBufferAttribute(n),this.morphTargetsRelative?(um.addVectors(this.boundingBox.min,sm.min),dm.addVectors(this.boundingBox.max,sm.max),this.boundingBox.expandByPoint(um),this.boundingBox.expandByPoint(dm)):(this.boundingBox.expandByPoint(sm.min),this.boundingBox.expandByPoint(sm.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(sm.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cm.setFromBufferAttribute(n),this.morphTargetsRelative?(um.addVectors(sm.min,cm.min),dm.addVectors(sm.max,cm.max),sm.expandByPoint(um),sm.expandByPoint(dm)):(sm.expandByPoint(cm.min),sm.expandByPoint(cm.max))}sm.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lm.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lm));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lm.fromBufferAttribute(a,t),o&&(om.fromBufferAttribute(e,t),lm.add(om)),r=Math.max(r,n.distanceToSquared(lm))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&q(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sp(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sp(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lm.fromBufferAttribute(e,t),lm.normalize(),e.setXYZ(t,lm.x,lm.y,lm.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sp(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pm=new X,mm=new X,hm=new Z,gm=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pm.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pm),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),r=this.coplanarPoint(pm).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_m=0,vm=class extends xl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=El(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pf(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pf().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new gm().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ym=new X,bm=new X,xm=new X,Sm=new X,Cm=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ym)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ym.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ym.copy(this.origin).addScaledVector(this.direction,t),ym.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bm.copy(e).add(t).multiplyScalar(.5),xm.copy(t).sub(e).normalize(),Sm.copy(this.origin).sub(bm);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xm),o=Sm.dot(this.direction),s=-Sm.dot(xm),c=Sm.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bm).addScaledVector(xm,d),f}intersectSphere(e,t){if(e.radius<0)return null;ym.subVectors(e.center,this.origin);let n=ym.dot(this.direction),r=ym.dot(ym)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ym)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,I=j-P*N,L=M-F*N,ae=I*ie-L*re,oe=te*L-ne*I,se=re*ne-ie*te;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=ee*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wm=class extends vm{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new pf(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fd,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tm=new nd,Em=new Cm,eh=new nm,th=new X,nh=new X,rh=new X,ih=new X,ah=new X,oh=new X,sh=new X,ch=new Y,lh=new Y,uh=new Y,dh=new wu,fh=new wu,ph=new X,mh=new X,hh=class extends af{constructor(e=new fm,t=new wm){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){fh.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(dh.fromBufferAttribute(a[e],t),o?fh.addScaledVector(dh,r):fh.addScaledVector(dh.sub(n),r))}n.add(fh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eh.copy(n.boundingSphere),eh.applyMatrix4(i),Em.copy(e.ray).recast(e.near),eh.containsPoint(Em.origin)===!1&&(Em.intersectSphere(eh,th)===null||Em.origin.distanceToSquared(th)>(e.far-e.near)**2)||(Tm.copy(i).invert(),Em.copy(e.ray).applyMatrix4(Tm),(n.boundingBox===null||Em.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Em)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_h(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_h(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_h(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_h(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gh(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mh.copy(s),mh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mh);return c<n.near||c>n.far?null:{distance:c,point:mh.clone(),object:e}}function _h(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,nh),e.getVertexAttribute(`position`,c,rh),e.getVertexAttribute(`position`,l,ih);let u=gh(e,t,n,r,nh,rh,ih,ph);if(u){let t=new X;np.getBarycoord(ph,nh,rh,ih,t),i&&(e.getVertexAttribute(`uv`,s,ch),e.getVertexAttribute(`uv`,c,lh),e.getVertexAttribute(`uv`,l,uh),u.uv=new Y().addScaledVector(ch,t.x).addScaledVector(lh,t.y).addScaledVector(uh,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ch),e.getVertexAttribute(`uv1`,c,lh),e.getVertexAttribute(`uv1`,l,uh),u.uv1=new Y().addScaledVector(ch,t.x).addScaledVector(lh,t.y).addScaledVector(uh,t.z)),o&&(e.getVertexAttribute(`normal`,s,ah),e.getVertexAttribute(`normal`,c,oh),e.getVertexAttribute(`normal`,l,sh),u.normal=new X().addScaledVector(ah,t.x).addScaledVector(oh,t.y).addScaledVector(sh,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new X,materialIndex:0};np.getNormal(nh,rh,ih,n.normal),u.face=n,u.barycoord=t}return u}var vh=class extends Cu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=fo,l=fo,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yh=new nm,bh=new Y(.5,.5),xh=new X,Sh=class{constructor(e=new gm,t=new gm,n=new gm,r=new gm,i=new gm,a=new gm){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ul,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yh.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yh.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yh)}intersectsSprite(e){return yh.center.set(0,0,0),yh.radius=.7071067811865476+bh.distanceTo(e.center),yh.applyMatrix4(e.matrixWorld),this.intersectsSphere(yh)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xh.x=r.normal.x>0?e.max.x:e.min.x,xh.y=r.normal.y>0?e.max.y:e.min.y,xh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new nd,wh=class e{constructor(){this.coordinateSystem=ul,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Sh),n[e].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Sh),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Th=class extends Cu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eh=class extends Cu{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eg=class extends Cu{constructor(e,t,n=Co,r,i,a,o=fo,s=fo,c,l=ss,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tg=class extends eg{constructor(e,t=Co,n=301,r,i,a=fo,o=fo,s,c=ss){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ng=class extends Cu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rg=class e extends fm{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Tp(c,3)),this.setAttribute(`normal`,new Tp(l,3)),this.setAttribute(`uv`,new Tp(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ig=class e extends fm{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new X,_=new X,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Tp(u,3)),this.setAttribute(`normal`,new Tp(d,3)),this.setAttribute(`uv`,new Tp(f,2));function _(n){let i=p,a=new Y,m=new X,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ag=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){K(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new Y:new X);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],i=[],a=[],o=new X,s=new nd;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new X)}i[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(J(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(J(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},og=class extends ag{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Y){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sg=class extends og{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function cg(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var lg=new X,ug=new X,dg=new cg,fg=new cg,pg=new cg,mg=class extends ag{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ug.subVectors(r[0],r[1]).add(r[0]),c=ug);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(lg.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=lg),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dg.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),fg.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),pg.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(dg.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),fg.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),pg.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(dg.calc(s),fg.calc(s),pg.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hg(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gg(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function _g(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var vg=class extends ag{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_g(e,r.x,i.x,a.x,o.x),_g(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yg=class extends ag{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_g(e,r.x,i.x,a.x,o.x),_g(e,r.y,i.y,a.y,o.y),_g(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bg=class extends ag{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xg=class extends ag{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sg=class extends ag{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gg(e,r.x,i.x,a.x),gg(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cg=class extends ag{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gg(e,r.x,i.x,a.x),gg(e,r.y,i.y,a.y),gg(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wg=class extends ag{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Y){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(hg(o,s.x,c.x,l.x,u.x),hg(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this}},Tg=Object.freeze({__proto__:null,ArcCurve:sg,CatmullRomCurve3:mg,CubicBezierCurve:vg,CubicBezierCurve3:yg,EllipseCurve:og,LineCurve:bg,LineCurve3:xg,QuadraticBezierCurve:Sg,QuadraticBezierCurve3:Cg,SplineCurve:wg}),Eg=class extends ag{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Tg[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Tg[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},e_=class extends Eg{constructor(e){super(),this.type=`Path`,this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bg(this.currentPoint.clone(),new Y(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sg(this.currentPoint.clone(),new Y(e,t),new Y(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new vg(this.currentPoint.clone(),new Y(e,t),new Y(n,r),new Y(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wg([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new og(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},t_=class extends e_{constructor(e){super(e),this.uuid=El(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new e_().fromJSON(n))}return this}};function n_(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=r_(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=u_(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return a_(a,o,n,s,c,l,0),o}function r_(e,t,n,r,i){let a;if(i===s1(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=i1(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=i1(i/r|0,e[i],e[i+1],a);return a&&C_(a,a.next)&&(a1(a),a=a.next),a}function i_(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(C_(n,n.next)||S_(n.prev,n,n.next)===0)){if(a1(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function a_(e,t,n,r,i,a,o){if(!e)return;!o&&a&&h_(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?s_(e,r,i,a):o_(e))t.push(c.i,e.i,l.i),a1(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=c_(i_(e),t),a_(e,t,n,r,i,a,2)):o===2&&l_(e,t,n,r,i,a):a_(i_(e),t,n,r,i,a,1);break}}}function o_(e){let t=e.prev,n=e,r=e.next;if(S_(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&b_(i,s,a,c,o,l,m.x,m.y)&&S_(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function s_(e,t,n,r){let i=e.prev,a=e,o=e.next;if(S_(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=__(p,m,t,n,r),v=__(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&b_(s,u,c,d,l,f,y.x,y.y)&&S_(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&b_(s,u,c,d,l,f,b.x,b.y)&&S_(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&b_(s,u,c,d,l,f,y.x,y.y)&&S_(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&b_(s,u,c,d,l,f,b.x,b.y)&&S_(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function c_(e,t){let n=e;do{let r=n.prev,i=n.next.next;!C_(r,i)&&w_(r,n,n.next,i)&&t1(r,i)&&t1(i,r)&&(t.push(r.i,n.i,i.i),a1(n),a1(n.next),n=e=i),n=n.next}while(n!==e);return i_(n)}function l_(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&x_(o,e)){let s=r1(o,e);o=i_(o,o.next),s=i_(s,s.next),a_(o,t,n,r,i,a,0),a_(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function u_(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=r_(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(v_(o))}i.sort(d_);for(let e=0;e<i.length;e++)n=f_(i[e],n);return n}function d_(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function f_(e,t){let n=p_(e,t);if(!n)return t;let r=r1(n,e);return i_(r,r.next),i_(n,n.next)}function p_(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(C_(e,n))return n;do{if(C_(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&y_(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);t1(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&m_(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function m_(e,t){return S_(e.prev,e,t.prev)<0&&S_(t.next,e,e.next)<0}function h_(e,t,n,r){let i=e;do i.z===0&&(i.z=__(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,g_(i)}function g_(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function __(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function v_(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function y_(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function b_(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&y_(e,t,n,r,i,a,o,s)}function x_(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!e1(e,t)&&(t1(e,t)&&t1(t,e)&&n1(e,t)&&(S_(e.prev,e,t.prev)||S_(e,t.prev,t))||C_(e,t)&&S_(e.prev,e,e.next)>0&&S_(t.prev,t,t.next)>0)}function S_(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function C_(e,t){return e.x===t.x&&e.y===t.y}function w_(e,t,n,r){let i=E_(S_(e,t,n)),a=E_(S_(e,t,r)),o=E_(S_(n,r,e)),s=E_(S_(n,r,t));return!!(i!==a&&o!==s||i===0&&T_(e,n,t)||a===0&&T_(e,r,t)||o===0&&T_(n,e,r)||s===0&&T_(n,t,r))}function T_(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function E_(e){return e>0?1:e<0?-1:0}function e1(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&w_(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function t1(e,t){return S_(e.prev,e,e.next)<0?S_(e,t,e.next)>=0&&S_(e,e.prev,t)>=0:S_(e,t,e.prev)<0||S_(e,e.next,t)<0}function n1(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function r1(e,t){let n=o1(e.i,e.x,e.y),r=o1(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function i1(e,t,n,r){let i=o1(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function a1(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function o1(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s1(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var c1=class{static triangulate(e,t,n=2){return n_(e,t,n)}},l1=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];u1(e),d1(n,e);let a=e.length;t.forEach(u1);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,d1(n,t[e]);let o=c1.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function u1(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function d1(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var f1=class e extends fm{constructor(e=new t_([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Tp(r,3)),this.setAttribute(`uv`,new Tp(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?p1:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new X,b=new X,x=new X}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;l1.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];l1.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||q(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new Y(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new Y(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=l1.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=l1.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);I(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function I(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return m1(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Tg[i.type]().fromJSON(i)),new e(r,t.options)}},p1={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new Y(a,o),new Y(s,c),new Y(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-d),new Y(f,1-m),new Y(h,1-_)]:[new Y(s,1-c),new Y(u,1-d),new Y(p,1-m),new Y(g,1-_)]}};function m1(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var h1=class e extends fm{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Tp(p,3)),this.setAttribute(`normal`,new Tp(m,3)),this.setAttribute(`uv`,new Tp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},g1=class e extends fm{constructor(e=new t_([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Tp(r,3)),this.setAttribute(`normal`,new Tp(i,3)),this.setAttribute(`uv`,new Tp(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;l1.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];l1.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=l1.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return _1(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function _1(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function v1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(b1(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(b1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function y1(e){let t={};for(let n=0;n<e.length;n++){let r=v1(e[n]);for(let e in r)t[e]=r[e]}return t}function b1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function x1(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function S1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pu.workingColorSpace}var C1={clone:v1,merge:y1},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,E1=class extends vm{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=T1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=v1(e.uniforms),this.uniformsGroups=x1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new pf().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wu().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new nd().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},e0=class extends E1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},t0=class extends vm{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new pf(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pf(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fd,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},n0=class extends vm{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=rl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},r0=class extends vm{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function i0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function a0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var o0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},s0=class extends o0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tl:i=e,o=2*t-n;break;case nl:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tl:a=e,s=2*n-t;break;case nl:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},c0=class extends o0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},l0=class extends o0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},u0=class extends o0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=p0(n,t,g,y,r);i[p]=d0(x,o,_,b,m)}return i}};function d0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function f0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function p0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=d0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=f0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var m0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=i0(t,this.TimeBufferType),this.values=i0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:i0(e.times,Array),values:i0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),a0(e.settings)&&(n.settings={inTangents:i0(e.settings.inTangents,Array),outTangents:i0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new l0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new c0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new u0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cc:t=this.InterpolantFactoryMethodDiscrete;break;case wc:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case Ec:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cc;case this.InterpolantFactoryMethodLinear:return wc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;a0(this.settings)&&(h0(this.settings.inTangents,e),h0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;a0(this.settings)&&(g0(this.settings.inTangents,e),g0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(q(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(q(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){q(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){q(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&fl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){q(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Tc,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,a0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function h0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function g0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}m0.prototype.ValueTypeName=``,m0.prototype.TimeBufferType=Float32Array,m0.prototype.ValueBufferType=Float32Array,m0.prototype.DefaultInterpolation=wc;var _0=class extends m0{constructor(e,t,n){super(e,t,n)}};_0.prototype.ValueTypeName=`bool`,_0.prototype.ValueBufferType=Array,_0.prototype.DefaultInterpolation=Cc,_0.prototype.InterpolantFactoryMethodLinear=void 0,_0.prototype.InterpolantFactoryMethodSmooth=void 0;var v0=class extends m0{constructor(e,t,n,r){super(e,t,n,r)}};v0.prototype.ValueTypeName=`color`;var y0=class extends m0{constructor(e,t,n,r){super(e,t,n,r)}};y0.prototype.ValueTypeName=`number`;var b0=class extends o0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)su.slerpFlat(i,0,a,c-o,a,c,s);return i}},x0=class extends m0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new b0(this.times,this.values,this.getValueSize(),e)}};x0.prototype.ValueTypeName=`quaternion`,x0.prototype.InterpolantFactoryMethodSmooth=void 0;var S0=class extends m0{constructor(e,t,n){super(e,t,n)}};S0.prototype.ValueTypeName=`string`,S0.prototype.ValueBufferType=Array,S0.prototype.DefaultInterpolation=Cc,S0.prototype.InterpolantFactoryMethodLinear=void 0,S0.prototype.InterpolantFactoryMethodSmooth=void 0;var C0=class extends m0{constructor(e,t,n,r){super(e,t,n,r)}};C0.prototype.ValueTypeName=`vector`;var w0=class extends af{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new pf(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},T0=class extends w0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(af.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pf(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},E0=new nd,ev=new X,tv=new X,nv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=vo,this.map=null,this.mapPass=null,this.matrix=new nd,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sh,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new wu(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ev.setFromMatrixPosition(e.matrixWorld),t.position.copy(ev),tv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){E0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(E0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(E0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rv=new X,iv=new su,av=new X,ov=class extends af{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nd,this.projectionMatrix=new nd,this.projectionMatrixInverse=new nd,this.coordinateSystem=ul,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rv,iv,av),av.x===1&&av.y===1&&av.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rv,iv,av.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rv,iv,av),av.x===1&&av.y===1&&av.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rv,iv,av.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sv=new X,cv=new Y,lv=new Y,uv=class extends ov{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sv.x,sv.y).multiplyScalar(-e/sv.z),sv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sv.x,sv.y).multiplyScalar(-e/sv.z)}getViewSize(e,t){return this.getViewBounds(e,cv,lv),t.subVectors(lv,cv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dv=class extends ov{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fv=class extends nv{constructor(){super(new dv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pv=class extends w0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(af.DEFAULT_UP),this.updateMatrix(),this.target=new af,this.shadow=new fv}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mv=-90,hv=1,gv=class extends af{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uv(mv,hv,e,t);r.layers=this.layers,this.add(r);let i=new uv(mv,hv,e,t);i.layers=this.layers,this.add(i);let a=new uv(mv,hv,e,t);a.layers=this.layers,this.add(a);let o=new uv(mv,hv,e,t);o.layers=this.layers,this.add(o);let s=new uv(mv,hv,e,t);s.layers=this.layers,this.add(s);let c=new uv(mv,hv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_v=class extends uv{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vv=RegExp(`[\\[\\]\\.:\\/]`,`g`),yv=`[^\\[\\]\\.:\\/]`,bv=`((?:WC+[\\/:])*)`.replace(`WC`,yv),xv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yv),Sv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yv),Cv=RegExp(`^`+bv+`([^\\[\\]:\\/]+)?`+xv+Sv+`$`),wv=[`material`,`materials`,`bones`,`map`],Tv=[`__proto__`,`constructor`,`prototype`],Ev=class{constructor(e,t,n){let r=n||ey.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ey=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vv,``)}static parseTrackName(e){let t=Cv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Tv.includes(r)||Tv.includes(n.objectIndex)||Tv.includes(i)||Tv.includes(a)){q(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){q(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){q(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){q(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){q(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){q(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){q(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){q(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ey.Composite=Ev,ey.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ey.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ey.prototype.GetterByBindingType=[ey.prototype._getValue_direct,ey.prototype._getValue_array,ey.prototype._getValue_arrayElement,ey.prototype._getValue_toArray],ey.prototype.SetterByBindingTypeAndVersioning=[[ey.prototype._setValue_direct,ey.prototype._setValue_direct_setNeedsUpdate,ey.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_array,ey.prototype._setValue_array_setNeedsUpdate,ey.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_arrayElement,ey.prototype._setValue_arrayElement_setNeedsUpdate,ey.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_fromArray,ey.prototype._setValue_fromArray_setNeedsUpdate,ey.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=J(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(J(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var ny=class extends xl{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ry(e,t,n,r){let i=iy(r);switch(n){case is:return e*t;case ls:case us:return e*t/i.components*i.byteLength;case ds:case fs:return e*t*2/i.components*i.byteLength;case as:return e*t*3/i.components*i.byteLength;case os:case ps:return e*t*4/i.components*i.byteLength;case ms:case hs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gs:case _s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ys:case xs:return Math.max(e,16)*Math.max(t,8)/4;case vs:case bs:return Math.max(e,8)*Math.max(t,8)/2;case Ss:case Cs:case Ts:case Es:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ws:case ec:case tc:case nc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case gc:case _c:case vc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case yc:case bc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xc:case Sc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function iy(e){switch(e){case vo:case yo:return{byteLength:1,components:1};case xo:case bo:case To:return{byteLength:2,components:1};case Eo:case es:return{byteLength:2,components:4};case Co:case So:case wo:return{byteLength:4,components:1};case ns:case rs:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ay(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function oy(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},sy=class extends Eu{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Th(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rg(5,5,5),i=new E1({name:`CubemapFromEquirect`,uniforms:v1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hh(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ho),new gv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cy=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gv(1,10,null),this._boxMesh=new hh(new rg(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dy(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ly(e,t,n){return new sy(e,{minFilter:_o,generateMipmaps:t,type:To,colorSpace:al,depthBuffer:n})}function uy(e,t,n){return new E1({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dy(e){return uy(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fy(e){return uy(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var py=256,my=256,hy=512,gy=class{constructor(e){this._cubeMapGenerator=new cy(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nu(6/i),16),py),o=Math.min(2*a,my),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ly(a,!1,!1),n.texture.minFilter=ho);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_y());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nu(n),my),hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ly(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _y(){return uy(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $={common:{diffuse:{value:new pf(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pf(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pf(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new pf(0xffffff)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},vy={basic:{uniforms:y1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:y1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new pf(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:y1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new pf(0)},specular:{value:new pf(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:y1([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new pf(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:y1([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new pf(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:y1([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:y1([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:y1([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:y1([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:y1([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:y1([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:y1([$.common,$.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:y1([$.lights,$.fog,{color:{value:new pf(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};vy.physical={uniforms:y1([vy.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new pf(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new pf(0)},specularColor:{value:new pf(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var yy={r:0,b:0,g:0},by=new nd,xy=new Z;xy.set(-1,0,0,0,1,0,0,0,1);function Sy(e,t,n,r,i,a){let o=new pf(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new gy(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(yy,S1(e)),n.buffers.color.setClear(yy.r,yy.g,yy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new hh(new rg(1,1,1),new E1({name:`BackgroundCubeMaterial`,uniforms:v1(vy.backgroundCube.uniforms),vertexShader:vy.backgroundCube.vertexShader,fragmentShader:vy.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xy),l.material.toneMapped=pu.getTransfer(i.colorSpace)!==sl,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hh(new h1(2,2),new E1({name:`BackgroundMaterial`,uniforms:v1(vy.background.uniforms),vertexShader:vy.background.vertexShader,fragmentShader:vy.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=pu.getTransfer(i.colorSpace)!==sl,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function wy(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ty(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(K(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ey(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gm,s=new Z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var e2=256,t2=3,n2=20,r2=256,i2=16,a2=3,o2=new X,s2=new pf,c2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cy(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=o2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(s2));let h=new gv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e2,nu(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?e2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ly(e,!1,!1),n=Math.log2(e)-t2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ly(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l2(),this._integrationMaterial=u2());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/i2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-a2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(r2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=d2());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function l2(){return uy(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u2(){return uy(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d2(){return uy(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function f2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new sy(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new c2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new c2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vl(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?wp:Cp)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:q(`WebGLInfo: Unknown draw mode:`,r)}}}}function _2(e,t,n){let r=new WeakMap,i=new wu;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ed(h,p,m,u);g.type=wo,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Y(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b2(e,t,n,r,i,a){let o=new Eu(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fm;u.setAttribute(`position`,new Tp([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Tp([0,2,0,0,2,0],2));let d=new e0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new hh(u,d),p=new dv(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Eu(t,n,{type:To,depthBuffer:!1,stencilBuffer:!1}),c=new Eu(t,n,{type:To,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new eg(t,n),a===!0&&(l.format=cs,l.type=ts)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},pu.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var x2=new Cu,S2=new eg(1,1),C2=new tg(1),w2=new ed,T2=new td,E2=new Th,e4=[],t4=[],n4=new Float32Array(16),r4=new Float32Array(9),i4=new Float32Array(4);function a4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e4[i];if(a===void 0&&(a=new Float32Array(i),e4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c4(e,t){let n=t4[t];n===void 0&&(n=new Int32Array(t),t4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2fv(this.addr,t),s4(n,t)}}function d4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o4(n,t))return;e.uniform3fv(this.addr,t),s4(n,t)}}function f4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4fv(this.addr,t),s4(n,t)}}function p4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;i4.set(r),e.uniformMatrix2fv(this.addr,!1,i4),s4(n,r)}}function m4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;r4.set(r),e.uniformMatrix3fv(this.addr,!1,r4),s4(n,r)}}function h4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s4(n,t)}else{if(o4(n,r))return;n4.set(r),e.uniformMatrix4fv(this.addr,!1,n4),s4(n,r)}}function g4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2iv(this.addr,t),s4(n,t)}}function v4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o4(n,t))return;e.uniform3iv(this.addr,t),s4(n,t)}}function y4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4iv(this.addr,t),s4(n,t)}}function b4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o4(n,t))return;e.uniform2uiv(this.addr,t),s4(n,t)}}function S4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o4(n,t))return;e.uniform3uiv(this.addr,t),s4(n,t)}}function C4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o4(n,t))return;e.uniform4uiv(this.addr,t),s4(n,t)}}function w4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w4(S2):x2,n.setTexture2D(t||a,i)}function E4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T2,i)}function e3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w4(C2):E2,n.setTextureCube(t||a,i)}function t3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w2,i)}function n3(e){switch(e){case 5126:return l4;case 35664:return u4;case 35665:return d4;case 35666:return f4;case 35674:return p4;case 35675:return m4;case 35676:return h4;case 5124:case 35670:return g4;case 35667:case 35671:return _4;case 35668:case 35672:return v4;case 35669:case 35673:return y4;case 5125:return b4;case 36294:return x4;case 36295:return S4;case 36296:return C4;case 35678:case 36198:case 36298:case 36306:case 35682:return T4;case 35679:case 36299:case 36307:return E4;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}function r3(e,t){e.uniform1fv(this.addr,t)}function i3(e,t){let n=a4(t,this.size,2);e.uniform2fv(this.addr,n)}function a3(e,t){let n=a4(t,this.size,3);e.uniform3fv(this.addr,n)}function o3(e,t){let n=a4(t,this.size,4);e.uniform4fv(this.addr,n)}function s3(e,t){let n=a4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c3(e,t){let n=a4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l3(e,t){let n=a4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u3(e,t){e.uniform1iv(this.addr,t)}function d3(e,t){e.uniform2iv(this.addr,t)}function f3(e,t){e.uniform3iv(this.addr,t)}function p3(e,t){e.uniform4iv(this.addr,t)}function m3(e,t){e.uniform1uiv(this.addr,t)}function h3(e,t){e.uniform2uiv(this.addr,t)}function g3(e,t){e.uniform3uiv(this.addr,t)}function _3(e,t){e.uniform4uiv(this.addr,t)}function v3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i),o;o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w4(S2):x2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i);o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T2,a[e])}function b3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i),o;o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w4(C2):E2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x3(e,t,n){let r=this.cache,i=t.length,a=c4(n,i);o4(r,a)||(e.uniform1iv(this.addr,a),s4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w2,a[e])}function S3(e){switch(e){case 5126:return r3;case 35664:return i3;case 35665:return a3;case 35666:return o3;case 35674:return s3;case 35675:return c3;case 35676:return l3;case 5124:case 35670:return u3;case 35667:case 35671:return d3;case 35668:case 35672:return f3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return h3;case 36295:return g3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return v3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return x3}}var C3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n3(t.type)}},w3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S3(t.type)}},T3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E3=/(\w+)(\])?(\[|\.)?/g;function e6(e,t){e.seq.push(t),e.map[t.id]=t}function t6(e,t,n){let r=e.name,i=r.length;for(E3.lastIndex=0;;){let a=E3.exec(r),o=E3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e6(n,l===void 0?new C3(s,e,t):new w3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T3(s),e6(n,e)),n=e}}}var n6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i6=37297,a6=0;function o6(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var s6=new Z;function c6(e){pu._getMatrix(s6,pu.workingColorSpace,e);let t=`mat3( ${s6.elements.map(e=>e.toFixed(4))} )`;switch(pu.getTransfer(e)){case ol:return[t,`LinearTransferOETF`];case sl:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function l6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+o6(e.getShaderSource(t),r)}return i}var u6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d6=new X;function f6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function p6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function m6(e){return e!==``}function h6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _6=/^[ \t]*#include +<([\w\d./]+)>/gm;function v6(e){return e.replace(_6,y6)}function y6(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v6(n)}var b6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x6(e){return e.replace(b6,S6)}function S6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C6(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T6={302:`ENVMAP_MODE_REFRACTION`},E6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function eb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m6).join(`
`),p=f6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m6).join(`
`)).length>0&&(g+=`
`)):(h=[C6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m6).join(`
`),g=[C6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u6[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=c6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(pu.getLuminanceCoefficients(d6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d6.x.toFixed(4)}, ${d6.y.toFixed(4)}, ${d6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m6).join(`
`)),o=v6(o),o=h6(o,n),o=g6(o,n),s=v6(s),s=h6(s,n),s=g6(s,n),o=x6(o),s=x6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r6(i,i.VERTEX_SHADER,v),x=r6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l6(i,b,`vertex`),n=l6(i,x,`fragment`);q(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n6(i,m),w=p6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tb=0,nb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rb(e),t.set(e,n)),n}},rb=class{constructor(e){this.id=tb++,this.code=e,this.usedTimes=0}};function ib(e,t,n,r,i,a){let o=new pd,s=new nb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vy[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,z=me&&!!i.iridescenceMap,B=me&&!!i.iridescenceThicknessMap,xe=he&&!!i.sheenColorMap,V=he&&!!i.sheenRoughnessMap,Se=!!i.specularMap,H=!!i.specularColorMap,U=!!i.specularIntensityMap,Ce=ge&&!!i.transmissionMap,we=ge&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pu.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?it.length-1:null,envMapSize:ne?it[0].width:null,aoMap:re,lightMap:ie,bumpMap:I,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:z,iridescenceThicknessMap:B,sheen:he,sheenColorMap:xe,sheenRoughnessMap:V,specularMap:Se,specularColorMap:H,specularIntensityMap:U,transmission:ge,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:B&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:H&&p(i.specularColorMap.channel),specularIntensityMapUv:U&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&pu.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&pu.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vy[t];n=C1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new eb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ab(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ob(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ob),r.length>1&&r.sort(t||sb),i.length>1&&i.sort(t||sb)}}}function lb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cb,e.set(t,[i])):n>=r.length?(i=new cb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ub(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new pf};break;case`SpotLight`:n={position:new X,direction:new X,color:new pf,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new pf,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new pf,groundColor:new pf};break;case`RectAreaLight`:n={color:new pf,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}function db(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fb=0;function pb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mb(e){let t=new ub,n=db(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,a=new nd,o=new nd;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hb(e){let t=new mb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hb(e),t.set(n,[a])):r>=i.length?(a=new hb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _b=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yb=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],bb=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],xb=new nd,Sb=new X,Cb=new X;function wb(e,t,n){let r=new Sh,i=new Y,a=new Y,o=new wu,s=new n0,c=new r0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new E1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:_b,fragmentShader:vb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fm;m.setAttribute(`position`,new Sp(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new hh(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Eu(i.x,i.y,{format:ds,type:To,minFilter:ho,magFilter:ho,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new eg(i.x,i.y,wo),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ss,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fo,d.map.depthTexture.magFilter=fo}else l.isPointLight?(d.map=new sy(i.x),d.map.depthTexture=new tg(i.x,Co)):(d.map=new Eu(i.x,i.y),d.map.depthTexture=new eg(i.x,i.y,Co)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ss,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ho,d.map.depthTexture.magFilter=ho):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fo,d.map.depthTexture.magFilter=fo);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sb.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sb),Cb.copy(e.position),Cb.add(yb[t]),e.up.copy(bb[t]),e.lookAt(Cb),e.updateMatrixWorld(),n.makeTranslation(-Sb.x,-Sb.y,-Sb.z),xb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Eu(i.x,i.y,{format:ds,type:To}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tb(e,t){let n=new function(){let t=!1,n=new wu,r=null,i=new wu(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new wu().fromArray(F),ne=new wu().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),I(e.CULL_FACE),se(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:q(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:q(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:q(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:q(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pf(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Eb(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):pl(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ol:pu.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[co]:e.REPEAT,[lo]:e.CLAMP_TO_EDGE,[uo]:e.MIRRORED_REPEAT},re={[fo]:e.NEAREST,[po]:e.NEAREST_MIPMAP_NEAREST,[mo]:e.NEAREST_MIPMAP_LINEAR,[ho]:e.LINEAR,[go]:e.LINEAR_MIPMAP_NEAREST,[_o]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&vl(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=fo,s=s!==1003&&s!==1006&&a.mipmaps.length>0?po:fo),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function L(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=L(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=pu.getPrimaries(pu.workingColorSpace),r=o.colorSpace===``?null:pu.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ge(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===cs,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&oe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ry(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ry(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,o,s){if(o.image.length!==6)return;let c=L(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=pu.getPrimaries(pu.workingColorSpace),r=o.colorSpace===``?null:pu.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(I(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===cs,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):ee(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(pu.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):q(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function e8(e,t){return{convert:function(n,r=``){let i,a=pu.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ng(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new E1({vertexShader:t8,fragmentShader:n8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hh(new h1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i8=class extends xl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new r8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Y,C=null,w=null,T=new uv;T.viewport=new wu;let E=new uv;E.viewport=new wu;let D=[T,E],O=new _v,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new cf,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new cf,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new cf,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?cs:ss,a=_.stencil?ts:Co);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Eu(d.textureWidth,d.textureHeight,{format:os,type:vo,depthTexture:new eg(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Eu(f.framebufferWidth,f.framebufferHeight,{format:os,type:vo,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tl*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new ay;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new uv,o.layers.enable(n),o.viewport=new wu,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ng,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},a8=new nd,o8=new Z;o8.set(-1,0,0,0,1,0,0,0,1);function s8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,S1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function c8(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u8=null;function d8(){return u8===null&&(u8=new vh(l8,16,16,ds,To),u8.name=`DFG_LUT`,u8.minFilter=ho,u8.magFilter=ho,u8.wrapS=lo,u8.wrapT=lo,u8.generateMipmaps=!1,u8.needsUpdate=!0),u8}var f8=class{constructor(e={}){let{canvas:t=ml(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vo}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ps,fs,us]),g=new Set([vo,Co,xo,ts,Eo,es]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=il;let j=0,M=0,N=null,P=-1,F=null,ee=new wu,te=new wu,ne=null,re=new pf(0),ie=0,I=t.width,L=t.height,ae=1,oe=null,se=null,ce=new wu(0,0,I,L),le=new wu(0,0,I,L),ue=!1,de=new Sh,fe=new wh,pe=!1,me=!1,he=new nd,ge=new X,_e=new wu,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?ae:1}let R=n;function z(e,n){return t.getContext(e,n)}let B,xe,V,Se,H,U,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ht,!1),t.addEventListener(`webglcontextrestored`,gt,!1),t.addEventListener(`webglcontextcreationerror`,_t,!1),R===null){let t=`webgl2`;if((R=z(t,e))===null)throw z(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pt()}catch(e){throw t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),q(`WebGLRenderer: `+e.message),e}function pt(){B=new p2(R),B.init(),ut=new e8(R,B),xe=new Ty(R,B,e,ut),V=new Tb(R,B),xe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),Se=new g2(R),H=new ab,U=new Eb(R,B,V,H,xe,ut,Se),Ce=new f2(T),we=new oy(R),dt=new Cy(R,we),Te=new m2(R,we,Se,dt),Ee=new v2(R,Te,we,dt,Se),st=new _2(R,xe,U),it=new Ey(H),et=new ib(T,Ce,B,xe,dt,it),tt=new s8(T,H),nt=new lb,rt=new gb(B),ot=new Sy(T,Ce,V,Ee,p,s),at=new wb(T,Ee,xe),ft=new c8(R,Se,xe,V),ct=new wy(R,B,Se),lt=new h2(R,B,Se),Se.programs=et.programs,T.capabilities=xe,T.extensions=B,T.properties=H,T.renderLists=nt,T.shadowMap=at,T.state=V,T.info=Se}m!==1009&&(w=new b2(m,t.width,t.height,o,r,i));let mt=new i8(T,R);this.xr=mt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=B.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=B.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&e!==ae&&(ae=e,this.setSize(I,L,!1))},this.getSize=function(e){return e.set(I,L)},this.setSize=function(e,n,r=!0){mt.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,L=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*ae,L*ae).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,L=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)q(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),V.viewport(ee.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),V.scissor(te.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){V.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),w!==null&&w.dispose(),ot.dispose(),nt.dispose(),rt.dispose(),U.dispose(),H.dispose(),Ce.dispose(),Ee.dispose(),Te.dispose(),dt.dispose(),ft.dispose(),et.dispose(),mt.dispose(),mt.removeEventListener(`sessionstart`,xt),mt.removeEventListener(`sessionend`,St),Ct.stop()};function ht(e){e.preventDefault(),gl(`WebGLRenderer: Context Lost.`),E=!0}function gt(){gl(`WebGLRenderer: Context Restored.`),E=!1;let e=Se.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;pt(),Se.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function _t(e){q(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vt(e){let t=e.target;t.removeEventListener(`dispose`,vt),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&et.releaseShaderCache(e)})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=cn(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dt.setup(i,r,s,n,c);let h,g=ct;if(c!==null&&(h=we.get(c),(g=lt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(B.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&it.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rn(e,t,r),e.side=0,e.needsUpdate=!0,rn(e,t,r),e.side=2):rn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=rt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=it.init(this.clippingPlanes,me))===!0&&it.setGlobalState(this.clippingPlanes,t),D!==null&&at.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}B.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new ay;Ct.setAnimationLoop(function(e){bt&&bt(e)}),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){bt=e,mt.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},mt.addEventListener(`sessionstart`,xt),mt.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){q(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=mt.enabled===!0&&mt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(t),t=mt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=rt.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,ul,t.reversedDepth),me=this.localClippingEnabled,pe=it.init(this.clippingPlanes,me),b=nt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,T.sortObjects)}wt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ye=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1)&&ot.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&it.beginShadows();let i=x.state.shadowsArray;if(at.render(i,e,t),pe===!0&&it.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);ye&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(b,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),ye&&ot.render(e),Tt(b,e,t)}N!==null&&M===0&&(U.updateMultisampleRenderTarget(N),U.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),dt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),pe===!0&&it.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&it.setGlobalState(T.clippingPlanes,n),r&&V.viewport(ee.copy(r)),i.length>0&&en(i,t,n),a.length>0&&en(a,t,n),o.length>0&&en(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=B.has(`EXT_color_buffer_half_float`)||B.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Eu(1,1,{generateMipmaps:!0,type:e?To:vo,minFilter:_o,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pu.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&ot.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&it.setGlobalState(T.clippingPlanes,r),en(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),B.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function en(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tn(o,t,n,s,l,c)}}function tn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function nn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rn(e,t,n){t.isScene!==!0&&(t=ve);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=et.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return sn(e,s),d}else s.uniforms=et.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=it.uniform),sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function an(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function on(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cn(e,t,n,r,i){t.isScene!==!0&&(t=ve),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:pu.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==F)){let t=e===F&&r.id===P;it.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==it.numPlanes||v.numIntersection!==it.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===nn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?an(r,t,i,s,h):rn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,U),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,U));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&st.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=d8()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ln(j,k),a&&r.fog===!0&&tt.refreshFogUniforms(j,a),tt.refreshMaterialUniforms(j,r,ae,L,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}n6.upload(R,on(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n6.upload(R,on(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ft.update(n,w),ft.bind(n,w)}}return w}function ln(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,V.viewport(ee),V.scissor(te),V.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(ce).multiplyScalar(ae).round(),te.copy(le).multiplyScalar(ae).round(),ne=ue;if(n!==0&&(r=O),V.bindFramebuffer(R.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ee),V.scissor(te),V.setScissorTest(ne),i){let r=H.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function un(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(R.READ_FRAMEBUFFER);V.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=un(o);if(u.__formatReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ut.convert(c),ut.convert(l),a)}finally{V.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(R.READ_FRAMEBUFFER);V.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=un(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ut.convert(u),ut.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await yl(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ut.convert(t.format),_=ut.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=R.TEXTURE_2D),V.activeTexture(R.TEXTURE0),V.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(R.UNPACK_ROW_LENGTH),b=V.getParameter(R.UNPACK_IMAGE_HEIGHT),x=V.getParameter(R.UNPACK_SKIP_PIXELS),S=V.getParameter(R.UNPACK_SKIP_ROWS),C=V.getParameter(R.UNPACK_SKIP_IMAGES);V.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(R.UNPACK_SKIP_PIXELS,l),V.pixelStorei(R.UNPACK_SKIP_ROWS,u),V.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);V.bindFramebuffer(R.READ_FRAMEBUFFER,null),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(R.READ_FRAMEBUFFER,k),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);V.bindFramebuffer(R.READ_FRAMEBUFFER,null),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(R.UNPACK_ROW_LENGTH,y),V.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(R.UNPACK_SKIP_PIXELS,x),V.pixelStorei(R.UNPACK_SKIP_ROWS,S),V.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ul}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pu._getDrawingBufferColorSpace(e),t.unpackColorSpace=pu._getUnpackColorSpace()}},p8={type:`change`},m8={type:`start`},h8={type:`end`},g8=new Cm,_8=new gm,v8=Math.cos(70*ou.DEG2RAD),y8=new X,b8=2*Math.PI,x8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},S8=1e-6,C8=class extends ny{constructor(e,t=null){super(e,t),this.state=x8.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:oo.ROTATE,MIDDLE:oo.DOLLY,RIGHT:oo.PAN},this.touches={ONE:so.ROTATE,TWO:so.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new su,this._lastTargetPosition=new X,this._quat=new su().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ty,this._sphericalDelta=new ty,this._scale=1,this._panOffset=new X,this._rotateStart=new Y,this._rotateEnd=new Y,this._rotateDelta=new Y,this._panStart=new Y,this._panEnd=new Y,this._panDelta=new Y,this._dollyStart=new Y,this._dollyEnd=new Y,this._dollyDelta=new Y,this._dollyDirection=new X,this._mouse=new Y,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T8.bind(this),this._onPointerDown=w8.bind(this),this._onPointerUp=E8.bind(this),this._onContextMenu=ox.bind(this),this._onMouseWheel=nx.bind(this),this._onKeyDown=rx.bind(this),this._onTouchStart=ix.bind(this),this._onTouchMove=ax.bind(this),this._onMouseDown=ex.bind(this),this._onMouseMove=tx.bind(this),this._interceptControlDown=sx.bind(this),this._interceptControlUp=cx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=x8.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(p8),this.update(),this.state=x8.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;y8.copy(t).sub(this.target),y8.applyQuaternion(this._quat),this._spherical.setFromVector3(y8),this.autoRotate&&this.state===x8.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=b8:n>Math.PI&&(n-=b8),r<-Math.PI?r+=b8:r>Math.PI&&(r-=b8),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(y8.setFromSpherical(this._spherical),y8.applyQuaternion(this._quatInverse),t.copy(this.target).add(y8),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=y8.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new X(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new X(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=y8.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(g8.origin.copy(this.object.position),g8.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(g8.direction))<v8?this.object.lookAt(this.target):(_8.setFromNormalAndCoplanarPoint(this.object.up,this.target),g8.intersectPlane(_8,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>S8||8*(1-this._lastQuaternion.dot(this.object.quaternion))>S8||this._lastTargetPosition.distanceToSquared(this.target)>S8?(this.dispatchEvent(p8),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?b8/60/60*this.autoRotateSpeed:b8/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){y8.setFromMatrixColumn(t,0),y8.multiplyScalar(-e),this._panOffset.add(y8)}_panUp(e,t){this.screenSpacePanning===!0?y8.setFromMatrixColumn(t,1):(y8.setFromMatrixColumn(t,0),y8.crossVectors(this.object.up,y8)),y8.multiplyScalar(e),this._panOffset.add(y8)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;y8.copy(r).sub(this.target);let i=y8.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b8*this._rotateDelta.x/t.clientHeight),this._rotateUp(b8*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b8*this._rotateDelta.x/t.clientHeight),this._rotateUp(b8*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Y,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w8(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function T8(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function E8(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(h8),this.state=x8.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ex(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case oo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=x8.DOLLY;break;case oo.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x8.ROTATE}break;case oo.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x8.PAN}break;default:this.state=x8.NONE}this.state!==x8.NONE&&this.dispatchEvent(m8)}function tx(e){switch(this.state){case x8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case x8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case x8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function nx(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===x8.NONE&&(e.preventDefault(),this.dispatchEvent(m8),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(h8))}function rx(e){this.enabled!==!1&&this._handleKeyDown(e)}function ix(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case so.ROTATE:if(this.enableRotate===!1){this.state=x8.NONE;break}this._handleTouchStartRotate(e),this.state=x8.TOUCH_ROTATE;break;case so.PAN:if(this.enablePan===!1){this.state=x8.NONE;break}this._handleTouchStartPan(e),this.state=x8.TOUCH_PAN;break;default:this.state=x8.NONE}break;case 2:switch(this.touches.TWO){case so.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=x8.TOUCH_DOLLY_PAN;break;case so.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=x8.TOUCH_DOLLY_ROTATE;break;default:this.state=x8.NONE}break;default:this.state=x8.NONE}this.state!==x8.NONE&&this.dispatchEvent(m8)}function ax(e){switch(this._trackPointer(e),this.state){case x8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case x8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case x8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case x8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=x8.NONE}}function ox(e){this.enabled!==!1&&e.preventDefault()}function sx(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function cx(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var lx=class{host;r=new f8({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});cam=new uv(35,1,1,2e3);sc=new hf;g=new of;ctl;key=``;constructor(e){this.host=e,this.r.domElement.className=`v3`,e.append(this.r.domElement),this.ctl=new C8(this.cam,this.r.domElement),this.ctl.addEventListener(`change`,()=>this.draw()),this.sc.add(new T0(0xffffff,9082012,2.2));let t=new pv(0xffffff,2.2);t.position.set(-60,120,60),this.sc.add(t,this.g)}hide(){this.r.domElement.style.display=`none`}destroy(){this.ctl.dispose(),this.r.dispose(),this.r.domElement.remove()}show(e){this.r.domElement.style.display=``;let t=this.host.clientWidth,n=this.host.clientHeight;this.r.setPixelRatio(Math.min(2,devicePixelRatio)),this.r.setSize(t,n),this.cam.aspect=t/n,this.cam.updateProjectionMatrix();let r=JSON.stringify([G.p.parts.map(e=>[e.key,e.x,e.y,e.rot]),G.p.board,G.p.tracks.length,G.p.labels,G.report?.fills.length]);if(r!==this.key){let e=!this.key;if(this.key=r,this.build(),e){let e=Math.max(G.p.board.w,G.p.board.h);this.cam.position.set(e*.35,e*1.25,e*1.25),this.ctl.target.set(0,0,0),this.ctl.update()}}this.draw()}draw(){this.r.render(this.sc,this.cam)}face(e){let t=G.p,n=Math.min(40,2048/Math.max(t.board.w,t.board.h)),r=document.createElement(`canvas`);r.width=t.board.w*n,r.height=t.board.h*n;let i=r.getContext(`2d`);i.scale(n,n),Ea(i,t,G.report?.fills??[],e,!1);let a=new Eh(r);return a.colorSpace=il,a.anisotropy=8,a}build(){this.g.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;(Array.isArray(n)?n:n?[n]:[]).forEach(e=>{e.map?.dispose(),e.dispose()})}),this.g.clear();let e=G.p,t=e.board.w,n=e.board.h,r=1.6,i=new t_(ht(e).map(([e,t])=>new Y(e,n-t)));for(let t of dt(e))if(t.pad.kind===`np`&&t.drill&&t.drill.r>.8){let e=new e_;e.absarc(t.at[0],n-t.at[1],t.drill.r,0,7,!0),i.holes.push(e)}let a=e=>{let r=e.attributes.position,i=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)i[e*2]=r.getX(e)/t,i[e*2+1]=r.getY(e)/n;return e.setAttribute(`uv`,new Sp(i,2)),e},o=new of;o.rotation.x=-Math.PI/2,o.position.set(-t/2,0,n/2),this.g.add(o),o.add(new hh(new f1(i,{depth:1.58,bevelEnabled:!1}),new t0({color:0xb9ab74,roughness:.8})));let s=a(new g1(i,24)),c=new hh(s,new t0({map:this.face(0),roughness:.55}));c.position.z=r,o.add(c);let l=new hh(s.clone(),new t0({map:this.face(1),roughness:.55,side:1}));l.position.z=-.02,o.add(l);for(let t of e.parts){if(isNaN(t.x)||t.fp.startsWith(`ねじ穴`))continue;let i=_e(t.fp,e.userFps),a=i.body,s=new of;s.position.set(t.x,n-t.y,r),s.rotation.z=t.rot*Math.PI/180,o.add(s);let c=(e,t,n,r,i,a,o,c=0)=>{let l=new hh(new rg(n-e,r-t,a-i),new t0({color:o,roughness:c?.35:.6,metalness:c}));l.position.set((e+n)/2,-(t+r)/2,(i+a)/2),s.add(l)},l=eo(t);if(/ヘッダ|ソケット/.test(t.fp)){let e=/ソケット/.test(t.fp)||t.value===`OLED`;for(let t of i.pads)c(t.at[0]-1.22,t.at[1]-1.22,t.at[0]+1.22,t.at[1]+1.22,0,e?8.5:2.5,`#1d1e20`),e||c(t.at[0]-.32,t.at[1]-.32,t.at[0]+.32,t.at[1]+.32,2.5,8.5,`#d9b84c`,.6)}else if(/^ESP32/.test(t.fp))c(a.x0,a.y0,a.x1,a.y1,0,.8,`#1b1d20`),c(a.x0+.8,a.y0+6.2,a.x1-.8,a.y1-1,.8,t.h,`#c9cdd1`,.5);else if(/^[RC]_0|^LED_0603/.test(t.fp))c(a.x0,a.y0,a.x1,a.y1,.02,t.h*.96,`#cfd2d5`,.5),c(a.x0*.6,a.y0,a.x1*.6,a.y1,.01,t.h,l);else if(/Push/.test(t.fp)){c(a.x0+.6,a.y0,a.x1-.6,a.y1,0,1.2,l,.4);let e=new hh(new ig(1.2,1.2,.6,24),new t0({color:`#2a2a2c`}));e.rotation.x=Math.PI/2,e.position.z=1.4,s.add(e)}else c(a.x0,a.y0,a.x1,/microSD/.test(t.fp)?a.y0+16.1:a.y1,0,t.h,l,/USB|microSD|Crystal/.test(t.fp)?.5:0)}}},ux=class{dark;el;cv;tip;z=0;ox=0;oy=0;fitted=``;base=null;baseKey=``;drag=null;from=null;mouse=[0,0];hot=null;draw=null;v3;ro;ptr=new Map;pinch=0;constructor(e=!1){this.dark=e,this.cv=W(`canvas`,{tabindex:0,role:`application`,"aria-label":`基板の編集画面`}),this.tip=W(`div.cv-tip`),this.tip.hidden=!0,this.el=W(`div.board`,{},this.cv,this.tip),this.ro=new ResizeObserver(()=>{this.fitted=``,this.render()}),this.ro.observe(this.el);let t=this.cv;t.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(-e.deltaY*.0015),e.offsetX,e.offsetY)},{passive:!1}),t.addEventListener(`pointerdown`,e=>this.down(e)),t.addEventListener(`pointermove`,e=>this.move(e)),t.addEventListener(`pointerup`,e=>this.up(e)),t.addEventListener(`pointercancel`,e=>this.up(e)),t.addEventListener(`dblclick`,()=>{this.draw&&this.finish()}),t.addEventListener(`contextmenu`,e=>{e.preventDefault(),this.draw?this.finish():this.from=null,this.render()}),t.addEventListener(`keydown`,e=>this.key(e))}destroy(){this.ro.disconnect(),this.v3?.destroy()}get flip(){return G.side===1&&G.look!==`3d`}toMm(e,t){let n=(e-this.ox)/this.z;return[this.flip?G.p.board.w-n:n,(t-this.oy)/this.z]}zoom(e,t=this.cv.clientWidth/2,n=this.cv.clientHeight/2){let r=Math.max(1.5,Math.min(120,this.z*e));this.ox=t-(t-this.ox)*r/this.z,this.oy=n-(n-this.oy)*r/this.z,this.z=r,this.render()}fit(){this.fitted=``,this.render()}center(e,t){this.z=Math.max(this.z,22);let n=this.flip?G.p.board.w-e:e;this.ox=this.cv.clientWidth/2-n*this.z,this.oy=this.cv.clientHeight/2-t*this.z,this.render()}down(e){this.cv.focus();try{this.cv.setPointerCapture(e.pointerId)}catch{}if(this.ptr.set(e.pointerId,[e.offsetX,e.offsetY]),this.ptr.size===2){let[e,t]=[...this.ptr.values()];this.pinch=Math.hypot(e[0]-t[0],e[1]-t[1]),this.drag=null;return}let t=this.toMm(e.offsetX,e.offsetY);if(this.mouse=t,e.button===1||e.button===2){e.button===1&&(this.drag={pan:[e.offsetX-this.ox,e.offsetY-this.oy]});return}if(G.busy)return;if(G.tool===`connect`)return this.connect(t);if(G.tool===`track`)return this.trackClick(t);if(G.tool===`text`){ao(void 0,t);return}let n=G.p.labels.find(e=>e.side===G.side&&_(t[0],t[1],{p:[[ra(e).x0,ra(e).y0],[ra(e).x1,ra(e).y0],[ra(e).x1,ra(e).y1],[ra(e).x0,ra(e).y1]],r:0})<=0);if(n){G.sel=`label:`+n.id,G.net=null,this.drag={lb:n,dx:t[0]-n.x,dy:t[1]-n.y},G.emit(`sel`);return}let r=G.p.parts.filter(e=>!isNaN(e.x)).map(e=>({q:e,b:pt(G.p,e)})).filter(({b:e})=>t[0]>e.x0&&t[0]<e.x1&&t[1]>e.y0&&t[1]<e.y1).sort((e,t)=>(e.b.x1-e.b.x0)*(e.b.y1-e.b.y0)-(t.b.x1-t.b.x0)*(t.b.y1-t.b.y0))[0],i=G.look===`work`?G.p.tracks.findIndex(e=>e.layer===G.side&&e.pts.slice(1).some((n,r)=>_(t[0],t[1],{p:[e.pts[r],n],r:e.w/2})<.1)):-1;if(i>=0&&!(r&&ut(G.p,r.q).some(e=>e.copper.some(e=>_(t[0],t[1],e)<0))))G.sel=`track:`+i,G.net=G.p.tracks[i].net,this.drag=null,G.emit(`sel`);else if(r){let e=ut(G.p,r.q).find(e=>e.copper.some(e=>_(t[0],t[1],e)<0));G.sel=r.q.key,G.net=e?.net||null,this.drag={q:r.q,dx:t[0]-r.q.x,dy:t[1]-r.q.y,x:r.q.x,y:r.q.y},G.emit(`sel`)}else G.sel=null,G.net=null,this.drag={pan:[e.offsetX-this.ox,e.offsetY-this.oy]},G.emit(`sel`)}move(e){if(this.ptr.has(e.pointerId)&&this.ptr.set(e.pointerId,[e.offsetX,e.offsetY]),this.ptr.size===2){let[e,t]=[...this.ptr.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);this.pinch&&this.zoom(n/this.pinch,(e[0]+t[0])/2,(e[1]+t[1])/2),this.pinch=n;return}let t=this.toMm(e.offsetX,e.offsetY),n=this.drag;if(this.mouse=t,n?.pan){this.ox=e.offsetX-n.pan[0],this.oy=e.offsetY-n.pan[1],this.render();return}if(n?.q){let e=e=>Math.round(e*4)/4,r=e(t[0]-n.dx),i=e(t[1]-n.dy);(r!==n.q.x||i!==n.q.y)&&(n.q.x=r,n.q.y=i,vt(G.p,n.q),n.moved=!0,this.render());return}if(n?.lb){n.lb.x=Math.round((t[0]-n.dx)*10)/10,n.lb.y=Math.round((t[1]-n.dy)*10)/10,n.moved=!0,this.render();return}let r=this.padAt(t);r!==this.hot&&(this.hot=r),this.tip.hidden=!r,r&&(this.tip.textContent=`${r.part.ref} ${r.part.pins[r.num]??r.num+`番`}　${r.net?`ネット: `+r.net:`つながっていません`}`,this.tip.style.left=e.offsetX+14+`px`,this.tip.style.top=e.offsetY+14+`px`),(this.draw||this.from)&&this.render()}up(e){this.ptr.delete(e.pointerId),this.pinch=0;let t=this.drag;if(this.drag=null,!t?.moved)return;if(t.lb){G.commit();return}t.q.lock=!0;let n=new Set([t.q,...G.p.parts.filter(e=>e.hint.rigid?.key===t.q.key&&!e.lock)].flatMap(e=>Object.values(e.nets)));n.delete(`GND`),G.p.tracks=G.p.tracks.filter(e=>e.net!==`GND`&&!n.has(e.net)),G.p.vias=G.p.vias.filter(e=>e.net!==`GND`&&!n.has(e.net)),G.commit(),dx()}padAt(e){let t=null,n=.35;for(let r of dt(G.p))if(!(!r.num||(G.side||G.tool,!(r.front||r.back)))&&!(e[0]<r.box.x0-1||e[0]>r.box.x1+1||e[1]<r.box.y0-1||e[1]>r.box.y1+1))for(let i of r.copper){let a=_(e[0],e[1],i);a<n&&(n=a,t=r)}return t}connect(e){let t=this.padAt(e);t?this.from?(_x(this.from.part.key+`.`+this.from.num,t.part.key+`.`+t.num),this.from=null):(this.from=t,G.net=t.net||null,fx(`${t.part.ref} の ${t.part.pins[t.num]??t.num} から。つなぐ相手を押してください`),this.render()):(this.from=null,this.render())}snapPt(e){let t=this.padAt(e);if(t&&(!this.draw||t.net===this.draw.net))return[t.at[0],t.at[1]];let n=e=>Math.round(e/.127)*.127;return[n(e[0]),n(e[1])]}bend(e,t){let n=t[0]-e[0],r=t[1]-e[1],i=Math.min(Math.abs(n),Math.abs(r));return i<1e-6||Math.abs(Math.abs(n)-Math.abs(r))<1e-6?[e,t]:[e,Math.abs(n)>Math.abs(r)?[t[0]-Math.sign(n)*i,e[1]]:[e[0],t[1]-Math.sign(r)*i],t]}trackClick(e){let t=this.snapPt(e),n=this.padAt(e);if(!this.draw){let r=G.p.tracks.find(t=>t.layer===G.side&&t.pts.slice(1).some((n,r)=>_(e[0],e[1],{p:[t.pts[r],n],r:t.w/2})<.15)),i=G.p.vias.find(t=>Math.hypot(t.x-e[0],t.y-e[1])<t.d/2),a=n?.net||i?.net||r?.net;if(!a){bn(n?`このパッドはまだどこにもつながっていません。先に「つなぐ」で相手を決めてください`:`パッドか、いまある線の上から始めてください`,!0);return}if(n&&!(G.side?n.back:n.front)){bn(`このパッドは今見ている面にありません`,!0);return}let o=i&&!n?[i.x,i.y]:t;this.draw={net:a,w:Math.min(_a(G.p,a),n?Math.max(.15,n.pad.minDim):9),layer:G.side,pts:[o],done:[],vias:[]},G.net=a,G.look!==`work`&&(G.look=`work`,G.emit(`sel`)),this.render();return}let r=this.draw,i=r.pts[r.pts.length-1],a=this.bend(i,t);if(this.clash(a)){bn(`ほかの線や部品に近すぎて、ここには引けません`,!0);return}r.pts.push(...a.slice(1));let o=n&&n.net===r.net&&(G.side?n.back:n.front),s=G.p.tracks.some(e=>e.net===r.net&&e.layer===r.layer&&e.pts.slice(1).some((n,r)=>_(t[0],t[1],{p:[e.pts[r],n],r:e.w/2})<0));o||s?this.finish():this.render()}clash(e,t=this.draw.layer,n=!1){let r=this.draw,i=G.p.rules.gap-.001,a=n?[{p:[e[0]],r:G.p.rules.viaD/2}]:e.slice(1).map((t,n)=>({p:[e[n],t],r:r.w/2})),{w:o,h:s}=G.p.board;if(e.some(([e,t])=>e<.3||t<.3||e>o-.3||t>s-.3))return!0;for(let e of a){for(let a of dt(G.p))if(a.net!==r.net&&((n?a.front||a.back:t?a.back:a.front)&&a.copper.some(t=>b(t,e)<i)||a.pad.kind===`np`&&a.drill&&b(a.drill,e)<.2))return!0;for(let a of G.p.tracks)if(a.net!==r.net&&(n||a.layer===t)){for(let t=1;t<a.pts.length;t++)if(b({p:[a.pts[t-1],a.pts[t]],r:a.w/2},e)<i)return!0}for(let t of G.p.vias)if(t.net!==r.net&&b({p:[[t.x,t.y]],r:t.d/2},e)<i)return!0}return!1}swap(){let e=this.draw;if(!e)return;let t=e.pts[e.pts.length-1];this.clash([t],e.layer,!0)?bn(`ここにはビアを置けません`,!0):(e.pts.length>1&&e.done.push({layer:e.layer,net:e.net,w:e.w,pts:va(e.pts),manual:!0}),e.vias.push({x:t[0],y:t[1],net:e.net,d:G.p.rules.viaD,drill:G.p.rules.viaDrill,manual:!0}),e.layer=+!e.layer,e.pts=[t],G.side=e.layer,G.emit(`sel`))}finish(){let e=this.draw;this.draw=null,e&&(e.pts.length>1&&e.done.push({layer:e.layer,net:e.net,w:e.w,pts:va(e.pts),manual:!0}),e.done.length?(G.p.tracks.push(...e.done),G.p.vias.push(...e.vias),G.commit()):this.render())}key(e){if(!G.busy){if(e.key===`Escape`)this.draw=null,this.from=null,G.tool!==`select`&&(G.tool=`select`,G.emit(`sel`)),this.render();else if(e.key.toLowerCase()===`v`&&!e.ctrlKey&&this.draw)this.swap();else if(e.key===`Enter`&&this.draw)this.finish();else if(e.key.toLowerCase()===`r`&&!e.ctrlKey)hx();else if(e.key===`Delete`||e.key===`Backspace`)gx();else if(e.key.startsWith(`Arrow`)){let t=G.part();if(!t)return;e.preventDefault();let n=e.shiftKey?1:.25;e.key===`ArrowLeft`&&(t.x-=n),e.key===`ArrowRight`&&(t.x+=n),e.key===`ArrowUp`&&(t.y-=n),e.key===`ArrowDown`&&(t.y+=n),t.lock=!0,vt(G.p,t),mx(t.key),G.commit()}}}render(){let e=this.el.clientWidth,t=this.el.clientHeight;if(!e||!t)return;if(G.look===`3d`){this.tip.hidden=!0;try{this.v3??=new lx(this.el)}catch{G.look=`real`,bn(`このパソコンでは3D表示を使えません。ほかの機能はそのまま使えます`,!0),setTimeout(()=>G.emit(`sel`));return}this.cv.hidden=!0,this.v3.show(this.dark);return}this.v3?.hide(),this.cv.hidden=!1;let n=devicePixelRatio||1,r=this.cv;(r.width!==Math.round(e*n)||r.height!==Math.round(t*n))&&(r.width=Math.round(e*n),r.height=Math.round(t*n));let i=G.p,a=`${e}x${t}x${i.board.w}x${i.board.h}`;this.fitted!==a&&(this.fitted=a,this.z=Math.min((e-40)/i.board.w,(t-54-24)/i.board.h),this.ox=(e-i.board.w*this.z)/2,this.oy=54+(t-54-24-i.board.h*this.z)/2);let o=r.getContext(`2d`);o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,r.width,r.height);let s=this.flip;o.setTransform(s?-this.z*n:this.z*n,0,0,this.z*n,(s?this.ox+i.board.w*this.z:this.ox)*n,this.oy*n);let c=G.report?.fills??[],l=G.look===`work`;l?no(o,i,c,G.side,G.net,this.dark):Ea(o,i,c,G.side,!0);let u=1/this.z;if(!G.busy&&(l||G.report?.open.length)){o.setLineDash([4*u,3*u]),o.lineWidth=1.2*u,o.strokeStyle=this.dark||!l?`#ffe28a`:`#7a5b00`,o.beginPath();for(let[e,t]of i.tracks.length?G.report?.open??[]:px())o.moveTo(e[0],e[1]),o.lineTo(t[0],t[1]);o.stroke(),o.setLineDash([])}if(G.net&&!l){o.fillStyle=`#ffb52e`;for(let e of dt(i))e.net===G.net&&(o.beginPath(),o.arc(e.at[0],e.at[1],.45,0,7),o.fill())}if(G.preview){let e=G.preview;o.globalAlpha=.85,o.lineCap=o.lineJoin=`round`;for(let[t,n]of e.p.tracks.entries())e.fresh.has(t)&&(o.strokeStyle=n.layer===G.side?`#29d3e8`:`#8a7bff`,o.lineWidth=Math.max(n.w,1.5*u),o.setLineDash([n.w*3,n.w*2]),o.beginPath(),n.pts.forEach((e,t)=>t?o.lineTo(e[0],e[1]):o.moveTo(e[0],e[1])),o.stroke());o.setLineDash([]);for(let t of e.p.parts)if(e.added.includes(t.key)){let n=pt(e.p,t);o.fillStyle=`#29d3e899`,o.fillRect(n.x0,n.y0,n.x1-n.x0,n.y1-n.y0),o.fillStyle=`#083840`;for(let n of ut(e.p,t))for(let e of n.copper){let t=e.p.length?e.p:[n.at];o.beginPath(),t.forEach((e,t)=>t?o.lineTo(e[0],e[1]):o.moveTo(e[0],e[1])),o.closePath(),o.fill()}o.save(),o.translate((n.x0+n.x1)/2,n.y0-.4),s&&o.scale(-1,1),o.font=`700 1.3px "Yu Gothic UI",sans-serif`,o.textAlign=`center`,o.lineWidth=.3,o.strokeStyle=`#04262b`,o.strokeText(t.value,0,0),o.fillStyle=`#d8fbff`,o.fillText(t.value,0,0),o.restore()}o.globalAlpha=1}let d=G.part();if(d&&!isNaN(d.x)){let e=pt(i,d);o.strokeStyle=`#ff8a00`,o.lineWidth=2*u,o.setLineDash([6*u,4*u]),o.strokeRect(e.x0,e.y0,e.x1-e.x0,e.y1-e.y0),o.setLineDash([])}let f=G.sel?.startsWith(`label:`)&&i.labels.find(e=>`label:`+e.id===G.sel);if(f){let e=ra(f);o.strokeStyle=`#ff8a00`,o.lineWidth=2*u,o.strokeRect(e.x0-.3,e.y0-.3,e.x1-e.x0+.6,e.y1-e.y0+.6)}let p=G.sel?.startsWith(`track:`)&&i.tracks[+G.sel.slice(6)];if(p&&(o.strokeStyle=`#ff8a00`,o.lineWidth=p.w+2*u,o.beginPath(),p.pts.forEach((e,t)=>t?o.lineTo(e[0],e[1]):o.moveTo(e[0],e[1])),o.stroke()),this.from&&(o.strokeStyle=`#ff8a00`,o.lineWidth=2*u,o.beginPath(),o.moveTo(this.from.at[0],this.from.at[1]),o.lineTo(this.mouse[0],this.mouse[1]),o.stroke()),this.draw){let e=this.draw,t=this.bend(e.pts[e.pts.length-1],this.snapPt(this.mouse)),n=this.clash(t);o.lineCap=o.lineJoin=`round`;for(let[r,i]of[...e.done.map(e=>[e.pts,`#f2a413`]),[e.pts,`#f2a413`],[t,n?`#ff2d2d`:`#ffd27a`]])o.strokeStyle=i,o.lineWidth=e.w,o.beginPath(),r.forEach((e,t)=>t?o.lineTo(e[0],e[1]):o.moveTo(e[0],e[1])),o.stroke()}for(let e of G.report?.issues??[])i.tracks.length&&e.level===`error`&&e.x!==void 0&&!G.busy&&(o.strokeStyle=`#ff2d55`,o.lineWidth=2*u,o.beginPath(),o.arc(e.x,e.y,9*u,0,7),o.stroke());if(G.goto){let e=G.goto;o.strokeStyle=`#ff2d55`,o.lineWidth=3*u,o.beginPath(),o.arc(e.x,e.y,20*u,0,7),o.stroke()}}};async function dx(){G.autoReroute&&await G.route(!0),G.autoTips&&await G.propose(!!G.autoReroute)}var fx=e=>bn(e);function px(){let e=new Map,t=[];for(let t of dt(G.p))t.net&&t.net!==`GND`&&(t.front||t.back)&&(e.get(t.net)??e.set(t.net,[]).get(t.net)).push(t.at);for(let n of e.values()){let e=[n[0]],r=n.slice(1);for(;r.length;){let n=0,i=e[0],a=1/0;r.forEach((t,r)=>e.forEach(e=>{let o=Math.hypot(t[0]-e[0],t[1]-e[1]);o<a&&(a=o,n=r,i=e)})),t.push([i,r[n]]),e.push(...r.splice(n,1))}}return t}function mx(e){let t=G.part(e);if(!t)return;let n=new Set([...[t,...G.p.parts.filter(t=>t.hint.rigid?.key===e&&!t.lock)].flatMap(e=>Object.values(e.nets)),`GND`]);G.p.tracks=G.p.tracks.filter(e=>!n.has(e.net)),G.p.vias=G.p.vias.filter(e=>!n.has(e.net))}function hx(){let e=G.part(),t=G.sel?.startsWith(`label:`)&&G.p.labels.find(e=>`label:`+e.id===G.sel);t?(t.rot=(t.rot+90)%360,G.commit()):e&&!G.busy&&(e.rot=(e.rot+90)%360,e.lock=!0,vt(G.p,e),mx(e.key),G.commit(),dx())}function gx(){let e=G.sel;if(e&&!G.busy){if(e.startsWith(`track:`)){let t=G.p.tracks[+e.slice(6)];G.p.tracks.splice(+e.slice(6),1),t&&(G.p.vias=G.p.vias.filter(e=>e.net!==t.net||G.p.tracks.some(t=>t.net===e.net&&t.pts.some(t=>Math.hypot(t[0]-e.x,t[1]-e.y)<.01)))),G.sel=null,G.commit()}else e.startsWith(`label:`)?(G.p.labels=G.p.labels.filter(t=>`label:`+t.id!==e),G.sel=null,G.commit()):e.startsWith(`free/`)?(G.p.parts=G.p.parts.filter(t=>t.key!==e),G.p.links=G.p.links.filter(t=>!t.some(t=>t.startsWith(e+`.`))),G.sel=null,G.rebuilt()):bn(`この部品は回路の一部です。外すときは「部品を追加」の一覧で、まとまりごと外してください`,!0)}}function _x(e,t){if(e===t)return;let n=G.part(e.slice(0,e.lastIndexOf(`.`))),r=G.part(t.slice(0,t.lastIndexOf(`.`))),i=n.nets[e.slice(e.lastIndexOf(`.`)+1)],a=r.nets[t.slice(t.lastIndexOf(`.`)+1)];if(i&&i===a){bn(`もうつながっています`);return}let o=[`GND`,`3V3`,`5V`,`VSYS`,`BAT`];if(o.includes(i)&&o.includes(a)){bn(`${i} と ${a} をつなぐとショートします。つながずに止めました`,!0);return}let s=G.p.tracks.length>0;(function(e,t,n){e.cuts=e.cuts.filter(e=>e!==t&&e!==n),e.links.push([t,n]),rt(e)})(G.p,e,t),G.rebuilt(),bn(`つなぎました`),s&&dx()}var vx=`http://www.w3.org/2000/svg`,yx=(e,t={},...n)=>{let r=document.createElementNS(vx,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,String(n));return r.append(...n),r},bx=class{el=W(`div.sch`);from=null;vb=null;full=[0,0];pan=null;constructor(){this.el.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(e.deltaY*.0015),e.offsetX/this.el.clientWidth,e.offsetY/this.el.clientHeight)},{passive:!1}),this.el.addEventListener(`pointerdown`,e=>{e.target.closest(`[data-pin],[data-part]`)||(this.pan=[e.clientX,e.clientY,...this.vb])}),addEventListener(`pointerup`,()=>this.pan=null),this.el.addEventListener(`pointermove`,e=>{if(!this.pan||!this.vb)return;let t=this.k();this.vb[0]=this.pan[2]-(e.clientX-this.pan[0])*t,this.vb[1]=this.pan[3]-(e.clientY-this.pan[1])*t,this.apply()})}k(){return Math.max(this.vb[2]/this.el.clientWidth,this.vb[3]/this.el.clientHeight)}apply(){this.el.firstElementChild?.setAttribute(`viewBox`,this.vb.join(` `))}zoom(e,t=.5,n=.5){let r=this.vb,i=Math.max(120,Math.min(this.full[0]*1.5,r[2]*e)),a=i/r[2];r[0]+=r[2]*(1-a)*t,r[1]+=r[3]*(1-a)*n,r[2]=i,r[3]*=a,this.apply()}fit(){this.vb=[-10,-10,this.full[0]+10,this.full[1]+20],this.apply()}pinText(e,t){return e.pins[t]??t}netTag(e,t,n,r,i){let a=e.nets[t],o=e.key+`.`+t,s=a&&G.net===a,c=this.from===o,l=[],u=yx(`g`,{"data-pin":o,class:`pin`+(s?` on`:``)+(c?` from`:``),tabindex:0,role:`button`,"aria-label":`${e.ref} ${this.pinText(e,t)} ${a||`未接続`}`});u.append(yx(`line`,{x1:n,y1:r,x2:n+i*16,y2:r}),yx(`circle`,{cx:n+i*16,cy:r,r:2.4}),yx(`text`,{x:n+i*22,y:r+3.5,"text-anchor":i>0?`start`:`end`,class:a?a===`GND`?`gnd`:/^(3V3|5V|VSYS|BAT)$/.test(a)?`pw`:`net`:`nc`},a||`未接続`),yx(`rect`,{x:i>0?n:n-84,y:r-7,width:84,height:14,class:`hit`}));let d=()=>{if(G.tool===`connect`){if(this.from){let e=this.from;this.from=null,_x(e,o)}else this.from=o,G.net=a||null,G.emit(`sel`)}else G.sel=e.key,G.net=a||null,G.emit(`sel`)};return u.addEventListener(`click`,d),u.addEventListener(`keydown`,e=>{e.key===`Enter`&&d()}),l.push(u),l}sym(e){let t=_e(e.fp,G.p.userFps),n=yx(`g`,{"data-part":e.key,class:`part`+(G.sel===e.key?` sel`:``)}),r=new Set,i=t.pads.map(e=>e.num).filter(e=>e&&!r.has(e)&&!!r.add(e)),a=()=>{G.tool!==`connect`&&(G.sel=e.key,G.net=null,G.emit(`sel`))},o=(e,t,n,r=``,i=`middle`)=>yx(`text`,{x:e,y:t,"text-anchor":i,class:r},n);if(i.length===2){let t=yx(`g`,{class:`body`});return t.addEventListener(`click`,a),/^R_/.test(e.fp)?t.append(yx(`rect`,{x:100,y:18,width:36,height:12}),yx(`path`,{d:`M88 24h12M136 24h12`})):/^L_/.test(e.fp)?t.append(yx(`path`,{d:`M88 24h12a4.5 4.5 0 0 1 9 0a4.5 4.5 0 0 1 9 0a4.5 4.5 0 0 1 9 0a4.5 4.5 0 0 1 9 0h12`})):/^C_/.test(e.fp)?t.append(yx(`path`,{d:`M88 24h27M115 15v18M121 15v18M121 24h27`})):/^LED|^D_/.test(e.fp)?t.append(yx(`path`,{d:`M88 24h22M110 15v18M126 15v18l-16 -9zM126 24h22`+(/^LED/.test(e.fp)?`M118 11l-6 -7M125 11l-6 -7`:``)})):/Push/.test(e.fp)?t.append(yx(`path`,{d:`M88 24h16M132 24h16M102 16h32M118 16v-7`}),yx(`circle`,{cx:106,cy:24,r:2}),yx(`circle`,{cx:130,cy:24,r:2})):t.append(yx(`rect`,{x:98,y:14,width:40,height:20}),yx(`path`,{d:`M88 24h10M138 24h10`})),t.append(yx(`rect`,{x:88,y:8,width:60,height:32,class:`hit`})),n.append(t,o(118,46,`${e.ref} ${e.value}`,`ref`),...this.netTag(e,i[0],88,24,-1),...this.netTag(e,i[1],148,24,1)),{g:n,w:240,h:56}}let s=i.length,c=s<=4,l=c?s:Math.ceil(s/2),u=l*15+14,d=c?74:120,f=yx(`g`,{class:`body`},yx(`rect`,{x:100,y:20,width:d,height:u}));return f.addEventListener(`click`,a),n.append(f,o(100+d/2,14,`${e.ref} ${e.value}`,`ref`)),i.forEach((t,r)=>{let i=!c&&r<l,a=35+(i||c||c?r:r-l)*15,s=!i;n.append(o(s?100+d-5:105,a+3.5,this.pinText(e,t),`pn`,s?`end`:`start`),...this.netTag(e,t,s?100+d:100,a,s?1:-1))}),{g:n,w:100+d+100,h:20+u+14}}render(){let e=new Map;for(let t of G.p.parts){if(t.fp.startsWith(`ねじ穴`))continue;let n=t.key.split(`/`)[0];(e.get(n)??e.set(n,[]).get(n)).push(t)}let t=e=>e===`mcu`?`マイコンとまわりの部品`:e===`free`?`追加した部品`:H(G.p.blocks.find(t=>t.id===e)?.type??``)?.name??e,n=[];for(let[r,i]of e){let e=i.map(e=>this.sym(e)),a=e.filter(e=>e.h>60),o=e.filter(e=>e.h<=60),s=yx(`g`),c=10,l=0;for(let e of a)e.g.setAttribute(`transform`,`translate(${c},30)`),s.append(e.g),c+=e.w+6,l=Math.max(l,e.h);let u=Math.max(1,Math.max(Math.floor(l/56),Math.ceil(Math.sqrt(o.length*3)))),d=c;o.forEach((e,t)=>{let n=c+Math.floor(t/u)*240,r=30+t%u*56;e.g.setAttribute(`transform`,`translate(${n},${r})`),s.append(e.g),d=n+240,l=Math.max(l,t%u*56+56)});let f=Math.max(d,200)+6,p=l+40;s.prepend(yx(`rect`,{x:0,y:0,width:f,height:p,rx:6,class:`frame`}),yx(`text`,{x:12,y:19,class:`ttl`},t(r))),n.push({g:s,w:f,h:p})}let r=yx(`svg`,{preserveAspectRatio:`xMinYMin meet`}),i=Math.max(900,...n.map(e=>e.w)),a=0,o=0,s=0,c=0;for(let e of n.sort((e,t)=>t.h-e.h))a&&a+e.w>i&&(a=0,o+=s+16,s=0),e.g.setAttribute(`transform`,`translate(${a},${o})`),r.append(e.g),a+=e.w+16,c=Math.max(c,a),s=Math.max(s,e.h);this.full=[c,o+s];let l=this.el.clientHeight/Math.max(1,this.el.clientWidth)||.7,u=Math.min(c+10,760);this.vb??=[-10,-10,u,u*l],this.el.replaceChildren(r),this.apply()}},xx=[`保存したzipを展開します。中に「1-gerber.zip」「2-BOM.csv」「3-CPL.csv」が入っています。`,`JLCPCBの注文ページを開き、「1-gerber.zip」を展開せずにそのまま入れます。`,`基板の大きさと絵が合っているか見ます。枚数・色・厚さを選びます。迷ったら標準のままで大丈夫です。`,`部品も付けてもらう場合は「PCB Assembly」をオンにし、「Top Side」を選んで次へ進みます。`,`「2-BOM.csv」をBOM、「3-CPL.csv」をCPLの欄に入れます。`,`部品の一覧で、在庫切れや見つからない部品がないか確かめます。足りない部品は、同じ値と大きさのものに替えられます。`,`部品の配置図で、1番ピンの印と向き、位置を1つずつ確かめます。ずれていたら、その画面で直すか、このアプリの「向きの補正」を変えて作り直します。`,`値段と送料を確かめて注文します。`],Sx=(e,t=`0 0 360 130`)=>{let n=W(`div.fig`);return n.innerHTML=`<svg viewBox="${t}" role="img">${e}</svg>`,n},Cx=(e,t,n,r=`middle`)=>`<text x="${e}" y="${t}" text-anchor="${r}">${n}</text>`,wx=e=>W(`p`,{},e),Tx=(...e)=>W(`ul`,{},e.map(e=>W(`li`,{},e))),Ex=[{title:`基板は何でできている？`,body:()=>[wx(`基板は、ガラス繊維の板の両面に薄い銅を貼ったものです。いらない銅を溶かして、残った銅が「線」になります。`),Sx(`<rect x="30" y="55" width="300" height="34" fill="#b9ab74"/><rect x="30" y="48" width="300" height="7" fill="#c98544"/><rect x="30" y="89" width="300" height="7" fill="#c98544"/><rect x="30" y="42" width="90" height="6" fill="#1b7a4b"/><rect x="170" y="42" width="160" height="6" fill="#1b7a4b"/><rect x="30" y="96" width="300" height="6" fill="#1b7a4b"/><rect x="235" y="42" width="16" height="60" fill="#fff"/><rect x="231" y="42" width="4" height="60" fill="#c98544"/><rect x="251" y="42" width="4" height="60" fill="#c98544"/>${Cx(158,34,`パッド（銅が見える所）`)}${Cx(243,122,`ビア（表と裏をつなぐ穴）`)}${Cx(75,78,`板`)}${Cx(60,34,`緑の膜`)}`),Tx(`線（トラック）：部品どうしをつなぐ銅の道`,`パッド：部品をはんだ付けする所`,`ビア：表の線と裏の線をつなぐ小さな穴`,`シルク：白い文字や枠。電気には関係ありません`),wx(`このアプリは、表と裏に線がある「2層基板」を作ります。`)]},{title:`回路図と「ネット」`,body:()=>[wx(`電気的につながっている所のまとまりを「ネット」と呼びます。同じ名前のネットは、離れていても1本の線と同じです。`),Sx(`<g fill="none" stroke="currentColor" stroke-width="2"><rect x="30" y="35" width="80" height="60"/><path d="M110 50h50M160 43h40v14h-40zM200 50h40M240 40v20l18-10zM258 40v20M258 50h40v45M110 80h188M280 95h36M288 101h20"/></g>${Cx(70,70,`マイコン`)}${Cx(180,34,`抵抗`)}${Cx(249,32,`LED`)}${Cx(200,97,`GND`)}`),Tx(`GND：電気の帰り道。全部の部品がつながる基準です`,`3V3 / 5V：電源。部品ごとに合う電圧が決まっています`,`IO4 や GP0：マイコンのピン。プログラムで動かします`),wx(`基板の上でパッドを押すと、同じネットのパッドが全部オレンジ色になります。「回路図つき」の画面なら、回路図でも見られます。`)]},{title:`LEDに抵抗が要る理由`,body:()=>[wx(`LEDをそのまま電源につなぐと、電気が流れすぎて壊れます。抵抗を直列に入れて、流れる量を決めます。`),wx(`計算のしかた：（電源の電圧 − LEDの電圧）÷ 流したい電流`),wx(`例：3.3Vで赤いLED（約2V）に1.3mA流すなら、(3.3 − 2) ÷ 0.0013 = 1000Ω。このアプリのLEDは1kΩで、ほどよい明るさになります。もっと明るくしたいときは470Ωや330Ωに替えます。`)]},{title:`部品の並べ方のコツ`,body:()=>[wx(`配線の前に、並べ方で出来ばえがほぼ決まります。`),Sx(`<rect x="120" y="30" width="80" height="70" fill="#25272b"/><rect x="92" y="38" width="18" height="12" fill="#b98d62"/><path d="M110 44h10" stroke="#d9483f" stroke-width="3"/><rect x="20" y="48" width="42" height="36" fill="#c2c7cc"/><rect x="290" y="30" width="14" height="70" fill="#222"/>${Cx(160,70,`IC`).replace(`<text`,`<text fill="#fff"`)}${Cx(100,28,`すぐそば`)}${Cx(41,104,`USBは端`)}${Cx(297,118,`端子も端`)}`),Tx(`ICの電源ピンのすぐそばに100nFのコンデンサを置く。電圧のゆれを吸い取ります`,`USBや電池などの差し込み口は、基板の端に、外を向けて置く`,`つながる部品どうしを近くに置く。線が短いほど動作が安定します`,`Wi-Fiのアンテナは基板の端へ。下や横に銅を置かない`),wx(`「自動で並べて配線する」は、このルールで並べています。`)]},{title:`線の太さとすき間`,body:()=>[wx(`線は、流れる電流で太さを決めます。細いと熱くなり、電圧も下がります。`),W(`table.mini`,{},W(`tbody`,{},[[`信号（LED、ボタン、通信）`,`0.2mm`],[`電源（1Aくらいまで）`,`0.5mm`],[`モーターなど（2〜3A）`,`1.5mm以上`]].map(e=>W(`tr`,{},e.map(e=>W(`td`,{},e)))))),wx(`線どうしが近すぎると、作るときにくっつくことがあります。JLCPCBの2層基板は0.1mmまで作れますが、0.15mm以上あけておくと安心です。`),wx(`太さは「並べる・配線」の「細かい設定」で変えられます。`)]},{title:`GNDベタとビア`,body:()=>[wx(`線を引いて余った所を、全部GNDの銅で塗ることを「GNDベタ」と言います。`),Tx(`電気の帰り道が短くなり、雑音に強くなる`,`ICやレギュレータの熱を逃がせる`,`GNDの線を1本ずつ引かなくてよい`),Sx(`<rect x="60" y="15" width="240" height="100" fill="#e2938d"/><circle cx="180" cy="65" r="30" fill="#fff"/><path d="M180 30v70M145 65h70" stroke="#e2938d" stroke-width="10"/><circle cx="180" cy="65" r="20" fill="#c98544"/><circle cx="180" cy="65" r="9" fill="#fff"/>`),wx(`GNDのパッドは、十字の細い橋でベタにつながっています。全面でつなぐと、はんだごての熱が逃げて付きにくいためです。`)]},{title:`手で直すとき`,body:()=>[Tx(`部品をドラッグ：線は自動で引き直します`,`R：選んだ部品を90°回す`,`部品を足すと、足りない抵抗やコンデンサ、つなぎ方を水色で提案します。「入れる」で採用できます`,`矢印キー：0.25mmずつ動かす（Shiftで1mm）`,`「つなぐ」：パッドを2つ順に押すと、同じネットになります`,`「手で配線」：パッドから始めて、曲がる所を押し、相手のパッドで終わり。Vキーで裏へ移ります`,`Delete：選んだ線や文字を消す`,`Ctrl+Z / Ctrl+Y：元に戻す / やり直す`),wx(`手で引いた線は、自動配線をやり直しても残ります。`)]},{title:`JLCPCBに注文する`,body:()=>[W(`ol`,{},xx.map(e=>W(`li`,{},e))),wx(`部品には「Basic」と「Extended」があります。Extendedは、種類ごとに手数料がかかることがあります。同じ働きならBasicを選ぶと安くなります。`),wx(`ピンヘッダやソケットは、初めは「自分ではんだ付け」にしてあります。`)]},{title:`基板が届いたら`,body:()=>[wx(`いきなり電源を入れず、順番に確かめます。`),Tx(`部品の向きと、はんだがとなりのピンとくっついていないかを見る`,`テスターで、5VとGND、3.3VとGNDの間がショートしていないか測る`,`USBをつなぎ、3.3Vが出ているか測る。熱くなる部品があればすぐ抜く`,`LEDを点けるだけのプログラムから始める`,`電池は＋と−の向きが製品ごとに違います。つなぐ前に、基板の「+」「-」の印と必ず見比べる`)]}];function e5(e,t){let n=Ex[e];return W(`div.lesson`,{},W(`nav`,{"aria-label":`目次`},Ex.map((n,r)=>W(`button`,{class:r===e?`on`:``,onclick:()=>t(r)},`${r+1}. ${n.title}`))),W(`article`,{},W(`h2`,{},n.title),n.body(),W(`div.row`,{},e>0&&W(`button`,{onclick:()=>t(e-1)},`前へ`),e<Ex.length-1&&W(`button.pri`,{onclick:()=>t(e+1)},`次へ`))))}var t5=e=>G.p.blocks.some(t=>t.type===e),n5=[{title:`はじめての基板を作りましょう`,text:`LEDとボタンが付いた、USB-Cで動く基板を作ります。5分ほどで、JLCPCBに注文できるデータまで進みます。`,before:()=>{u7(`B`),d7(0)}},{at:`mcu`,title:`マイコンを選ぶ`,text:`「ESP32-C3」を選んでください。USBから書き込めて、Wi-Fiも使えます。`,before:()=>d7(0),done:()=>G.p.mcu===`c3`},{at:`block:led`,title:`LEDを足す`,text:`「LED」を押してください。壊れないように、抵抗も一緒に入ります。`,before:()=>d7(1),done:()=>t5(`led`)},{at:`block:button`,title:`ボタンを足す`,text:`次に「ボタン」を押してください。`,done:()=>t5(`button`)},{at:`pins`,title:`つなぎ先を見る`,text:`LEDとボタンがつながるピンは、自動で決まっています。この番号をプログラムで使います。変えたいときは、ここで選び直せます。`,before:()=>d7(2)},{at:`design`,title:`並べて配線する`,text:`「自動で並べて配線する」を押してください。数秒で部品が並び、線が引かれます。`,before:()=>d7(3),done:()=>G.p.tracks.length>0&&!G.busy},{at:`board`,title:`動かしてみる`,text:`基板の上の部品をドラッグすると、線も引き直されます。上の「設計図」「3D」で見え方も変えられます。`},{at:`check`,title:`間違いがないか調べる`,text:`ショートやつなぎ忘れを自動で調べています。赤い項目があれば、押すとその場所に移ります。`,before:()=>d7(4)},{at:`order`,title:`注文データを作る`,text:`「JLCPCB注文データを作る」で保存し、下の手順どおりに入れると注文できます。`,before:()=>d7(5)},{title:`できました`,text:`次は部品を足したり、右上で「1画面」や「回路図つき」に切り替えたりしてみてください。理由やコツは「チュートリアル」の「基板設計のきほん」にまとめています。`}],r5=-1,i5=null,a5=null,o5=0;function s5(){clearInterval(o5),i5?.remove(),a5?.remove(),i5=a5=null,r5=-1}function c5(){let e=n5[r5]?.at;return e?document.querySelector(e.startsWith(`block:`)?`[data-block="${e.slice(6)}"]`:`[data-tour="${e}"]`):null}function l5(){let e=n5[r5];e.before?.();let t=!e.done||e.done();i5.replaceChildren(W(`small`,{},`${r5+1} / ${n5.length}`),W(`b`,{},e.title),W(`p`,{},e.text),W(`div.row`,{},W(`button`,{onclick:s5},r5===n5.length-1?`閉じる`:`やめる`),r5>0&&W(`button`,{onclick:()=>{r5--,l5()}},`戻る`),r5<n5.length-1&&W(`button.pri.next`,{disabled:!t,onclick:()=>{r5++,l5()}},`次へ`))),c5()?.scrollIntoView({block:`nearest`}),u5()}function u5(){if(!i5||!a5)return;let e=n5[r5],t=!e.done||e.done();i5.querySelector(`.next`)?.toggleAttribute(`disabled`,!t),i5.classList.toggle(`ok`,!!e.done&&t);let n=c5(),r=innerWidth,i=innerHeight,a=i5.getBoundingClientRect();if(!n){a5.hidden=!0,i5.style.left=(r-a.width)/2+`px`,i5.style.top=(i-a.height)/2+`px`;return}let o=n.getBoundingClientRect();a5.hidden=!1,Object.assign(a5.style,{left:o.left-5+`px`,top:o.top-5+`px`,width:o.width+10+`px`,height:o.height+10+`px`});let s=o.right+18,c=o.top;s+a.width>r-8&&(s=o.left-a.width-18),s<8&&(s=Math.max(8,Math.min(r-a.width-8,o.left)),(c=o.bottom+16)+a.height>i-8&&(c=Math.max(8,o.top-a.height-16)),c<o.bottom&&c+a.height>o.top&&(s=r-a.width-24,c=i-a.height-90)),i5.style.left=s+`px`,i5.style.top=Math.max(8,Math.min(i-a.height-8,c))+`px`}function d5(e){let t=G.p;t.mcu!==e&&(t.mcu=e,t.pinMap={},me(e).module&&e!==`none`?(tt(t,`usb`),tt(t,`battery`)):t.blocks.some(e=>e.type===`usb`)||t.blocks.unshift({id:`usb`,type:`usb`,opt:{}}),t.links=t.links.filter(e=>!e.some(e=>e.startsWith(`mcu/`))),t.cuts=t.cuts.filter(e=>!e.startsWith(`mcu/`)),t.board.auto=!0,G.rebuilt())}var f5=()=>W(`div.cards`,{"data-tour":`mcu`},pe.map(e=>W(`button.card`,{class:G.p.mcu===e.id?`on`:``,"aria-pressed":String(G.p.mcu===e.id),onclick:()=>d5(e.id)},W(`b`,{},e.name),W(`small`,{},e.sub)))),p5=()=>W(`p.note`,{},me(G.p.mcu).note),m5=e=>e!==`usb`&&e!==`battery`||!me(G.p.mcu).module||G.p.mcu===`none`;function h5(){return W(`div.cards`,{"data-tour":`blocks`},V.filter(e=>m5(e.type)).map(e=>{let t=G.p.blocks.filter(t=>t.type===e.type),n=t.length>0;return W(`div.card`,{class:n?`on`:``,"data-block":e.type},W(`button.main`,{"aria-pressed":String(n),onclick:()=>{n&&!e.multi?tt(G.p,t[0].id):et(G.p,e.type),G.rebuilt()}},W(`b`,{},e.name),W(`small`,{},e.sub)),e.multi&&n&&W(`div.cnt`,{},W(`button`,{"aria-label":e.name+`を1つ減らす`,onclick:()=>{tt(G.p,t[t.length-1].id),G.rebuilt()}},`−`),W(`span`,{},`${t.length}個`),W(`button`,{"aria-label":e.name+`を1つ増やす`,onclick:()=>{et(G.p,e.type),G.rebuilt()}},`＋`)),!e.multi&&n&&W(`span.badge`,{},`追加済み`),t.map(n=>(e.opts??[]).map(e=>W(`label.opt`,{},t.length>1?`${e.label} ${t.indexOf(n)+1}`:e.label,vn(String(n.opt[e.id]??e.def),e.choices,t=>{n.opt[e.id]=t,G.rebuilt()})))))}))}function g5(){let e=`R10k`,t=``,n=W(`input`,{type:`text`,placeholder:`C25804`,"aria-label":`JLCPCBの部品番号`,oninput:e=>t=e.target.value.trim().toUpperCase()}),r=(e,t)=>{let n=st(G.p,e,NaN,NaN,t);G.sel=n.key,G.rebuilt(),bn(`${n.ref} を追加しました。置きたい場所へドラッグしてください`),dx()},i=Object.entries(P).map(([e,t])=>[e,`${t.desc}（${t.lcsc}）`]),a=[2,3,4,5,6,8,10].map(e=>[`ピンヘッダ_1x${e}`,`ピンヘッダ 1x${e}`]),o=xn(`部品を1つずつ足す`,[W(`h3`,{},`一覧から選ぶ`),W(`div.row`,{},vn(e,[...i,...a],t=>e=t,{"aria-label":`部品`}),W(`button.pri`,{onclick:()=>{e.startsWith(`ピン`)?r(``,{fp:e,ref:`J`,value:`ピンヘッダ`,desc:e.replace(`_`,` `),h:8.5}):r(e),o.close()}},`追加`)),W(`h3`,{},`KiCadの部品の形を取り込む`),W(`p.note`,{},`一覧にない部品は、メーカーやSnapMagic、KiCadのライブラリなどにある「.kicad_mod」ファイルを読み込むと使えます。JLCPCBで実装するなら、部品番号も入れてください。`),W(`label.row`,{},`部品番号（なくても可）`,n),W(`button`,{onclick:async()=>{let e=await Cn(`.kicad_mod`);if(e)try{if(t&&!/^C\d+$/.test(t))throw Error(`部品番号は C25804 のように、Cと数字で入れてください`);let n=await e.text(),i=j(n),a=i.name;for(;G.p.userFps[a]&&G.p.userFps[a]!==n;)a+=`_2`;G.p.userFps[a]=n,r(``,{fp:a,ref:`U`,value:i.name,desc:i.name,lcsc:t,h:2}),o.close()}catch(e){bn(`読み込めませんでした：`+e.message,!0)}}},`ファイルを選んで追加`)])}var _5=()=>W(`div.row.wrap`,{},W(`button`,{onclick:g5},`部品を1つずつ足す`),W(`button`,{onclick:()=>ao()},`文字を入れる`));function v5(){let e=me(G.p.mcu),t=nt(G.p);if(!t.length)return W(`p.note`,{},e.id===`none`?`マイコンなしの基板です。基板の上のパッドを2つ順に押して、つないでください。`:`マイコンにつなぐ部品はまだありません。`);if(!e.io.length)return W(`p.note`,{},`マイコンなしの基板では、ツールの「つなぐ」でパッドどうしをつないでください。`);let n=[[``,`自動`],...e.io.map(e=>[e,e]),[`-`,`つながない`]],r=new Map;return t.forEach(e=>e.pin&&!e.port.bus&&r.set(e.pin,(r.get(e.pin)??0)+1)),W(`table.pins`,{"data-tour":`pins`},W(`thead`,{},W(`tr`,{},W(`th`,{},`部品`),W(`th`,{},`端子`),W(`th`,{},e.name.split(` /`)[0]+`のピン`))),W(`tbody`,{},t.map(e=>{let t=G.p.blocks.find(t=>t.id===e.block),i=G.p.blocks.filter(e=>e.type===t.type).indexOf(t)+1,a=H(t.type);return W(`tr`,{},W(`td`,{},a.name+(a.multi?` `+i:``)),W(`td`,{},e.port.label),W(`td`,{},vn(G.p.pinMap[e.key]??``,n.map(([t,n])=>t===``?[``,`自動（${e.auto?e.pin||`空きなし`:`-`}）`]:[t,n]),t=>{t?G.p.pinMap[e.key]=t:delete G.p.pinMap[e.key],G.rebuilt()},{"aria-label":`${a.name}の${e.port.label}`}),(r.get(e.pin)??0)>1&&W(`span.bad`,{},`重複`)))})))}function y5(){let e=G.p,t=e.board,n=t=>{t(),bt(e,!0),G.commit()};return W(`div`,{},W(`button.pri.big`,{"data-tour":`design`,disabled:!!G.busy,onclick:()=>G.design()},`自動で並べて配線する`),W(`p.note`,{},`部品の位置を決め、線を引き、余った所をGNDで塗ります。気に入らない所は、部品をドラッグすると線も引き直します。`),W(`div.row.wrap`,{},W(`button`,{disabled:!!G.busy,onclick:()=>G.route()},`今の並びのまま配線だけやり直す`)),W(`h3`,{},`基板の大きさ`),W(`label.chk`,{},W(`input`,{type:`checkbox`,checked:t.auto,onchange:r=>n(()=>{t.auto=r.target.checked,t.auto&&Object.assign(t,un(e))})}),`おまかせ`),W(`div.row.wrap`,{},W(`label.inl`,{},`横`,yn(t.w,e=>n(()=>{t.w=e,t.auto=!1}),{min:10,max:300,label:`横幅`}),`mm`),W(`label.inl`,{},`縦`,yn(t.h,e=>n(()=>{t.h=e,t.auto=!1}),{min:10,max:300,label:`高さ`}),`mm`),W(`label.inl`,{},`角の丸み`,yn(t.r,e=>n(()=>{t.r=e}),{min:0,max:20,step:.5,label:`角の丸み`}))),W(`p.note`,{},`大きさを変えたら、もう一度「自動で並べて配線する」を押してください。`),W(`label.chk`,{},W(`input`,{type:`checkbox`,checked:G.autoReroute,onchange:e=>{G.autoReroute=e.target.checked}}),`部品を動かしたら、自動で線を引き直す`),W(`label.chk`,{},W(`input`,{type:`checkbox`,checked:G.autoTips,onchange:e=>{G.autoTips=e.target.checked}}),`部品を置いたら、足りないものを提案する`),W(`details`,{},W(`summary`,{},`線の太さなどの細かい設定`),b5()))}function b5(){let e=G.p.rules,t=(t,n,r,i,a=.05)=>W(`label.row`,{},n,yn(e[t],n=>{e[t]=n,e.viaD<e.viaDrill+.15&&(e.viaD=Math.round((e.viaDrill+.15)*100)/100),bt(G.p,!0),G.commit()},{min:r,max:i,step:a,label:n}),`mm`);return W(`div`,{},t(`track`,`信号線の太さ`,.1,2),t(`power`,`電源線の太さ`,.15,5),t(`gap`,`線どうしのすき間`,.1,1),t(`viaD`,`ビアの外径`,.35,2),t(`viaDrill`,`ビアの穴`,.2,1),W(`label.chk`,{},W(`input`,{type:`checkbox`,checked:G.p.pour,onchange:e=>{G.p.pour=e.target.checked,bt(G.p,!0),G.commit()}}),`余った所をGNDで塗る（GNDベタ）`),W(`p.note`,{},`JLCPCBの2層基板は、線もすき間も0.1mmまで作れます。標準の0.15〜0.2mmなら余裕があります。`))}function x5(){let e=[...G.tips,...(G.preview?.done??[]).filter(e=>!G.tips.some(t=>t.id===e.id))];return e.length?W(`div.tips`,{"data-tour":`tips`},W(`h3`,{},`おすすめ（${e.length}）`),W(`ul`,{},e.map(e=>W(`li`,{},W(`label.chk`,{},W(`input`,{type:`checkbox`,checked:!G.off.has(e.id),onchange:t=>{t.target.checked?G.off.delete(e.id):G.off.add(e.id),G.preview?G.propose():G.emit()}}),W(`span`,{},e.title)),W(`small`,{},e.why)))),!G.preview&&W(`button.pri`,{disabled:!!G.busy||G.tips.every(e=>G.off.has(e.id)),onclick:()=>G.propose()},`置き場所と線を見せる`)):null}function S5(){let e=G.preview;if(!e)return null;let t=e.added.length,n=e.done.filter(e=>e.join).length,r=e.fresh.size;return W(`div.offer`,{role:`status`},W(`div`,{},W(`b`,{},`おすすめの置き方です`),W(`span`,{},[t?`部品 ${t}点`:``,n?`つなぐ所 ${n}か所`:``,r?`線 ${r}本`:``].filter(Boolean).join(`・`)),e.bad.length>0&&W(`span`,{},`場所が足りず、${e.bad.length}件は置けませんでした`)),W(`button.pri`,{onclick:()=>G.accept()},`入れる`),W(`button`,{onclick:()=>G.dismiss()},`やめる`))}function C5(){let e=G.report;if(!G.p.tracks.length&&!G.busy&&G.p.parts.length)return W(`div.ck`,{"data-tour":`check`},W(`p`,{},`まだ配線していません。先に「自動で並べて配線する」を押してください。`),W(`button.pri`,{onclick:()=>G.design()},`自動で並べて配線する`));if(!e)return W(`p`,{},`調べています`);let t={error:`直す`,warn:`注意`,info:`情報`};return W(`div.ck`,{"data-tour":`check`},W(`div.verdict`,{class:e.errors?`ng`:`ok`},e.errors?`直す所が ${e.errors} 件あります`:e.warns?`注文できます（注意 ${e.warns} 件）`:`問題は見つかりません。注文できます`),W(`ul`,{},e.issues.map(e=>W(`li`,{class:e.level},W(`button`,{disabled:e.x===void 0||isNaN(e.x),onclick:()=>{G.goto={x:e.x,y:e.y},G.emit(`goto`)}},W(`span.tag`,{},t[e.level]),W(`span`,{},W(`b`,{},e.kind+`　`),e.msg,e.fix&&W(`small`,{},e.fix)))))),W(`p.note`,{},`調べている内容：ショート、つなぎ忘れ、線のすき間と太さ、穴、基板の端、部品の重なり、部品番号。回路の考え方そのもの（抵抗の値など）は調べられません。`))}function w5(){io();let e=G.checkNow();return!G.p.tracks.length&&[..._t(G.p).values()].some(e=>e>1)?(bn(`まだ配線していません`,!0),!1):!e.errors||(bn(`直す所が ${e.errors} 件あるので、注文データは作れません。「チェック」を見てください`,!0),G.emit(),!1)}var T5=()=>`${G.p.name}　JLCPCB注文データ（基板メーカー v1.1.0）

基板: ${G.p.board.w} x ${G.p.board.h} mm / 2層 / 厚さ1.6mm / 銅箔1oz

`+xx.map((e,t)=>`${t+1}. ${e}`).join(`
`)+`

自分ではんだ付けする部品:
`+(G.p.parts.filter(e=>!e.mount&&!e.fp.startsWith(`ねじ穴`)).map(e=>`  ${e.ref}  ${e.value}  ${e.desc}`).join(`
`)||`  なし`)+`
`;function E5(){return w5()?(Sn(ua(G.p)+`-JLCPCB.zip`,ga(G.p,G.report.fills,T5()),`application/zip`),bn(`注文データを保存しました。zipを展開して使ってください`),!0):!1}function e7(){let e=G.p.parts.filter(e=>e.mount).length,t=new Set(G.p.parts.filter(e=>e.mount).map(e=>e.lcsc)).size,n=ua(G.p),r=(e,t)=>W(`button`,{onclick:()=>{w5()&&t()}},e);return W(`div`,{"data-tour":`order`},W(`button.pri.big`,{onclick:E5},`JLCPCB注文データを作る`),W(`p.note`,{},`部品 ${e}点（${t}種類）を実装。基板データ、部品表（BOM）、部品の位置（CPL）が1つのzipに入ります。`),W(`details`,{},W(`summary`,{},`1つずつ保存する`),W(`div.row.wrap`,{},r(`基板データ`,()=>Sn(n+`-gerber.zip`,ha(G.p,G.report.fills),`application/zip`)),r(`部品表 BOM`,()=>Sn(n+`-BOM.csv`,pa(G.p),`text/csv`)),r(`部品の位置 CPL`,()=>Sn(n+`-CPL.csv`,ma(G.p),`text/csv`)))),W(`h3`,{},`注文のしかた`),W(`ol.how`,{},xx.map(e=>W(`li`,{},e))),W(`a.btn`,{href:`https://cart.jlcpcb.com/quote`,target:`_blank`,rel:`noopener`},`JLCPCBの注文ページを開く`))}function t7(){return W(`table.bom`,{"data-tour":`bom`},W(`thead`,{},W(`tr`,{},[`記号`,`部品`,`説明`,`JLCPCB部品番号`,`区分`,`実装`,`向きの補正`].map(e=>W(`th`,{},e)))),W(`tbody`,{},G.p.parts.filter(e=>!e.fp.startsWith(`ねじ穴`)).map(e=>{let t=Object.values(P).find(t=>t.lcsc===e.lcsc);return W(`tr`,{class:G.sel===e.key?`on`:``,onclick:()=>{G.sel!==e.key&&(G.sel=e.key,G.net=null,G.emit(`sel`))}},W(`td`,{},e.ref),W(`td`,{},e.value),W(`td`,{},e.desc),W(`td`,{},n7(e),e.lcsc&&W(`a`,{href:`https://jlcpcb.com/partdetail/`+e.lcsc,target:`_blank`,rel:`noopener`,"aria-label":e.lcsc+`をJLCPCBで見る`},`在庫を見る`)),W(`td`,{},t?t.basic?`Basic`:`Extended`:pe.some(t=>t.lcsc&&t.lcsc===e.lcsc)?`Extended`:e.lcsc?`不明`:``),W(`td`,{},r7(e)),W(`td`,{},i7(e)))})))}var n7=e=>W(`input.c`,{type:`text`,value:e.lcsc,placeholder:`なし`,"aria-label":e.ref+`の部品番号`,onclick:e=>e.stopPropagation(),onchange:t=>{let n=t.target.value.trim().toUpperCase();n&&!/^C\d+$/.test(n)?(bn(`部品番号は C25804 のように、Cと数字で入れてください`,!0),t.target.value=e.lcsc):(e.lcsc=n,e.mount=!!n,G.commit())}}),r7=e=>W(`label.chk`,{},W(`input`,{type:`checkbox`,checked:e.mount,"aria-label":e.ref+`を実装する`,onchange:t=>{e.mount=t.target.checked,G.commit()}}),e.mount?`する`:`しない`),i7=e=>vn(String(e.rotFix),[0,90,180,270].map(e=>[String(e),e+`°`]),t=>{e.rotFix=+t,G.commit()},{"aria-label":e.ref+`の向きの補正`});function a7(){let e=G.p,t=G.part();if(G.sel?.startsWith(`label:`)){let t=e.labels.find(e=>`label:`+e.id===G.sel);if(t)return W(`div`,{},W(`h3`,{},`文字「`+t.text+`」`),W(`div.row.wrap`,{},W(`button`,{onclick:()=>ao(t)},`直す`),W(`button`,{onclick:hx},`回す`),W(`button`,{onclick:gx},`消す`)))}if(G.sel?.startsWith(`track:`)){let t=e.tracks[+G.sel.slice(6)];if(t)return W(`div`,{},W(`h3`,{},t.net+` の線`),W(`p`,{},`太さ ${t.w}mm・${t.layer?`裏`:`表`}${t.manual?`・手で引いた線`:``}`),W(`div.row`,{},W(`button`,{onclick:()=>{t.manual=!t.manual,G.commit()}},t.manual?`自動配線にまかせる`:`この線を固定する`),W(`button`,{onclick:gx},`消す`)))}if(!t)return W(`div`,{},W(`h3`,{},`基板`),W(`label.row`,{},`名前`,W(`input`,{type:`text`,value:e.name,onchange:t=>{e.name=t.target.value||`新しい基板`,G.commit({check:!1})}})),y5());[..._t(e).keys()];let n=new Set,r=G.fp(t.fp).pads.map(e=>e.num).filter(e=>e&&!n.has(e)&&!!n.add(e));return W(`div`,{},W(`h3`,{},`${t.ref}　${t.value}`),W(`p.note`,{},t.desc),W(`div.row.wrap`,{},W(`button`,{onclick:hx},`90°回す`),W(`button`,{"aria-pressed":String(!!t.lock),onclick:()=>{t.lock=!t.lock,G.commit({check:!1})}},t.lock?`固定をはずす`:`位置を固定`),t.key.startsWith(`free/`)&&W(`button`,{onclick:gx},`消す`)),!t.fp.startsWith(`ねじ穴`)&&[W(`label.row`,{},`部品番号`,n7(t)),W(`div.row`,{},`JLCPCBで実装`,r7(t)),W(`label.row`,{},`向きの補正`,i7(t)),W(`h3`,{},`ピンのつながり`),W(`table.pins`,{},W(`tbody`,{},r.map(e=>W(`tr`,{},W(`td`,{},t.pins[e]??e+`番`),W(`td`,{},t.nets[e]?W(`button.chip`,{class:G.net===t.nets[e]?`on`:``,onclick:()=>{G.net=G.net===t.nets[e]?null:t.nets[e],G.emit(`sel`)}},t.nets[e]):W(`span.note`,{},`未接続`)),W(`td`,{},t.nets[e]&&W(`button.x`,{"aria-label":(t.pins[e]??e)+`の接続を外す`,onclick:()=>function(e){let t=G.p.tracks.length>0;ct(G.p,e),G.rebuilt(),t&&dx()}(t.key+`.`+e)},`外す`))))))])}var o7=[`マイコンを選ぶ`,`部品を足す`,`つなぐ`,`並べる・配線`,`チェック`,`注文`],s7,c7=null,l7={};function u7(e){if(G.layout!==e){G.layout=e;try{localStorage.setItem(`pcbt-layout`,e)}catch{}a9()}}function d7(e){G.step=e,e>=3&&G.look===`3d`&&(G.look=`real`),n9()}var f7=(e,t,n={})=>W(`button`,{...n,onclick:t},e);async function p7(){let e=await Cn(`.pcbt,.json`);if(e)try{G.open(lt(await e.text())),bn(`開きました`)}catch(e){bn(`開けませんでした：`+e.message,!0)}}function m7(){Sn((G.p.name.replace(/[\\/:*?"<>|]/g,`_`)||ua(G.p))+`.pcbt`,JSON.stringify(G.p),`application/json`),G.dirty=!1}function h7(){let e=()=>{G.open(Ee()),G.step=0,G.rebuilt()};G.dirty?xn(`新しい基板を始めますか？`,W(`p`,{},`今の基板は、保存していない変更が消えます。`),[[`やめる`,null],[`保存してから始める`,()=>{m7(),e()}],[`保存せずに始める`,e,!0]]):e()}function g7(e=0){let t=W(`div`),n=e=>t.replaceChildren(e5(e,n));n(e);let r=xn(`チュートリアル`,[W(`div.learn-top`,{},W(`p`,{},`LEDとボタンの基板を、案内に沿って作れます。`),W(`button.pri`,{onclick:()=>{r.close(),s5(),r5=0,i5=W(`div.tour`,{role:`dialog`,"aria-label":`チュートリアル`}),a5=W(`div.ring`),document.body.append(a5,i5),l5(),o5=window.setInterval(u5,250)}},`いっしょに作る（約5分）`)),W(`h3`,{},`基板設計のきほん`),t],[[`閉じる`,null]],!0)}function _7(){return W(`header.top`,{},W(`strong`,{},`基板メーカー v${wn}`),W(`span.pn`,{},G.p.name),W(`div.grp`,{},f7(`新規`,h7),f7(`開く`,p7),f7(`保存`,m7),f7(`元に戻す`,()=>G.undo(),{disabled:!G.canUndo}),f7(`やり直す`,()=>G.redo(),{disabled:!G.canRedo})),W(`span.sp`),W(`button`,{onclick:()=>g7(),"data-tour":`learn`},`チュートリアル`),W(`div.seg`,{role:`group`,"aria-label":`画面の切り替え`},[[`B`,`かんたん`],[`A`,`1画面`],[`C`,`回路図つき`]].map(([e,t])=>f7(t,()=>u7(e),{class:G.layout===e?`on`:``,"aria-pressed":String(G.layout===e)}))))}var v7=e=>{G.tool=e,e===`track`&&(G.look=`work`),e!==`select`&&G.look===`3d`&&(G.look=`work`),G.emit(`sel`)};function y7(){return W(`div.tools`,{role:`toolbar`,"aria-label":`道具`},[[`select`,`選ぶ・動かす`],[`connect`,`つなぐ`],[`track`,`手で配線`],[`text`,`文字`]].map(([e,t])=>f7(t,()=>v7(e),{class:G.tool===e?`on`:``,"aria-pressed":String(G.tool===e)})),W(`i`),f7(`自動で並べて配線`,()=>G.design(),{disabled:!!G.busy}),f7(`配線だけ`,()=>G.route(),{disabled:!!G.busy}))}function b7(){return W(`div.looks`,{},W(`div.seg`,{role:`group`,"aria-label":`見え方`},[[`real`,`できあがり`],[`work`,`設計図`],[`3d`,`3D`]].map(([e,t])=>f7(t,()=>{G.look=e,e===`3d`&&(G.tool=`select`),G.emit(`sel`)},{class:G.look===e?`on`:``,"aria-pressed":String(G.look===e)}))),G.look!==`3d`&&W(`div.seg`,{role:`group`,"aria-label":`面`},[[0,`表`],[1,`裏`]].map(([e,t])=>f7(t,()=>{G.side=e,G.emit(`sel`)},{class:G.side===e?`on`:``,"aria-pressed":String(G.side===e)}))),G.look!==`3d`&&W(`div.seg`,{},f7(`−`,()=>s7.zoom(.8),{"aria-label":`縮小`}),f7(`全体`,()=>s7.fit()),f7(`＋`,()=>s7.zoom(1.25),{"aria-label":`拡大`})))}function x7(){let e=G.report,t=G.p.tracks.length>0,n=t=>e?.issues.filter(e=>e.level===`error`&&e.kind===t).length??0;return W(`footer.stat`,{},W(`b`,{class:t?e?.errors?`ng`:`ok`:``},t?e?.errors?`直す所 ${e.errors}件`:`注文チェック OK`:`まだ配線していません`),t&&W(`span`,{},`未配線 ${n(`未配線`)}　すき間 ${n(`すき間`)+n(`ショート`)}　部品番号なし ${n(`部品番号`)}`),W(`span.sp`),W(`span`,{},`部品 ${G.p.parts.filter(e=>!e.fp.startsWith(`ねじ穴`)).length}点・${G.p.board.w} × ${G.p.board.h} mm・2層`))}function S7(){let e=(e,t)=>W(`div`,{},W(`h2`,{},e),W(`p.lead`,{},t));switch(G.step){case 0:return[e(`どのマイコンを使いますか？`,`選ぶと、動かすのに必要な部品も一緒に入ります。`),f5(),p5()];case 1:return[e(`何を付けますか？`,`必要な抵抗やコンデンサと、つなぎ方も一緒に入ります。`),h5(),_5(),x5()];case 2:return[e(`どのピンにつなぎますか？`,`自動のままで大丈夫です。決まったピンがあるときだけ変えてください。`),v5(),W(`p.note`,{},`自分で足した部品は、下のボタンを押してから、基板の上のパッドを2つ順に押すとつながります。`),W(`button`,{class:G.tool===`connect`?`on`:``,onclick:()=>v7(G.tool===`connect`?`select`:`connect`)},G.tool===`connect`?`つなぐのを終わる`:`パッドどうしをつなぐ`)];case 3:return[e(`並べて、線を引きます`,``),G.part()||G.sel?W(`div.selbox`,{},a7()):null,x5(),y5()];case 4:return[e(`注文できるか調べます`,``),C5(),x5()];default:return[e(`JLCPCBに注文します`,``),e7(),W(`details`,{},W(`summary`,{},`部品表を見る・直す`),W(`div.scroll`,{},t7()))]}}var C7=`mcu`;function w7(){let e=(e,t,n)=>W(`section`,{},W(`button.fold`,{"aria-expanded":String(C7===e),onclick:()=>{C7=C7===e?``:e,n9()}},t),C7===e&&n());return[e(`mcu`,`マイコン：${me(G.p.mcu).name}`,()=>[f5(),p5()]),e(`blk`,`部品を追加`,()=>[h5(),_5()]),e(`pin`,`ピンの割り当て`,()=>[v5()])]}var T7=`prop`;function E7(){return[W(`div.seg.full`,{},[[`prop`,`設定`],[`check`,`チェック`],[`order`,`注文`]].map(([e,t])=>f7(t,()=>{T7=e,n9()},{class:T7===e?`on`:``}))),T7===`prop`?W(`div`,{},x5(),a7()):T7===`check`?C5():e7()]}var e9=new Map;function t9(e,t){let n=l7[e];if(!n)return;let r=n.scrollTop,i=e+(e===`side`?G.step:``);e9.set(n.dataset.id??``,r),n.replaceChildren(...t.filter(e=>!!e)),n.dataset.id=i,n.scrollTop=e9.get(i)??0}function n9(){let e=document.activeElement,t=e?.getAttribute(`aria-label`)??(e?.tagName===`BUTTON`?e.textContent:null),n=e&&e!==document.body&&!e.closest(`dialog,.tour`)&&e.tagName!==`CANVAS`;io(),t9(`top`,[_7()]),t9(`status`,[x7()]),t9(`tools`,[y7()]),t9(`looks`,[b7()]),t9(`hint`,[S5()??function(){let e={select:``,connect:`つなぎたいパッドを2つ、順に押してください（Escで終わり）`,track:`パッドから始めて、曲がる所を押し、相手のパッドで終わり。Vで裏へ、Escでやめる`,text:`文字を入れたい場所を押してください`};return e[G.tool]?W(`div.hint`,{role:`status`},e[G.tool]):null}()]),G.layout===`B`?(t9(`steps`,o7.map((e,t)=>W(`button`,{class:t===G.step?`on`:t<G.step?`dn`:``,"aria-current":t===G.step?`step`:null,onclick:()=>d7(t)},`${t+1}　${e}`))),t9(`side`,S7()),t9(`nav`,[f7(`戻る`,()=>d7(G.step-1),{disabled:G.step===0,class:`big`}),W(`span`,{},``),G.step<5?f7(`次へ：`+o7[G.step+1],()=>{G.step===2&&!G.p.tracks.length?d7(3):d7(G.step+1)},{class:`big pri`}):f7(`JLCPCB注文データを作る`,()=>{E5()},{class:`big pri`})])):G.layout===`A`?(t9(`left`,w7()),t9(`right`,E7())):(t9(`left`,[W(`div.seg.full`,{},[[`pal`,`部品`],[`prop`,`設定`],[`check`,`チェック`],[`order`,`注文`]].map(([e,t])=>f7(t,()=>{r9=e,n9()},{class:r9===e?`on`:``}))),...r9===`pal`?w7():[r9===`prop`?W(`div`,{},x5(),a7()):r9===`check`?C5():e7()]]),t9(`bom`,[t7()]),c7?.render()),document.body.classList.toggle(`connecting`,G.tool===`connect`),document.title=`${G.p.name} - 基板メーカー v${wn}`,s7.render(),i9(),n&&t&&!document.contains(e)&&[...document.querySelectorAll(`button,select,input`)].find(e=>(e.getAttribute(`aria-label`)??e.textContent)===t)?.focus({preventScroll:!0})}var r9=`pal`;function i9(){let e=l7.busy;e&&(e.hidden=!G.busy,G.busy&&e.replaceChildren(W(`div`,{},W(`b`,{},G.busy.msg),W(`progress`,{max:1,value:G.busy.f}),W(`button`,{onclick:()=>G.cancel()},`中止`))))}function a9(){s7?.destroy(),document.body.dataset.layout=G.layout,s7=new ux(G.layout===`C`),c7=G.layout===`C`?new bx:null,l7={};let e=(e,t=`div`,n)=>l7[e]=W(`${t}.s-${e}`,n?{"data-tour":n}:{}),t=()=>W(`div.stage`,{"data-tour":`board`},s7.el,e(`looks`),e(`hint`),e(`busy`)),n=document.getElementById(`app`);G.layout===`B`?n.replaceChildren(e(`top`),e(`steps`,`nav`),W(`main`,{},e(`side`),t()),e(`nav`)):G.layout===`A`?n.replaceChildren(e(`top`),e(`tools`),W(`main`,{},e(`left`,`aside`),t(),e(`right`,`aside`)),e(`status`)):n.replaceChildren(e(`top`),e(`tools`),W(`main`,{},e(`left`,`aside`),W(`div.mid`,{},W(`div.two`,{},W(`div.pane`,{},W(`div.hd`,{},`回路図`,W(`span.sp`),f7(`全体`,()=>c7.fit())),c7.el),W(`div.pane`,{},W(`div.hd`,{},`基板　赤=表　青=裏`),t())),W(`div.pane.low`,{},W(`div.hd`,{},`部品表`),e(`bom`)))),e(`status`)),G.layout===`C`&&G.look===`real`&&(G.look=`work`),G.layout!==`C`&&G.look===`work`&&(G.look=`real`),n9()}var o9=Object.fromEntries(Object.entries(Object.assign({"../footprints/Bosch_LGA-8_2.5x2.5mm_P0.65mm_ClockwisePinNumbering.kicad_mod":`(footprint "Bosch_LGA-8_2.5x2.5mm_P0.65mm_ClockwisePinNumbering" (version 20221018) (generator pcbnew)
  (layer "F.Cu")
  (descr "LGA-8")
  (tags "lga land grid array")
  (attr smd)
  (fp_text reference "REF**" (at 0.015 -2.465) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 2ef059b1-f65d-4ea6-893e-c7c932b151ef)
  )
  (fp_text value "Bosch_LGA-8_2.5x2.5mm_P0.65mm_ClockwisePinNumbering" (at 0.015 2.535) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp c21d078a-0c04-4681-a1d1-27b25d639d6b)
  )
  (fp_text user "\${REFERENCE}" (at 0 0 180) (layer "F.Fab")
      (effects (font (size 0.5 0.5) (thickness 0.075)))
    (tstamp caa4ee9b-215e-4994-be0f-802917aa696c)
  )
  (fp_line (start -1.35 1.35) (end -1.35 1.2)
    (stroke (width 0.1) (type solid)) (layer "F.SilkS") (tstamp d5511550-e82b-4fdd-903e-bdce5d15e3b4))
  (fp_line (start -1.35 1.36) (end -1.2 1.36)
    (stroke (width 0.1) (type solid)) (layer "F.SilkS") (tstamp df854839-cb92-4d75-8cbf-e71848ae56d8))
  (fp_line (start 1.2 -1.35) (end 1.35 -1.35)
    (stroke (width 0.1) (type solid)) (layer "F.SilkS") (tstamp dd2af098-e7aa-4fdd-853a-678cb82e1ac0))
  (fp_line (start 1.35 -1.35) (end 1.35 -1.2)
    (stroke (width 0.1) (type solid)) (layer "F.SilkS") (tstamp 0e936bb6-18df-430b-bc3b-f2c95e6259a0))
  (fp_line (start 1.35 1.35) (end 1.2 1.35)
    (stroke (width 0.1) (type solid)) (layer "F.SilkS") (tstamp 7fb8d232-6a2b-492d-af2b-f7dff9699bae))
  (fp_line (start 1.35 1.35) (end 1.35 1.2)
    (stroke (width 0.1) (type solid)) (layer "F.SilkS") (tstamp 3ea88de0-259f-4213-917c-3587cbaf6a12))
  (fp_poly
    (pts
      (xy -1.35 -1.35)
      (xy -1.71 -1.35)
      (xy -1.35 -1.71)
      (xy -1.35 -1.35)
    )

    (stroke (width 0.12) (type solid)) (fill solid) (layer "F.SilkS") (tstamp f3c84094-12e9-454c-be5c-e58e5e12eb86))
  (fp_line (start -1.41 -1.54) (end 1.41 -1.54)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 8d3df581-0c50-4d0d-8ecc-5fae78fb3b24))
  (fp_line (start -1.41 1.54) (end -1.41 -1.54)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 432cfad3-628f-4d32-a169-31d04df142cd))
  (fp_line (start 1.41 -1.54) (end 1.41 1.54)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 4c9132c5-3c6d-44ea-ae85-cc09c28c10ad))
  (fp_line (start 1.41 1.54) (end -1.41 1.54)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 2773d3db-aa1b-470f-be5b-e51f664f49ce))
  (fp_line (start -1.25 -0.5) (end -0.5 -1.25)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp fdec881e-26d3-424c-b704-6e6d6f84977a))
  (fp_line (start -1.25 1.25) (end -1.25 -0.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp fedece91-839b-48bc-9647-8fc1565aa199))
  (fp_line (start -0.5 -1.25) (end 1.25 -1.25)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp d4f23ed4-45ca-438c-9b31-19cc8865dc58))
  (fp_line (start 1.25 -1.25) (end 1.25 1.25)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 25d352c0-8ada-4b1b-a853-40fae59a7425))
  (fp_line (start 1.25 1.25) (end -1.25 1.25)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp f7126508-f7f0-470d-9104-488ac6f40583))
  (pad "1" smd rect (at -0.975 -1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 2ca5349a-d4e1-4c30-84d4-e20e221c8854))
  (pad "2" smd rect (at -0.325 -1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 45b5bdf4-2a83-41f4-86cf-5c718831ea33))
  (pad "3" smd rect (at 0.325 -1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 4bd053f4-40e6-480b-aedc-8cf529952e1b))
  (pad "4" smd rect (at 0.975 -1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 5ea17325-ab22-40b0-9e3b-ad8d966ba5f9))
  (pad "5" smd rect (at 0.975 1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp b732e7be-e744-481d-b742-e650c0511f4d))
  (pad "6" smd rect (at 0.325 1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 08bf1a71-33e4-40fd-8705-5fa271ccdb8f))
  (pad "7" smd rect (at -0.325 1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 7a0a042c-c0c8-4aa4-a05f-4fe19de7bc6f))
  (pad "8" smd rect (at -0.975 1.025 90) (size 0.5 0.35) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 1babf453-3a82-491c-a2dc-b1ad71de665b))
  (model "\${KICAD6_3DMODEL_DIR}/Package_LGA.3dshapes/Bosch_LGA-8_2.5x2.5mm_P0.65mm_ClockwisePinNumbering.wrl"
    (offset (xyz 0.01500000025 -0.03500000059 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/C_0603_1608Metric.kicad_mod":`(footprint "C_0603_1608Metric" (version 20211014) (generator pcbnew)
  (layer "F.Cu")
  (tedit 5F68FEEE)
  (descr "Capacitor SMD 0603 (1608 Metric), square (rectangular) end terminal, IPC_7351 nominal, (Body size source: IPC-SM-782 page 76, https://www.pcb-3d.com/wordpress/wp-content/uploads/ipc-sm-782a_amendment_1_and_2.pdf), generated with kicad-footprint-generator")
  (tags "capacitor")
  (attr smd)
  (fp_text reference "REF**" (at 0 -1.43) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp d8b50c90-0233-4120-8eb7-fd37553c1dae)
  )
  (fp_text value "C_0603_1608Metric" (at 0 1.43) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 4e5feb93-e33a-49c0-b9c5-ae5884f54838)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
    (effects (font (size 0.4 0.4) (thickness 0.06)))
    (tstamp 579d7eba-875c-4a83-94cf-9a0ffb7d4ec6)
  )
  (fp_line (start -0.14058 0.51) (end 0.14058 0.51) (layer "F.SilkS") (width 0.12) (tstamp 8759eb8b-d5d2-4193-bb44-b0d3205730c7))
  (fp_line (start -0.14058 -0.51) (end 0.14058 -0.51) (layer "F.SilkS") (width 0.12) (tstamp b41d8c72-4918-46ee-8917-8ac27e2b9ac5))
  (fp_line (start -1.48 0.73) (end -1.48 -0.73) (layer "F.CrtYd") (width 0.05) (tstamp 40f7c129-7117-4932-921f-63d9649a8e3c))
  (fp_line (start 1.48 -0.73) (end 1.48 0.73) (layer "F.CrtYd") (width 0.05) (tstamp 4cdf0691-68d0-4b9c-a08d-e458d11a6264))
  (fp_line (start -1.48 -0.73) (end 1.48 -0.73) (layer "F.CrtYd") (width 0.05) (tstamp bc329fd9-c699-40fd-809e-176f9fd0c1d5))
  (fp_line (start 1.48 0.73) (end -1.48 0.73) (layer "F.CrtYd") (width 0.05) (tstamp c885676b-37fb-4c12-bfd6-27ae9c8dfd4f))
  (fp_line (start -0.8 -0.4) (end 0.8 -0.4) (layer "F.Fab") (width 0.1) (tstamp 06122ef5-5764-4a31-a1df-58f084862b1c))
  (fp_line (start 0.8 -0.4) (end 0.8 0.4) (layer "F.Fab") (width 0.1) (tstamp 1d2a7865-4bae-407b-82ca-a2578f9efb73))
  (fp_line (start 0.8 0.4) (end -0.8 0.4) (layer "F.Fab") (width 0.1) (tstamp 3fe6a869-68b8-4f26-8354-3cc1c9697594))
  (fp_line (start -0.8 0.4) (end -0.8 -0.4) (layer "F.Fab") (width 0.1) (tstamp 864e65e5-cec8-4833-ae53-dec6136866be))
  (pad "1" smd roundrect (at -0.775 0) (size 0.9 0.95) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 251ae9f1-97b4-42c7-a502-27edca1e9c60))
  (pad "2" smd roundrect (at 0.775 0) (size 0.9 0.95) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp b3136c2f-02b9-49e1-a069-45a3c84854a1))
  (model "\${KICAD6_3DMODEL_DIR}/Capacitor_SMD.3dshapes/C_0603_1608Metric.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/C_0805_2012Metric.kicad_mod":`(footprint "C_0805_2012Metric" (version 20211014) (generator pcbnew)
  (layer "F.Cu")
  (tedit 5F68FEEE)
  (descr "Capacitor SMD 0805 (2012 Metric), square (rectangular) end terminal, IPC_7351 nominal, (Body size source: IPC-SM-782 page 76, https://www.pcb-3d.com/wordpress/wp-content/uploads/ipc-sm-782a_amendment_1_and_2.pdf, https://docs.google.com/spreadsheets/d/1BsfQQcO9C6DZCsRaXUlFlo91Tg2WpOkGARC1WS5S8t0/edit?usp=sharing), generated with kicad-footprint-generator")
  (tags "capacitor")
  (attr smd)
  (fp_text reference "REF**" (at 0 -1.68) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 748b2e42-8a67-4fcd-8eff-aa3682e30072)
  )
  (fp_text value "C_0805_2012Metric" (at 0 1.68) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp e1cef26a-9b05-47d0-95ed-57ad6f7a78aa)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
    (effects (font (size 0.5 0.5) (thickness 0.08)))
    (tstamp c0d28e02-a811-416e-8ea3-8972062d277d)
  )
  (fp_line (start -0.261252 0.735) (end 0.261252 0.735) (layer "F.SilkS") (width 0.12) (tstamp a1537c18-e148-4e80-abe3-76952c047734))
  (fp_line (start -0.261252 -0.735) (end 0.261252 -0.735) (layer "F.SilkS") (width 0.12) (tstamp e5b89156-25fd-4982-832b-7a101d828db8))
  (fp_line (start 1.7 0.98) (end -1.7 0.98) (layer "F.CrtYd") (width 0.05) (tstamp 12661fea-1ffa-4545-aaad-52ab7216df74))
  (fp_line (start -1.7 0.98) (end -1.7 -0.98) (layer "F.CrtYd") (width 0.05) (tstamp 57f85840-bafd-4eb2-a30f-3aac019a2b34))
  (fp_line (start 1.7 -0.98) (end 1.7 0.98) (layer "F.CrtYd") (width 0.05) (tstamp 9b846abe-c163-4f56-abb1-1f90b748ef50))
  (fp_line (start -1.7 -0.98) (end 1.7 -0.98) (layer "F.CrtYd") (width 0.05) (tstamp 9fb88c89-f8d6-43df-af23-2e208e786425))
  (fp_line (start -1 -0.625) (end 1 -0.625) (layer "F.Fab") (width 0.1) (tstamp 4604630f-a6a4-4c66-955a-731baf7104b0))
  (fp_line (start -1 0.625) (end -1 -0.625) (layer "F.Fab") (width 0.1) (tstamp 586b9b4b-d05d-4b12-9dcf-1d926c022460))
  (fp_line (start 1 0.625) (end -1 0.625) (layer "F.Fab") (width 0.1) (tstamp 8f48e2ee-4bde-4581-b821-e8812a62bf44))
  (fp_line (start 1 -0.625) (end 1 0.625) (layer "F.Fab") (width 0.1) (tstamp fc264de6-6f0a-480a-b498-0ace3025117e))
  (pad "1" smd roundrect (at -0.95 0) (size 1 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 8fcab996-2ba6-4e37-8313-be9ac1a3cf10))
  (pad "2" smd roundrect (at 0.95 0) (size 1 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 1e36b295-7e96-456f-a51a-a71b62e7b4c1))
  (model "\${KICAD6_3DMODEL_DIR}/Capacitor_SMD.3dshapes/C_0805_2012Metric.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/Crystal_SMD_3225-4Pin_3.2x2.5mm.kicad_mod":`(footprint "Crystal_SMD_3225-4Pin_3.2x2.5mm" (version 20211014) (generator pcbnew)
  (layer "F.Cu")
  (tedit 5A0FD1B2)
  (descr "SMD Crystal SERIES SMD3225/4 http://www.txccrystal.com/images/pdf/7m-accuracy.pdf, 3.2x2.5mm^2 package")
  (tags "SMD SMT crystal")
  (attr smd)
  (fp_text reference "REF**" (at 0 -2.45) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 208a5e7c-51a0-46a4-a0c1-145b74906db9)
  )
  (fp_text value "Crystal_SMD_3225-4Pin_3.2x2.5mm" (at 0 2.45) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp e3c0d5f8-b207-4845-b821-5c4880ec327b)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
    (effects (font (size 0.7 0.7) (thickness 0.105)))
    (tstamp 77076de8-b003-448a-a813-9ea00b792240)
  )
  (fp_line (start -2 -1.65) (end -2 1.65) (layer "F.SilkS") (width 0.12) (tstamp 5b912c04-513c-4b2f-aea9-52f89444324f))
  (fp_line (start -2 1.65) (end 2 1.65) (layer "F.SilkS") (width 0.12) (tstamp efc0352d-66ff-4af0-be44-954e9be2f0f4))
  (fp_line (start 2.1 -1.7) (end -2.1 -1.7) (layer "F.CrtYd") (width 0.05) (tstamp 2b1ef5c8-d3cc-49e5-bbf4-274af6ab38ae))
  (fp_line (start -2.1 -1.7) (end -2.1 1.7) (layer "F.CrtYd") (width 0.05) (tstamp 45ca2936-b4ac-4023-adf8-9d3deca31788))
  (fp_line (start -2.1 1.7) (end 2.1 1.7) (layer "F.CrtYd") (width 0.05) (tstamp db9e7380-069f-4d9a-b5ee-9837257f0f90))
  (fp_line (start 2.1 1.7) (end 2.1 -1.7) (layer "F.CrtYd") (width 0.05) (tstamp ea6fd50d-309c-4d9c-b57d-2234679f0356))
  (fp_line (start -1.6 0.25) (end -0.6 1.25) (layer "F.Fab") (width 0.1) (tstamp 13181aa0-7ddd-4b68-a2e7-16b9a73123dd))
  (fp_line (start 1.6 1.25) (end 1.6 -1.25) (layer "F.Fab") (width 0.1) (tstamp 1c16b6dd-5638-4f46-bcb2-1344306f4f33))
  (fp_line (start -1.6 1.25) (end 1.6 1.25) (layer "F.Fab") (width 0.1) (tstamp 800aaa78-1701-49aa-87af-5ddacb687ae9))
  (fp_line (start -1.6 -1.25) (end -1.6 1.25) (layer "F.Fab") (width 0.1) (tstamp 89d75e27-c14f-4917-b421-e488c6a5a018))
  (fp_line (start 1.6 -1.25) (end -1.6 -1.25) (layer "F.Fab") (width 0.1) (tstamp fa54bfca-f164-4288-8a09-dda82b66b88f))
  (pad "1" smd rect (at -1.1 0.85) (size 1.4 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 914f86a4-29aa-48d2-bf24-2bb4aaf97c30))
  (pad "2" smd rect (at 1.1 0.85) (size 1.4 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 9574f9f1-9803-4e8c-a087-e40b7bb4b85a))
  (pad "3" smd rect (at 1.1 -0.85) (size 1.4 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 53be3234-a1ce-44aa-a22e-88f87f57aeb5))
  (pad "4" smd rect (at -1.1 -0.85) (size 1.4 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 8aab68a0-7cf9-499a-92b2-e9f7e36e6857))
  (model "\${KICAD6_3DMODEL_DIR}/Crystal.3dshapes/Crystal_SMD_3225-4Pin_3.2x2.5mm.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/D_SMA.kicad_mod":`(footprint D_SMA (version 20210108) (generator KicadMod) (layer F.Cu) (tedit 63CB70A4)
  (descr "Diode SMA (DO-214AC)")
  (tags "Diode SMA (DO-214AC)")
  (attr smd)
  (fp_text reference REF** (at 0 -2.5) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value D_SMA (at 0 2.6) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text user \${REFERENCE} (at 0 -2.5) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -3.51 1.65) (end 2 1.65) (layer F.SilkS) (width 0.12))
  (fp_line (start -3.51 -1.65) (end -3.51 1.65) (layer F.SilkS) (width 0.12))
  (fp_line (start -3.51 -1.65) (end 2 -1.65) (layer F.SilkS) (width 0.12))
  (fp_line (start 3.5 -1.75) (end 3.5 1.75) (layer F.CrtYd) (width 0.05))
  (fp_line (start -3.5 1.75) (end -3.5 -1.75) (layer F.CrtYd) (width 0.05))
  (fp_line (start -3.5 -1.75) (end 3.5 -1.75) (layer F.CrtYd) (width 0.05))
  (fp_line (start 3.5 1.75) (end -3.5 1.75) (layer F.CrtYd) (width 0.05))
  (fp_line (start 2.3 1.5) (end -2.3 1.5) (layer F.Fab) (width 0.1))
  (fp_line (start 0.50118 0.75032) (end 0.50118 -0.79908) (layer F.Fab) (width 0.1))
  (fp_line (start 2.3 -1.5) (end 2.3 1.5) (layer F.Fab) (width 0.1))
  (fp_line (start -0.64944 0.00102) (end 0.50118 0.75032) (layer F.Fab) (width 0.1))
  (fp_line (start 2.3 -1.5) (end -2.3 -1.5) (layer F.Fab) (width 0.1))
  (fp_line (start 0.50118 0.00102) (end 1.4994 0.00102) (layer F.Fab) (width 0.1))
  (fp_line (start -0.64944 0.00102) (end -1.55114 0.00102) (layer F.Fab) (width 0.1))
  (fp_line (start -0.64944 -0.79908) (end -0.64944 0.80112) (layer F.Fab) (width 0.1))
  (fp_line (start -0.64944 0.00102) (end 0.50118 -0.79908) (layer F.Fab) (width 0.1))
  (fp_line (start -2.3 1.5) (end -2.3 -1.5) (layer F.Fab) (width 0.1))
  (pad 1 smd roundrect (at -2 0) (size 2.5 1.8) (layers F.Cu F.Paste F.Mask) (roundrect_rratio 0.1388888889))
  (pad 2 smd roundrect (at 2 0) (size 2.5 1.8) (layers F.Cu F.Paste F.Mask) (roundrect_rratio 0.1388888889))
  (model \${KICAD6_3DMODEL_DIR}/Diode_SMD.3dshapes/D_SMA.wrl
    (at (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/D_SOD-123.kicad_mod":`(footprint D_SOD-123 (version 20210108) (generator KicadMod) (layer F.Cu) (tedit 63CB70A4)
  (descr SOD-123)
  (tags SOD-123)
  (attr smd)
  (fp_text reference REF** (at 0 -2) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value D_SOD-123 (at 0 2.1) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text user \${REFERENCE} (at 0 -2) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -2.36 1) (end 1.65 1) (layer F.SilkS) (width 0.12))
  (fp_line (start -2.36 -1) (end 1.65 -1) (layer F.SilkS) (width 0.12))
  (fp_line (start -2.36 -1) (end -2.36 1) (layer F.SilkS) (width 0.12))
  (fp_line (start 2.35 1.15) (end -2.35 1.15) (layer F.CrtYd) (width 0.05))
  (fp_line (start -2.35 -1.15) (end -2.35 1.15) (layer F.CrtYd) (width 0.05))
  (fp_line (start -2.35 -1.15) (end 2.35 -1.15) (layer F.CrtYd) (width 0.05))
  (fp_line (start 2.35 -1.15) (end 2.35 1.15) (layer F.CrtYd) (width 0.05))
  (fp_line (start 0.25 0) (end 0.75 0) (layer F.Fab) (width 0.1))
  (fp_line (start -1.4 -0.9) (end 1.4 -0.9) (layer F.Fab) (width 0.1))
  (fp_line (start -0.35 0) (end 0.25 -0.4) (layer F.Fab) (width 0.1))
  (fp_line (start -0.35 0) (end -0.35 0.55) (layer F.Fab) (width 0.1))
  (fp_line (start -1.4 0.9) (end -1.4 -0.9) (layer F.Fab) (width 0.1))
  (fp_line (start 1.4 -0.9) (end 1.4 0.9) (layer F.Fab) (width 0.1))
  (fp_line (start -0.75 0) (end -0.35 0) (layer F.Fab) (width 0.1))
  (fp_line (start 0.25 0.4) (end -0.35 0) (layer F.Fab) (width 0.1))
  (fp_line (start -0.35 0) (end -0.35 -0.55) (layer F.Fab) (width 0.1))
  (fp_line (start 0.25 -0.4) (end 0.25 0.4) (layer F.Fab) (width 0.1))
  (fp_line (start 1.4 0.9) (end -1.4 0.9) (layer F.Fab) (width 0.1))
  (pad 1 smd roundrect (at -1.65 0) (size 0.9 1.2) (layers F.Cu F.Paste F.Mask) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at 1.65 0) (size 0.9 1.2) (layers F.Cu F.Paste F.Mask) (roundrect_rratio 0.25))
  (model \${KICAD6_3DMODEL_DIR}/Diode_SMD.3dshapes/D_SOD-123.wrl
    (at (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/ESP32-C3-WROOM-02.kicad_mod":`(footprint "ESP32-C3-WROOM-02" (version 20221018) (generator pcbnew)
  (layer "F.Cu")
  (descr "RF Module, ESP32-C3 WROOM-02, Wi-Fi and Bluetooth, BLE, onboard antenna, https://www.espressif.com/sites/default/files/documentation/esp32-c3-wroom-02_datasheet_en.pdf")
  (tags "ESP32-C3 WROOM-02 espressif")
  (attr smd)
  (fp_text reference "REF**" (at -10.5 5.13 90) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 40678ab1-a226-4468-92d5-584239dee7fd)
  )
  (fp_text value "ESP32-C3-WROOM-02" (at 0 8) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp f2ce1a4a-bf01-484a-83e1-44c60699383f)
  )
  (fp_text user "Antenna" (at 0 -10) (layer "Cmts.User")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 7ef8f408-800d-47f9-b236-8508a21da774)
  )
  (fp_text user "KEEP-OUT ZONE" (at 0 -16) (layer "Cmts.User")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 9bc5e4e5-31fa-43b0-9228-fba62f146bce)
  )
  (fp_text user "5 mm" (at 7.8 -15.9 90) (layer "Cmts.User")
      (effects (font (size 0.5 0.5) (thickness 0.1)))
    (tstamp d82cf81c-95ca-4551-8be1-8a2b240ed0e8)
  )
  (fp_text user "5 mm" (at 11.8 -11.2) (layer "Cmts.User")
      (effects (font (size 0.5 0.5) (thickness 0.1)))
    (tstamp e61ea688-5cb7-4cba-b20c-8d43f0019d4b)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 0db5e114-1129-446d-a4a8-fe790a334d84)
  )
  (fp_line (start -9.11 -13.21) (end -9.11 -7.4)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 6626d908-57db-4a80-ac08-5b3d94a5d484))
  (fp_line (start -9.11 -13.21) (end 9.11 -13.21)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 0222acb4-55a9-483d-8336-e72905682f11))
  (fp_line (start -9.11 6.71) (end -9.11 7.01)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp b8d96c32-e98e-479b-a455-04319a0b75e9))
  (fp_line (start -9.11 7.01) (end 9.11 7.01)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 56c41676-bcab-4c90-a4a3-fd1aa7cabab1))
  (fp_line (start 9.11 -13.21) (end 9.11 -6.71)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 6cbae790-a246-4427-9215-b3880c4f3588))
  (fp_line (start 9.11 6.71) (end 9.11 7.01)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 2777ef70-f0e7-4169-8851-18e832cef45f))
  (fp_poly
    (pts
      (xy -9.1 -6.7)
      (xy -9.6 -6.7)
      (xy -9.1 -7.2)
      (xy -9.1 -6.7)
    )

    (stroke (width 0.12) (type solid)) (fill solid) (layer "F.SilkS") (tstamp a38978be-dce6-4610-ac83-f776813cae59))
  (fp_line (start -13.8 -10.7) (end -13.6 -10.9)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 16991473-75d8-4c90-8526-2725a63e0d5a))
  (fp_line (start -13.8 -10.7) (end -13.6 -10.5)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 6a19418b-5422-4a5e-8150-d3da55e4d9c2))
  (fp_line (start -13.8 -10.7) (end -9.2 -10.7)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 04d620e3-262b-407d-b4da-6f236e1d6eb2))
  (fp_line (start -9.2 -10.7) (end -9.4 -10.9)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 3464746d-ebd5-47d4-9c6b-70d72ce8ea87))
  (fp_line (start -9.2 -10.7) (end -9.4 -10.5)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 9f14aa41-d015-4b20-ae7f-388caa875f3f))
  (fp_line (start 8.3 -17.9) (end 8.1 -17.7)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp cbed84d4-c991-4ae8-bb4f-6b38b757719a))
  (fp_line (start 8.3 -17.9) (end 8.5 -17.7)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 82d3ce26-a8dd-47c0-91e6-31451fd0f761))
  (fp_line (start 8.3 -13.3) (end 8.1 -13.5)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 47a0b20d-44be-4b02-917b-cdab24fae1ff))
  (fp_line (start 8.3 -13.3) (end 8.3 -17.9)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp bf1b6ffd-0b81-4f69-b316-8816ad602b4a))
  (fp_line (start 8.3 -13.3) (end 8.5 -13.5)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 77833087-50b2-4256-9d6c-e3e5806bf455))
  (fp_line (start 9.2 -10.7) (end 9.4 -10.9)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 4f5841ce-8499-4b18-8a12-75a386cb9b9b))
  (fp_line (start 9.2 -10.7) (end 9.4 -10.5)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 7ffe8167-a376-4e05-b20c-e58f0547a5da))
  (fp_line (start 9.2 -10.7) (end 13.8 -10.7)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp f7e7af39-305e-4412-b37b-8df36a45951f))
  (fp_line (start 13.8 -10.7) (end 13.6 -10.9)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp e13ac23b-c569-4ac5-9362-5681d6ec91ab))
  (fp_line (start 13.8 -10.7) (end 13.6 -10.5)
    (stroke (width 0.1) (type solid)) (layer "Cmts.User") (tstamp 4e6238b6-a628-4cb5-811c-492feafdea38))
  (fp_line (start -14.25 -18.35) (end -14.25 -6.85)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 389a045d-a84c-449b-97e5-6ca1ecb94392))
  (fp_line (start -14.25 -18.35) (end 14.25 -18.35)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 97080f17-bf6b-45da-bdfb-247b79da55fb))
  (fp_line (start -14.25 -6.85) (end -9.75 -6.85)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp e2a77ce0-49ce-4728-b89b-7964b155bb89))
  (fp_line (start -9.75 7.15) (end -9.75 -6.85)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 5ed911a7-a1c4-4234-8c92-c7d000650d5b))
  (fp_line (start -9.75 7.15) (end 9.75 7.15)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp db3f49d6-4b99-4c85-a31b-96056cd311fd))
  (fp_line (start 9.75 -6.85) (end 9.75 7.15)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 0527b99d-2455-4f36-8914-fdda1b9f40b7))
  (fp_line (start 9.75 -6.85) (end 14.25 -6.85)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp c7047a08-bb09-4498-8975-1d10c06601a4))
  (fp_line (start 14.25 -18.35) (end 14.25 -6.85)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 09c000e3-2d86-4f0f-a841-1d1ccc28f8f3))
  (fp_line (start -9 -13.1) (end -9 -6.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 8a77e958-c77f-4846-80e3-a40107aba4ad))
  (fp_line (start -9 -13.1) (end 9 -13.1)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 86136fec-8653-4503-81f7-4ef8e277f968))
  (fp_line (start -9 -6.5) (end -8.5 -6)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 45846b86-8334-4247-bf40-76daa1c70fb6))
  (fp_line (start -9 -5.5) (end -9 6.9)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 522c3e88-f978-4e3f-9ee3-9825b6f135f1))
  (fp_line (start -9 6.9) (end 9 6.9)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp b83beee0-2ff5-4c6e-a8d2-7ca26d5f3e25))
  (fp_line (start -8.5 -6) (end -9 -5.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 78b9d106-d104-4048-9770-556ad1be900e))
  (fp_line (start 9 6.9) (end 9 -13.1)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 5da8266b-1892-4b3d-805a-1e63b28786f7))
  (pad "" smd rect (at -0.14 -0.9) (size 0.7 0.7) (layers "F.Paste") (tstamp 938b2454-cfa1-4b26-b3d5-b2892c805c81))
  (pad "" smd rect (at -0.14 0.2) (size 0.7 0.7) (layers "F.Paste") (tstamp 470a15a9-9fca-48d3-b153-6a35e1f3e7b4))
  (pad "" smd rect (at -0.14 1.3) (size 0.7 0.7) (layers "F.Paste") (tstamp b8518b96-1dfd-4cd9-b363-b7dd51b8e4ed))
  (pad "" smd rect (at 0.96 -0.9) (size 0.7 0.7) (layers "F.Paste") (tstamp 5ccf1993-0be3-4da0-90bf-5cff4cc9fcff))
  (pad "" smd rect (at 0.96 0.2) (size 0.7 0.7) (layers "F.Paste") (tstamp 8edeff07-534c-48a9-b034-04799c0fcb51))
  (pad "" smd rect (at 0.96 1.3) (size 0.7 0.7) (layers "F.Paste") (tstamp d523ebb4-347d-4657-a020-8a3ed336aae5))
  (pad "" smd rect (at 2.06 -0.9) (size 0.7 0.7) (layers "F.Paste") (tstamp 2c467bf6-09b3-489a-b666-90a0d0cdc766))
  (pad "" smd rect (at 2.06 0.2) (size 0.7 0.7) (layers "F.Paste") (tstamp 45cf7822-d538-4e8f-99f5-3b173bdeb79f))
  (pad "" smd rect (at 2.06 1.3) (size 0.7 0.7) (layers "F.Paste") (tstamp 152d2efb-09b6-4cc5-bce8-31d01f5bc3a3))
  (pad "1" smd rect (at -8.75 -6) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp c3814f68-e482-4d7f-b0ad-86d1081acd71))
  (pad "2" smd rect (at -8.75 -4.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 219c9893-5a85-45c5-8848-c55eeb10f3e6))
  (pad "3" smd rect (at -8.75 -3) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 644cd9ab-91c8-482d-9c6d-e4a3418f6617))
  (pad "4" smd rect (at -8.75 -1.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 06261f57-1ec8-47a8-9ecc-1baff5368086))
  (pad "5" smd rect (at -8.75 0) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp aca77633-dc3a-4541-b729-629c026d1a29))
  (pad "6" smd rect (at -8.75 1.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 034554e7-bfbe-4c5c-8ee2-04b62ac75443))
  (pad "7" smd rect (at -8.75 3) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 32822211-948d-40fd-bc14-bc5cdd2e6b2a))
  (pad "8" smd rect (at -8.75 4.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 949247b5-80f5-4812-a2f4-a34f00e13784))
  (pad "9" smd rect (at -8.75 6) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 78567d02-2284-4f67-9876-efc98655832e))
  (pad "10" smd rect (at 8.75 6) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 8538e572-9bb9-4797-b564-dcb4695b2dff))
  (pad "11" smd rect (at 8.75 4.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 4d59fb19-f4c7-4efe-ac79-c15574a26dea))
  (pad "12" smd rect (at 8.75 3) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 75a7d238-6220-4d67-b2f4-cbea22230d5c))
  (pad "13" smd rect (at 8.75 1.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp b5f58d12-d4b7-494f-bea1-a0477dcfe68a))
  (pad "14" smd rect (at 8.75 0) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp d636be21-b912-4d44-9f3d-0f744d6ecd4e))
  (pad "15" smd rect (at 8.75 -1.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 0a49d8d2-a306-4139-b262-0efb8a88b6aa))
  (pad "16" smd rect (at 8.75 -3) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 3143dceb-f470-463a-b9dd-d94f9782fe3b))
  (pad "17" smd rect (at 8.75 -4.5) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 7bcf70e5-839e-496c-a01c-e74f27feb611))
  (pad "18" smd rect (at 8.75 -6) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 0d03c3fa-7a75-4e94-97da-34f96d1cfb5a))
  (pad "19" thru_hole circle (at -0.14 -0.35) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 7a0ba74e-a4e6-4459-9ce9-a87413a1c016))
  (pad "19" thru_hole circle (at -0.14 0.75) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 2aa0c3b9-2be2-4120-afb2-57ba752cd18f))
  (pad "19" thru_hole circle (at 0.41 -0.9) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp ef8ab1c1-2da1-47f6-ac96-63681a8089b8))
  (pad "19" thru_hole circle (at 0.41 0.2) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 5c60c9ce-c59f-4adf-931f-d53a076090ee))
  (pad "19" thru_hole circle (at 0.41 1.3) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 3f913f8d-2341-4064-8eb2-e7d0505f439f))
  (pad "19" thru_hole circle (at 0.96 -0.35) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp d2e296a5-64e3-4ca3-8b7f-0e96150d4b08))
  (pad "19" smd rect (at 0.96 0.2) (size 2.9 2.9) (layers "F.Cu" "F.Mask") (tstamp 57864fe0-6cf0-444c-b20f-0860644b8944))
  (pad "19" thru_hole circle (at 0.96 0.75) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 03049112-f8f4-45e9-a28f-a583b089b3ce))
  (pad "19" thru_hole circle (at 1.51 -0.9) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 4a52b9fa-f3bd-42bf-ad80-d8e8ad6f5126))
  (pad "19" thru_hole circle (at 1.51 0.2) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 297533a1-5795-4e77-bc06-774262d66227))
  (pad "19" thru_hole circle (at 1.51 1.3) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 5b861db1-566f-43d1-894f-1c7fb4b72aa3))
  (pad "19" thru_hole circle (at 2.06 -0.35) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp bdd067da-31d8-4a5e-a62c-2b9978398e58))
  (pad "19" thru_hole circle (at 2.06 0.75) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp dafd2eec-d7b0-4b9f-8c92-0382ef8b533b))
  (zone (net 0) (net_name "") (layers "*.Cu") (tstamp 0048f0ae-7a40-45b3-95ba-3ba92bea9acc) (hatch full 0.508)
    (connect_pads (clearance 0))
    (min_thickness 0.254) (filled_areas_thickness no)
    (keepout (tracks not_allowed) (vias not_allowed) (pads not_allowed) (copperpour not_allowed) (footprints not_allowed))
    (fill (thermal_gap 0.508) (thermal_bridge_width 0.508))
    (polygon
      (pts
        (xy -14 -7.1)
        (xy 14 -7.1)
        (xy 14 -18.1)
        (xy -14 -18.1)
      )
    )
  )
  (model "\${KICAD7_3DMODEL_DIR}/RF_Module.3dshapes/ESP32-C3-WROOM-02.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/ESP32-S3-WROOM-1.kicad_mod":`(footprint "ESP32-S3-WROOM-1" (version 20221018) (generator pcbnew)
  (layer "F.Cu")
  (descr "2.4 GHz Wi-Fi and Bluetooth module  https://www.espressif.com/sites/default/files/documentation/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf")
  (tags "2.4 GHz Wi-Fi and Bluetooth module")
  (attr smd)
  (fp_text reference "REF**" (at -10.5 11.4 90 unlocked) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 9538e4ed-27e6-4c37-b989-9859dc0d49e8)
  )
  (fp_text value "ESP32-S3-WROOM-1" (at 0 14.6 unlocked) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp e1105432-6a2f-45d9-8a08-47401d087cf4)
  )
  (fp_text user "KEEP-OUT ZONE" (at 0 -18.92) (layer "Cmts.User")
      (effects (font (size 2 2) (thickness 0.15)))
    (tstamp 3ac9f068-268d-4899-bfb3-5ac5e5e7bb27)
  )
  (fp_text user "Antenna" (at -0.05 -9.44) (layer "Cmts.User")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 4b120c66-aaba-4c47-b734-acbc527f4e85)
  )
  (fp_text user "\${REFERENCE}" (at 0 -0.6 unlocked) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 851ab59d-1fd7-45c7-a775-29797327cafc)
  )
  (fp_line (start -9.2 -12.9) (end -9.2 -6.7)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp e6924867-bfaf-4cce-80f1-51f366d42fd7))
  (fp_line (start -9.2 -12.9) (end 9.2 -12.9)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp ede69524-ddea-4e86-94b6-4de7e586f24c))
  (fp_line (start -9.2 11.95) (end -9.2 12.95)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp b547e70a-6261-4b8c-9fac-180fc82a851f))
  (fp_line (start -9.2 12.95) (end -7.7 12.95)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp d0adeb2d-d186-4452-91d4-cf580b3c00d8))
  (fp_line (start 9.2 -12.9) (end 9.2 -6.7)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp c9587eb5-8419-4bd4-916b-f25094403827))
  (fp_line (start 9.2 12.95) (end 7.7 12.95)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 483e34f1-47be-4c13-a403-0d468fa05660))
  (fp_line (start 9.2 12.95) (end 9.2 11.95)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 2d9a0438-47ca-4f02-bdf2-351957836638))
  (fp_poly
    (pts
      (xy -9.2 -6.025)
      (xy -9.7 -6.025)
      (xy -9.2 -6.525)
      (xy -9.2 -6.025)
    )

    (stroke (width 0.12) (type solid)) (fill solid) (layer "F.SilkS") (tstamp 745b72d1-b121-4969-8423-f9add86aea48))
  (fp_line (start -24 -27.75) (end -24 -6.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp d570edbf-8cbc-42a7-9adf-70f6e03988ba))
  (fp_line (start -24 -6.75) (end -9.75 -6.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp e69e89e9-1911-4ed7-8bd1-a983fc8931e3))
  (fp_line (start -9.75 13.45) (end -9.75 -6.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp ba37c38d-b63c-4f2a-a2c0-bb73e17654d0))
  (fp_line (start -9.75 13.45) (end 9.75 13.45)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 43fefb1c-9186-4b5a-8687-c89c43de2fbc))
  (fp_line (start 9.75 -6.75) (end 9.75 13.45)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 1ab914a6-00c7-4e05-8d18-94c746539b37))
  (fp_line (start 9.75 -6.75) (end 24 -6.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 8e3a0470-4633-430d-aa42-dc6494854241))
  (fp_line (start 24 -27.75) (end -24 -27.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp ff91138f-a85b-41fc-8e2c-79656b0bd1f1))
  (fp_line (start 24 -6.75) (end 24 -27.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp a82a8884-6540-4dff-b9a5-205508340581))
  (fp_line (start -9 -12.75) (end 9 -12.75)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 269dc11e-3732-4b0d-8804-d7467b2caa7b))
  (fp_line (start -9 -6.75) (end 9 -6.75)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 8a897ca0-8777-4773-bb1a-a9895ee8d39f))
  (fp_line (start -9 12.75) (end -9 -12.75)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp da3e179c-c09f-419b-8a15-09fcdbadff32))
  (fp_line (start -9 12.75) (end 9 12.75)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 7b4f6d54-7ed6-4901-bb69-20ba0e1e7347))
  (fp_line (start 9 12.75) (end 9 -12.75)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 26c54d9e-426a-46a2-8f80-7ac178df51ff))
  (pad "" smd rect (at -2.9 1.06) (size 0.9 0.9) (layers "F.Paste") (tstamp 36411ff6-02f2-4518-91f8-2ec78503d07a))
  (pad "" smd rect (at -2.9 2.46 270) (size 0.9 0.9) (layers "F.Paste") (tstamp a76336ab-532c-408d-8b31-294993bffb9b))
  (pad "" smd rect (at -2.9 3.86) (size 0.9 0.9) (layers "F.Paste") (tstamp 457f42c3-5be7-4c16-bf1a-e05a256ab5fe))
  (pad "" smd rect (at -1.5 1.06 270) (size 0.9 0.9) (layers "F.Paste") (tstamp ff4b7d11-a1c8-4839-82ac-cf1bfed96fb7))
  (pad "" smd rect (at -1.5 2.46 270) (size 0.9 0.9) (layers "F.Paste") (tstamp bcfc8ebe-3259-407f-9ca0-83b908ed29de))
  (pad "" smd rect (at -1.5 3.86 270) (size 0.9 0.9) (layers "F.Paste") (tstamp 8a06555e-37b5-4e52-aed5-4db5d56c9572))
  (pad "" smd rect (at -0.1 1.06 270) (size 0.9 0.9) (layers "F.Paste") (tstamp 666b891b-b018-4831-bf52-1949ea9940bc))
  (pad "" smd rect (at -0.1 2.46 270) (size 0.9 0.9) (layers "F.Paste") (tstamp 12a61f3b-c9a1-475a-b95a-228fd98d7166))
  (pad "" smd rect (at -0.1 3.86 270) (size 0.9 0.9) (layers "F.Paste") (tstamp 4fc9de57-db53-4765-a283-4ab5d54b31ca))
  (pad "1" smd rect (at -8.75 -5.26) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 878a2718-59d9-4c03-a97a-b08c3d833cb9))
  (pad "2" smd rect (at -8.75 -3.99) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 8e99653b-c67d-4ba5-a650-293257580275))
  (pad "3" smd rect (at -8.75 -2.72) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp a96d0fd6-c2d2-48a1-b455-757422534d73))
  (pad "4" smd rect (at -8.75 -1.45) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp fa18dae7-2fb1-4387-a3c1-308ca16c5c1d))
  (pad "5" smd rect (at -8.75 -0.18) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 494350ab-d17d-4de3-8b96-f15451154d6a))
  (pad "6" smd rect (at -8.75 1.09) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp b39d7b4a-582f-449b-82fa-4a80df318fb1))
  (pad "7" smd rect (at -8.75 2.36) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 15b3207d-6547-4224-a45d-823705a30761))
  (pad "8" smd rect (at -8.75 3.63) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 5199ad7b-ab84-4971-9df3-53270a0a37ba))
  (pad "9" smd rect (at -8.75 4.9) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 43d1f199-f4ee-4683-993f-3ccce3985416))
  (pad "10" smd rect (at -8.75 6.17) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp cf7be387-da08-4d97-a3e9-4ac4123d2c0a))
  (pad "11" smd rect (at -8.75 7.44) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp f3dab665-64fc-433e-8a62-3743b891ab83))
  (pad "12" smd rect (at -8.75 8.71) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 633a5fce-b259-449f-9fbe-80229fc70017))
  (pad "13" smd rect (at -8.75 9.98) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp ad1c7d30-fa47-47fd-bb07-e836ca23dcc6))
  (pad "14" smd rect (at -8.75 11.25 180) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 3db2b854-567f-4631-b764-bc8442698c9a))
  (pad "15" smd rect (at -6.985 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 231482ff-1119-4860-be3c-5d6a4f33d8bb))
  (pad "16" smd rect (at -5.715 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 980b19d6-0b6e-4e93-8693-7a08045bf388))
  (pad "17" smd rect (at -4.445 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 9f1c6574-d23a-419e-b919-1dc55a0404ca))
  (pad "18" smd rect (at -3.175 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp fc4733a3-c200-4f8e-9f63-f3b7c6201473))
  (pad "19" smd rect (at -1.905 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp c399657a-fff5-4af1-9c4f-92ee20314fd7))
  (pad "20" smd rect (at -0.635 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 3a5126db-958f-4248-83d8-c807f9c9d4fb))
  (pad "21" smd rect (at 0.635 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp eabde296-8108-4f58-988b-0a8aad10b025))
  (pad "22" smd rect (at 1.905 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp baaf558e-dfc4-48a9-a946-c8fcc5540262))
  (pad "23" smd rect (at 3.175 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 5af7677d-8b5c-4dfa-a482-9a873acac0d3))
  (pad "24" smd rect (at 4.445 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp cc576a5e-88e5-4abe-8854-daea569a0ede))
  (pad "25" smd rect (at 5.715 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp faea1312-325a-42de-ac79-3fa8abc809f3))
  (pad "26" smd rect (at 6.985 12.5 270) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp aed451a7-38ba-4d37-91a4-86065f3970c8))
  (pad "27" smd rect (at 8.75 11.25) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 0dda1646-a646-4a28-a8d2-393b8c94d637))
  (pad "28" smd rect (at 8.75 9.98) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 907bca71-7218-4f03-b4bd-586121fcf8e0))
  (pad "29" smd rect (at 8.75 8.71) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 971da4aa-7a1c-47f1-a56d-06807cbf9be9))
  (pad "30" smd rect (at 8.75 7.44) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 875855ef-0e49-4c33-b3c6-eba229f835d9))
  (pad "31" smd rect (at 8.75 6.17) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 99e435f9-35c9-4f7b-81bb-55482767f5f5))
  (pad "32" smd rect (at 8.75 4.9) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 88ce3174-a8b3-4149-886a-872ed4746e98))
  (pad "33" smd rect (at 8.75 3.63) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 4d4b0af0-8c15-45ad-960b-edd8bf430df4))
  (pad "34" smd rect (at 8.75 2.36) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp e0e4f26b-9768-45ce-836e-303c9ffcd23d))
  (pad "35" smd rect (at 8.75 1.09) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 1a6cbd94-89ce-40b4-bf57-ce02cce2f2a0))
  (pad "36" smd rect (at 8.75 -0.18) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp b1074f14-d9b1-488c-9ce1-52a2bed8b998))
  (pad "37" smd rect (at 8.75 -1.45) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 067fb9a1-5278-4e90-ad48-93993d2ed931))
  (pad "38" smd rect (at 8.75 -2.72) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp da24dc07-eed2-4940-92b1-4171ce93a6eb))
  (pad "39" smd rect (at 8.75 -3.99) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 4780a920-b601-4f7f-a8a3-6f88eae2541d))
  (pad "40" smd rect (at 8.75 -5.26) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 879dcbdf-30dc-4f81-b637-1fd4000b50f1))
  (pad "41" thru_hole circle (at -2.9 1.76 90) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp e8dee418-73fb-4299-a24a-c99fc506ec13))
  (pad "41" thru_hole circle (at -2.9 3.16) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 69aed829-3a44-4791-a707-33cc84462f7a))
  (pad "41" thru_hole circle (at -2.2 1.06) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 1cadd618-79f0-4bf1-88db-a5944572d84e))
  (pad "41" thru_hole circle (at -2.2 2.46) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 78c68a1a-003b-474b-97aa-5fc5a7548a4e))
  (pad "41" thru_hole circle (at -2.2 3.86) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp e74c08bc-50c2-477d-9b06-97310a1d390d))
  (pad "41" thru_hole circle (at -1.5 1.76) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 48d1f8a7-bc8d-42c0-99ef-de81f70d61e6))
  (pad "41" smd rect (at -1.5 2.46 270) (size 3.9 3.9) (layers "F.Cu" "F.Mask") (tstamp a039598d-b4bf-41c9-bb5d-5731a11b0e9a))
  (pad "41" thru_hole circle (at -1.5 3.16) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 3462e14d-f877-415a-8b53-496f63df60d2))
  (pad "41" thru_hole circle (at -0.8 1.06) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp d208edff-c132-4ec2-b7b4-840cca7e27cc))
  (pad "41" thru_hole circle (at -0.8 2.46) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 0be97f1b-a517-499d-8409-854fbe773d1f))
  (pad "41" thru_hole circle (at -0.8 3.86) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp d879bd0d-4ddc-47d8-b271-6ac1865b94d9))
  (pad "41" thru_hole circle (at -0.1 1.76) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 421f680d-df61-4cd3-9792-22da5d431fa5))
  (pad "41" thru_hole circle (at -0.1 3.16) (size 0.6 0.6) (drill 0.2) (property pad_prop_heatsink) (layers "*.Cu" "F.Mask") (tstamp 5e8289d8-6b8c-42b0-9b0c-4b9d5f574318))
  (zone (net 0) (net_name "") (layers "F.Cu" "In1.Cu" "B.Cu") (tstamp 18bbecf2-2977-41e2-b949-929efe1bdbf7) (hatch full 0.508)
    (connect_pads (clearance 0))
    (min_thickness 0.254) (filled_areas_thickness no)
    (keepout (tracks not_allowed) (vias not_allowed) (pads not_allowed) (copperpour not_allowed) (footprints not_allowed))
    (fill (thermal_gap 0.508) (thermal_bridge_width 0.508))
    (polygon
      (pts
        (xy -24 -6.75)
        (xy 24 -6.75)
        (xy 24 -27.75)
        (xy -24 -27.75)
      )
    )
  )
  (model "\${KICAD6_3DMODEL_DIR}/RF_Module.3dshapes/ESP32-S3-WROOM-1.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/JST_PH_S2B-PH-SM4-TB_1x02-1MP_P2.00mm_Horizontal.kicad_mod":`(footprint JST_PH_S2B-PH-SM4-TB_1x02-1MP_P2.00mm_Horizontal (version 20221018) (generator kicad-footprint-generator)
  (layer F.Cu)
  (descr "JST PH series connector, S2B-PH-SM4-TB (http://www.jst-mfg.com/product/pdf/eng/ePH.pdf), generated with kicad-footprint-generator")
  (tags "connector JST PH horizontal")
  (attr smd)
  (fp_text reference REF** (at 0 -5.8) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value JST_PH_S2B-PH-SM4-TB_1x02-1MP_P2.00mm_Horizontal (at 0 5.8) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -3.95 -3.2) (end -3.15 -3.2)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3.15 -3.2) (end -3.15 -1.6)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3.15 -1.6) (end 3.15 -1.6)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 3.15 -1.6) (end 3.15 -3.2)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 3.15 -3.2) (end 3.95 -3.2)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -4.06 0.94) (end -4.06 -3.31)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -4.06 -3.31) (end -3.04 -3.31)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -3.04 -3.31) (end -3.04 -1.71)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -3.04 -1.71) (end -1.76 -1.71)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -1.76 -1.71) (end -1.76 -4.6)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 4.06 0.94) (end 4.06 -3.31)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 4.06 -3.31) (end 3.04 -3.31)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 3.04 -3.31) (end 3.04 -1.71)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 3.04 -1.71) (end 1.76 -1.71)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -2.34 4.51) (end 2.34 4.51)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -3.95 4.4) (end 3.95 4.4)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3.95 -3.2) (end -3.95 4.4)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 3.95 -3.2) (end 3.95 4.4)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -4.6 -5.1) (end -4.6 5.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -4.6 5.1) (end 4.6 5.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 4.6 5.1) (end 4.6 -5.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 4.6 -5.1) (end -4.6 -5.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -1.5 -1.6) (end -1 -0.892893)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -1 -0.892893) (end -0.5 -1.6)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (pad 1 smd roundrect (at -1 -2.85) (size 1 3.5) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at 1 -2.85) (size 1 3.5) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad MP smd roundrect (at -3.35 2.9) (size 1.5 3.4) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.166667))
  (pad MP smd roundrect (at 3.35 2.9) (size 1.5 3.4) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.166667))
  (fp_text user \${REFERENCE} (at 0 1.5) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (model \${KICAD7_3DMODEL_DIR}/Connector_JST.3dshapes/JST_PH_S2B-PH-SM4-TB_1x02-1MP_P2.00mm_Horizontal.wrl
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/JST_SH_SM04B-SRSS-TB_1x04-1MP_P1.00mm_Horizontal.kicad_mod":`(footprint JST_SH_SM04B-SRSS-TB_1x04-1MP_P1.00mm_Horizontal (version 20221018) (generator kicad-footprint-generator)
  (layer F.Cu)
  (descr "JST SH series connector, SM04B-SRSS-TB (http://www.jst-mfg.com/product/pdf/eng/eSH.pdf), generated with kicad-footprint-generator")
  (tags "connector JST SH horizontal")
  (attr smd)
  (fp_text reference REF** (at 0 -3.98) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value JST_SH_SM04B-SRSS-TB_1x04-1MP_P1.00mm_Horizontal (at 0 3.98) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -3 -1.675) (end 3 -1.675)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3.11 0.715) (end -3.11 -1.785)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -3.11 -1.785) (end -2.06 -1.785)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -2.06 -1.785) (end -2.06 -2.775)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 3.11 0.715) (end 3.11 -1.785)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 3.11 -1.785) (end 2.06 -1.785)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -1.94 2.685) (end 1.94 2.685)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -3 2.575) (end 3 2.575)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3 -1.675) (end -3 2.575)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 3 -1.675) (end 3 2.575)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3.9 -3.28) (end -3.9 3.28)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -3.9 3.28) (end 3.9 3.28)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 3.9 3.28) (end 3.9 -3.28)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 3.9 -3.28) (end -3.9 -3.28)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -2 -1.675) (end -1.5 -0.967893)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -1.5 -0.967893) (end -1 -1.675)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (pad 1 smd roundrect (at -1.5 -2) (size 0.6 1.55) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at -0.5 -2) (size 0.6 1.55) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 3 smd roundrect (at 0.5 -2) (size 0.6 1.55) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 4 smd roundrect (at 1.5 -2) (size 0.6 1.55) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad MP smd roundrect (at -2.8 1.875) (size 1.2 1.8) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.208333))
  (pad MP smd roundrect (at 2.8 1.875) (size 1.2 1.8) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.208333))
  (fp_text user \${REFERENCE} (at 0 0) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (model \${KICAD7_3DMODEL_DIR}/Connector_JST.3dshapes/JST_SH_SM04B-SRSS-TB_1x04-1MP_P1.00mm_Horizontal.wrl
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/LED_0603_1608Metric.kicad_mod":`(footprint "LED_0603_1608Metric" (version 20211014) (generator pcbnew)
  (layer "F.Cu")
  (tedit 5F68FEF1)
  (descr "LED SMD 0603 (1608 Metric), square (rectangular) end terminal, IPC_7351 nominal, (Body size source: http://www.tortai-tech.com/upload/download/2011102023233369053.pdf), generated with kicad-footprint-generator")
  (tags "LED")
  (attr smd)
  (fp_text reference "REF**" (at 0 -1.43) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 292741c4-f38a-46be-96b4-e8e4adda1eb8)
  )
  (fp_text value "LED_0603_1608Metric" (at 0 1.43) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 53d18d0d-7a8b-4ada-90ab-6382184ad4c2)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
    (effects (font (size 0.4 0.4) (thickness 0.06)))
    (tstamp 1d693d84-fdc3-48eb-afa5-40e190cdca80)
  )
  (fp_line (start -1.485 0.735) (end 0.8 0.735) (layer "F.SilkS") (width 0.12) (tstamp 14a2ba1c-1389-4245-b264-01e350a58427))
  (fp_line (start -1.485 -0.735) (end -1.485 0.735) (layer "F.SilkS") (width 0.12) (tstamp a61009e0-7d1c-4008-bc11-4b210fbb5f45))
  (fp_line (start 0.8 -0.735) (end -1.485 -0.735) (layer "F.SilkS") (width 0.12) (tstamp ca086f38-23cb-437f-98b5-9eb3543ea14c))
  (fp_line (start -1.48 0.73) (end -1.48 -0.73) (layer "F.CrtYd") (width 0.05) (tstamp 2dde7546-5f04-46b7-ad48-8cf9f8394899))
  (fp_line (start -1.48 -0.73) (end 1.48 -0.73) (layer "F.CrtYd") (width 0.05) (tstamp 5f061956-b91d-45f4-b57f-38aeb40795c3))
  (fp_line (start 1.48 -0.73) (end 1.48 0.73) (layer "F.CrtYd") (width 0.05) (tstamp 7bfde076-eefc-4f5b-8e45-4f5e4bf15a48))
  (fp_line (start 1.48 0.73) (end -1.48 0.73) (layer "F.CrtYd") (width 0.05) (tstamp 86486440-4856-4c98-ad7d-3958c0cdb18d))
  (fp_line (start -0.5 -0.4) (end -0.8 -0.1) (layer "F.Fab") (width 0.1) (tstamp 087d096f-0c5a-4d2c-ad5f-1bef65ca374d))
  (fp_line (start 0.8 0.4) (end 0.8 -0.4) (layer "F.Fab") (width 0.1) (tstamp 496d1695-30f2-45b1-a793-58b2f6fdd52b))
  (fp_line (start -0.8 -0.1) (end -0.8 0.4) (layer "F.Fab") (width 0.1) (tstamp 98c2e268-ea04-482a-83b8-8f38c3203b78))
  (fp_line (start -0.8 0.4) (end 0.8 0.4) (layer "F.Fab") (width 0.1) (tstamp af641bc8-d996-4a2a-895a-06d3b5ad3322))
  (fp_line (start 0.8 -0.4) (end -0.5 -0.4) (layer "F.Fab") (width 0.1) (tstamp e85c8247-c2d8-4e42-8fe5-79ef729f3ed5))
  (pad "1" smd roundrect (at -0.7875 0) (size 0.875 0.95) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 902f25b0-cb45-4114-bb5f-def34f8704c7))
  (pad "2" smd roundrect (at 0.7875 0) (size 0.875 0.95) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp dd9eecb5-87cb-42a6-baae-af0c098b27ff))
  (model "\${KICAD6_3DMODEL_DIR}/LED_SMD.3dshapes/LED_0603_1608Metric.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/LED_WS2812B_PLCC4_5.0x5.0mm_P3.2mm.kicad_mod":`(footprint "LED_WS2812B_PLCC4_5.0x5.0mm_P3.2mm" (version 20221018) (generator pcbnew)
  (layer "F.Cu")
  (descr "5.0mm x 5.0mm Addressable RGB LED NeoPixel, https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf")
  (tags "LED RGB NeoPixel PLCC-4 5050")
  (attr smd)
  (fp_text reference "REF**" (at 0 -3.5) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 29976fa0-918e-48c1-ba81-319324267df7)
  )
  (fp_text value "LED_WS2812B_PLCC4_5.0x5.0mm_P3.2mm" (at 0 4) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 11f34c85-b80f-46bd-b71d-beeef7ef25a2)
  )
  (fp_text user "1" (at -4.15 -1.6) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp d09dbb95-d0d6-4d24-828b-5464671de2a8)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
      (effects (font (size 0.8 0.8) (thickness 0.15)))
    (tstamp c5756b5f-7ccc-4d42-872b-98775daca562)
  )
  (fp_line (start -3.65 -2.75) (end 3.65 -2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 6ed77aa4-f296-4996-819b-3cc749559f49))
  (fp_line (start -3.65 2.75) (end 3.65 2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp ca1d06bb-c27e-4859-b633-e45a2345f320))
  (fp_line (start 3.65 2.75) (end 3.65 1.6)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp e860fd23-f087-40be-9473-9d8e25d5ffe3))
  (fp_line (start -3.45 -2.75) (end -3.45 2.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp e698f4d4-65a5-4d0f-a8ed-5745b8f0d483))
  (fp_line (start -3.45 2.75) (end 3.45 2.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 2d2813ac-2cb3-426c-9318-d6eb3fef0d3b))
  (fp_line (start 3.45 -2.75) (end -3.45 -2.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 3ed360c1-b7ac-408f-ae9c-5f158b031e9b))
  (fp_line (start 3.45 2.75) (end 3.45 -2.75)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 62f632c6-6884-46e9-ac67-40d4696553e0))
  (fp_line (start -2.5 -2.5) (end -2.5 2.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp c0c389f3-e39a-48d8-966d-313f4224879e))
  (fp_line (start -2.5 2.5) (end 2.5 2.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp e4c74574-4660-4fc6-b56a-3f019923dc9c))
  (fp_line (start 2.5 -2.5) (end -2.5 -2.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp e2bf95a5-2ab1-44b7-8a52-0c672195a1d4))
  (fp_line (start 2.5 1.5) (end 1.5 2.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp bfb2b50f-e0ce-4bd4-b9e6-cca37d8e1b12))
  (fp_line (start 2.5 2.5) (end 2.5 -2.5)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 90c3ef5b-455e-4d2f-aa38-e0f89bf4bf0c))
  (fp_circle (center 0 0) (end 0 -2)
    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp 83b9b0b3-69d5-4d55-b734-61b11225d74a))
  (pad "1" smd rect (at -2.45 -1.65) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 303fa036-5e50-4d6d-bb86-5cdfd4b88a9f))
  (pad "2" smd rect (at -2.45 1.65) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 19ff1e90-56ef-461a-889c-61ffea674474))
  (pad "3" smd rect (at 2.45 1.65) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp abc776f0-6816-4443-a596-fad8645d4ac8))
  (pad "4" smd rect (at 2.45 -1.65) (size 1.5 0.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp e6e3b1bc-4064-4031-9b80-d1df61337d0a))
  (model "\${KICAD7_3DMODEL_DIR}/LED_SMD.3dshapes/LED_WS2812B_PLCC4_5.0x5.0mm_P3.2mm.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/L_Abracon_AOTA-B201610S.kicad_mod":`(footprint "L_Abracon_AOTA-B201610S"
	(version 20260206)
	(generator "kicad-footprint-generator")
	(layer "F.Cu")
	(descr "Inductor, Abracon, AOTA-B201610S, 2.0x1.6x1.0mm, (https://abracon.com/datasheets/AOTA-B201610S.pdf)")
	(tags "power shielded")
	(property "Reference" "REF**"
		(at 0 -1.75 0)
		(layer "F.SilkS")
		(effects
			(font
				(size 1 1)
				(thickness 0.15)
			)
		)
	)
	(property "Value" "L_Abracon_AOTA-B201610S"
		(at 0 1.75 0)
		(layer "F.Fab")
		(effects
			(font
				(size 1 1)
				(thickness 0.15)
			)
		)
	)
	(property "KiLib_Generator" "inductor/SMD"
		(at 0 0 0)
		(layer "F.SilkS")
		(hide yes)
		(effects
			(font
				(size 1 1)
				(thickness 0.15)
			)
		)
	)
	(attr smd)
	(duplicate_pad_numbers_are_jumpers no)
	(fp_line
		(start -1.11 -1.06)
		(end 1.11 -1.06)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start 1.11 1.06)
		(end -1.11 1.06)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_rect
		(start -1.4 -1.05)
		(end 1.4 1.05)
		(stroke
			(width 0.05)
			(type solid)
		)
		(fill no)
		(layer "F.CrtYd")
	)
	(fp_rect
		(start -1 -0.8)
		(end 1 0.8)
		(stroke
			(width 0.1)
			(type solid)
		)
		(fill no)
		(layer "F.Fab")
	)
	(fp_text user "\${REFERENCE}"
		(at 0 0 0)
		(layer "F.Fab")
		(effects
			(font
				(size 0.5 0.5)
				(thickness 0.08)
			)
		)
	)
	(pad "1" smd roundrect
		(at -0.75 0)
		(size 0.8 1.6)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "2" smd roundrect
		(at 0.75 0)
		(size 0.8 1.6)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(embedded_fonts no)
	(model "\${KICAD10_3DMODEL_DIR}/Inductor_SMD.3dshapes/L_Abracon_AOTA-B201610S.step"
		(offset
			(xyz 0 0 0)
		)
		(scale
			(xyz 1 1 1)
		)
		(rotate
			(xyz 0 0 0)
		)
	)
)
`,"../footprints/QFN-56-1EP_7x7mm_P0.4mm_EP3.2x3.2mm_ThermalVias.kicad_mod":`(footprint QFN-56-1EP_7x7mm_P0.4mm_EP3.2x3.2mm_ThermalVias (version 20221018) (generator kicad-footprint-generator)
  (layer F.Cu)
  (descr "QFN, 56 Pin (https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf#page=634), generated with kicad-footprint-generator ipc_noLead_generator.py")
  (tags "QFN NoLead")
  (attr smd)
  (fp_text reference REF** (at 0 -4.83) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value QFN-56-1EP_7x7mm_P0.4mm_EP3.2x3.2mm_ThermalVias (at 0 4.83) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -2.96 -3.61) (end -3.31 -3.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -3.61 -2.96) (end -3.61 -3.37)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 2.96 -3.61) (end 3.61 -3.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 3.61 -3.61) (end 3.61 -2.96)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -2.96 3.61) (end -3.61 3.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -3.61 3.61) (end -3.61 2.96)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 2.96 3.61) (end 3.61 3.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 3.61 3.61) (end 3.61 2.96)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -2.5 -3.5) (end 3.5 -3.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 3.5 -3.5) (end 3.5 3.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 3.5 3.5) (end -3.5 3.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3.5 3.5) (end -3.5 -2.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -3.5 -2.5) (end -2.5 -3.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -4.13 -4.13) (end -4.13 4.13)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -4.13 4.13) (end 4.13 4.13)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 4.13 4.13) (end 4.13 -4.13)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 4.13 -4.13) (end -4.13 -4.13)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (pad 1 smd roundrect (at -3.4375 -2.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at -3.4375 -2.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 3 smd roundrect (at -3.4375 -1.8) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 4 smd roundrect (at -3.4375 -1.4) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 5 smd roundrect (at -3.4375 -1) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 6 smd roundrect (at -3.4375 -0.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 7 smd roundrect (at -3.4375 -0.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 8 smd roundrect (at -3.4375 0.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 9 smd roundrect (at -3.4375 0.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 10 smd roundrect (at -3.4375 1) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 11 smd roundrect (at -3.4375 1.4) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 12 smd roundrect (at -3.4375 1.8) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 13 smd roundrect (at -3.4375 2.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 14 smd roundrect (at -3.4375 2.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 15 smd roundrect (at -2.6 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 16 smd roundrect (at -2.2 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 17 smd roundrect (at -1.8 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 18 smd roundrect (at -1.4 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 19 smd roundrect (at -1 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 20 smd roundrect (at -0.6 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 21 smd roundrect (at -0.2 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 22 smd roundrect (at 0.2 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 23 smd roundrect (at 0.6 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 24 smd roundrect (at 1 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 25 smd roundrect (at 1.4 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 26 smd roundrect (at 1.8 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 27 smd roundrect (at 2.2 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 28 smd roundrect (at 2.6 3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 29 smd roundrect (at 3.4375 2.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 30 smd roundrect (at 3.4375 2.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 31 smd roundrect (at 3.4375 1.8) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 32 smd roundrect (at 3.4375 1.4) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 33 smd roundrect (at 3.4375 1) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 34 smd roundrect (at 3.4375 0.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 35 smd roundrect (at 3.4375 0.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 36 smd roundrect (at 3.4375 -0.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 37 smd roundrect (at 3.4375 -0.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 38 smd roundrect (at 3.4375 -1) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 39 smd roundrect (at 3.4375 -1.4) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 40 smd roundrect (at 3.4375 -1.8) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 41 smd roundrect (at 3.4375 -2.2) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 42 smd roundrect (at 3.4375 -2.6) (size 0.875 0.2) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 43 smd roundrect (at 2.6 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 44 smd roundrect (at 2.2 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 45 smd roundrect (at 1.8 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 46 smd roundrect (at 1.4 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 47 smd roundrect (at 1 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 48 smd roundrect (at 0.6 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 49 smd roundrect (at 0.2 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 50 smd roundrect (at -0.2 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 51 smd roundrect (at -0.6 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 52 smd roundrect (at -1 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 53 smd roundrect (at -1.4 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 54 smd roundrect (at -1.8 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 55 smd roundrect (at -2.2 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 56 smd roundrect (at -2.6 -3.4375) (size 0.2 0.875) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 57 smd rect (at 0 0) (size 3.2 3.2) (property pad_prop_heatsink) (layers F.Cu F.Mask)
    (zone_connect 2))
  (pad 57 thru_hole circle (at -1.35 -1.35) (size 0.5 0.5) (drill 0.2) (property pad_prop_heatsink) (layers *.Cu))
  (pad 57 thru_hole circle (at 1.35 -1.35) (size 0.5 0.5) (drill 0.2) (property pad_prop_heatsink) (layers *.Cu))
  (pad 57 thru_hole circle (at -1.35 1.35) (size 0.5 0.5) (drill 0.2) (property pad_prop_heatsink) (layers *.Cu))
  (pad 57 thru_hole circle (at 1.35 1.35) (size 0.5 0.5) (drill 0.2) (property pad_prop_heatsink) (layers *.Cu))
  (pad 57 smd rect (at 0 0) (size 3.2 3.2) (property pad_prop_heatsink) (layers B.Cu)
    (zone_connect 2))
  (pad "" smd custom (at -0.675 -0.675) (size 1.117593 1.117593) (layers F.Paste)
    (options (clearance outline) (anchor circle))
    (primitives
      (gr_poly (pts
         (xy -0.497915 -0.397045) (xy -0.397045 -0.497915) (xy 0.497915 -0.497915) (xy 0.497915 0.497915)
         (xy -0.497915 0.497915)) (width 0.243524))
    ))
  (pad "" smd custom (at -0.675 0.675) (size 1.117593 1.117593) (layers F.Paste)
    (options (clearance outline) (anchor circle))
    (primitives
      (gr_poly (pts
         (xy -0.497915 -0.497915) (xy 0.497915 -0.497915) (xy 0.497915 0.497915) (xy -0.397045 0.497915)
         (xy -0.497915 0.397045)) (width 0.243524))
    ))
  (pad "" smd custom (at 0.675 -0.675) (size 1.117593 1.117593) (layers F.Paste)
    (options (clearance outline) (anchor circle))
    (primitives
      (gr_poly (pts
         (xy -0.497915 -0.497915) (xy 0.397045 -0.497915) (xy 0.497915 -0.397045) (xy 0.497915 0.497915)
         (xy -0.497915 0.497915)) (width 0.243524))
    ))
  (pad "" smd custom (at 0.675 0.675) (size 1.117593 1.117593) (layers F.Paste)
    (options (clearance outline) (anchor circle))
    (primitives
      (gr_poly (pts
         (xy -0.497915 -0.497915) (xy 0.497915 -0.497915) (xy 0.497915 0.397045) (xy 0.397045 0.497915)
         (xy -0.497915 0.497915)) (width 0.243524))
    ))
  (fp_poly (pts (xy -3.61 -3.61) (xy -3.85 -3.94) (xy -3.37 -3.94) (xy -3.61 -3.61))
    (stroke (width 0.12) (type solid)) (fill solid) (layer F.SilkS))
  (fp_text user \${REFERENCE} (at 0 0) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (model \${KICAD7_3DMODEL_DIR}/Package_DFN_QFN.3dshapes/QFN-56-1EP_7x7mm_P0.4mm_EP3.2x3.2mm.wrl
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/QFN-60-1EP_7x7mm_P0.4mm_EP3.4x3.4mm_ThermalVias.kicad_mod":`(footprint "QFN-60-1EP_7x7mm_P0.4mm_EP3.4x3.4mm_ThermalVias"
	(version 20260206)
	(generator "kicad-footprint-generator")
	(layer "F.Cu")
	(descr "QFN, 60 Pin (https://datasheets.raspberrypi.com/rp2350/rp2350-datasheet.pdf)")
	(tags "QFN NoLead")
	(property "Reference" "REF**"
		(at 0 -4.8 0)
		(layer "F.SilkS")
		(effects
			(font
				(size 1 1)
				(thickness 0.15)
			)
		)
	)
	(property "Value" "QFN-60-1EP_7x7mm_P0.4mm_EP3.4x3.4mm_ThermalVias"
		(at 0 4.8 0)
		(layer "F.Fab")
		(effects
			(font
				(size 1 1)
				(thickness 0.15)
			)
		)
	)
	(property "KiLib_Generator" "package/no_lead"
		(at 0 0 0)
		(layer "F.SilkS")
		(hide yes)
		(effects
			(font
				(size 1 1)
				(thickness 0.15)
			)
		)
	)
	(attr smd)
	(duplicate_pad_numbers_are_jumpers no)
	(fp_line
		(start -3.61 -3.16)
		(end -3.61 -3.37)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start -3.61 3.61)
		(end -3.61 3.16)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start -3.313241 -3.61)
		(end -3.16 -3.61)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start -3.16 3.61)
		(end -3.61 3.61)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start 3.16 -3.61)
		(end 3.61 -3.61)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start 3.61 -3.61)
		(end 3.61 -3.16)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start 3.61 3.16)
		(end 3.61 3.61)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_line
		(start 3.61 3.61)
		(end 3.16 3.61)
		(stroke
			(width 0.12)
			(type solid)
		)
		(layer "F.SilkS")
	)
	(fp_poly
		(pts
			(xy -3.61 -3.61)
			(xy -3.85 -3.94)
			(xy -3.37 -3.94)
		)
		(stroke
			(width 0.12)
			(type solid)
		)
		(fill yes)
		(layer "F.SilkS")
	)
	(fp_line
		(start -4.1 -3.15)
		(end -3.75 -3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -4.1 3.15)
		(end -4.1 -3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.75 -3.75)
		(end -3.15 -3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.75 -3.15)
		(end -3.75 -3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.75 3.15)
		(end -4.1 3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.75 3.75)
		(end -3.75 3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.15 -4.1)
		(end 3.15 -4.1)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.15 -3.75)
		(end -3.15 -4.1)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.15 3.75)
		(end -3.75 3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start -3.15 4.1)
		(end -3.15 3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.15 -4.1)
		(end 3.15 -3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.15 -3.75)
		(end 3.75 -3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.15 3.75)
		(end 3.15 4.1)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.15 4.1)
		(end -3.15 4.1)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.75 -3.75)
		(end 3.75 -3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.75 -3.15)
		(end 4.1 -3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.75 3.15)
		(end 3.75 3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 3.75 3.75)
		(end 3.15 3.75)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 4.1 -3.15)
		(end 4.1 3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_line
		(start 4.1 3.15)
		(end 3.75 3.15)
		(stroke
			(width 0.05)
			(type solid)
		)
		(layer "F.CrtYd")
	)
	(fp_poly
		(pts
			(xy -2.5 -3.5)
			(xy 3.5 -3.5)
			(xy 3.5 3.5)
			(xy -3.5 3.5)
			(xy -3.5 -2.5)
		)
		(stroke
			(width 0.1)
			(type solid)
		)
		(fill no)
		(layer "F.Fab")
	)
	(fp_text user "\${REFERENCE}"
		(at 0 0 0)
		(layer "F.Fab")
		(effects
			(font
				(size 1 1)
				(thickness 0.15)
			)
		)
	)
	(pad "" smd roundrect
		(at -0.85 -0.85)
		(size 1.32 1.32)
		(layers "F.Paste")
		(roundrect_rratio 0.189394)
	)
	(pad "" smd roundrect
		(at -0.85 0.85)
		(size 1.32 1.32)
		(layers "F.Paste")
		(roundrect_rratio 0.189394)
	)
	(pad "" smd roundrect
		(at 0.85 -0.85)
		(size 1.32 1.32)
		(layers "F.Paste")
		(roundrect_rratio 0.189394)
	)
	(pad "" smd roundrect
		(at 0.85 0.85)
		(size 1.32 1.32)
		(layers "F.Paste")
		(roundrect_rratio 0.189394)
	)
	(pad "1" smd roundrect
		(at -3.45 -2.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "2" smd roundrect
		(at -3.45 -2.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "3" smd roundrect
		(at -3.45 -2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "4" smd roundrect
		(at -3.45 -1.6)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "5" smd roundrect
		(at -3.45 -1.2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "6" smd roundrect
		(at -3.45 -0.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "7" smd roundrect
		(at -3.45 -0.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "8" smd roundrect
		(at -3.45 0)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "9" smd roundrect
		(at -3.45 0.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "10" smd roundrect
		(at -3.45 0.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "11" smd roundrect
		(at -3.45 1.2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "12" smd roundrect
		(at -3.45 1.6)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "13" smd roundrect
		(at -3.45 2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "14" smd roundrect
		(at -3.45 2.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "15" smd roundrect
		(at -3.45 2.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "16" smd roundrect
		(at -2.8 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "17" smd roundrect
		(at -2.4 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "18" smd roundrect
		(at -2 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "19" smd roundrect
		(at -1.6 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "20" smd roundrect
		(at -1.2 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "21" smd roundrect
		(at -0.8 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "22" smd roundrect
		(at -0.4 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "23" smd roundrect
		(at 0 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "24" smd roundrect
		(at 0.4 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "25" smd roundrect
		(at 0.8 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "26" smd roundrect
		(at 1.2 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "27" smd roundrect
		(at 1.6 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "28" smd roundrect
		(at 2 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "29" smd roundrect
		(at 2.4 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "30" smd roundrect
		(at 2.8 3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "31" smd roundrect
		(at 3.45 2.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "32" smd roundrect
		(at 3.45 2.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "33" smd roundrect
		(at 3.45 2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "34" smd roundrect
		(at 3.45 1.6)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "35" smd roundrect
		(at 3.45 1.2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "36" smd roundrect
		(at 3.45 0.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "37" smd roundrect
		(at 3.45 0.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "38" smd roundrect
		(at 3.45 0)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "39" smd roundrect
		(at 3.45 -0.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "40" smd roundrect
		(at 3.45 -0.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "41" smd roundrect
		(at 3.45 -1.2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "42" smd roundrect
		(at 3.45 -1.6)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "43" smd roundrect
		(at 3.45 -2)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "44" smd roundrect
		(at 3.45 -2.4)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "45" smd roundrect
		(at 3.45 -2.8)
		(size 0.8 0.2)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "46" smd roundrect
		(at 2.8 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "47" smd roundrect
		(at 2.4 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "48" smd roundrect
		(at 2 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "49" smd roundrect
		(at 1.6 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "50" smd roundrect
		(at 1.2 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "51" smd roundrect
		(at 0.8 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "52" smd roundrect
		(at 0.4 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "53" smd roundrect
		(at 0 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "54" smd roundrect
		(at -0.4 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "55" smd roundrect
		(at -0.8 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "56" smd roundrect
		(at -1.2 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "57" smd roundrect
		(at -1.6 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "58" smd roundrect
		(at -2 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "59" smd roundrect
		(at -2.4 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "60" smd roundrect
		(at -2.8 -3.45)
		(size 0.2 0.8)
		(layers "F.Cu" "F.Mask" "F.Paste")
		(roundrect_rratio 0.25)
	)
	(pad "61" thru_hole circle
		(at -1.45 -1.45)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" thru_hole circle
		(at -1.45 0)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" thru_hole circle
		(at -1.45 1.45)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" thru_hole circle
		(at 0 -1.45)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" thru_hole circle
		(at 0 0)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" smd rect
		(at 0 0)
		(size 3.4 3.4)
		(property pad_prop_heatsink)
		(layers "F.Cu" "F.Mask")
		(zone_connect 2)
	)
	(pad "61" smd rect
		(at 0 0)
		(size 3.4 3.4)
		(property pad_prop_heatsink)
		(layers "B.Cu")
		(zone_connect 2)
	)
	(pad "61" thru_hole circle
		(at 0 1.45)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" thru_hole circle
		(at 1.45 -1.45)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" thru_hole circle
		(at 1.45 0)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(pad "61" thru_hole circle
		(at 1.45 1.45)
		(size 0.5 0.5)
		(drill 0.2)
		(property pad_prop_heatsink)
		(layers "*.Cu")
		(remove_unused_layers no)
	)
	(embedded_fonts no)
	(model "\${KICAD10_3DMODEL_DIR}/Package_DFN_QFN.3dshapes/QFN-60-1EP_7x7mm_P0.4mm_EP3.4x3.4mm.step"
		(offset
			(xyz 0 0 0)
		)
		(scale
			(xyz 1 1 1)
		)
		(rotate
			(xyz 0 0 0)
		)
	)
)
`,"../footprints/R_0603_1608Metric.kicad_mod":`(footprint "R_0603_1608Metric" (version 20211014) (generator pcbnew)
  (layer "F.Cu")
  (tedit 5F68FEEE)
  (descr "Resistor SMD 0603 (1608 Metric), square (rectangular) end terminal, IPC_7351 nominal, (Body size source: IPC-SM-782 page 72, https://www.pcb-3d.com/wordpress/wp-content/uploads/ipc-sm-782a_amendment_1_and_2.pdf), generated with kicad-footprint-generator")
  (tags "resistor")
  (attr smd)
  (fp_text reference "REF**" (at 0 -1.43) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 6df974b4-b819-4abf-a570-cfac24b90f22)
  )
  (fp_text value "R_0603_1608Metric" (at 0 1.43) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 43a2d3f9-8880-4891-bb65-e1f1adf1c2a5)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
    (effects (font (size 0.4 0.4) (thickness 0.06)))
    (tstamp 2dfd6efa-e1ab-4e55-ab2b-7f9e70f33afa)
  )
  (fp_line (start -0.237258 0.5225) (end 0.237258 0.5225) (layer "F.SilkS") (width 0.12) (tstamp 2bf1d867-cdfa-44dc-9124-ce584dcd094b))
  (fp_line (start -0.237258 -0.5225) (end 0.237258 -0.5225) (layer "F.SilkS") (width 0.12) (tstamp 8ec8ba9e-3d89-4f37-94bb-eddf5e4d7489))
  (fp_line (start -1.48 -0.73) (end 1.48 -0.73) (layer "F.CrtYd") (width 0.05) (tstamp 24e272be-4051-4b9b-9127-1c7f22532469))
  (fp_line (start 1.48 -0.73) (end 1.48 0.73) (layer "F.CrtYd") (width 0.05) (tstamp 2bbe1e5e-3213-443e-930c-a0ae97a345e1))
  (fp_line (start -1.48 0.73) (end -1.48 -0.73) (layer "F.CrtYd") (width 0.05) (tstamp 39fddbf8-ad85-4516-95fc-b7f57b1b5476))
  (fp_line (start 1.48 0.73) (end -1.48 0.73) (layer "F.CrtYd") (width 0.05) (tstamp dc275714-5365-4c02-a2fb-5cbd77201d52))
  (fp_line (start 0.8 -0.4125) (end 0.8 0.4125) (layer "F.Fab") (width 0.1) (tstamp 0746adbb-419c-491f-ae91-c14351e88a28))
  (fp_line (start -0.8 -0.4125) (end 0.8 -0.4125) (layer "F.Fab") (width 0.1) (tstamp 30e382fb-e120-4499-bc15-156f98cd93e8))
  (fp_line (start 0.8 0.4125) (end -0.8 0.4125) (layer "F.Fab") (width 0.1) (tstamp 9ddd7cd8-091d-447c-bc2a-eed5612caf40))
  (fp_line (start -0.8 0.4125) (end -0.8 -0.4125) (layer "F.Fab") (width 0.1) (tstamp d04dd1a4-2178-41f5-9bb7-ad470915f47a))
  (pad "1" smd roundrect (at -0.825 0) (size 0.8 0.95) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 958f80d5-b7aa-4100-9f8f-c88ef419994d))
  (pad "2" smd roundrect (at 0.825 0) (size 0.8 0.95) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp dbf61a86-b574-45d2-ba89-95e1ee8fabb2))
  (model "\${KICAD6_3DMODEL_DIR}/Resistor_SMD.3dshapes/R_0603_1608Metric.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/SOIC-8_5.23x5.23mm_P1.27mm.kicad_mod":`(footprint SOIC-8_5.23x5.23mm_P1.27mm (version 20221018) (generator kicad-footprint-generator)
  (layer F.Cu)
  (descr "SOIC, 8 Pin (http://www.winbond.com/resource-files/w25q32jv%20revg%2003272018%20plus.pdf#page=68), generated with kicad-footprint-generator ipc_gullwing_generator.py")
  (tags "SOIC SO")
  (attr smd)
  (fp_text reference REF** (at 0 -3.56) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value SOIC-8_5.23x5.23mm_P1.27mm (at 0 3.56) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -4.65 -2.86) (end -4.65 2.86)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -4.65 2.86) (end 4.65 2.86)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 4.65 2.86) (end 4.65 -2.86)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 4.65 -2.86) (end -4.65 -2.86)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 0 2.725) (end 2.725 2.725)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 2.725 2.725) (end 2.725 2.465)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 2.725) (end -2.725 2.725)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -2.725 2.725) (end -2.725 2.465)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 -2.725) (end 2.725 -2.725)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 2.725 -2.725) (end 2.725 -2.465)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 -2.725) (end -2.725 -2.725)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -2.725 -2.725) (end -2.725 -2.465)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -1.615 -2.615) (end 2.615 -2.615)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 2.615 -2.615) (end 2.615 2.615)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 2.615 2.615) (end -2.615 2.615)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -2.615 2.615) (end -2.615 -1.615)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -2.615 -1.615) (end -1.615 -2.615)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (pad 1 smd roundrect (at -3.6 -1.905) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at -3.6 -0.635) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 3 smd roundrect (at -3.6 0.635) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 4 smd roundrect (at -3.6 1.905) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 5 smd roundrect (at 3.6 1.905) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 6 smd roundrect (at 3.6 0.635) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 7 smd roundrect (at 3.6 -0.635) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 8 smd roundrect (at 3.6 -1.905) (size 1.6 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (fp_poly (pts (xy -3.5075 -2.465) (xy -3.7475 -2.795) (xy -3.2675 -2.795) (xy -3.5075 -2.465))
    (stroke (width 0.12) (type solid)) (fill solid) (layer F.SilkS))
  (fp_text user \${REFERENCE} (at 0 0) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (model \${KICAD7_3DMODEL_DIR}/Package_SO.3dshapes/SOIC-8_5.23x5.23mm_P1.27mm.wrl
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/SOT-223-3_TabPin2.kicad_mod":`(footprint "SOT-223-3_TabPin2" (version 20221018) (generator pcbnew)
  (layer "F.Cu")
  (descr "module CMS SOT223 4 pins")
  (tags "CMS SOT")
  (attr smd)
  (fp_text reference "REF**" (at 0 -4.5) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 095b50a5-76ce-476b-aa10-37a37fa441f1)
  )
  (fp_text value "SOT-223-3_TabPin2" (at 0 4.5) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp a763838d-1dc3-4eda-bbc0-fbcf1edf1449)
  )
  (fp_text user "\${REFERENCE}" (at 0 0 90) (layer "F.Fab")
      (effects (font (size 0.8 0.8) (thickness 0.12)))
    (tstamp aff1cd04-29c5-47f0-8349-1badf43ec67b)
  )
  (fp_line (start -1.85 -3.41) (end 1.91 -3.41)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp e98ec803-a6f4-4196-9fa0-d9f7619efa9d))
  (fp_line (start -1.85 3.41) (end 1.91 3.41)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 6e43f798-7915-403c-b947-4851bde35045))
  (fp_line (start 1.91 -3.41) (end 1.91 -2.15)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp ddfc40c4-e33c-493e-b735-24282440d539))
  (fp_line (start 1.91 3.41) (end 1.91 2.15)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 79366377-6a9f-460a-b0d1-788467590954))
  (fp_poly
    (pts
      (xy -3.13 -3.31)
      (xy -3.37 -3.64)
      (xy -2.89 -3.64)
      (xy -3.13 -3.31)
    )

    (stroke (width 0.12) (type solid)) (fill solid) (layer "F.SilkS") (tstamp 27420593-f422-495a-9e17-88a99bcd8a3d))
  (fp_line (start -4.4 -3.6) (end -4.4 3.6)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 2d708b29-208a-4760-a2c5-6626e4d03d29))
  (fp_line (start -4.4 3.6) (end 4.4 3.6)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp ffe8efb3-9432-4dfe-8e3a-faf2eb064270))
  (fp_line (start 4.4 -3.6) (end -4.4 -3.6)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp d963e7fb-b321-4298-bcd6-9650f5938938))
  (fp_line (start 4.4 3.6) (end 4.4 -3.6)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 18839f08-10e9-4a73-9312-8be172f09091))
  (fp_line (start -1.85 -2.35) (end -1.85 3.35)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 659fc817-2286-4dd8-ba60-8e62262ce6cc))
  (fp_line (start -1.85 -2.35) (end -0.85 -3.35)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp f393364a-2641-4746-ba4c-6509ea1de503))
  (fp_line (start -1.85 3.35) (end 1.85 3.35)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 27db54e0-f4a8-4972-bcbc-256787416dcd))
  (fp_line (start -0.85 -3.35) (end 1.85 -3.35)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp be579ebe-38db-4860-98f0-9f530f704760))
  (fp_line (start 1.85 -3.35) (end 1.85 3.35)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 9d748ff0-f43a-42f3-a9ff-3a463972b1ca))
  (pad "1" smd roundrect (at -3.15 -2.3) (size 2 1.5) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 6c38c733-73aa-46ef-9aa8-0adc47a79448))
  (pad "2" smd roundrect (at -3.15 0) (size 2 1.5) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 553b4aa3-b4fc-45ee-9bbe-5eb8183ee7d8))
  (pad "2" smd roundrect (at 3.15 0) (size 2 3.8) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 118e82e2-9099-4e46-a269-1e2cb8448d5e))
  (pad "3" smd roundrect (at -3.15 2.3) (size 2 1.5) (layers "F.Cu" "F.Paste" "F.Mask") (roundrect_rratio 0.25) (tstamp 5046df04-2b74-45a5-867e-e33a5e51e59c))
  (model "\${KICAD6_3DMODEL_DIR}/Package_TO_SOT_SMD.3dshapes/SOT-223.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/SOT-23-5.kicad_mod":`(footprint SOT-23-5 (version 20221018) (generator kicad-footprint-generator)
  (layer F.Cu)
  (descr "SOT, 5 Pin (https://www.jedec.org/sites/default/files/docs/Mo-178c.PDF variant AA), generated with kicad-footprint-generator ipc_gullwing_generator.py")
  (tags "SOT TO_SOT_SMD")
  (attr smd)
  (fp_text reference REF** (at 0 -2.4) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value SOT-23-5 (at 0 2.4) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -2.05 -1.7) (end -2.05 1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -2.05 1.7) (end 2.05 1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 2.05 1.7) (end 2.05 -1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 2.05 -1.7) (end -2.05 -1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 0 1.56) (end 0.8 1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 1.56) (end -0.8 1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 -1.56) (end 0.8 -1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 -1.56) (end -0.8 -1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -0.4 -1.45) (end 0.8 -1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 0.8 -1.45) (end 0.8 1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 0.8 1.45) (end -0.8 1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -0.8 1.45) (end -0.8 -1.05)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -0.8 -1.05) (end -0.4 -1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (pad 1 smd roundrect (at -1.1375 -0.95) (size 1.325 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at -1.1375 0) (size 1.325 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 3 smd roundrect (at -1.1375 0.95) (size 1.325 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 4 smd roundrect (at 1.1375 0.95) (size 1.325 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 5 smd roundrect (at 1.1375 -0.95) (size 1.325 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (fp_poly (pts (xy -1.3 -1.51) (xy -1.54 -1.84) (xy -1.06 -1.84) (xy -1.3 -1.51))
    (stroke (width 0.12) (type solid)) (fill solid) (layer F.SilkS))
  (fp_text user \${REFERENCE} (at 0 0) (layer F.Fab)
    (effects (font (size 0.4 0.4) (thickness 0.06)))
  )
  (model \${KICAD7_3DMODEL_DIR}/Package_TO_SOT_SMD.3dshapes/SOT-23-5.wrl
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/SOT-23.kicad_mod":`(footprint SOT-23 (version 20221018) (generator kicad-footprint-generator)
  (layer F.Cu)
  (descr "SOT, 3 Pin (https://www.jedec.org/system/files/docs/to-236h.pdf variant AB), generated with kicad-footprint-generator ipc_gullwing_generator.py")
  (tags "SOT TO_SOT_SMD")
  (attr smd)
  (fp_text reference REF** (at 0 -2.4) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value SOT-23 (at 0 2.4) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -1.92 -1.7) (end -1.92 1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -1.92 1.7) (end 1.92 1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 1.92 1.7) (end 1.92 -1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 1.92 -1.7) (end -1.92 -1.7)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 0 1.56) (end 0.65 1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 1.56) (end -0.65 1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 -1.56) (end 0.65 -1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 0 -1.56) (end -0.65 -1.56)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -0.325 -1.45) (end 0.65 -1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 0.65 -1.45) (end 0.65 1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 0.65 1.45) (end -0.65 1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -0.65 1.45) (end -0.65 -1.125)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -0.65 -1.125) (end -0.325 -1.45)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (pad 1 smd roundrect (at -0.9375 -0.95) (size 1.475 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at -0.9375 0.95) (size 1.475 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 3 smd roundrect (at 0.9375 0) (size 1.475 0.6) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (fp_poly (pts (xy -1.1625 -1.51) (xy -1.4025 -1.84) (xy -0.9225 -1.84) (xy -1.1625 -1.51))
    (stroke (width 0.12) (type solid)) (fill solid) (layer F.SilkS))
  (fp_text user \${REFERENCE} (at 0 0) (layer F.Fab)
    (effects (font (size 0.32 0.32) (thickness 0.05)))
  )
  (model \${KICAD7_3DMODEL_DIR}/Package_TO_SOT_SMD.3dshapes/SOT-23.wrl
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/SW_Push_1P1T_XKB_TS-1187A.kicad_mod":`(footprint "SW_Push_1P1T_XKB_TS-1187A" (version 20221018) (generator pcbnew)
  (layer "F.Cu")
  (descr "SMD Tactile Switch, http://www.helloxkb.com/public/images/pdf/TS-1187A-X-X-X.pdf")
  (tags "SPST Tactile Switch")
  (attr smd)
  (fp_text reference "REF**" (at 0 -3.75) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 0fc88032-8838-49cb-b728-e0b2251840d2)
  )
  (fp_text value "SW_Push_1P1T_XKB_TS-1187A" (at 0 3.75) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 098ec8e4-6659-4ce6-b4c3-ae561d210993)
  )
  (fp_text user "\${REFERENCE}" (at 0 -3.75) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp c6cead17-e57a-4afe-84eb-9de8c8bcf151)
  )
  (fp_line (start -2.75 -1) (end -2.75 1)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 941ff02d-374c-492c-b70e-ea94e5596660))
  (fp_line (start -1.75 -2.3) (end -1.3 -2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp b64561e2-5283-4320-ad2f-22d8d155cd2d))
  (fp_line (start -1.75 2.3) (end -1.3 2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp e1617325-1227-4e2f-8e74-ec6ac3cc3802))
  (fp_line (start -1.3 -2.75) (end 1.3 -2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp e285da31-e958-4dfe-99c0-3b1a54db8474))
  (fp_line (start -1.3 2.75) (end 1.3 2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 1cc622c8-5edd-424b-a80a-cbd632bf99a9))
  (fp_line (start 1.75 -2.3) (end 1.3 -2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp ebcc5964-41c5-4aa8-954a-f8c7f6a325b4))
  (fp_line (start 1.75 2.3) (end 1.3 2.75)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 5b6164bf-5fe5-4953-b766-377eb7c94d4b))
  (fp_line (start 2.75 -1) (end 2.75 1)
    (stroke (width 0.12) (type solid)) (layer "F.SilkS") (tstamp 6060628a-c37c-4953-90a4-b75480eeecd2))
  (fp_line (start -3.75 -2.8) (end 3.75 -2.8)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 5879d20c-e1c3-4e09-bb27-0e2a8f680e9b))
  (fp_line (start -3.75 2.8) (end -3.75 -2.8)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 4b8bfbf1-bd2d-4d6f-9a69-04f9237976e3))
  (fp_line (start 3.75 -2.8) (end 3.75 2.8)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 26ab84ce-b512-4422-bcb0-4bf52b589e44))
  (fp_line (start 3.75 2.8) (end -3.75 2.8)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 48619444-ce04-48e0-b9e7-e534975f9cfb))
  (fp_line (start -2.9 -2.1) (end -2.9 -1.6)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 625218e5-06ef-4466-bca2-cac51162509c))
  (fp_line (start -2.9 2.1) (end -2.9 1.6)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 9dc7a01d-61ae-42fc-ab00-89bd3789f964))
  (fp_line (start -2.4 -1.4) (end -1.4 -2.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 77ec156c-6de3-4fc4-9def-5a14a4fa8d68))
  (fp_line (start -2.4 -1.25) (end -2.4 -1.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 91424ca6-8205-41b8-b676-6e724d4e65d5))
  (fp_line (start -2.4 1.4) (end -2.4 1.25)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 4ee473f8-5454-4ad8-991f-31bb98bec5a6))
  (fp_line (start -1.4 -2.4) (end -1.25 -2.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp ed1fe0fc-33d4-4b9c-8db4-6175f44d6fa1))
  (fp_line (start -1.4 2.4) (end -2.4 1.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp c6d08a68-7636-4937-b29a-c6dd53b9cb3b))
  (fp_line (start -1.25 2.4) (end -1.4 2.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp a86850e5-36f8-4994-bb7d-196a374053f0))
  (fp_line (start 1.25 -2.4) (end 1.4 -2.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp a770d2ed-55a4-423f-ad33-b6346a1f5697))
  (fp_line (start 1.4 -2.4) (end 2.4 -1.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 1687e6f5-029a-4ee9-9bfd-8418c6227eea))
  (fp_line (start 1.4 2.4) (end 1.25 2.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 9415a416-5986-4ca8-9cb1-381949a9b4b5))
  (fp_line (start 2.4 -1.4) (end 2.4 -1.25)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp d0193ff8-b2ae-460a-8144-b2e20d1e15a0))
  (fp_line (start 2.4 1.25) (end 2.4 1.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp d7bd29d5-74b7-4f1a-8161-738eb71ebc5c))
  (fp_line (start 2.4 1.4) (end 1.4 2.4)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp 7e4b2dc0-0824-458c-9a0c-bcbce8e92283))
  (fp_line (start 2.9 -2.1) (end 2.9 -1.6)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp ceb72299-f2e9-4faf-ae6b-4807b91f49e9))
  (fp_line (start 2.9 2.1) (end 2.9 1.6)
    (stroke (width 0.1) (type solid)) (layer "F.Fab") (tstamp a1b7a36f-f2f7-4ea1-aebf-892fa3c880e3))
  (fp_circle (center 0 0) (end 1 0)
    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp d09fe098-c854-4f1a-b216-9e4782c5f368))
  (fp_poly
    (pts
      (xy -1.7 -2.1)
      (xy -2.2 -1.6)
      (xy -3.25 -1.6)
      (xy -3.25 -2.1)
    )

    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp 6f05189b-050e-4df1-8cce-c345e106f690))
  (fp_poly
    (pts
      (xy -1.7 2.1)
      (xy -2.2 1.6)
      (xy -3.25 1.6)
      (xy -3.25 2.1)
    )

    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp 8ea09fd2-29cd-4b39-95d0-f6b8cccaf50e))
  (fp_poly
    (pts
      (xy 1.7 -2.1)
      (xy 2.2 -1.6)
      (xy 3.25 -1.6)
      (xy 3.25 -2.1)
    )

    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp f0572845-8e71-4b9a-a23c-9946e1f5ae0f))
  (fp_poly
    (pts
      (xy 1.7 2.1)
      (xy 2.2 1.6)
      (xy 3.25 1.6)
      (xy 3.25 2.1)
    )

    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp ed4771a9-6196-4694-ad9c-6d04b1154a7b))
  (fp_poly
    (pts
      (xy 0.85 -1.85)
      (xy 1.85 -0.85)
      (xy 1.85 0.85)
      (xy 0.85 1.85)
      (xy -0.85 1.85)
      (xy -1.85 0.85)
      (xy -1.85 -0.85)
      (xy -0.85 -1.85)
    )

    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp 46819414-db13-4f18-a0be-9ad4fd5f1f26))
  (fp_poly
    (pts
      (xy -1.25 -2.55)
      (xy 1.25 -2.55)
      (xy 1.25 -1.975)
      (xy 1.575 -1.975)
      (xy 1.975 -1.575)
      (xy 1.975 -1.25)
      (xy 2.55 -1.25)
      (xy 2.55 1.25)
      (xy 1.975 1.25)
      (xy 1.975 1.575)
      (xy 1.575 1.975)
      (xy 1.25 1.975)
      (xy 1.25 2.55)
      (xy -1.25 2.55)
      (xy -1.25 1.975)
      (xy -1.575 1.975)
      (xy -1.975 1.575)
      (xy -1.975 1.25)
      (xy -2.55 1.25)
      (xy -2.55 -1.25)
      (xy -1.975 -1.25)
      (xy -1.975 -1.575)
      (xy -1.575 -1.975)
      (xy -1.25 -1.975)
    )

    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp bc77dbbd-56d3-4c6c-aa13-ea19fc3167c2))
  (pad "1" smd rect (at -3 -1.875) (size 1 0.75) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 2fdf9f96-3bc8-4370-a497-47cf413d8eb6))
  (pad "1" smd rect (at 3 -1.875) (size 1 0.75) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp ef152499-9140-4e95-9a81-89d58a4473ba))
  (pad "2" smd rect (at -3 1.875) (size 1 0.75) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp c0f8e203-3d85-4d5e-bbf8-0a1cf32bcf1b))
  (pad "2" smd rect (at 3 1.875) (size 1 0.75) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 0320eeb2-6a91-4d2d-9032-8bc9cc0cb72d))
  (model "\${KICAD7_3DMODEL_DIR}/Button_Switch_SMD.3dshapes/SW_Push_1P1T_XKB_TS-1187A.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/TQFN-16-1EP_3x3mm_P0.5mm_EP1.23x1.23mm.kicad_mod":`(footprint TQFN-16-1EP_3x3mm_P0.5mm_EP1.23x1.23mm (version 20221018) (generator kicad-footprint-generator)
  (layer F.Cu)
  (descr "TQFN, 16 Pin (https://pdfserv.maximintegrated.com/package_dwgs/21-0136.PDF (T1633-5), https://pdfserv.maximintegrated.com/land_patterns/90-0032.PDF), generated with kicad-footprint-generator ipc_noLead_generator.py")
  (tags "TQFN NoLead")
  (attr smd)
  (fp_text reference REF** (at 0 -2.8) (layer F.SilkS)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_text value TQFN-16-1EP_3x3mm_P0.5mm_EP1.23x1.23mm (at 0 2.8) (layer F.Fab)
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -1.135 -1.61) (end -1.31 -1.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -1.61 -1.135) (end -1.61 -1.37)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 1.135 -1.61) (end 1.61 -1.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 1.61 -1.61) (end 1.61 -1.135)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -1.135 1.61) (end -1.61 1.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -1.61 1.61) (end -1.61 1.135)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 1.135 1.61) (end 1.61 1.61)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start 1.61 1.61) (end 1.61 1.135)
    (stroke (width 0.12) (type solid)) (layer F.SilkS))
  (fp_line (start -0.75 -1.5) (end 1.5 -1.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 1.5 -1.5) (end 1.5 1.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start 1.5 1.5) (end -1.5 1.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -1.5 1.5) (end -1.5 -0.75)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -1.5 -0.75) (end -0.75 -1.5)
    (stroke (width 0.1) (type solid)) (layer F.Fab))
  (fp_line (start -2.1 -2.1) (end -2.1 2.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start -2.1 2.1) (end 2.1 2.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 2.1 2.1) (end 2.1 -2.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (fp_line (start 2.1 -2.1) (end -2.1 -2.1)
    (stroke (width 0.05) (type solid)) (layer F.CrtYd))
  (pad 1 smd roundrect (at -1.4375 -0.75) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 2 smd roundrect (at -1.4375 -0.25) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 3 smd roundrect (at -1.4375 0.25) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 4 smd roundrect (at -1.4375 0.75) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 5 smd roundrect (at -0.75 1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 6 smd roundrect (at -0.25 1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 7 smd roundrect (at 0.25 1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 8 smd roundrect (at 0.75 1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 9 smd roundrect (at 1.4375 0.75) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 10 smd roundrect (at 1.4375 0.25) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 11 smd roundrect (at 1.4375 -0.25) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 12 smd roundrect (at 1.4375 -0.75) (size 0.825 0.25) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 13 smd roundrect (at 0.75 -1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 14 smd roundrect (at 0.25 -1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 15 smd roundrect (at -0.25 -1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 16 smd roundrect (at -0.75 -1.4375) (size 0.25 0.825) (layers F.Cu F.Mask F.Paste) (roundrect_rratio 0.25))
  (pad 17 smd rect (at 0 0) (size 1.23 1.23) (property pad_prop_heatsink) (layers F.Cu F.Mask)
    (zone_connect 2))
  (pad "" smd roundrect (at -0.31 -0.31) (size 0.5 0.5) (layers F.Paste) (roundrect_rratio 0.25))
  (pad "" smd roundrect (at -0.31 0.31) (size 0.5 0.5) (layers F.Paste) (roundrect_rratio 0.25))
  (pad "" smd roundrect (at 0.31 -0.31) (size 0.5 0.5) (layers F.Paste) (roundrect_rratio 0.25))
  (pad "" smd roundrect (at 0.31 0.31) (size 0.5 0.5) (layers F.Paste) (roundrect_rratio 0.25))
  (fp_poly (pts (xy -1.61 -1.61) (xy -1.85 -1.94) (xy -1.37 -1.94) (xy -1.61 -1.61))
    (stroke (width 0.12) (type solid)) (fill solid) (layer F.SilkS))
  (fp_text user \${REFERENCE} (at 0 0) (layer F.Fab)
    (effects (font (size 0.75 0.75) (thickness 0.11)))
  )
  (model \${KICAD7_3DMODEL_DIR}/Package_DFN_QFN.3dshapes/TQFN-16-1EP_3x3mm_P0.5mm_EP1.23x1.23mm.wrl
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/TQFP-32_7x7mm_P0.8mm.kicad_mod":`(footprint "TQFP-32_7x7mm_P0.8mm" (version 20221018) (generator pcbnew)
  (layer "F.Cu")
  (descr "32-Lead Plastic Thin Quad Flatpack (PT) - 7x7x1.0 mm Body, 2.00 mm [TQFP] (see Microchip Packaging Specification 00000049BS.pdf)")
  (tags "QFP 0.8")
  (attr smd)
  (fp_text reference "REF**" (at 0 -6.05) (layer "F.SilkS")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 35f87b7b-b3c7-4a1f-baf4-92c567255d81)
  )
  (fp_text value "TQFP-32_7x7mm_P0.8mm" (at 0 6.05) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp e551464b-6b78-4eb7-ace6-6c56f0cac751)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
      (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 9b63361a-0f24-4073-abce-57ae91fd6af0)
  )
  (fp_line (start -3.625 -3.625) (end -3.625 -3.4)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp 218e979f-2deb-498f-bbee-c09aff0cab66))
  (fp_line (start -3.625 -3.625) (end -3.3 -3.625)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp 3e784e97-3c5d-44c8-ac6e-0d4c2a616dd5))
  (fp_line (start -3.625 3.625) (end -3.625 3.3)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp c5ba72ca-a9d2-4a01-878f-4d734a2f70ed))
  (fp_line (start -3.625 3.625) (end -3.3 3.625)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp 03cefdc2-de3b-4155-9d52-98b2fae1d12c))
  (fp_line (start 3.625 -3.625) (end 3.3 -3.625)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp 575f1a21-c119-4a1d-adbe-fe7e633aa2e8))
  (fp_line (start 3.625 -3.625) (end 3.625 -3.3)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp 89391edb-9ba2-444c-96ef-c1b8672efd08))
  (fp_line (start 3.625 3.625) (end 3.3 3.625)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp c49ab92b-b4c3-4aa0-b6aa-a9713da2ee73))
  (fp_line (start 3.625 3.625) (end 3.625 3.3)
    (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp c43a73d9-011c-4be5-a8e4-c4efcb5903d3))
  (fp_poly
    (pts
      (xy -4.39 -3.34)
      (xy -4.73 -3.81)
      (xy -4.05 -3.81)
      (xy -4.39 -3.34)
    )

    (stroke (width 0.12) (type solid)) (fill solid) (layer "F.SilkS") (tstamp 56c1b3b9-7f28-4de0-acca-9cf9c5c0de94))
  (fp_line (start -5.3 -5.3) (end -5.3 5.3)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp b9fd138f-50ed-4fd1-ade9-2446bafd6bec))
  (fp_line (start -5.3 -5.3) (end 5.3 -5.3)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp 369b9a0f-4ffc-4528-a32e-2dc0f176b336))
  (fp_line (start -5.3 5.3) (end 5.3 5.3)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp efd27dc2-fcf5-4bf8-878f-8b804ec58d6e))
  (fp_line (start 5.3 -5.3) (end 5.3 5.3)
    (stroke (width 0.05) (type solid)) (layer "F.CrtYd") (tstamp a06a5046-4cfd-42ad-a2c1-7b5170014abb))
  (fp_line (start -3.5 -2.5) (end -2.5 -3.5)
    (stroke (width 0.15) (type solid)) (layer "F.Fab") (tstamp c8ed387a-a816-4c84-a916-c0e45c7b7c10))
  (fp_line (start -3.5 3.5) (end -3.5 -2.5)
    (stroke (width 0.15) (type solid)) (layer "F.Fab") (tstamp eafd32b4-0d14-4d66-857b-fc2300d8945e))
  (fp_line (start -2.5 -3.5) (end 3.5 -3.5)
    (stroke (width 0.15) (type solid)) (layer "F.Fab") (tstamp 24130a84-5edd-4247-8138-babf184ed7df))
  (fp_line (start 3.5 -3.5) (end 3.5 3.5)
    (stroke (width 0.15) (type solid)) (layer "F.Fab") (tstamp 45fe4159-7b35-4008-b418-619bb0c17f18))
  (fp_line (start 3.5 3.5) (end -3.5 3.5)
    (stroke (width 0.15) (type solid)) (layer "F.Fab") (tstamp 4d192776-9f2a-4fd7-bc69-5c06fc921a66))
  (pad "1" smd rect (at -4.25 -2.8) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 0841dd8d-5447-40f9-a47e-27bf78a90af2))
  (pad "2" smd rect (at -4.25 -2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp be33efef-2f54-4264-9b2a-52066bd4deec))
  (pad "3" smd rect (at -4.25 -1.2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp ba0f981e-3dd1-4cf4-b2e3-27ef1b58e877))
  (pad "4" smd rect (at -4.25 -0.4) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp f785bf03-31ca-41cb-9021-b7179967465a))
  (pad "5" smd rect (at -4.25 0.4) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 996b759b-225a-4058-8d48-1c90acf62162))
  (pad "6" smd rect (at -4.25 1.2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 07df6a59-cb67-40f2-bc94-37a5928cb0d1))
  (pad "7" smd rect (at -4.25 2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 745be929-a251-45e4-a31f-769b5a68af4d))
  (pad "8" smd rect (at -4.25 2.8) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 3fc08453-a805-460c-b9cc-d217f4e8f9e9))
  (pad "9" smd rect (at -2.8 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 8a182e50-a8a5-4208-aa2d-d3277a4d997f))
  (pad "10" smd rect (at -2 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 94d74fa8-6f36-4cbb-9545-12dfc766b928))
  (pad "11" smd rect (at -1.2 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 9dbc49ba-284c-421c-802c-f02ee372557f))
  (pad "12" smd rect (at -0.4 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 8e35dafc-833b-4c30-bf54-1a6f3edae194))
  (pad "13" smd rect (at 0.4 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp dca74714-c646-4b7d-8a94-a07ef35b6270))
  (pad "14" smd rect (at 1.2 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 6606dc7c-8bb2-49ad-b895-582367b7139d))
  (pad "15" smd rect (at 2 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp d2eb95ba-d4f9-454e-847d-dda113fdb6b3))
  (pad "16" smd rect (at 2.8 4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 30311878-b7ed-491f-a340-15cf524a53e9))
  (pad "17" smd rect (at 4.25 2.8) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 44282a50-6e2c-4e98-ace5-1528bd630db7))
  (pad "18" smd rect (at 4.25 2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 853094d7-3639-487c-96f7-202b97a0ecf4))
  (pad "19" smd rect (at 4.25 1.2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 38aa45b4-25eb-48a3-9015-8c8c2d115c8d))
  (pad "20" smd rect (at 4.25 0.4) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 7c97511c-a9c3-4a16-acba-cd3929c3a394))
  (pad "21" smd rect (at 4.25 -0.4) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp fec6e6aa-9cc8-4d01-9235-7fdd996fbb88))
  (pad "22" smd rect (at 4.25 -1.2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 5b3680cb-4f4e-4898-8923-cac3b97ebb56))
  (pad "23" smd rect (at 4.25 -2) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp b088f2c6-62ae-44c2-9582-964919b65ea9))
  (pad "24" smd rect (at 4.25 -2.8) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 26399ab3-ac7c-4c33-9dd3-7bce449906d8))
  (pad "25" smd rect (at 2.8 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp af12fd92-b23a-40a5-a054-244dfd3860be))
  (pad "26" smd rect (at 2 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 17250f70-211b-46fc-8354-6e73217027e2))
  (pad "27" smd rect (at 1.2 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 1f910b51-e071-4a61-b926-49210128254a))
  (pad "28" smd rect (at 0.4 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp fd67e787-fc0c-4d39-b82b-5f9264b9bb21))
  (pad "29" smd rect (at -0.4 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 70dfa671-0d79-4914-83a6-27e41679e276))
  (pad "30" smd rect (at -1.2 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 70211123-e5a1-4c92-85e1-28bd3a98cda3))
  (pad "31" smd rect (at -2 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp d18ad713-6ba7-4454-b06e-aaf5d7f114e0))
  (pad "32" smd rect (at -2.8 -4.25 90) (size 1.6 0.55) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp d2c6068d-38d6-47d7-bb18-1a607181d43f))
  (model "\${KICAD7_3DMODEL_DIR}/Package_QFP.3dshapes/TQFP-32_7x7mm_P0.8mm.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/USB_C_Receptacle_HRO_TYPE-C-31-M-12.kicad_mod":`(footprint "USB_C_Receptacle_HRO_TYPE-C-31-M-12" (version 20211014) (generator pcbnew)
  (layer "F.Cu")
  (tedit 5D3C0721)
  (descr "USB Type-C receptacle for USB 2.0 and PD, http://www.krhro.com/uploads/soft/180320/1-1P320120243.pdf")
  (tags "usb usb-c 2.0 pd")
  (attr smd)
  (fp_text reference "REF**" (at 0 -5.645) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp a144ce76-cc23-44fb-8108-bf18e64a4c3d)
  )
  (fp_text value "USB_C_Receptacle_HRO_TYPE-C-31-M-12" (at 0 5.1) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 0ca5cf76-e951-4e58-a402-14dc42a864b3)
  )
  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 9189a13a-f353-4ddb-8257-370c54398cd0)
  )
  (fp_line (start 4.7 -1.9) (end 4.7 0.1) (layer "F.SilkS") (width 0.12) (tstamp 177e7db1-b916-4e65-ace8-532e6e1f85db))
  (fp_line (start -4.7 2) (end -4.7 3.9) (layer "F.SilkS") (width 0.12) (tstamp 7abeef8d-db92-4e88-b3d6-7c7e4efa4938))
  (fp_line (start -4.7 -1.9) (end -4.7 0.1) (layer "F.SilkS") (width 0.12) (tstamp 9513b845-7495-41b4-99da-c8a12a5f4b76))
  (fp_line (start 4.7 2) (end 4.7 3.9) (layer "F.SilkS") (width 0.12) (tstamp bd122681-67e3-4c23-b564-57e345c7c818))
  (fp_line (start -4.7 3.9) (end 4.7 3.9) (layer "F.SilkS") (width 0.12) (tstamp f40329f5-4d09-479c-8f81-97fdcd13c5cd))
  (fp_line (start -5.32 -5.27) (end 5.32 -5.27) (layer "F.CrtYd") (width 0.05) (tstamp 3215d7dd-650e-4c6a-86e5-bc970c8d9c6c))
  (fp_line (start 5.32 -5.27) (end 5.32 4.15) (layer "F.CrtYd") (width 0.05) (tstamp 3b610068-7f90-495b-a772-9a6b7e6a55c9))
  (fp_line (start -5.32 4.15) (end 5.32 4.15) (layer "F.CrtYd") (width 0.05) (tstamp c38cb6a1-740b-49d2-b49e-f8ce3382fe48))
  (fp_line (start -5.32 -5.27) (end -5.32 4.15) (layer "F.CrtYd") (width 0.05) (tstamp d939342c-cab3-429e-ad71-738d34173267))
  (fp_line (start -4.47 -3.65) (end -4.47 3.65) (layer "F.Fab") (width 0.1) (tstamp 47095738-bb75-4e91-802c-f92840c443b3))
  (fp_line (start -4.47 -3.65) (end 4.47 -3.65) (layer "F.Fab") (width 0.1) (tstamp 6142486d-ba8a-4b38-a6ca-d52b6a020ef2))
  (fp_line (start -4.47 3.65) (end 4.47 3.65) (layer "F.Fab") (width 0.1) (tstamp 84966fee-864e-4cdc-8345-c62bca33694f))
  (fp_line (start 4.47 -3.65) (end 4.47 3.65) (layer "F.Fab") (width 0.1) (tstamp f6b3cf35-21be-4e1f-8c99-3404cfc41d3f))
  (pad "" np_thru_hole circle (at 2.89 -2.6) (size 0.65 0.65) (drill 0.65) (layers *.Cu *.Mask) (tstamp 4558f1f0-2fa3-46e1-a220-284fa2707bb5))
  (pad "" np_thru_hole circle (at -2.89 -2.6) (size 0.65 0.65) (drill 0.65) (layers *.Cu *.Mask) (tstamp e13b4b37-788a-41d5-87ca-c66be43ee32d))
  (pad "A1" smd rect (at -3.25 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 245fae56-8b58-4bd8-bbf1-36624dc3fa3e))
  (pad "A4" smd rect (at -2.45 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 412cd3c1-0d89-4ca6-be0e-1b17d8471f5a))
  (pad "A5" smd rect (at -1.25 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 93953890-acba-456b-bb6d-b1e79179ffa0))
  (pad "A6" smd rect (at -0.25 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 6a642da3-3122-4031-a6e9-68498b0f5bb9))
  (pad "A7" smd rect (at 0.25 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 01b9b129-063c-4bae-b620-9610006254cb))
  (pad "A8" smd rect (at 1.25 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 46ecdf8a-0917-4257-a388-b77e7451dc23))
  (pad "A9" smd rect (at 2.45 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp a35f3da7-7460-43f1-99b7-9ed521817778))
  (pad "A12" smd rect (at 3.25 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 3795b0f1-50f9-473e-9d26-381fc08b3c2d))
  (pad "B1" smd rect (at 3.25 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp c9e8a0db-2a60-41d9-b783-6c4e64a8fb5d))
  (pad "B4" smd rect (at 2.45 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 51b193ee-c8c2-4ee6-8d8c-14b79a2c1520))
  (pad "B5" smd rect (at 1.75 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 45f8f791-f545-4341-9848-fb81a03703a6))
  (pad "B6" smd rect (at 0.75 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp efc27675-62a0-44de-8210-29c2190dd309))
  (pad "B7" smd rect (at -0.75 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 96622dcb-c1cc-4b7d-8455-8cd0ce1e5c34))
  (pad "B8" smd rect (at -1.75 -4.045) (size 0.3 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 09bb6e12-e7e5-4788-b43e-4cc6c50a557a))
  (pad "B9" smd rect (at -2.45 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 70539c09-2020-4a42-a156-43d1513170d0))
  (pad "B12" smd rect (at -3.25 -4.045) (size 0.6 1.45) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp eda87c04-3a59-4e2c-a9bd-f59ed31672aa))
  (pad "S1" thru_hole oval (at -4.32 1.05) (size 1 1.6) (drill oval 0.6 1.2) (layers *.Cu *.Mask) (tstamp 5991ca6f-c5c1-4692-8fe9-cf4b7ca50c4b))
  (pad "S1" thru_hole oval (at -4.32 -3.13) (size 1 2.1) (drill oval 0.6 1.7) (layers *.Cu *.Mask) (tstamp 69c3dc88-a37e-49ef-ae4d-497d3191ad5b))
  (pad "S1" thru_hole oval (at 4.32 -3.13) (size 1 2.1) (drill oval 0.6 1.7) (layers *.Cu *.Mask) (tstamp af5ae63f-ef36-487e-a6b8-831b84890f25))
  (pad "S1" thru_hole oval (at 4.32 1.05) (size 1 1.6) (drill oval 0.6 1.2) (layers *.Cu *.Mask) (tstamp e783dde5-f762-4528-9b55-9220820b0b1c))
  (model "\${KICAD6_3DMODEL_DIR}/Connector_USB.3dshapes/USB_C_Receptacle_HRO_TYPE-C-31-M-12.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`,"../footprints/microSD_HC_Hirose_DM3AT-SF-PEJM5.kicad_mod":`(footprint "microSD_HC_Hirose_DM3AT-SF-PEJM5" (version 20211014) (generator pcbnew)
  (layer "F.Cu")
  (tedit 62016F73)
  (descr "Micro SD, SMD, right-angle, push-pull (https://www.hirose.com/product/en/download_file/key_name/DM3AT-SF-PEJM5/category/Drawing%20(2D)/doc_file_id/44099/?file_category_id=6&item_id=06090031000&is_series=)")
  (tags "Micro SD")
  (attr smd)
  (fp_text reference "REF**" (at -0.075 -9.525) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp 56ed3658-0efc-49a3-9c7b-35b775a1bda6)
  )
  (fp_text value "microSD_HC_Hirose_DM3AT-SF-PEJM5" (at -0.075 9.575) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15)))
    (tstamp be25eb87-0c39-45fa-a6fa-b2efbf8e4f5d)
  )
  (fp_text user "KEEPOUT" (at -6.85 -3.25 90) (layer "Cmts.User")
    (effects (font (size 0.6 0.6) (thickness 0.09)))
    (tstamp 2254b547-6b37-4d3d-b2a0-55e1449df92d)
  )
  (fp_text user "KEEPOUT" (at -5.775 2.375 90) (layer "Cmts.User")
    (effects (font (size 0.6 0.6) (thickness 0.09)))
    (tstamp 4080d725-318e-4a0c-8531-0dd0d144e0b7)
  )
  (fp_text user "KEEPOUT" (at -1.075 -1.925) (layer "Cmts.User")
    (effects (font (size 1 1) (thickness 0.1)))
    (tstamp 5676470e-5566-4214-95c2-875eb23c3f4f)
  )
  (fp_text user "KEEPOUT" (at 4.2 7.65) (layer "Cmts.User")
    (effects (font (size 0.4 0.4) (thickness 0.06)))
    (tstamp eccb69a8-b9fb-4813-af9c-1e9ac8fcbaf1)
  )
  (fp_text user "\${REFERENCE}" (at -0.075 0.375) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.1)))
    (tstamp ad8ea1e9-2e08-4275-a52e-0bdf5db749dd)
  )
  (fp_line (start 6.995 -7.885) (end 6.995 6.125) (layer "F.SilkS") (width 0.12) (tstamp 1bdd865f-c9bc-4d5d-b083-b7435973b8a7))
  (fp_line (start 3.005 8.385) (end 2.495 8.035) (layer "F.SilkS") (width 0.12) (tstamp 1d42e6c5-723a-4c7b-aa97-29ce2097a5d3))
  (fp_line (start -3.875 8.035) (end -3.875 8.185) (layer "F.SilkS") (width 0.12) (tstamp 1f5d47ff-1e1a-477f-bca3-6a9d7a85b528))
  (fp_line (start -6.525 -7.885) (end -6.975 -7.885) (layer "F.SilkS") (width 0.12) (tstamp 2cbe1ede-b4a9-415d-a707-7a8921396521))
  (fp_line (start 5.515 8.185) (end 5.775 8.185) (layer "F.SilkS") (width 0.12) (tstamp 39c4e8cd-d3bf-4eeb-b8e5-13eaa2c9e6e7))
  (fp_line (start -6.975 -7.885) (end -6.975 -4.275) (layer "F.SilkS") (width 0.12) (tstamp 54012b7f-ea40-4cc5-9fce-636ec10ccd3f))
  (fp_line (start -5.945 8.385) (end -4.085 8.385) (layer "F.SilkS") (width 0.12) (tstamp 8e0b3543-3c09-467d-9370-b0ac81768125))
  (fp_line (start 5.075 -7.885) (end 6.995 -7.885) (layer "F.SilkS") (width 0.12) (tstamp d4a9a235-a514-4d3e-a123-4b177a17a4f8))
  (fp_line (start -6.975 3.425) (end -6.975 5.225) (layer "F.SilkS") (width 0.12) (tstamp dd0d20ea-8662-4a0b-96ca-33828c550e90))
  (fp_line (start 5.315 8.385) (end 5.515 8.185) (layer "F.SilkS") (width 0.12) (tstamp eb7f1c6c-fbe9-4c9f-b697-a53e1d7b1c6a))
  (fp_line (start -4.085 8.385) (end -3.875 8.185) (layer "F.SilkS") (width 0.12) (tstamp f641ce55-b681-4478-aaa7-0ba61aadd68a))
  (fp_line (start -6.975 -2.575) (end -6.975 2.125) (layer "F.SilkS") (width 0.12) (tstamp f7133dec-d3a3-4a3d-bc03-630945d7f9d5))
  (fp_line (start -3.875 8.035) (end 2.495 8.035) (layer "F.SilkS") (width 0.12) (tstamp fbca4ecd-187c-4f10-b715-40bb9124f2d1))
  (fp_line (start -5.945 8.385) (end -6.145 8.185) (layer "F.SilkS") (width 0.12) (tstamp ff16b66c-42a4-4e95-a6e7-811e7e573b3a))
  (fp_line (start 5.315 8.385) (end 3.005 8.385) (layer "F.SilkS") (width 0.12) (tstamp ffb3310f-119c-42c6-ad62-66ee3c82f1a4))
  (fp_line (start -7.82 8.88) (end -7.82 -8.82) (layer "F.CrtYd") (width 0.05) (tstamp 48566d77-e808-4c70-8269-baaca31ce213))
  (fp_line (start 7.88 -8.82) (end 7.88 8.88) (layer "F.CrtYd") (width 0.05) (tstamp 6df7c32d-dadf-4f03-a4d7-5c23a23620f1))
  (fp_line (start -7.82 -8.82) (end 7.88 -8.82) (layer "F.CrtYd") (width 0.05) (tstamp ac8f8afb-c021-4d3d-a547-71c84f5a6057))
  (fp_line (start 7.88 8.88) (end -7.82 8.88) (layer "F.CrtYd") (width 0.05) (tstamp d81709c8-f679-4998-b2c6-25e807266c84))
  (fp_line (start -3.915 8.125) (end -4.115 8.325) (layer "F.Fab") (width 0.1) (tstamp 004c8e41-feee-44e7-94c5-bd57f6b561a8))
  (fp_line (start 2.51 7.975) (end -3.915 7.975) (layer "F.Fab") (width 0.1) (tstamp 34288045-1106-4cea-937e-90f46536cd6e))
  (fp_line (start 6.925 -7.825) (end -6.925 -7.825) (layer "F.Fab") (width 0.1) (tstamp 34949349-16ae-4948-8b3c-9612d3ff0983))
  (fp_line (start 6.925 8.125) (end 6.925 -7.825) (layer "F.Fab") (width 0.1) (tstamp 3d43fc56-ed69-44fe-b1df-37a20747618e))
  (fp_line (start 5.485 8.125) (end 6.925 8.125) (layer "F.Fab") (width 0.1) (tstamp 4921290f-eee6-4a00-83b2-d2195d9f3012))
  (fp_line (start -3.915 8.125) (end -3.915 7.975) (layer "F.Fab") (width 0.1) (tstamp 6160a457-3141-4138-bea9-363d6acc371b))
  (fp_line (start -4.115 8.325) (end -5.915 8.325) (layer "F.Fab") (width 0.1) (tstamp addf879b-100b-4cbf-890c-bc4c0b3dfc89))
  (fp_line (start 5.285 8.325) (end 3.035 8.325) (layer "F.Fab") (width 0.1) (tstamp b044f976-f8ae-4fa8-8c46-42c63c8f00c6))
  (fp_line (start -5.425 9.725) (end 4.575 9.725) (layer "F.Fab") (width 0.1) (tstamp b2037277-0bd2-4b41-ae2d-b03580202e79))
  (fp_line (start -6.115 8.125) (end -6.925 8.125) (layer "F.Fab") (width 0.1) (tstamp b3441b6e-2952-49b7-954c-05863f1a1888))
  (fp_line (start 3.035 8.325) (end 2.51 7.975) (layer "F.Fab") (width 0.1) (tstamp b4e5f4d9-21ea-4685-be1a-bf9e75698fc3))
  (fp_line (start -5.925 8.325) (end -5.925 13.225) (layer "F.Fab") (width 0.1) (tstamp b5ed1726-52b4-4133-b104-da36a7315dc4))
  (fp_line (start -5.915 8.325) (end -6.115 8.125) (layer "F.Fab") (width 0.1) (tstamp b8626bde-69b8-40d6-a4a5-b4696cad6c8c))
  (fp_line (start -6.925 8.125) (end -6.925 -7.825) (layer "F.Fab") (width 0.1) (tstamp e15404c9-9b69-4ce8-b3f1-e7313e15274f))
  (fp_line (start 5.075 13.225) (end 5.075 8.325) (layer "F.Fab") (width 0.1) (tstamp e444ca27-d9bb-462e-900f-789514a509a8))
  (fp_line (start -5.425 13.725) (end 4.575 13.725) (layer "F.Fab") (width 0.1) (tstamp eb733a0b-63e3-4b33-9897-9c3b7c963464))
  (fp_line (start 5.285 8.325) (end 5.485 8.125) (layer "F.Fab") (width 0.1) (tstamp ee57b1ec-6799-452b-85f6-57d3d3c255e5))
  (fp_arc (start -5.425 13.725) (mid -5.778553 13.578553) (end -5.925 13.225) (layer "F.Fab") (width 0.1) (tstamp 1b6e54ec-5e7b-431c-9093-335fdafc7291))
  (fp_arc (start 5.075 9.225) (mid 4.928553 9.578553) (end 4.575 9.725) (layer "F.Fab") (width 0.1) (tstamp 71fb6ed7-ea1c-44dc-8d39-0df9753d5fdf))
  (fp_arc (start 5.075 13.225) (mid 4.928553 13.578553) (end 4.575 13.725) (layer "F.Fab") (width 0.1) (tstamp e4bd173c-dcf7-4035-824c-4ce51907b08f))
  (fp_arc (start -5.425 9.725) (mid -5.778553 9.578553) (end -5.925 9.225) (layer "F.Fab") (width 0.1) (tstamp ef7c2605-b284-4b57-b9c9-4d428f824616))
  (pad "1" smd rect (at 2.775 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp d42b6f7a-9e9d-4d6a-b4b8-a7d4dfc14a8d))
  (pad "2" smd rect (at 1.675 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 91b42293-2d1d-4cdc-83ac-4cbf659023aa))
  (pad "3" smd rect (at 0.575 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp e6e157f3-8a56-45d6-8ef2-de08d8062922))
  (pad "4" smd rect (at -0.525 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp c8830a3e-6f30-42da-bac2-84cc6a552b99))
  (pad "5" smd rect (at -1.625 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 3ad4f8e3-3f0d-410c-8fd0-f9a9529fc2c7))
  (pad "6" smd rect (at -2.725 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 1c48c3c1-b68e-44f8-8d19-a8d55ac317a1))
  (pad "7" smd rect (at -3.825 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp c52b3e29-dc41-4a7d-b305-404f6666a640))
  (pad "8" smd rect (at -4.925 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp aca06608-4af8-4724-a008-f7592de498f6))
  (pad "9" smd rect (at -5.875 -7.725) (size 0.7 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 096cb583-8ee1-4a05-92c4-21bb7f8d8e92))
  (pad "10" smd rect (at -6.825 2.775) (size 1 0.8) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 0d71c0d7-8dee-4f35-89f4-e1c13bc0ab68))
  (pad "11" smd rect (at -6.825 6.925) (size 1 2.8) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 0b25824b-d787-434d-8609-0d9e36029098))
  (pad "11" smd rect (at 6.675 7.375) (size 1.3 1.9) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 5b63e2f0-5c93-4e49-aed2-9e4171b31824))
  (pad "11" smd rect (at 4.325 -7.725) (size 1 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 73790d06-0792-4a85-90a6-bea9bbf93bb9))
  (pad "11" smd rect (at -6.825 -3.425) (size 1 1.2) (layers "F.Cu" "F.Paste" "F.Mask") (tstamp 9ce495f9-4e92-4dbc-8edf-00e89c0997fe))
  (zone (net 0) (net_name "") (layer "F.Cu") (tstamp 213a2af1-412b-47f4-ab3b-c5f43b6be7a6) (hatch full 0.508)
    (connect_pads (clearance 0))
    (min_thickness 0.254)
    (keepout (tracks not_allowed) (vias not_allowed) (pads not_allowed ) (copperpour not_allowed) (footprints not_allowed))
    (fill (thermal_gap 0.508) (thermal_bridge_width 0.508))
    (polygon
      (pts
        (xy -6.475 0.775)
        (xy -7.225 0.775)
        (xy -7.225 -2.825)
        (xy -6.475 -2.825)
      )
    )
  )
  (zone (net 0) (net_name "") (layer "F.Cu") (tstamp 6199bec7-e7eb-4ae0-b9ec-c563e157d635) (hatch full 0.508)
    (connect_pads (clearance 0))
    (min_thickness 0.254)
    (keepout (tracks not_allowed) (vias not_allowed) (pads not_allowed ) (copperpour not_allowed) (footprints not_allowed))
    (fill (thermal_gap 0.508) (thermal_bridge_width 0.508))
    (polygon
      (pts
        (xy 3.275 -1.125)
        (xy -5.425 -1.125)
        (xy -5.425 -2.725)
        (xy 3.275 -2.725)
      )
    )
  )
  (zone (net 0) (net_name "") (layer "F.Cu") (tstamp 7f3eb118-a20c-4239-b800-c9211c66847d) (hatch full 0.508)
    (connect_pads (clearance 0))
    (min_thickness 0.254)
    (keepout (tracks not_allowed) (vias not_allowed) (pads not_allowed ) (copperpour not_allowed) (footprints not_allowed))
    (fill (thermal_gap 0.508) (thermal_bridge_width 0.508))
    (polygon
      (pts
        (xy -6.475 -4.025)
        (xy -7.225 -4.025)
        (xy -7.225 -7.275)
        (xy -6.475 -7.275)
      )
    )
  )
  (zone (net 0) (net_name "") (layer "F.Cu") (tstamp d2de4093-1fc2-4bc1-94b6-4d0fe3426c6f) (hatch full 0.508)
    (connect_pads (clearance 0))
    (min_thickness 0.254)
    (keepout (tracks not_allowed) (vias not_allowed) (pads not_allowed ) (copperpour not_allowed) (footprints not_allowed))
    (fill (thermal_gap 0.508) (thermal_bridge_width 0.508))
    (polygon
      (pts
        (xy -6.125 -1.425)
        (xy -5.425 -1.425)
        (xy -5.425 6.175)
        (xy -6.125 6.175)
      )
    )
  )
  (zone (net 0) (net_name "") (layer "F.Cu") (tstamp e47adf3d-9c24-4345-80c9-66679cad107e) (hatch full 0.508)
    (connect_pads (clearance 0))
    (min_thickness 0.254)
    (keepout (tracks not_allowed) (vias not_allowed) (pads not_allowed ) (copperpour not_allowed) (footprints not_allowed))
    (fill (thermal_gap 0.508) (thermal_bridge_width 0.508))
    (polygon
      (pts
        (xy 2.925 6.975)
        (xy 5.475 6.975)
        (xy 5.475 8.325)
        (xy 2.925 8.325)
      )
    )
  )
  (model "\${KICAD6_3DMODEL_DIR}/Connector_Card.3dshapes/microSD_HC_Hirose_DM3AT-SF-PEJM5.wrl"
    (offset (xyz 0 0 0))
    (scale (xyz 1 1 1))
    (rotate (xyz 0 0 0))
  )
)
`})).map(([e,t])=>[e.split(`/`).pop().replace(`.kicad_mod`,``),t]));(function(e){he=e,ge.clear()})(o9),En(()=>o9),G.start();var s9=!0;try{let e=localStorage.getItem(`pcbt-layout`);(e===`A`||e===`B`||e===`C`)&&(G.layout=e);let t=localStorage.getItem(`pcbt-last`);t&&(G.p=lt(t),s9=!1)}catch{}s9?G.rebuilt():G.commit(),G.dirty=!1,G.addEventListener(`change`,n9),G.addEventListener(`report`,n9),G.addEventListener(`busy`,()=>{G.busy?i9():n9()}),G.addEventListener(`sel`,()=>{G.sel&&(G.layout===`A`?T7=`prop`:G.layout===`C`&&r9!==`pal`&&(r9=`prop`)),n9()}),G.addEventListener(`goto`,()=>{G.look===`3d`&&(G.look=`work`),n9(),s7.center(G.goto.x,G.goto.y),setTimeout(()=>{G.goto=null,s7.render()},2500)}),window.addEventListener(`keydown`,e=>{e.target.closest?.(`input,textarea,select,dialog`)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`?(e.preventDefault(),e.shiftKey?G.redo():G.undo()):e.ctrlKey&&e.key.toLowerCase()===`y`?(e.preventDefault(),G.redo()):e.ctrlKey&&e.key.toLowerCase()===`s`&&(e.preventDefault(),m7()))}),window.addEventListener(`beforeunload`,e=>{G.dirty&&!navigator.userAgent.includes(`Electron`)&&e.preventDefault()}),a9(),s9&&g7(),window.pcbt=G;