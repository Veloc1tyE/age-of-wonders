/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
"use strict";(()=>{var Be=[0,15,32,49,65,81,103,123,144],lr=["The pallet","Waiting for power","The slot","The second owner","Dark fibre","Stockfish","The laboratory","Ordinary light"],Ge=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),He=i=>(i=Ge(i),i*i*(3-2*i)),cr=(i,t,e)=>i+e*(t-i),ls=[[1.65,6.9,"This computer is already two years old."],[7.6,11.9,"Nobody has ever switched it on."],[15.9,20.7,"It\u2019s been waiting for a transformer."],[21.7,26.2,"You can build a datacentre in two years."],[26.8,31.4,"The grid connection can take seven."],[33,38.6,"By the time the power arrives, there\u2019s a newer chip."],[39.8,47.4,"It can do more work on the same electricity. So it gets the slot."],[50,55.6,"What happens to the chip on the pallet?"],[56.6,63.8,"It can still do trillions of multiplications a second. And now it\u2019s cheap."],[65.82,73.72,"At the turn of the century, telecom companies laid more fibre than anyone could use."],[74,80.3,"Some went bankrupt. Their cables became the backbone of the internet."],[82.3,88.1,"Consider what an ordinary computer can do at chess."],[89.1,95.2,"A small neural network judges the position."],[96,101.9,"The engine plays out the moves to see what follows."],[104,110.3,"Our chip has found a home in a university laboratory."],[111,116.4,"Yesterday, this crystal was a sketch in a notebook."],[117,122.2,"Tonight, they\u2019ll test a thousand variations."],[124.2,131.4,"The people who bought this machine could never have afforded to build it."],[132.6,136.9,"The first financiers inherit the loss."],[137.55,142.6,"Civilisation inherits ambient intelligence."]];function _h(i,t){if(!(i>0)||![4,8,16].includes(t))throw Error("Invalid model");return i*t/8}function Ll(i){if(!(i>0))throw Error("Invalid price");return 3350/i/(8e3/4e4)}var Nl="https://www.ageofwonders.org/essays/computational-abundance/",vh=["Pallet","Grid","Hall","Chip","Fibre","Chess","Lab","City"],cd=i=>"$"+i.toLocaleString("en-US"),Ul=[{title:"Crate 04 / 017",intro:"An accelerator can spend years waiting for power. Change the wait and see how much hardware can change before the crate is opened.",ref:"G",slider:["Time in storage",0,6,1,2],unit:i=>i+(i===1?" year":" years"),data:i=>[["New generations",Math.floor(i/2)],["Time between releases","2 years"]],note:()=>"The release interval is illustrative. The computer in this story is fictional."},{title:"The connection",intro:"A completed building can sit empty while the grid catches up. Start both jobs on the same day.",ref:"C",slider:["Grid lead time",1,7,1,7],unit:i=>i+(i===1?" year":" years"),data:i=>[["Building ready","Year 2"],["First power to racks","Year "+Math.max(i,2)],["Building waits",Math.max(0,i-2)*12+" months"]],note:()=>"The essay cites waits of up to seven years for some European connections."},{title:"A powered slot",intro:"Connection is only the first hurdle. How many of the installed chips have work to do?",ref:"D",slider:["Utilisation",0,100,1,35],unit:i=>i+"%",data:i=>[["Connected accelerators","1,000"],["Active on average",10*i],["Idle on average",1e3-10*i]],note:()=>"An example fleet. This fraction measures active time, independent of the fraction of ordered capacity already connected."},{title:"The second owner",intro:"When memory bandwidth limits the job, what does each dollar buy? Compare a used H100 with a new B200 at the essay\u2019s reference prices.",ref:"H",slider:["Used H100 price",5e3,35e3,250,15e3],unit:cd,data:i=>[["H100 \xB7 GB/s per $",(3350/i).toFixed(3)],["B200 \xB7 GB/s per $","0.200"],["Break-even price","$16,750"]],note:i=>(i===16750?"Equal bandwidth per dollar.":(i<16750?"H100":"B200")+" gives "+(100*(Math.max(Ll(i),1/Ll(i))-1)).toFixed(1)+"% more bandwidth per dollar.")+" Excludes energy, memory capacity and software compatibility."},{title:"Dark fibre",intro:"Once laid, a cable could wait years for customers. Follow the light as connections reach the people who can use them.",ref:"K",slider:["Connections lit",0,100,1,68],unit:i=>i+"%",data:()=>[],note:()=>"A visual analogy. Signal speeds and strand counts are illustrative."},{title:"White to move",intro:"The white king covers g7 and h7. Which rook move leaves the black king no escape?",ref:"S",choices:["Start","Rd7","Rd8"],data:()=>[],note:(i,t)=>["Try each move and look at the eighth rank.","The black king can escape to g8.","Checkmate. The white king guards both escape squares on the seventh rank."][t]},{title:"Room for a model",intro:"Could one 80 GB accelerator hold the model weights? Try storing each weight with fewer bits.",ref:"H",slider:["Model size",1,120,1,70],unit:i=>i+" billion weights",choices:["16 bit","8 bit","4 bit"],initial:1,data:(i,t)=>{let e=_h(i,[16,8,4][t]);return[["Weights",e+" GB"],[e>80?"Over capacity":"Space left",Math.abs(e-80)+" GB"]]},note:()=>"Weights alone. Running the model needs extra memory for activations, context and working space."},{title:"Ordinary light",intro:"Move the light from the backbone out to the edges of the city. The last windows are homes.",ref:"K",slider:["Reach",0,100,1,90],unit:i=>i+"%",data:()=>[],note:()=>"Adapted from Movement IV of Infinite Canvas. The lights tell the story of access."}];function yh(){let i=r=>document.getElementById(r),t=Ul.map(r=>({n:r.slider?.[4]??0,i:r.initial??0})),e=0;function n(){let r=Ul[e],{n:s,i:o}=t[e];e===5&&(i("feature").textContent=["White to move","Black to move","Checkmate"][o],i("copy").textContent=[r.intro,"The rook attacks along the seventh rank, which the white king already covers.","On the eighth rank the rook attacks the king and covers g8."][o]),i("speed").textContent=r.unit?.(s)??"",i("risk").textContent=r.note(s,o),i("readings").replaceChildren(...r.data(s,o).map(([a,c])=>{let l=document.createElement("div"),h=document.createElement("b");return l.textContent=a,h.textContent=c,l.append(h),l})),i("readings").hidden=!i("readings").children.length,Array.from(i("capacity").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(o===c)))}return i("current").oninput=r=>{t[e].n=+r.target.value,n()},{show(r){e=r;let s=Ul[r];if(i("feature").textContent=s.title,i("copy").textContent=s.intro,i("source").href=Nl+(s.ref==="S"?"#ref-stockfish":"#appendix-"+s.ref.toLowerCase()),i("source").firstChild.textContent=s.ref==="S"?"Stockfish reference":"Appendix "+s.ref,i("capacity").replaceChildren(...(s.choices||[]).map((o,a)=>{let c=document.createElement("button");return c.textContent=o,c.onclick=()=>{t[e].i=a,n()},c})),i("capacity").hidden=!s.choices,i("current").hidden=i("currentLabel").hidden=!s.slider,s.slider){let[o,a,c,l]=s.slider;i("currentLabel").firstChild.textContent=o,Object.assign(i("current"),{min:a,max:c,step:l,value:t[r].n})}n(),i("details").scrollTop=0},get move(){return[0,2,1][t[5].i]},get reach(){return t[e].n/100}}}var Fl=24,bh=Array.from({length:25},(i,t)=>t*Math.PI/48),hd=bh.map(i=>[120+6*i/Math.PI,Math.cos(i)]),Sh=bh.map(i=>[120+6*i/Math.PI,Math.sin(i)]);Sh.push([140,1],[144,0]);var po=[[0,1.04]],ud=[5.24,10.67,18.87,25.95,29.61,36.97,46.08,52.87,62,73.15,80.04,86.48,92.58,100.16,109.26,115.19,121.11,128.99,136.26,142.05];for(let[i,[t]]of ls.entries()){let e=t<24?.66:t>131?.72:.415,n=ud[i];po.push([t,e],[n,e]);let r=(ls[i+1]?.[0]??144)-n;r>1.7&&po.push([n+r*.48,Math.min(.98,e+r*.12)])}po.push([144,.83]);function fd(i,t){let e=i.findIndex(a=>a[0]>t);if(e<0)return i.at(-1)[1];if(!e)return i[0][1];let[n,r]=i[e-1],[s,o]=i[e];return cr(r,o,(t-n)/(s-n))}function Mh(i,t,e,n,r=0){let s=i.value;i.cancelScheduledValues(e),r&&i.setValueAtTime(s,e),i.linearRampToValueAtTime(fd(t,n+r),e+r);for(let[o,a]of t)o>n+r&&i.linearRampToValueAtTime(a,e+o-n)}function dd(i,[t,e],n,r=0,s=!0,o=!1){let a=i.currentTime,c=a-r,l=[],h=m=>{let u=i.createGain();return u.connect(m),u},d=h(n),p=h(d),f=h(d);function x(m,u,T,w,S=0,y=null){if(r>=w)return;let b=i.createBufferSource();if(b.buffer=m,y){let R=h(u);Mh(R.gain,y,a,r),b.connect(R)}else b.connect(u);let C=Math.max(r,T);o?(b.loop=!0,b.loopEnd=171,b.start(a,r%171)):b.start(c+C,S+C,w-C),l.push(b)}function g(m,u=!1){if(o)return;let T=i.currentTime;u?p.gain.value=+m:p.gain.setTargetAtTime(+m,T,.025),Mh(f.gain,m?po:[[0,1.07]],T,T-c,u?0:.27)}return o?(f.gain.value=.68,x(t,f,0,1/0)):(x(t,f,0,123,0,hd),x(t,f,120,144,Fl,Sh),x(e,p,0,144),g(s,!0)),d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(1,a+(o?.28:.022)),{narrate:g,position:()=>i.currentTime-c,stop(m=.024){let u=i.currentTime;d.gain.cancelScheduledValues(u),d.gain.setValueAtTime(d.gain.value,u),d.gain.linearRampToValueAtTime(0,u+m);for(let T of l)T.stop(u+m+.01);setTimeout(()=>d.disconnect(),(m+.06)*1e3)}}}async function Th(i){let t=new AudioContext({latencyHint:"interactive"}),e=await Promise.all(i.map(async o=>{let a=await fetch(o);if(!a.ok)throw Error("Soundtrack unavailable");return t.decodeAudioData(await a.arrayBuffer())})),n=t.createGain();n.connect(t.destination);let r;function s(){t.state!=="running"&&t.resume().catch(()=>{})}return{unlock:s,get running(){return t.state==="running"},get time(){return r?.position()},mute(o){n.gain.setTargetAtTime(o?0:1,t.currentTime,.012)},narrate(o){r?.narrate(o)},start(o,a,c=!1){s(),r?.stop(c?.12:.025),r=dd(t,e,n,o,a,c)},stop(o){r?.stop(o),r=null}}}var iu=0,vc=1,ru=2;var yc=1,su=2,zn=3,Qn=0,Ve=1,Ze=2,ii=0,Hi=1,en=2,Mc=3,bc=4,ou=5,Mi=100,au=101,lu=102,cu=103,hu=104,uu=200,fu=201,du=202,pu=203,Ho=204,Wo=205,mu=206,gu=207,xu=208,_u=209,vu=210,yu=211,Mu=212,bu=213,Su=214,ba=0,Sa=1,Ta=2,Wi=3,wa=4,Ea=5,Aa=6,Ca=7,Sc=0,Tu=1,wu=2,ri=0,Eu=1,Au=2,Cu=3,Ra=4,Ru=5,Iu=6,Pu=7;var Tc=300,Ki=301,ji=302,Vr=303,Ia=304,Ys=306,dn=1e3,yi=1001,Xo=1002,qe=1003,Du=1004;var Zs=1005;var Ne=1006,Pa=1007;var kn=1008,wc=1008,Dn=1009,Ec=1010,Ac=1011,Gr=1012,Da=1013,Ri=1014,Ln=1015,gn=1016,La=1017,Ua=1018,Hr=1020,Cc=35902,Rc=35899,Ic=1021,Pc=1022,nn=1023,Cr=1026,Wr=1027,Xr=1028,Na=1029,Dc=1030,Fa=1031;var Ba=1033,Js=33776,$s=33777,Ks=33778,js=33779,Oa=35840,za=35841,ka=35842,Va=35843,Ga=36196,Ha=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,tl=37817,el=37818,nl=37819,il=37820,rl=37821,sl=36492,ol=36494,al=36495,ll=36283,cl=36284,hl=36285,ul=36286;var Ts=2300,qo=2301,Go=2302,uc=2400,fc=2401,dc=2402;var Lu=3200,Uu=3201;var Lc=0,Nu=1,Un="",Oe="srgb",Xi="srgb-linear",ws="linear",ue="srgb";var Gi=7680;var pc=519,Fu=512,Bu=513,Ou=514,Uc=515,zu=516,ku=517,Vu=518,Gu=519,Yo=35044;var Nc="300 es",wn=2e3,Es=2001;var ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,ys=Math.PI/180,Rr=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Fc(i,t){return(i%t+t)%t}function pd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function md(i,t,e){return i!==t?(e-i)/(t-i):0}function Ms(i,t,e){return(1-e)*i+e*t}function gd(i,t,e,n){return Ms(i,t,1-Math.exp(-e*n))}function xd(i,t=1){return t-Math.abs(Fc(i,t*2)-t)}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Md(i,t){return i+Math.random()*(t-i)}function bd(i){return i*(.5-Math.random())}function Sd(i){i!==void 0&&(wh=i);let t=wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Td(i){return i*ys}function wd(i){return i*Rr}function Ed(i){return(i&i-1)===0&&i!==0}function Ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),p=o((t-n)/2),f=s((n-t)/2),x=o((n-t)/2);switch(r){case"XYX":i.set(a*h,c*d,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bc={DEG2RAD:ys,RAD2DEG:Rr,generateUUID:Kn,clamp:Xt,euclideanModulo:Fc,mapLinear:pd,inverseLerp:md,lerp:Ms,damp:gd,pingpong:xd,smoothstep:_d,smootherstep:vd,randInt:yd,randFloat:Md,randFloatSpread:bd,seededRandom:Sd,degToRad:Td,radToDeg:wd,isPowerOfTwo:Ed,ceilPowerOfTwo:Ad,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Rd,normalize:ce,denormalize:Tn},Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3],p=s[o+0],f=s[o+1],x=s[o+2],g=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(d!==g||c!==p||l!==f||h!==x){let m=1-a,u=c*p+l*f+h*x+d*g,T=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let y=Math.sqrt(w),b=Math.atan2(y,u*T);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let S=a*T;if(c=c*m+p*S,l=l*m+f*S,h=h*m+x*S,d=d*m+g*S,m===1-a){let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[o],p=s[o+1],f=s[o+2],x=s[o+3];return t[e]=a*x+h*d+c*f-l*p,t[e+1]=c*x+h*p+l*d-a*f,t[e+2]=l*x+h*f+a*p-c*d,t[e+3]=h*x-a*d-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),d=a(s/2),p=c(n/2),f=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=p*h*d+l*f*x,this._y=l*f*d-p*h*x,this._z=l*h*x+p*f*d,this._w=l*h*d-p*f*x;break;case"YXZ":this._x=p*h*d+l*f*x,this._y=l*f*d-p*h*x,this._z=l*h*x-p*f*d,this._w=l*h*d+p*f*x;break;case"ZXY":this._x=p*h*d-l*f*x,this._y=l*f*d+p*h*x,this._z=l*h*x+p*f*d,this._w=l*h*d-p*f*x;break;case"ZYX":this._x=p*h*d-l*f*x,this._y=l*f*d+p*h*x,this._z=l*h*x-p*f*d,this._w=l*h*d+p*f*x;break;case"YZX":this._x=p*h*d+l*f*x,this._y=l*f*d+p*h*x,this._z=l*h*x-p*f*d,this._w=l*h*d-p*f*x;break;case"XZY":this._x=p*h*d-l*f*x,this._y=l*f*d-p*h*x,this._z=l*h*x+p*f*d,this._w=l*h*d+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=r+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new O,Eh=new ei,qt=class i{constructor(t,e,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],f=n[5],x=n[8],g=r[0],m=r[3],u=r[6],T=r[1],w=r[4],S=r[7],y=r[2],b=r[5],C=r[8];return s[0]=o*g+a*T+c*y,s[3]=o*m+a*w+c*b,s[6]=o*u+a*S+c*C,s[1]=l*g+h*T+d*y,s[4]=l*m+h*w+d*b,s[7]=l*u+h*S+d*C,s[2]=p*g+f*T+x*y,s[5]=p*m+f*w+x*b,s[8]=p*u+f*S+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,p=a*c-h*s,f=l*s-o*c,x=e*d+n*p+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=d*g,t[1]=(r*l-h*n)*g,t[2]=(a*n-r*o)*g,t[3]=p*g,t[4]=(h*e-r*c)*g,t[5]=(r*s-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new qt;function Oc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=As("canvas");return i.style.display="block",i}var Ah={};function Ir(i){i in Ah||(Ah[i]=!0,console.warn(i))}function Wu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Ch=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(r.r=jn(r.r),r.g=jn(r.g),r.b=jn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Un?ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var se=Id();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,Zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=As("canvas")),hr.width=t.width,hr.height=t.height;let r=hr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=jn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pd=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zl(r[o].image)):s.push(zl(r[o]))}else s=zl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dd=0,kl=new O,Qe=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,r=yi,s=Ne,o=kn,a=nn,c=Dn,l=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Kn(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Tc;Qe.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],x=c[9],g=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,S=(f+1)/2,y=(u+1)/2,b=(h+p)/4,C=(d+g)/4,R=(x+m)/4;return w>S&&w>y?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=b/n,s=C/n):S>y?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=b/r,s=R/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=C/s,r=R/s),this.set(n,r,s,e),this}let T=Math.sqrt((m-x)*(m-x)+(d-g)*(d-g)+(p-h)*(p-h));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(d-g)/T,this.z=(p-h)/T,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new Qe(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends Qe{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=qe,this.minFilter=qe,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends Qe{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=qe,this.minFilter=qe,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),go.subVectors(this.max,cs),ur.subVectors(t.a,cs),fr.subVectors(t.b,cs),dr.subVectors(t.c,cs),pi.subVectors(fr,ur),mi.subVectors(dr,fr),Oi.subVectors(ur,dr);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Oi.z,Oi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Oi.z,0,-Oi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Oi.y,Oi.x,0];return!Vl(e,ur,fr,dr,go)||(e=[1,0,0,0,1,0,0,0,1],!Vl(e,ur,fr,dr,go))?!1:(xo.crossVectors(pi,mi),e=[xo.x,xo.y,xo.z],Vl(e,ur,fr,dr,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new O,new O,new O,new O,new O,new O,new O,new O],Mn=new O,mo=new Bn,ur=new O,fr=new O,dr=new O,pi=new O,mi=new O,Oi=new O,cs=new O,go=new O,xo=new O,zi=new O;function Vl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){zi.fromArray(i,s);let a=r.x*Math.abs(zi.x)+r.y*Math.abs(zi.y)+r.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ld=new Bn,hs=new O,Gl=new O,On=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(hs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Gl)),this.expandByPoint(hs.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xn=new O,Hl=new O,_o=new O,gi=new O,Wl=new O,vo=new O,Xl=new O,Dr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Hl.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Hl);let s=t.distanceTo(e)*.5,o=-this.direction.dot(_o),a=gi.dot(this.direction),c=-gi.dot(_o),l=gi.lengthSq(),h=Math.abs(1-o*o),d,p,f,x;if(h>0)if(d=o*c-a,p=o*a-c,x=s*h,d>=0)if(p>=-x)if(p<=x){let g=1/h;d*=g,p*=g,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-x?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l):p<=x?(d=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Hl).addScaledVector(_o,p),f}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),r=Xn.dot(Xn)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),h>=0?(s=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,r,s){Wl.subVectors(e,t),vo.subVectors(n,t),Xl.crossVectors(Wl,vo);let o=this.direction.dot(Xl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let c=a*this.direction.dot(vo.crossVectors(gi,vo));if(c<0)return null;let l=a*this.direction.dot(Wl.cross(gi));if(l<0||c+l>o)return null;let h=-a*gi.dot(Xl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,r,s,o,a,c,l,h,d,p,f,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,d,p,f,x,g,m)}set(t,e,n,r,s,o,a,c,l,h,d,p,f,x,g,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=x,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/pr.setFromMatrixColumn(t,0).length(),s=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let p=o*h,f=o*d,x=a*h,g=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+x*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,f=c*d,x=l*h,g=l*d;e[0]=p+g*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=g+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,f=c*d,x=l*h,g=l*d;e[0]=p-g*a,e[4]=-o*d,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,f=o*d,x=a*h,g=a*d;e[0]=c*h,e[4]=x*l-f,e[8]=p*l+g,e[1]=c*d,e[5]=g*l+p,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-p*d,e[8]=x*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+x,e[10]=p-g*d}else if(t.order==="XZY"){let p=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+g,e[5]=o*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=a*h,e[10]=g*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Nd)}lookAt(t,e,n){let r=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),xi.crossVectors(n,on),xi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),xi.crossVectors(n,on)),xi.normalize(),yo.crossVectors(on,xi),r[0]=xi.x,r[4]=yo.x,r[8]=on.x,r[1]=xi.y,r[5]=yo.y,r[9]=on.y,r[2]=xi.z,r[6]=yo.z,r[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],f=n[13],x=n[2],g=n[6],m=n[10],u=n[14],T=n[3],w=n[7],S=n[11],y=n[15],b=r[0],C=r[4],R=r[8],v=r[12],M=r[1],I=r[5],B=r[9],V=r[13],X=r[2],W=r[6],H=r[10],at=r[14],$=r[3],pt=r[7],_t=r[11],Ut=r[15];return s[0]=o*b+a*M+c*X+l*$,s[4]=o*C+a*I+c*W+l*pt,s[8]=o*R+a*B+c*H+l*_t,s[12]=o*v+a*V+c*at+l*Ut,s[1]=h*b+d*M+p*X+f*$,s[5]=h*C+d*I+p*W+f*pt,s[9]=h*R+d*B+p*H+f*_t,s[13]=h*v+d*V+p*at+f*Ut,s[2]=x*b+g*M+m*X+u*$,s[6]=x*C+g*I+m*W+u*pt,s[10]=x*R+g*B+m*H+u*_t,s[14]=x*v+g*V+m*at+u*Ut,s[3]=T*b+w*M+S*X+y*$,s[7]=T*C+w*I+S*W+y*pt,s[11]=T*R+w*B+S*H+y*_t,s[15]=T*v+w*V+S*at+y*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],f=t[14],x=t[3],g=t[7],m=t[11],u=t[15];return x*(+s*c*d-r*l*d-s*a*p+n*l*p+r*a*f-n*c*f)+g*(+e*c*f-e*l*p+s*o*p-r*o*f+r*l*h-s*c*h)+m*(+e*l*d-e*a*f-s*o*d+n*o*f+s*a*h-n*l*h)+u*(-r*a*h-e*c*d+e*a*p+r*o*d-n*o*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],f=t[11],x=t[12],g=t[13],m=t[14],u=t[15],T=d*m*l-g*p*l+g*c*f-a*m*f-d*c*u+a*p*u,w=x*p*l-h*m*l-x*c*f+o*m*f+h*c*u-o*p*u,S=h*g*l-x*d*l+x*a*f-o*g*f-h*a*u+o*d*u,y=x*d*c-h*g*c-x*a*p+o*g*p+h*a*m-o*d*m,b=e*T+n*w+r*S+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return t[0]=T*C,t[1]=(g*p*s-d*m*s-g*r*f+n*m*f+d*r*u-n*p*u)*C,t[2]=(a*m*s-g*c*s+g*r*l-n*m*l-a*r*u+n*c*u)*C,t[3]=(d*c*s-a*p*s-d*r*l+n*p*l+a*r*f-n*c*f)*C,t[4]=w*C,t[5]=(h*m*s-x*p*s+x*r*f-e*m*f-h*r*u+e*p*u)*C,t[6]=(x*c*s-o*m*s-x*r*l+e*m*l+o*r*u-e*c*u)*C,t[7]=(o*p*s-h*c*s+h*r*l-e*p*l-o*r*f+e*c*f)*C,t[8]=S*C,t[9]=(x*d*s-h*g*s-x*n*f+e*g*f+h*n*u-e*d*u)*C,t[10]=(o*g*s-x*a*s+x*n*l-e*g*l-o*n*u+e*a*u)*C,t[11]=(h*a*s-o*d*s-h*n*l+e*d*l+o*n*f-e*a*f)*C,t[12]=y*C,t[13]=(h*g*r-x*d*r+x*n*p-e*g*p-h*n*m+e*d*m)*C,t[14]=(x*a*r-o*g*r-x*n*c+e*g*c+o*n*m-e*a*m)*C,t[15]=(o*d*r-h*a*r+h*n*c-e*d*c-o*n*p+e*a*p)*C,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,p=s*l,f=s*h,x=s*d,g=o*h,m=o*d,u=a*d,T=c*l,w=c*h,S=c*d,y=n.x,b=n.y,C=n.z;return r[0]=(1-(g+u))*y,r[1]=(f+S)*y,r[2]=(x-w)*y,r[3]=0,r[4]=(f-S)*b,r[5]=(1-(p+u))*b,r[6]=(m+T)*b,r[7]=0,r[8]=(x+w)*C,r[9]=(m-T)*C,r[10]=(1-(p+g))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),a=pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],bn.copy(this);let l=1/s,h=1/o,d=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=wn,c=!1){let l=this.elements,h=2*s/(e-t),d=2*s/(n-r),p=(e+t)/(e-t),f=(n+r)/(n-r),x,g;if(c)x=s/(o-s),g=o*s/(o-s);else if(a===wn)x=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Es)x=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=wn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-r),p=-(e+t)/(e-t),f=-(n+r)/(n-r),x,g;if(c)x=1/(o-s),g=o/(o-s);else if(a===wn)x=-2/(o-s),g=-(o+s)/(o-s);else if(a===Es)x=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new O,bn=new le,Ud=new O(0,0,0),Nd=new O(1,1,1),xi=new O,yo=new O,on=new O,Ih=new le,Ph=new ei,En=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,Dh=new O,mr=new ei,qn=new le,Mo=new O,us=new O,Bd=new O,Od=new ei,Lh=new O(1,0,0),Uh=new O(0,1,0),Nh=new O(0,0,1),Fh={type:"added"},zd={type:"removed"},gr={type:"childadded",child:null},ql={type:"childremoved",child:null},ge=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new En,n=new ei,r=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new le},normalMatrix:{value:new qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(us,Mo,this.up):qn.lookAt(Mo,us,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(qn),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};ge.DEFAULT_UP=new O(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new O,Yn=new O,Yl=new O,Zn=new O,xr=new O,_r=new O,Bh=new O,Zl=new O,Jl=new O,$l=new O,Kl=new he,jl=new he,Ql=new he,Jn=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Sn.subVectors(t,e),r.cross(Sn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Sn.subVectors(r,e),Yn.subVectors(n,e),Yl.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(Yn),c=Sn.dot(Yl),l=Yn.dot(Yn),h=Yn.dot(Yl),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let p=1/d,f=(l*c-a*h)*p,x=(o*h-a*c)*p;return s.set(1-f-x,x,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Kl,s.x),o.addScaledVector(jl,s.y),o.addScaledVector(Ql,s.z),o}static isFrontFacing(t,e,n,r){return Sn.subVectors(n,e),Yn.subVectors(t,e),Sn.cross(Yn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;xr.subVectors(r,n),_r.subVectors(s,n),Zl.subVectors(t,n);let c=xr.dot(Zl),l=_r.dot(Zl);if(c<=0&&l<=0)return e.copy(n);Jl.subVectors(t,r);let h=xr.dot(Jl),d=_r.dot(Jl);if(h>=0&&d<=h)return e.copy(r);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(xr,o);$l.subVectors(t,s);let f=xr.dot($l),x=_r.dot($l);if(x>=0&&f<=x)return e.copy(s);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(_r,a);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return Bh.subVectors(s,r),a=(d-h)/(d-h+(f-x)),e.copy(r).addScaledVector(Bh,a);let u=1/(m+g+p);return o=g*u,a=p*u,e.copy(n).addScaledVector(xr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},bo={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=se.workingColorSpace){if(t=Fc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=tc(o,s,t+1/3),this.g=tc(o,s,t),this.b=tc(o,s,t-1/3)}return se.colorSpaceToWorking(this,r),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return se.workingToColorSpace(Xe.copy(this),t),Math.round(Xt(Xe.r*255,0,255))*65536+Math.round(Xt(Xe.g*255,0,255))*256+Math.round(Xt(Xe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,r=Xe.g,s=Xe.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Oe){se.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,r=Xe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(bo);let n=Ms(_i.h,bo.h,e),r=Ms(_i.s,bo.s,e),s=Ms(_i.l,bo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Lt;Lt.NAMES=Xu;var kd=0,An=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Hi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Wo,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ie=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$n=Vd();function Vd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Gd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Xt(i,-65504,65504),$n.floatView[0]=i;let t=$n.uint32View[0],e=t>>23&511;return $n.baseTable[e]+((t&8388607)>>$n.shiftTable[e])}function Hd(i){let t=i>>10;return $n.uint32View[0]=$n.mantissaTable[$n.offsetTable[t]+(i&1023)]+$n.exponentTable[t],$n.floatView[0]}var Is=class{static toHalfFloat(t){return Gd(t)}static fromHalfFloat(t){return Hd(t)}},Ae=new O,So=new Ct,Wd=0,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yo&&(t.usage=this.usage),t}};var Ps=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xd=0,fn=new le,ec=new ge,vr=new O,an=new Bn,fs=new Bn,Ue=new O,fe=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oc(t)?Ds:Ps)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(an.min,fs.min),an.expandByPoint(Ue),Ue.addVectors(an.max,fs.max),an.expandByPoint(Ue)):(an.expandByPoint(fs.min),an.expandByPoint(fs.max))}an.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ue.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ue));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(t,l),Ue.add(vr)),r=Math.max(r,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new O,c[R]=new O;let l=new O,h=new O,d=new O,p=new Ct,f=new Ct,x=new Ct,g=new O,m=new O;function u(R,v,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,M),p.fromBufferAttribute(s,R),f.fromBufferAttribute(s,v),x.fromBufferAttribute(s,M),h.sub(l),d.sub(l),f.sub(p),x.sub(p);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(g),a[v].add(g),a[M].add(g),c[R].add(m),c[v].add(m),c[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,v=T.length;R<v;++R){let M=T[R],I=M.start,B=M.count;for(let V=I,X=I+B;V<X;V+=3)u(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let w=new O,S=new O,y=new O,b=new O;function C(R){y.fromBufferAttribute(r,R),b.copy(y);let v=a[R];w.copy(v),w.sub(y.multiplyScalar(y.dot(v))).normalize(),S.crossVectors(b,v);let I=S.dot(c[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,I)}for(let R=0,v=T.length;R<v;++R){let M=T[R],I=M.start,B=M.count;for(let V=I,X=I+B;V<X;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let p=0,f=t.count;p<f;p+=3){let x=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h),f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let u=0;u<h;u++)p[x++]=l[f++]}return new Re(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let p=l[h],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new le,ki=new Dr,To=new On,zh=new O,wo=new O,Eo=new O,Ao=new O,nc=new O,Co=new O,kh=new O,Ro=new O,de=class extends ge{constructor(t=new fe,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Co.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(nc.fromBufferAttribute(d,t),o?Co.addScaledVector(nc,h):Co.addScaledVector(nc.sub(e),h))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),ki.copy(t.ray).recast(t.near),!(To.containsPoint(ki.origin)===!1&&(ki.intersectSphere(To,zh)===null||ki.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Oh.copy(s).invert(),ki.copy(t.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let m=p[x],u=o[m.materialIndex],T=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=T,y=w;S<y;S+=3){let b=a.getX(S),C=a.getX(S+1),R=a.getX(S+2);r=Io(this,u,t,n,l,h,d,b,C,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,u=g;m<u;m+=3){let T=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);r=Io(this,o,t,n,l,h,d,T,w,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let m=p[x],u=o[m.materialIndex],T=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=T,y=w;S<y;S+=3){let b=S,C=S+1,R=S+2;r=Io(this,u,t,n,l,h,d,b,C,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,u=g;m<u;m+=3){let T=m,w=m+1,S=m+2;r=Io(this,o,t,n,l,h,d,T,w,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function qd(i,t,e,n,r,s,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Qn,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ro);return l<e.near||l>e.far?null:{distance:l,point:Ro.clone(),object:i}}function Io(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,wo),i.getVertexPosition(c,Eo),i.getVertexPosition(l,Ao);let h=qd(i,t,e,n,wo,Eo,Ao,kh);if(h){let d=new O;Jn.getBarycoord(kh,wo,Eo,Ao,d),r&&(h.uv=Jn.getInterpolatedAttribute(r,a,c,l,d,new Ct)),s&&(h.uv1=Jn.getInterpolatedAttribute(s,a,c,l,d,new Ct)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,c,l,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new O,materialIndex:0};Jn.getNormal(wo,Eo,Ao,p.normal),h.face=p,h.barycoord=d}return h}var Me=class i extends fe{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],p=0,f=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function x(g,m,u,T,w,S,y,b,C,R,v){let M=S/C,I=y/R,B=S/2,V=y/2,X=b/2,W=C+1,H=R+1,at=0,$=0,pt=new O;for(let _t=0;_t<H;_t++){let Ut=_t*I-V;for(let St=0;St<W;St++){let ie=St*M-B;pt[g]=ie*T,pt[m]=Ut*w,pt[u]=X,l.push(pt.x,pt.y,pt.z),pt[g]=0,pt[m]=0,pt[u]=b>0?1:-1,h.push(pt.x,pt.y,pt.z),d.push(St/C),d.push(1-_t/R),at+=1}}for(let _t=0;_t<R;_t++)for(let Ut=0;Ut<C;Ut++){let St=p+Ut+W*_t,ie=p+Ut+W*(_t+1),Dt=p+(Ut+1)+W*(_t+1),ee=p+(Ut+1)+W*_t;c.push(St,ie,ee),c.push(ie,Dt,ee),$+=6}a.addGroup(f,$,v),f+=$,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let r in n)t[r]=n[r]}return t}function Yd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var qu={clone:Qi,merge:Je},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ls=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new O,Vh=new Ct,Gh=new Ct,me=class extends Ls{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Gh),e.subVectors(Gh,Vh)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ys*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yr=-90,Mr=1,Ko=class extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new me(yr,Mr,t,e);r.layers=this.layers,this.add(r);let s=new me(yr,Mr,t,e);s.layers=this.layers,this.add(s);let o=new me(yr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new me(yr,Mr,t,e);a.layers=this.layers,this.add(a);let c=new me(yr,Mr,t,e);c.layers=this.layers,this.add(c);let l=new me(yr,Mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Us=class extends Qe{constructor(t=[],e=Ki,n,r,s,o,a,c,l,h){super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jo=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Us(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Me(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:ii});s.uniforms.tEquirect.value=e;let o=new de(r,s),a=e.minFilter;return e.minFilter===kn&&(e.minFilter=Ne),new Ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},ln=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),u=this._getHandJoint(l,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&p>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($d)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qi=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ze=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ns=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new O,Ur=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nr=class extends An{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},br,ds=new O,Sr=new O,Tr=new O,wr=new Ct,ps=new Ct,Yu=new le,Po=new O,ms=new O,Do=new O,Hh=new Ct,ic=new Ct,Wh=new Ct,Fs=class extends ge{constructor(t=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ns(e,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new Ur(n,3,0,!1)),br.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=br,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-Tr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Lo(Po.set(-.5,-.5,0),Tr,o,Sr,r,s),Lo(ms.set(.5,-.5,0),Tr,o,Sr,r,s),Lo(Do.set(.5,.5,0),Tr,o,Sr,r,s),Hh.set(0,0),ic.set(1,0),Wh.set(1,1);let a=t.ray.intersectTriangle(Po,ms,Do,!1,ds);if(a===null&&(Lo(ms.set(-.5,.5,0),Tr,o,Sr,r,s),ic.set(0,1),a=t.ray.intersectTriangle(Po,Do,ms,!1,ds),a===null))return;let c=t.ray.origin.distanceTo(ds);c<t.near||c>t.far||e.push({distance:c,point:ds.clone(),uv:Jn.getInterpolation(ds,Po,ms,Do,Hh,ic,Wh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lo(i,t,e,n,r,s){wr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ps.x=s*wr.x-r*wr.y,ps.y=r*wr.x+s*wr.y):ps.copy(wr),i.copy(t),i.x+=ps.x,i.y+=ps.y,i.applyMatrix4(Yu)}var Cn=class extends Qe{constructor(t=null,e=1,n=1,r,s,o,a,c,l=qe,h=qe,d,p){super(null,o,a,c,l,h,r,s,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class extends Re{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new le,Xh=new le,Uo=[],qh=new Bn,Kd=new le,gs=new de,xs=new On,pn=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),qh.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),xs.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),Xh.multiplyMatrices(n,Er),gs.matrixWorld=Xh,gs.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){let c=Uo[o];c.instanceId=s,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cn(new Float32Array(r*this.count),r,this.count,Xr,Ln));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rc=new O,jd=new O,Qd=new qt,Fn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=rc.subVectors(n,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(rc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qd.getNormalMatrix(t),r=this.coplanarPoint(rc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new On,tp=new Ct(.5,.5),No=new O,Fr=class{constructor(t=new Fn,e=new Fn,n=new Fn,r=new Fn,s=new Fn,o=new Fn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],p=s[6],f=s[7],x=s[8],g=s[9],m=s[10],u=s[11],T=s[12],w=s[13],S=s[14],y=s[15];if(r[0].setComponents(l-o,f-h,u-x,y-T).normalize(),r[1].setComponents(l+o,f+h,u+x,y+T).normalize(),r[2].setComponents(l+a,f+d,u+g,y+w).normalize(),r[3].setComponents(l-a,f-d,u-g,y-w).normalize(),n)r[4].setComponents(c,p,m,S).normalize(),r[5].setComponents(l-c,f-p,u-m,y-S).normalize();else if(r[4].setComponents(l-c,f-p,u-m,y-S).normalize(),e===wn)r[5].setComponents(l+c,f+p,u+m,y+S).normalize();else if(e===Es)r[5].setComponents(c,p,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=tp.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(No.x=r.normal.x>0?t.max.x:t.min.x,No.y=r.normal.y>0?t.max.y:t.min.y,No.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qo=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ta=new O,ea=new O,Yh=new le,_s=new Dr,Fo=new On,sc=new O,Zh=new O,na=class extends ge{constructor(t=new fe,e=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ta.fromBufferAttribute(e,r-1),ea.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Fo.radius+=s,t.ray.intersectsSphere(Fo)===!1)return;Yh.copy(r).invert(),_s.copy(t.ray).applyMatrix4(Yh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let u=h.getX(g),T=h.getX(g+1),w=Bo(this,t,_s,c,u,T,g);w&&e.push(w)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),u=Bo(this,t,_s,c,g,m,x-1);u&&e.push(u)}}else{let f=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let u=Bo(this,t,_s,c,g,g+1,g);u&&e.push(u)}if(this.isLineLoop){let g=Bo(this,t,_s,c,x-1,f,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Bo(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(ta.fromBufferAttribute(a,r),ea.fromBufferAttribute(a,s),e.distanceSqToSegment(ta,ea,sc,Zh)>n)return;sc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sc);if(!(l<t.near||l>t.far))return{distance:l,point:Zh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jh=new O,$h=new O,Bs=class extends na{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Jh.fromBufferAttribute(e,r),$h.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Jh.distanceTo($h);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Si=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kh=new le,mc=new Dr,Oo=new On,zo=new O,Rn=class extends ge{constructor(t=new fe,e=new Si){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Oo.radius+=s,t.ray.intersectsSphere(Oo)===!1)return;Kh.copy(r).invert(),mc.copy(t.ray).applyMatrix4(Kh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=p,g=f;x<g;x++){let m=l.getX(x);zo.fromBufferAttribute(d,m),jh(zo,m,c,r,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=p,g=f;x<g;x++)zo.fromBufferAttribute(d,x),jh(zo,x,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function jh(i,t,e,n,r,s,o){let a=mc.distanceSqToPoint(i);if(a<e){let c=new O;mc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var In=class extends Qe{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends Qe{constructor(t,e,n=Ri,r,s,o,a=qe,c=qe,l,h=Cr,d=1){if(h!==Cr&&h!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Os=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Pn=class i extends fe{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],p=[],f=[],x=0,g=[],m=n/2,u=0;T(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function T(){let S=new O,y=new O,b=0,C=(e-t)/n;for(let R=0;R<=s;R++){let v=[],M=R/s,I=M*(e-t)+t;for(let B=0;B<=r;B++){let V=B/r,X=V*c+a,W=Math.sin(X),H=Math.cos(X);y.x=I*W,y.y=-M*n+m,y.z=I*H,d.push(y.x,y.y,y.z),S.set(W,C,H).normalize(),p.push(S.x,S.y,S.z),f.push(V,1-M),v.push(x++)}g.push(v)}for(let R=0;R<r;R++)for(let v=0;v<s;v++){let M=g[v][R],I=g[v+1][R],B=g[v+1][R+1],V=g[v][R+1];(t>0||v!==0)&&(h.push(M,I,V),b+=3),(e>0||v!==s-1)&&(h.push(I,B,V),b+=3)}l.addGroup(u,b,0),u+=b}function w(S){let y=x,b=new Ct,C=new O,R=0,v=S===!0?t:e,M=S===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),x++;let I=x;for(let B=0;B<=r;B++){let X=B/r*c+a,W=Math.cos(X),H=Math.sin(X);C.x=v*H,C.y=m*M,C.z=v*W,d.push(C.x,C.y,C.z),p.push(0,M,0),b.x=W*.5+.5,b.y=H*.5*M+.5,f.push(b.x,b.y),x++}for(let B=0;B<r;B++){let V=y+B,X=I+B;S===!0?h.push(X,X+1,V):h.push(X+1,X,V),R+=3}l.addGroup(u,R,S===!0?1:2),u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,f=(o-h)/p;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Ct:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,r=[],s=[],o=[],a=new O,c=new le;for(let f=0;f<=t;f++){let x=f/t;r[f]=this.getTangentAt(x,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Xt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Xt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let x=1;x<=t;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],f*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zs=class extends mn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*d+this.aX,l=p*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ia=class extends zs{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;p*=h,f*=h,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var ko=new O,oc=new kc,ac=new kc,lc=new kc,Ti=class extends mn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new O){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(ko.subVectors(r[0],r[1]).add(r[0]),l=ko);let d=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ko.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),oc.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,x,g,m),ac.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,x,g,m),lc.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),ac.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),lc.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(oc.calc(c),ac.calc(c),lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qh(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function ep(i,t){let e=1-i;return e*e*t}function np(i,t){return 2*(1-i)*i*t}function ip(i,t){return i*i*t}function bs(i,t,e,n){return ep(i,t)+np(i,e)+ip(i,n)}function rp(i,t){let e=1-i;return e*e*e*t}function sp(i,t){let e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function ap(i,t){return i*i*i*t}function Ss(i,t,e,n,r){return rp(i,t)+sp(i,e)+op(i,n)+ap(i,r)}var ra=class extends mn{constructor(t=new Ct,e=new Ct,n=new Ct,r=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,r.x,s.x,o.x,a.x),Ss(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends mn{constructor(t=new O,e=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new O){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,r.x,s.x,o.x,a.x),Ss(t,r.y,s.y,o.y,a.y),Ss(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends mn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends mn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends mn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(bs(t,r.x,s.x,o.x),bs(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ks=class extends mn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(bs(t,r.x,s.x,o.x),bs(t,r.y,s.y,o.y),bs(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Qh(a,c.x,l.x,h.x,d.x),Qh(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Ct().fromArray(r))}return this}},lp=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:Ti,CubicBezierCurve:ra,CubicBezierCurve3:sa,EllipseCurve:zs,LineCurve:oa,LineCurve3:aa,QuadraticBezierCurve:la,QuadraticBezierCurve3:ks,SplineCurve:ca});var Vs=class i extends fe{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Xt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,d=new O,p=new Ct,f=new O,x=new O,g=new O,m=0,u=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,u=t[T+1].y-t[T].y,f.x=u*1,f.y=-m,f.z=u*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[T+1].x-t[T].x,u=t[T+1].y-t[T].y,f.x=u*1,f.y=-m,f.z=u*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let T=0;T<=e;T++){let w=n+T*h*r,S=Math.sin(w),y=Math.cos(w);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*S,d.y=t[b].y,d.z=t[b].x*y,o.push(d.x,d.y,d.z),p.x=T/e,p.y=b/(t.length-1),a.push(p.x,p.y);let C=c[3*b+0]*S,R=c[3*b+1],v=c[3*b+0]*y;l.push(C,R,v)}}for(let T=0;T<e;T++)for(let w=0;w<t.length-1;w++){let S=w+T*t.length,y=S,b=S+t.length,C=S+t.length+1,R=S+1;s.push(y,b,R),s.push(C,R,b)}this.setIndex(s),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ke=class i extends fe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,d=t/a,p=e/c,f=[],x=[],g=[],m=[];for(let u=0;u<h;u++){let T=u*p-o;for(let w=0;w<l;w++){let S=w*d-s;x.push(S,-T,0),g.push(0,0,1),m.push(w/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let T=0;T<a;T++){let w=T+l*u,S=T+l*(u+1),y=T+1+l*(u+1),b=T+1+l*u;f.push(w,S,b),f.push(S,y,b)}this.setIndex(f),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gs=class i extends fe{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],h=[],d=t,p=(e-t)/r,f=new O,x=new Ct;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){let u=s+m/n*o;f.x=d*Math.cos(u),f.y=d*Math.sin(u),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}d+=p}for(let g=0;g<r;g++){let m=g*(n+1);for(let u=0;u<n;u++){let T=u+m,w=T,S=T+n+1,y=T+n+2,b=T+1;a.push(w,S,b),a.push(S,y,b)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Br=class i extends fe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new O,p=new O,f=[],x=[],g=[],m=[];for(let u=0;u<=n;u++){let T=[],w=u/n,S=0;u===0&&o===0?S=.5/e:u===n&&c===Math.PI&&(S=-.5/e);for(let y=0;y<=e;y++){let b=y/e;d.x=-t*Math.cos(r+b*s)*Math.sin(o+w*a),d.y=t*Math.cos(o+w*a),d.z=t*Math.sin(r+b*s)*Math.sin(o+w*a),x.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(b+S,1-w),T.push(l++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<e;T++){let w=h[u][T+1],S=h[u][T],y=h[u+1][T],b=h[u+1][T+1];(u!==0||o>0)&&f.push(w,S,b),(u!==n-1||c<Math.PI)&&f.push(S,y,b)}this.setIndex(f),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zi=class i extends fe{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new O,d=new O,p=new O;for(let f=0;f<=n;f++)for(let x=0;x<=r;x++){let g=x/r*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(x/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=r;x++){let g=(r+1)*f+x-1,m=(r+1)*(f-1)+x-1,u=(r+1)*(f-1)+x,T=(r+1)*f+x;o.push(g,m,T),o.push(m,u,T)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hs=class i extends fe{constructor(t=new ks(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Ct,h=new O,d=[],p=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function g(){for(let w=0;w<e;w++)m(w);m(s===!1?e:0),T(),u()}function m(w){h=t.getPointAt(w/e,h);let S=o.normals[w],y=o.binormals[w];for(let b=0;b<=r;b++){let C=b/r*Math.PI*2,R=Math.sin(C),v=-Math.cos(C);c.x=v*S.x+R*y.x,c.y=v*S.y+R*y.y,c.z=v*S.z+R*y.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function u(){for(let w=1;w<=e;w++)for(let S=1;S<=r;S++){let y=(r+1)*(w-1)+(S-1),b=(r+1)*w+(S-1),C=(r+1)*w+S,R=(r+1)*(w-1)+S;x.push(y,b,R),x.push(b,C,R)}}function T(){for(let w=0;w<=e;w++)for(let S=0;S<=r;S++)l.x=w/e,l.y=S/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new lp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var wi=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ws=class extends wi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Or=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ji=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ua=class extends Ji{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:s=t,a=2*e-n;break;case dc:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fc:o=t,c=2*n-e;break;case dc:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(n-e)/(r-e),g=x*x,m=g*x,u=-p*m+2*p*g-p*x,T=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*x+1,w=(-1-f)*m+(1.5+f)*g+.5*x,S=f*m-f*g;for(let y=0;y!==a;++y)s[y]=u*o[h+y]+T*o[l+y]+w*o[c+y]+S*o[d+y];return s}},fa=class extends Ji{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(r-e),d=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*d+o[c+p]*h;return s}},da=class extends Ji{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},cn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&cp(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Go,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let d=a*n,p=d-n,f=d+n;for(let x=0;x!==n;++x){let g=e[d+x];if(g!==e[p+x]||g!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=qo;var Ei=class extends cn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Ts;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends cn{constructor(t,e,n,r){super(t,e,n,r)}};pa.prototype.ValueTypeName="color";var ma=class extends cn{constructor(t,e,n,r){super(t,e,n,r)}};ma.prototype.ValueTypeName="number";var ga=class extends Ji{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)ei.slerpFlat(s,0,o,l-a,o,l,c);return s}},Xs=class extends cn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends cn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Ts;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends cn{constructor(t,e,n,r){super(t,e,n,r)}};xa.prototype.ValueTypeName="vector";var _a=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],x=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zu=new _a,va=class{constructor(t){this.manager=t!==void 0?t:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qs=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new le,tu=new O,eu=new O,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nu=new le,vs=new O,hc=new O,gc=class extends ya{constructor(){super(new me(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(vs),hc.copy(n.position),hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hc),n.updateMatrixWorld(),r.makeTranslation(-vs.x,-vs.y,-vs.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu,n.coordinateSystem,n.reversedDepth)}},kr=class extends zr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ni=class extends Ls{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends ya{constructor(){super(new ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ma=class extends me{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vc="\\[\\]\\.:\\/",hp=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",up="[^"+Vc.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Gc),dp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),gp=new RegExp("^"+fp+dp+pp+mp+"$"),xp=["material","materials","bones","map"],_c=class{constructor(t,e,n){let r=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);xp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=_c;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);var $i=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function Hc(i,t,e,n){let r=_p(n);switch(e){case Ic:return i*t;case Xr:return i*t/r.components*r.byteLength;case Na:return i*t/r.components*r.byteLength;case Dc:return i*t*2/r.components*r.byteLength;case Fa:return i*t*2/r.components*r.byteLength;case Pc:return i*t*3/r.components*r.byteLength;case nn:return i*t*4/r.components*r.byteLength;case Ba:return i*t*4/r.components*r.byteLength;case Js:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ks:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sl:case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(i){switch(i){case Dn:case Ec:return{byteLength:1,components:1};case Gr:case Ac:case gn:return{byteLength:2,components:1};case La:case Ua:return{byteLength:2,components:4};case Ri:case Da:case Ln:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Sp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<d.length;f++){let x=d[p],g=d[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,d[p]=g)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){let g=d[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,gm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,l0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,W0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,J0=`#define TOON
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
}`,$0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,eg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Tp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Ap,alphatest_fragment:Cp,alphatest_pars_fragment:Rp,aomap_fragment:Ip,aomap_pars_fragment:Pp,batching_pars_vertex:Dp,batching_vertex:Lp,begin_vertex:Up,beginnormal_vertex:Np,bsdfs:Fp,iridescence_fragment:Bp,bumpmap_pars_fragment:Op,clipping_planes_fragment:zp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Gp,color_fragment:Hp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:$p,displacementmap_vertex:Kp,emissivemap_fragment:jp,emissivemap_pars_fragment:Qp,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:rm,envmap_pars_vertex:sm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:xm,lights_toon_pars_fragment:_m,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:bm,lights_fragment_begin:Sm,lights_fragment_maps:Tm,lights_fragment_end:wm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Rm,map_fragment:Im,map_pars_fragment:Pm,map_particle_fragment:Dm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Fm,morphcolor_vertex:Bm,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:km,normal_fragment_begin:Vm,normal_fragment_maps:Gm,normal_pars_fragment:Hm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:$m,opaque_fragment:Km,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:f0,specularmap_fragment:d0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:x0,transmission_pars_fragment:_0,uv_pars_fragment:v0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:b0,background_vert:S0,background_frag:T0,backgroundCube_vert:w0,backgroundCube_frag:E0,cube_vert:A0,cube_frag:C0,depth_vert:R0,depth_frag:I0,distanceRGBA_vert:P0,distanceRGBA_frag:D0,equirect_vert:L0,equirect_frag:U0,linedashed_vert:N0,linedashed_frag:F0,meshbasic_vert:B0,meshbasic_frag:O0,meshlambert_vert:z0,meshlambert_frag:k0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:H0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:$0,points_vert:K0,points_frag:j0,shadow_vert:Q0,shadow_frag:tg,sprite_vert:eg,sprite_frag:ng},yt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Vn={basic:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Je([yt.common,yt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Je([yt.lights,yt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Vn.physical={uniforms:Je([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var fl={r:0,b:0,g:0},tr=new En,ig=new le;function rg(i,t,e,n,r,s,o){let a=new Lt(0),c=s===!0?0:1,l,h,d=null,p=0,f=null;function x(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function g(w){let S=!1,y=x(w);y===null?u(a,c):y&&y.isColor&&(u(y,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){let y=x(S);y&&(y.isCubeTexture||y.mapping===Ys)?(h===void 0&&(h=new de(new Me(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Qi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),tr.copy(S.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(tr)),h.material.toneMapped=se.getTransfer(y.colorSpace)!==ue,(d!==y||p!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,p=y.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new de(new ke(2,2),new ve({name:"BackgroundMaterial",uniforms:Qi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,p=y.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function u(w,S){w.getRGB(fl,zc(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,S,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,u(a,c)},render:g,addToRenderList:m,dispose:T}}function sg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(M,I,B,V,X){let W=!1,H=d(V,B,I);s!==H&&(s=H,l(s.object)),W=f(M,V,B,X),W&&x(M,V,B,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(M,I,B,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,I,B){let V=B.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let W=X[I.id];W===void 0&&(W={},X[I.id]=W);let H=W[V];return H===void 0&&(H=p(c()),W[V]=H),H}function p(M){let I=[],B=[],V=[];for(let X=0;X<e;X++)I[X]=0,B[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:V,object:M,attributes:{},index:null}}function f(M,I,B,V){let X=s.attributes,W=I.attributes,H=0,at=B.getAttributes();for(let $ in at)if(at[$].location>=0){let _t=X[$],Ut=W[$];if(Ut===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Ut=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Ut=M.instanceColor)),_t===void 0||_t.attribute!==Ut||Ut&&_t.data!==Ut.data)return!0;H++}return s.attributesNum!==H||s.index!==V}function x(M,I,B,V){let X={},W=I.attributes,H=0,at=B.getAttributes();for(let $ in at)if(at[$].location>=0){let _t=W[$];_t===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let Ut={};Ut.attribute=_t,_t&&_t.data&&(Ut.data=_t.data),X[$]=Ut,H++}s.attributes=X,s.attributesNum=H,s.index=V}function g(){let M=s.newAttributes;for(let I=0,B=M.length;I<B;I++)M[I]=0}function m(M){u(M,0)}function u(M,I){let B=s.newAttributes,V=s.enabledAttributes,X=s.attributeDivisors;B[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),X[M]!==I&&(i.vertexAttribDivisor(M,I),X[M]=I)}function T(){let M=s.newAttributes,I=s.enabledAttributes;for(let B=0,V=I.length;B<V;B++)I[B]!==M[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function w(M,I,B,V,X,W,H){H===!0?i.vertexAttribIPointer(M,I,B,X,W):i.vertexAttribPointer(M,I,B,V,X,W)}function S(M,I,B,V){g();let X=V.attributes,W=B.getAttributes(),H=I.defaultAttributeValues;for(let at in W){let $=W[at];if($.location>=0){let pt=X[at];if(pt===void 0&&(at==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),at==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),pt!==void 0){let _t=pt.normalized,Ut=pt.itemSize,St=t.get(pt);if(St===void 0)continue;let ie=St.buffer,Dt=St.type,ee=St.bytesPerElement,ot=Dt===i.INT||Dt===i.UNSIGNED_INT||pt.gpuType===Da;if(pt.isInterleavedBufferAttribute){let dt=pt.data,vt=dt.stride,Tt=pt.offset;if(dt.isInstancedInterleavedBuffer){for(let It=0;It<$.locationSize;It++)u($.location+It,dt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let It=0;It<$.locationSize;It++)m($.location+It);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let It=0;It<$.locationSize;It++)w($.location+It,Ut/$.locationSize,Dt,_t,vt*ee,(Tt+Ut/$.locationSize*It)*ee,ot)}else{if(pt.isInstancedBufferAttribute){for(let dt=0;dt<$.locationSize;dt++)u($.location+dt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let dt=0;dt<$.locationSize;dt++)m($.location+dt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let dt=0;dt<$.locationSize;dt++)w($.location+dt,Ut/$.locationSize,Dt,_t,Ut*ee,Ut/$.locationSize*dt*ee,ot)}}else if(H!==void 0){let _t=H[at];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv($.location,_t);break;case 3:i.vertexAttrib3fv($.location,_t);break;case 4:i.vertexAttrib4fv($.location,_t);break;default:i.vertexAttrib1fv($.location,_t)}}}}T()}function y(){R();for(let M in n){let I=n[M];for(let B in I){let V=I[B];for(let X in V)h(V[X].object),delete V[X];delete I[B]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let B in I){let V=I[B];for(let X in V)h(V[X].object),delete V[X];delete I[B]}delete n[M.id]}function C(M){for(let I in n){let B=n[I];if(B[M.id]===void 0)continue;let V=B[M.id];for(let X in V)h(V[X].object),delete V[X];delete B[M.id]}}function R(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:T}}function og(i,t,e){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x];e.update(f,n,1)}function c(l,h,d,p){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g]*p[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ag(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Dn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ln&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:y,maxSamples:b}}function lg(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Fn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||r;return r=p,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){let x=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!r||x===null||x.length===0||s&&!m)s?h(null):l();else{let T=s?0:n,w=T*4,S=u.clippingState||null;c.value=S,S=h(x,p,w,f);for(let y=0;y!==w;++y)S[y]=e[y];u.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,f,x){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let u=f+g*4,T=p.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,S=f;w!==g;++w,S+=4)o.copy(d[w]).applyMatrix4(T,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function cg(i){let t=new WeakMap;function e(o,a){return a===Vr?o.mapping=Ki:a===Ia&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vr||a===Ia)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jo(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Yr=4,Ju=[.125,.215,.35,.446,.526,.582],ir=20,Wc=new ni,$u=new Lt,Xc=null,qc=0,Yc=0,Zc=!1,nr=(1+Math.sqrt(5))/2,qr=1/nr,Ku=[new O(-nr,qr,0),new O(nr,qr,0),new O(-qr,0,nr),new O(qr,0,nr),new O(0,nr,-qr),new O(0,nr,qr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],hg=new O,Jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=hg}=s;Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xc,qc,Yc),this._renderer.xr.enabled=Zc,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:gn,format:nn,colorSpace:Xi,depthBuffer:!1},r=ju(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(s)),this._blurMaterial=fg(s,t,e)}return r}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Wc)}_sceneToCubeUV(t,e,n,r,s){let c=new me(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor($u),d.toneMapping=ri,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let g=new Ie({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new de(new Me,g),u=!1,T=t.background;T?T.isColor&&(g.color.copy(T),t.background=null,u=!0):(g.color.copy($u),u=!0);for(let w=0;w<6;w++){let S=w%3;S===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[w],s.y,s.z)):S===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[w]));let y=this._cubeSize;dl(r,S*y,w>2?y:0,y,y),d.setRenderTarget(r),u&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Ki||t.mapping===ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;dl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Wc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ku[(r-s-1)%Ku.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new de(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ir-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):ir;m>ir&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ir}`);let u=[],T=0;for(let C=0;C<ir;++C){let R=C/g,v=Math.exp(-R*R/2);u.push(v),C===0?T+=v:C<m&&(T+=2*v)}for(let C=0;C<u.length;C++)u[C]=u[C]/T;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=x,p.mipInt.value=w-n;let S=this._sizeLods[r],y=3*S*(r>w-Yr?r-w+Yr:0),b=4*(this._cubeSize-S);dl(e,y,b,3*S,2*S),c.setRenderTarget(e),c.render(d,Wc)}};function ug(i){let t=[],e=[],n=[],r=i,s=i-Yr+1+Ju.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Yr?c=Ju[o-i+Yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,x=6,g=3,m=2,u=1,T=new Float32Array(g*x*f),w=new Float32Array(m*x*f),S=new Float32Array(u*x*f);for(let b=0;b<f;b++){let C=b%3*2/3-1,R=b>2?0:-1,v=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];T.set(v,g*x*b),w.set(p,m*x*b);let M=[b,b,b,b,b,b];S.set(M,u*x*b)}let y=new fe;y.setAttribute("position",new Re(T,g)),y.setAttribute("uv",new Re(w,m)),y.setAttribute("faceIndex",new Re(S,u)),t.push(y),r>Yr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ju(i,t,e){let n=new Ye(i,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function fg(i,t,e){let n=new Float32Array(ir),r=new O(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Qu(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function tf(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vr||c===Ia,h=c===Ki||c===ji;if(l||h){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Jr(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Jr(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function mg(i,t,e,n){let r={},s=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(t.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function l(d){let p=[],f=d.index,x=d.attributes.position,g=0;if(f!==null){let T=f.array;g=f.version;for(let w=0,S=T.length;w<S;w+=3){let y=T[w+0],b=T[w+1],C=T[w+2];p.push(y,b,b,C,C,y)}}else if(x!==void 0){let T=x.array;g=x.version;for(let w=0,S=T.length/3-1;w<S;w+=3){let y=w+0,b=w+1,C=w+2;p.push(y,b,b,C,C,y)}}else return;let m=new(Oc(p)?Ds:Ps)(p,1);m.version=g;let u=s.get(d);u&&t.remove(u),s.set(d,m)}function h(d){let p=s.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function gg(i,t,e){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,s,p*o),e.update(f,n,1)}function l(p,f,x){x!==0&&(i.drawElementsInstanced(n,f,s,p*o,x),e.update(f,n,x))}function h(p,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,x);let m=0;for(let u=0;u<x;u++)m+=f[u];e.update(m,n,1)}function d(p,f,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/o,f[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,g,0,x);let u=0;for(let T=0;T<x;T++)u+=f[T]*g[T];e.update(u,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function xg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function _g(i,t,e){let n=new WeakMap,r=new he;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),g===!0&&(w=3);let S=a.attributes.position.count*w,y=1;S>t.maxTextureSize&&(y=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*y*4*d),C=new Cs(b,S,y,d);C.type=Ln,C.needsUpdate=!0;let R=w*4;for(let M=0;M<d;M++){let I=m[M],B=u[M],V=T[M],X=S*y*4*M;for(let W=0;W<I.count;W++){let H=W*R;f===!0&&(r.fromBufferAttribute(I,W),b[X+H+0]=r.x,b[X+H+1]=r.y,b[X+H+2]=r.z,b[X+H+3]=0),x===!0&&(r.fromBufferAttribute(B,W),b[X+H+4]=r.x,b[X+H+5]=r.y,b[X+H+6]=r.z,b[X+H+7]=0),g===!0&&(r.fromBufferAttribute(V,W),b[X+H+8]=r.x,b[X+H+9]=r.y,b[X+H+10]=r.z,b[X+H+11]=V.itemSize===4?r.w:1)}}p={count:d,texture:C,size:new Ct(S,y)},n.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function vg(i,t,e,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var yf=new Qe,ef=new Yi(1,1),Mf=new Cs,bf=new $o,Sf=new Us,nf=[],rf=[],sf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=nf[r];if(s===void 0&&(s=new Float32Array(r),nf[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gl(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;af.set(n),i.uniformMatrix2fv(this.addr,!1,af),De(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;of.set(n),i.uniformMatrix3fv(this.addr,!1,of),De(e,n)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;sf.set(n),i.uniformMatrix4fv(this.addr,!1,sf),De(e,n)}}function Ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Ng(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ef.compareFunction=Uc,s=ef):s=yf,e.setTexture2D(t||s,r)}function Fg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||bf,r)}function Bg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Sf,r)}function Og(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Mf,r)}function zg(i){switch(i){case 5126:return yg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return Tg;case 35675:return wg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Dg;case 36295:return Lg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}function kg(i,t){i.uniform1fv(this.addr,t)}function Vg(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function Hg(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function Wg(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xg(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qg(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yg(i,t){i.uniform1iv(this.addr,t)}function Zg(i,t){i.uniform2iv(this.addr,t)}function Jg(i,t){i.uniform3iv(this.addr,t)}function $g(i,t){i.uniform4iv(this.addr,t)}function Kg(i,t){i.uniform1uiv(this.addr,t)}function jg(i,t){i.uniform2uiv(this.addr,t)}function Qg(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,r=t.length,s=gl(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||yf,s[o])}function nx(i,t,e){let n=this.cache,r=t.length,s=gl(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||bf,s[o])}function ix(i,t,e){let n=this.cache,r=t.length,s=gl(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Sf,s[o])}function rx(i,t,e){let n=this.cache,r=t.length,s=gl(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Mf,s[o])}function sx(i){switch(i){case 5126:return kg;case 35664:return Vg;case 35665:return Gg;case 35666:return Hg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return rx}}var $c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zg(e.type)}},Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function lf(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,r=n.length;for(Jc.lastIndex=0;;){let s=Jc.exec(n),o=Jc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){lf(e,l===void 0?new $c(a,i,t):new Kc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new jc(a),lf(e,d)),e=d}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);ox(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,lx=0;function cx(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hf=new qt;function hx(i){se._getMatrix(hf,se.workingColorSpace,i);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+cx(i.getShaderSource(t),a)}else return s}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,t){let e;switch(t){case Eu:e="Linear";break;case Au:e="Reinhard";break;case Cu:e="Cineon";break;case Ra:e="ACESFilmic";break;case Iu:e="AgX";break;case Pu:e="Neutral";break;case Ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new O;function dx(){se.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qs(i){return i!==""}function ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(xx,vx)}var _x=new Map;function vx(i,t){let e=Jt[t];if(e===void 0){let n=_x.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(i){return i.replace(yx,Mx)}function Mx(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function bx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Sx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function wx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case wu:t="ENVMAP_BLENDING_ADD";break}return t}function Ex(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ax(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=bx(e),l=Sx(e),h=Tx(e),d=wx(e),p=Ex(e),f=px(e),x=mx(s),g=r.createProgram(),m,u,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Qs).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Qs).join(`
`),u.length>0&&(u+=`
`)):(m=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),u=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ri?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),o=Qc(o),o=ff(o,e),o=df(o,e),a=Qc(a),a=ff(a,e),a=df(a,e),o=pf(o),a=pf(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=T+m+o,S=T+u+a,y=cf(r,r.VERTEX_SHADER,w),b=cf(r,r.FRAGMENT_SHADER,S);r.attachShader(g,y),r.attachShader(g,b),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function C(I){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(g)||"",V=r.getShaderInfoLog(y)||"",X=r.getShaderInfoLog(b)||"",W=B.trim(),H=V.trim(),at=X.trim(),$=!0,pt=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,y,b);else{let _t=uf(r,y,"vertex"),Ut=uf(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+_t+`
`+Ut)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||at==="")&&(pt=!1);pt&&(I.diagnostics={runnable:$,programLog:W,vertexShader:{log:H,prefix:m},fragmentShader:{log:at,prefix:u}})}r.deleteShader(y),r.deleteShader(b),R=new Zr(r,g),v=gx(r,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,ax)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var Cx=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Rx(i,t,e,n,r,s,o){let a=new Rs,c=new th,l=new Set,h=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,I,B,V){let X=B.fog,W=V.geometry,H=v.isMeshStandardMaterial?B.environment:null,at=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),$=at&&at.mapping===Ys?at.image.height:null,pt=x[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ut=_t!==void 0?_t.length:0,St=0;W.morphAttributes.position!==void 0&&(St=1),W.morphAttributes.normal!==void 0&&(St=2),W.morphAttributes.color!==void 0&&(St=3);let ie,Dt,ee,ot;if(pt){let jt=Vn[pt];ie=jt.vertexShader,Dt=jt.fragmentShader}else ie=v.vertexShader,Dt=v.fragmentShader,c.update(v),ee=c.getVertexShaderID(v),ot=c.getFragmentShaderID(v);let dt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Tt=V.isInstancedMesh===!0,It=V.isBatchedMesh===!0,Yt=!!v.map,we=!!v.matcap,z=!!at,oe=!!v.aoMap,kt=!!v.lightMap,Bt=!!v.bumpMap,Et=!!v.normalMap,ae=!!v.displacementMap,Rt=!!v.emissiveMap,Ot=!!v.metalnessMap,pe=!!v.roughnessMap,xe=v.anisotropy>0,D=v.clearcoat>0,E=v.dispersion>0,q=v.iridescence>0,Q=v.sheen>0,ut=v.transmission>0,k=xe&&!!v.anisotropyMap,tt=D&&!!v.clearcoatMap,G=D&&!!v.clearcoatNormalMap,K=D&&!!v.clearcoatRoughnessMap,st=q&&!!v.iridescenceMap,J=q&&!!v.iridescenceThicknessMap,j=Q&&!!v.sheenColorMap,ft=Q&&!!v.sheenRoughnessMap,mt=!!v.specularMap,lt=!!v.specularColorMap,wt=!!v.specularIntensityMap,F=ut&&!!v.transmissionMap,rt=ut&&!!v.thicknessMap,ct=!!v.gradientMap,gt=!!v.alphaMap,ht=v.alphaTest>0,et=!!v.alphaHash,Mt=!!v.extensions,Nt=ri;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let ne={shaderID:pt,shaderType:v.type,shaderName:v.name,vertexShader:ie,fragmentShader:Dt,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:It,batchingColor:It&&V._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&V.instanceColor!==null,instancingMorph:Tt&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Xi,alphaToCoverage:!!v.alphaToCoverage,map:Yt,matcap:we,envMap:z,envMapMode:z&&at.mapping,envMapCubeUVHeight:$,aoMap:oe,lightMap:kt,bumpMap:Bt,normalMap:Et,displacementMap:p&&ae,emissiveMap:Rt,normalMapObjectSpace:Et&&v.normalMapType===Nu,normalMapTangentSpace:Et&&v.normalMapType===Lc,metalnessMap:Ot,roughnessMap:pe,anisotropy:xe,anisotropyMap:k,clearcoat:D,clearcoatMap:tt,clearcoatNormalMap:G,clearcoatRoughnessMap:K,dispersion:E,iridescence:q,iridescenceMap:st,iridescenceThicknessMap:J,sheen:Q,sheenColorMap:j,sheenRoughnessMap:ft,specularMap:mt,specularColorMap:lt,specularIntensityMap:wt,transmission:ut,transmissionMap:F,thicknessMap:rt,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Hi&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:ht,alphaHash:et,combine:v.combine,mapUv:Yt&&g(v.map.channel),aoMapUv:oe&&g(v.aoMap.channel),lightMapUv:kt&&g(v.lightMap.channel),bumpMapUv:Bt&&g(v.bumpMap.channel),normalMapUv:Et&&g(v.normalMap.channel),displacementMapUv:ae&&g(v.displacementMap.channel),emissiveMapUv:Rt&&g(v.emissiveMap.channel),metalnessMapUv:Ot&&g(v.metalnessMap.channel),roughnessMapUv:pe&&g(v.roughnessMap.channel),anisotropyMapUv:k&&g(v.anisotropyMap.channel),clearcoatMapUv:tt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(v.sheenRoughnessMap.channel),specularMapUv:mt&&g(v.specularMap.channel),specularColorMapUv:lt&&g(v.specularColorMap.channel),specularIntensityMapUv:wt&&g(v.specularIntensityMap.channel),transmissionMapUv:F&&g(v.transmissionMap.channel),thicknessMapUv:rt&&g(v.thicknessMap.channel),alphaMapUv:gt&&g(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Et||xe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Yt||gt),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:St,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Yt&&v.map.isVideoTexture===!0&&se.getTransfer(v.map.colorSpace)===ue,decodeVideoTextureEmissive:Rt&&v.emissiveMap.isVideoTexture===!0&&se.getTransfer(v.emissiveMap.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ze,flipSided:v.side===Ve,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Mt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&v.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function u(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(T(M,v),w(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function T(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function w(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function S(v){let M=x[v.type],I;if(M){let B=Vn[M];I=qu.clone(B.uniforms)}else I=v.uniforms;return I}function y(v,M){let I;for(let B=0,V=h.length;B<V;B++){let X=h[B];if(X.cacheKey===M){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Ax(i,M,v,s),h.push(I)),I}function b(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function C(v){c.remove(v)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:S,acquireProgram:y,releaseProgram:b,releaseShaderCache:C,programs:h,dispose:R}}function Ix(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(d,p,f,x,g,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=g,u.group=m),t++,u}function a(d,p,f,x,g,m){let u=o(d,p,f,x,g,m);f.transmission>0?n.push(u):f.transparent===!0?r.push(u):e.push(u)}function c(d,p,f,x,g,m){let u=o(d,p,f,x,g,m);f.transmission>0?n.unshift(u):f.transparent===!0?r.unshift(u):e.unshift(u)}function l(d,p){e.length>1&&e.sort(d||Px),n.length>1&&n.sort(p||gf),r.length>1&&r.sort(p||gf)}function h(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Dx(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new xf,i.set(n,[o])):r>=s.length?(o=new xf,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Lt};break;case"SpotLight":e={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function Fx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Lx,e=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let r=new O,s=new le,o=new le;function a(l){let h=0,d=0,p=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,x=0,g=0,m=0,u=0,T=0,w=0,S=0,y=0,b=0,C=0;l.sort(Fx);for(let v=0,M=l.length;v<M;v++){let I=l[v],B=I.color,V=I.intensity,X=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*V,d+=B.g*V,p+=B.b*V;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],V);C++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let at=I.shadow,$=e.get(I);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,T++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(B).multiplyScalar(V),H.distance=X,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[g]=H;let at=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,at.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[g]=at.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,n.spotShadow[g]=$,n.spotShadowMap[g]=W,S++}g++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(B).multiplyScalar(V),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let at=I.shadow,$=e.get(I);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,$.shadowCameraNear=at.camera.near,$.shadowCameraFar=at.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=I.shadow.matrix,w++}n.point[x]=H,x++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(V),H.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[u]=H,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==f||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==S||R.numSpotMaps!==y||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,R.directionalLength=f,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=S,R.numSpotMaps=y,R.numLightProbes=C,n.version=Nx++)}function c(l,h){let d=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let u=0,T=l.length;u<T;u++){let w=l[u];if(w.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(w.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function _f(i){let t=new Bx(i),e=[],n=[];function r(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ox(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new _f(i),t.set(r,[a])):s>=o.length?(a=new _f(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Vx(i,t,e){let n=new Fr,r=new Ct,s=new Ct,o=new he,a=new Or({depthPacking:Uu}),c=new ha,l={},h=e.maxTextureSize,d={[Qn]:Ve,[Ve]:Qn,[Ze]:Ze},p=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:zx,fragmentShader:kx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new fe;x.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new de(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let u=this.type;this.render=function(b,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ii),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=u!==zn&&this.type===zn,X=u===zn&&this.type!==zn;for(let W=0,H=b.length;W<H;W++){let at=b[W],$=at.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let pt=$.getFrameExtents();if(r.multiply(pt),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/pt.x),r.x=s.x*pt.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/pt.y),r.y=s.y*pt.y,$.mapSize.y=s.y)),$.map===null||V===!0||X===!0){let Ut=this.type!==zn?{minFilter:qe,magFilter:qe}:{};$.map!==null&&$.map.dispose(),$.map=new Ye(r.x,r.y,Ut),$.map.texture.name=at.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let _t=$.getViewportCount();for(let Ut=0;Ut<_t;Ut++){let St=$.getViewport(Ut);o.set(s.x*St.x,s.y*St.y,s.x*St.z,s.y*St.w),B.viewport(o),$.updateMatrices(at,Ut),n=$.getFrustum(),S(C,R,$.camera,at,this.type)}$.isPointLightShadow!==!0&&this.type===zn&&T($,R),$.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(v,M,I)};function T(b,C){let R=t.update(g);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ye(r.x,r.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,R,p,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,R,f,g,null)}function w(b,C,R,v){let M=null,I=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=M.uuid,V=C.uuid,X=l[B];X===void 0&&(X={},l[B]=X);let W=X[V];W===void 0&&(W=M.clone(),X[V]=W,C.addEventListener("dispose",y)),M=W}if(M.visible=C.visible,M.wireframe=C.wireframe,v===zn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=i.properties.get(M);B.light=R}return M}function S(b,C,R,v,M){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===zn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let V=t.update(b),X=b.material;if(Array.isArray(X)){let W=V.groups;for(let H=0,at=W.length;H<at;H++){let $=W[H],pt=X[$.materialIndex];if(pt&&pt.visible){let _t=w(b,pt,v,M);b.onBeforeShadow(i,b,C,R,V,_t,$),i.renderBufferDirect(R,null,V,_t,b,$),b.onAfterShadow(i,b,C,R,V,_t,$)}}}else if(X.visible){let W=w(b,X,v,M);b.onBeforeShadow(i,b,C,R,V,W,null),i.renderBufferDirect(R,null,V,W,b,null),b.onAfterShadow(i,b,C,R,V,W,null)}}let B=b.children;for(let V=0,X=B.length;V<X;V++)S(B[V],C,R,v,M)}function y(b){b.target.removeEventListener("dispose",y);for(let R in l){let v=l[R],M=b.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var Gx={[ba]:Sa,[Ta]:Aa,[wa]:Ca,[Wi]:Ea,[Sa]:ba,[Aa]:Ta,[Ca]:wa,[Ea]:Wi};function Hx(i,t){function e(){let F=!1,rt=new he,ct=null,gt=new he(0,0,0,0);return{setMask:function(ht){ct!==ht&&!F&&(i.colorMask(ht,ht,ht,ht),ct=ht)},setLocked:function(ht){F=ht},setClear:function(ht,et,Mt,Nt,ne){ne===!0&&(ht*=Nt,et*=Nt,Mt*=Nt),rt.set(ht,et,Mt,Nt),gt.equals(rt)===!1&&(i.clearColor(ht,et,Mt,Nt),gt.copy(rt))},reset:function(){F=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,ct=null,gt=null,ht=null;return{setReversed:function(et){if(rt!==et){let Mt=t.get("EXT_clip_control");et?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),rt=et;let Nt=ht;ht=null,this.setClear(Nt)}},getReversed:function(){return rt},setTest:function(et){et?dt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(et){ct!==et&&!F&&(i.depthMask(et),ct=et)},setFunc:function(et){if(rt&&(et=Gx[et]),gt!==et){switch(et){case ba:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=et}},setLocked:function(et){F=et},setClear:function(et){ht!==et&&(rt&&(et=1-et),i.clearDepth(et),ht=et)},reset:function(){F=!1,ct=null,gt=null,ht=null,rt=!1}}}function r(){let F=!1,rt=null,ct=null,gt=null,ht=null,et=null,Mt=null,Nt=null,ne=null;return{setTest:function(jt){F||(jt?dt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(jt){rt!==jt&&!F&&(i.stencilMask(jt),rt=jt)},setFunc:function(jt,Ee,Ht){(ct!==jt||gt!==Ee||ht!==Ht)&&(i.stencilFunc(jt,Ee,Ht),ct=jt,gt=Ee,ht=Ht)},setOp:function(jt,Ee,Ht){(et!==jt||Mt!==Ee||Nt!==Ht)&&(i.stencilOp(jt,Ee,Ht),et=jt,Mt=Ee,Nt=Ht)},setLocked:function(jt){F=jt},setClear:function(jt){ne!==jt&&(i.clearStencil(jt),ne=jt)},reset:function(){F=!1,rt=null,ct=null,gt=null,ht=null,et=null,Mt=null,Nt=null,ne=null}}}let s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,u=null,T=null,w=null,S=null,y=null,b=null,C=new Lt(0,0,0),R=0,v=!1,M=null,I=null,B=null,V=null,X=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,at=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),H=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=at>=2);let pt=null,_t={},Ut=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),ie=new he().fromArray(Ut),Dt=new he().fromArray(St);function ee(F,rt,ct,gt){let ht=new Uint8Array(4),et=i.createTexture();i.bindTexture(F,et),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<ct;Mt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(rt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return et}let ot={};ot[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Wi),Bt(!1),Et(vc),dt(i.CULL_FACE),oe(ii);function dt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function vt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Tt(F,rt){return d[F]!==rt?(i.bindFramebuffer(F,rt),d[F]=rt,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=rt),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function It(F,rt){let ct=f,gt=!1;if(F){ct=p.get(rt),ct===void 0&&(ct=[],p.set(rt,ct));let ht=F.textures;if(ct.length!==ht.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Mt=ht.length;et<Mt;et++)ct[et]=i.COLOR_ATTACHMENT0+et;ct.length=ht.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function Yt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let we={[Mi]:i.FUNC_ADD,[au]:i.FUNC_SUBTRACT,[lu]:i.FUNC_REVERSE_SUBTRACT};we[cu]=i.MIN,we[hu]=i.MAX;let z={[uu]:i.ZERO,[fu]:i.ONE,[du]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[pu]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[bu]:i.CONSTANT_ALPHA,[Su]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(F,rt,ct,gt,ht,et,Mt,Nt,ne,jt){if(F===ii){g===!0&&(vt(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),F!==ou){if(F!==m||jt!==v){if((u!==Mi||S!==Mi)&&(i.blendEquation(i.FUNC_ADD),u=Mi,S=Mi),jt)switch(F){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,w=null,y=null,b=null,C.set(0,0,0),R=0,m=F,v=jt}return}ht=ht||rt,et=et||ct,Mt=Mt||gt,(rt!==u||ht!==S)&&(i.blendEquationSeparate(we[rt],we[ht]),u=rt,S=ht),(ct!==T||gt!==w||et!==y||Mt!==b)&&(i.blendFuncSeparate(z[ct],z[gt],z[et],z[Mt]),T=ct,w=gt,y=et,b=Mt),(Nt.equals(C)===!1||ne!==R)&&(i.blendColor(Nt.r,Nt.g,Nt.b,ne),C.copy(Nt),R=ne),m=F,v=!1}function kt(F,rt){F.side===Ze?vt(i.CULL_FACE):dt(i.CULL_FACE);let ct=F.side===Ve;rt&&(ct=!ct),Bt(ct),F.blending===Hi&&F.transparent===!1?oe(ii):oe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let gt=F.stencilWrite;a.setTest(gt),gt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Et(F){F!==iu?(dt(i.CULL_FACE),F!==I&&(F===vc?i.cullFace(i.BACK):F===ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),I=F}function ae(F){F!==B&&(H&&i.lineWidth(F),B=F)}function Rt(F,rt,ct){F?(dt(i.POLYGON_OFFSET_FILL),(V!==rt||X!==ct)&&(i.polygonOffset(rt,ct),V=rt,X=ct)):vt(i.POLYGON_OFFSET_FILL)}function Ot(F){F?dt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function pe(F){F===void 0&&(F=i.TEXTURE0+W-1),pt!==F&&(i.activeTexture(F),pt=F)}function xe(F,rt,ct){ct===void 0&&(pt===null?ct=i.TEXTURE0+W-1:ct=pt);let gt=_t[ct];gt===void 0&&(gt={type:void 0,texture:void 0},_t[ct]=gt),(gt.type!==F||gt.texture!==rt)&&(pt!==ct&&(i.activeTexture(ct),pt=ct),i.bindTexture(F,rt||ot[F]),gt.type=F,gt.texture=rt)}function D(){let F=_t[pt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(F){ie.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ie.copy(F))}function ft(F){Dt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Dt.copy(F))}function mt(F,rt){let ct=l.get(rt);ct===void 0&&(ct=new WeakMap,l.set(rt,ct));let gt=ct.get(F);gt===void 0&&(gt=i.getUniformBlockIndex(rt,F.name),ct.set(F,gt))}function lt(F,rt){let gt=l.get(rt).get(F);c.get(rt)!==gt&&(i.uniformBlockBinding(rt,gt,F.__bindingPointIndex),c.set(rt,gt))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,_t={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,u=null,T=null,w=null,S=null,y=null,b=null,C=new Lt(0,0,0),R=0,v=!1,M=null,I=null,B=null,V=null,X=null,ie.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:dt,disable:vt,bindFramebuffer:Tt,drawBuffers:It,useProgram:Yt,setBlending:oe,setMaterial:kt,setFlipSided:Bt,setCullFace:Et,setLineWidth:ae,setPolygonOffset:Rt,setScissorTest:Ot,activeTexture:pe,bindTexture:xe,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:st,texImage3D:J,updateUBOMapping:mt,uniformBlockBinding:lt,texStorage2D:G,texStorage3D:K,texSubImage2D:Q,texSubImage3D:ut,compressedTexSubImage2D:k,compressedTexSubImage3D:tt,scissor:j,viewport:ft,reset:wt}}function Wx(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,E){return f?new OffscreenCanvas(D,E):As("canvas")}function g(D,E,q){let Q=1,ut=xe(D);if((ut.width>q||ut.height>q)&&(Q=q/Math.max(ut.width,ut.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let k=Math.floor(Q*ut.width),tt=Math.floor(Q*ut.height);d===void 0&&(d=x(k,tt));let G=E?x(k,tt):d;return G.width=k,G.height=tt,G.getContext("2d").drawImage(D,0,0,k,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+k+"x"+tt+")."),G}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),D;return D}function m(D){return D.generateMipmaps}function u(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,E,q,Q,ut=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let k=E;if(E===i.RED&&(q===i.FLOAT&&(k=i.R32F),q===i.HALF_FLOAT&&(k=i.R16F),q===i.UNSIGNED_BYTE&&(k=i.R8)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.R8UI),q===i.UNSIGNED_SHORT&&(k=i.R16UI),q===i.UNSIGNED_INT&&(k=i.R32UI),q===i.BYTE&&(k=i.R8I),q===i.SHORT&&(k=i.R16I),q===i.INT&&(k=i.R32I)),E===i.RG&&(q===i.FLOAT&&(k=i.RG32F),q===i.HALF_FLOAT&&(k=i.RG16F),q===i.UNSIGNED_BYTE&&(k=i.RG8)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RG8UI),q===i.UNSIGNED_SHORT&&(k=i.RG16UI),q===i.UNSIGNED_INT&&(k=i.RG32UI),q===i.BYTE&&(k=i.RG8I),q===i.SHORT&&(k=i.RG16I),q===i.INT&&(k=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RGB8UI),q===i.UNSIGNED_SHORT&&(k=i.RGB16UI),q===i.UNSIGNED_INT&&(k=i.RGB32UI),q===i.BYTE&&(k=i.RGB8I),q===i.SHORT&&(k=i.RGB16I),q===i.INT&&(k=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),q===i.UNSIGNED_INT&&(k=i.RGBA32UI),q===i.BYTE&&(k=i.RGBA8I),q===i.SHORT&&(k=i.RGBA16I),q===i.INT&&(k=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),E===i.RGBA){let tt=ut?ws:se.getTransfer(Q);q===i.FLOAT&&(k=i.RGBA32F),q===i.HALF_FLOAT&&(k=i.RGBA16F),q===i.UNSIGNED_BYTE&&(k=tt===ue?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function S(D,E){let q;return D?E===null||E===Ri||E===Hr?q=i.DEPTH24_STENCIL8:E===Ln?q=i.DEPTH32F_STENCIL8:E===Gr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===Hr?q=i.DEPTH_COMPONENT24:E===Ln?q=i.DEPTH_COMPONENT32F:E===Gr&&(q=i.DEPTH_COMPONENT16),q}function y(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==qe&&D.minFilter!==Ne?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function b(D){let E=D.target;E.removeEventListener("dispose",b),R(E),E.isVideoTexture&&h.delete(E)}function C(D){let E=D.target;E.removeEventListener("dispose",C),M(E)}function R(D){let E=n.get(D);if(E.__webglInit===void 0)return;let q=D.source,Q=p.get(q);if(Q){let ut=Q[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&v(D),Object.keys(Q).length===0&&p.delete(q)}n.remove(D)}function v(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let q=D.source,Q=p.get(q);delete Q[E.__cacheKey],o.memory.textures--}function M(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ut=0;ut<E.__webglFramebuffer[Q].length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[Q][ut]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=D.textures;for(let Q=0,ut=q.length;Q<ut;Q++){let k=n.get(q[Q]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(q[Q])}n.remove(D)}let I=0;function B(){I=0}function V(){let D=I;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),I+=1,D}function X(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function W(D,E){let q=n.get(D);if(D.isVideoTexture&&Ot(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(q,D,E);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function H(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ot(q,D,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function at(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ot(q,D,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function $(D,E){let q=n.get(D);if(D.version>0&&q.__version!==D.version){dt(q,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let pt={[dn]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},_t={[qe]:i.NEAREST,[Du]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Ut={[Fu]:i.NEVER,[Gu]:i.ALWAYS,[Bu]:i.LESS,[Uc]:i.LEQUAL,[Ou]:i.EQUAL,[Vu]:i.GEQUAL,[zu]:i.GREATER,[ku]:i.NOTEQUAL};function St(D,E){if(E.type===Ln&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ne||E.magFilter===Pa||E.magFilter===Zs||E.magFilter===kn||E.minFilter===Ne||E.minFilter===Pa||E.minFilter===Zs||E.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,pt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,pt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,pt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,_t[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Zs&&E.minFilter!==kn||E.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ie(D,E){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",b));let Q=E.source,ut=p.get(Q);ut===void 0&&(ut={},p.set(Q,ut));let k=X(E);if(k!==D.__cacheKey){ut[k]===void 0&&(ut[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[k].usedTimes++;let tt=ut[D.__cacheKey];tt!==void 0&&(ut[D.__cacheKey].usedTimes--,tt.usedTimes===0&&v(E)),D.__cacheKey=k,D.__webglTexture=ut[k].texture}return q}function Dt(D,E,q){return Math.floor(Math.floor(D/q)/E)}function ee(D,E,q,Q){let k=D.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,Q,E.data);else{k.sort((J,j)=>J.start-j.start);let tt=0;for(let J=1;J<k.length;J++){let j=k[tt],ft=k[J],mt=j.start+j.count,lt=Dt(ft.start,E.width,4),wt=Dt(j.start,E.width,4);ft.start<=mt+1&&lt===wt&&Dt(ft.start+ft.count-1,E.width,4)===lt?j.count=Math.max(j.count,ft.start+ft.count-j.start):(++tt,k[tt]=ft)}k.length=tt+1;let G=i.getParameter(i.UNPACK_ROW_LENGTH),K=i.getParameter(i.UNPACK_SKIP_PIXELS),st=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let J=0,j=k.length;J<j;J++){let ft=k[J],mt=Math.floor(ft.start/4),lt=Math.ceil(ft.count/4),wt=mt%E.width,F=Math.floor(mt/E.width),rt=lt,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,wt,F,rt,ct,q,Q,E.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,G),i.pixelStorei(i.UNPACK_SKIP_PIXELS,K),i.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function ot(D,E,q){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);let ut=ie(D,E),k=E.source;e.bindTexture(Q,D.__webglTexture,i.TEXTURE0+q);let tt=n.get(k);if(k.version!==tt.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);let G=se.getPrimaries(se.workingColorSpace),K=E.colorSpace===Un?null:se.getPrimaries(E.colorSpace),st=E.colorSpace===Un||G===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let J=g(E.image,!1,r.maxTextureSize);J=pe(E,J);let j=s.convert(E.format,E.colorSpace),ft=s.convert(E.type),mt=w(E.internalFormat,j,ft,E.colorSpace,E.isVideoTexture);St(Q,E);let lt,wt=E.mipmaps,F=E.isVideoTexture!==!0,rt=tt.__version===void 0||ut===!0,ct=k.dataReady,gt=y(E,J);if(E.isDepthTexture)mt=S(E.format===Wr,E.type),rt&&(F?e.texStorage2D(i.TEXTURE_2D,1,mt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,mt,J.width,J.height,0,j,ft,null));else if(E.isDataTexture)if(wt.length>0){F&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,mt,wt[0].width,wt[0].height);for(let ht=0,et=wt.length;ht<et;ht++)lt=wt[ht],F?ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,lt.width,lt.height,j,ft,lt.data):e.texImage2D(i.TEXTURE_2D,ht,mt,lt.width,lt.height,0,j,ft,lt.data);E.generateMipmaps=!1}else F?(rt&&e.texStorage2D(i.TEXTURE_2D,gt,mt,J.width,J.height),ct&&ee(E,J,j,ft)):e.texImage2D(i.TEXTURE_2D,0,mt,J.width,J.height,0,j,ft,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,mt,wt[0].width,wt[0].height,J.depth);for(let ht=0,et=wt.length;ht<et;ht++)if(lt=wt[ht],E.format!==nn)if(j!==null)if(F){if(ct)if(E.layerUpdates.size>0){let Mt=Hc(lt.width,lt.height,E.format,E.type);for(let Nt of E.layerUpdates){let ne=lt.data.subarray(Nt*Mt/lt.data.BYTES_PER_ELEMENT,(Nt+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Nt,lt.width,lt.height,1,j,ne)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,lt.width,lt.height,J.depth,j,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,mt,lt.width,lt.height,J.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,lt.width,lt.height,J.depth,j,ft,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,mt,lt.width,lt.height,J.depth,0,j,ft,lt.data)}else{F&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,mt,wt[0].width,wt[0].height);for(let ht=0,et=wt.length;ht<et;ht++)lt=wt[ht],E.format!==nn?j!==null?F?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,lt.width,lt.height,j,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,mt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,lt.width,lt.height,j,ft,lt.data):e.texImage2D(i.TEXTURE_2D,ht,mt,lt.width,lt.height,0,j,ft,lt.data)}else if(E.isDataArrayTexture)if(F){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,mt,J.width,J.height,J.depth),ct)if(E.layerUpdates.size>0){let ht=Hc(J.width,J.height,E.format,E.type);for(let et of E.layerUpdates){let Mt=J.data.subarray(et*ht/J.data.BYTES_PER_ELEMENT,(et+1)*ht/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,J.width,J.height,1,j,ft,Mt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,j,ft,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,J.width,J.height,J.depth,0,j,ft,J.data);else if(E.isData3DTexture)F?(rt&&e.texStorage3D(i.TEXTURE_3D,gt,mt,J.width,J.height,J.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,j,ft,J.data)):e.texImage3D(i.TEXTURE_3D,0,mt,J.width,J.height,J.depth,0,j,ft,J.data);else if(E.isFramebufferTexture){if(rt)if(F)e.texStorage2D(i.TEXTURE_2D,gt,mt,J.width,J.height);else{let ht=J.width,et=J.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,mt,ht,et,0,j,ft,null),ht>>=1,et>>=1}}else if(wt.length>0){if(F&&rt){let ht=xe(wt[0]);e.texStorage2D(i.TEXTURE_2D,gt,mt,ht.width,ht.height)}for(let ht=0,et=wt.length;ht<et;ht++)lt=wt[ht],F?ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j,ft,lt):e.texImage2D(i.TEXTURE_2D,ht,mt,j,ft,lt);E.generateMipmaps=!1}else if(F){if(rt){let ht=xe(J);e.texStorage2D(i.TEXTURE_2D,gt,mt,ht.width,ht.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j,ft,J)}else e.texImage2D(i.TEXTURE_2D,0,mt,j,ft,J);m(E)&&u(Q),tt.__version=k.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function dt(D,E,q){if(E.image.length!==6)return;let Q=ie(D,E),ut=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let k=n.get(ut);if(ut.version!==k.__version||Q===!0){e.activeTexture(i.TEXTURE0+q);let tt=se.getPrimaries(se.workingColorSpace),G=E.colorSpace===Un?null:se.getPrimaries(E.colorSpace),K=E.colorSpace===Un||tt===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,J=E.image[0]&&E.image[0].isDataTexture,j=[];for(let et=0;et<6;et++)!st&&!J?j[et]=g(E.image[et],!0,r.maxCubemapSize):j[et]=J?E.image[et].image:E.image[et],j[et]=pe(E,j[et]);let ft=j[0],mt=s.convert(E.format,E.colorSpace),lt=s.convert(E.type),wt=w(E.internalFormat,mt,lt,E.colorSpace),F=E.isVideoTexture!==!0,rt=k.__version===void 0||Q===!0,ct=ut.dataReady,gt=y(E,ft);St(i.TEXTURE_CUBE_MAP,E);let ht;if(st){F&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,wt,ft.width,ft.height);for(let et=0;et<6;et++){ht=j[et].mipmaps;for(let Mt=0;Mt<ht.length;Mt++){let Nt=ht[Mt];E.format!==nn?mt!==null?F?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,Nt.width,Nt.height,mt,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,wt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,Nt.width,Nt.height,mt,lt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,wt,Nt.width,Nt.height,0,mt,lt,Nt.data)}}}else{if(ht=E.mipmaps,F&&rt){ht.length>0&&gt++;let et=xe(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,wt,et.width,et.height)}for(let et=0;et<6;et++)if(J){F?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,j[et].width,j[et].height,mt,lt,j[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,wt,j[et].width,j[et].height,0,mt,lt,j[et].data);for(let Mt=0;Mt<ht.length;Mt++){let ne=ht[Mt].image[et].image;F?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,ne.width,ne.height,mt,lt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,wt,ne.width,ne.height,0,mt,lt,ne.data)}}else{F?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt,lt,j[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,wt,mt,lt,j[et]);for(let Mt=0;Mt<ht.length;Mt++){let Nt=ht[Mt];F?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,mt,lt,Nt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,wt,mt,lt,Nt.image[et])}}}m(E)&&u(i.TEXTURE_CUBE_MAP),k.__version=ut.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function vt(D,E,q,Q,ut,k){let tt=s.convert(q.format,q.colorSpace),G=s.convert(q.type),K=w(q.internalFormat,tt,G,q.colorSpace),st=n.get(E),J=n.get(q);if(J.__renderTarget=E,!st.__hasExternalTextures){let j=Math.max(1,E.width>>k),ft=Math.max(1,E.height>>k);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,k,K,j,ft,E.depth,0,tt,G,null):e.texImage2D(ut,k,K,j,ft,0,tt,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ut,J.__webglTexture,0,ae(E)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ut,J.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(D,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let Q=E.depthTexture,ut=Q&&Q.isDepthTexture?Q.type:null,k=S(E.stencilBuffer,ut),tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=ae(E);Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,k,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,k,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,k,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,D)}else{let Q=E.textures;for(let ut=0;ut<Q.length;ut++){let k=Q[ut],tt=s.convert(k.format,k.colorSpace),G=s.convert(k.type),K=w(k.internalFormat,tt,G,k.colorSpace),st=ae(E);q&&Rt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,K,E.width,E.height):Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let ut=Q.__webglTexture,k=ae(E);if(E.depthTexture.format===Cr)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(E.depthTexture.format===Wr)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Yt(D){let E=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let Q=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",ut)};Q.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=Q}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=D.texture.mipmaps;Q&&Q.length>0?It(E.__webglFramebuffer[0],D):It(E.__webglFramebuffer,D)}else if(q){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),Tt(E.__webglDepthbuffer[Q],D,!1);else{let ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,k)}}else{let Q=D.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Tt(E.__webglDepthbuffer,D,!1);else{let ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,k)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(D,E,q){let Q=n.get(D);E!==void 0&&vt(Q.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Yt(D)}function z(D){let E=D.texture,q=n.get(D),Q=n.get(E);D.addEventListener("dispose",C);let ut=D.textures,k=D.isWebGLCubeRenderTarget===!0,tt=ut.length>1;if(tt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,o.memory.textures++),k){q.__webglFramebuffer=[];for(let G=0;G<6;G++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[G]=[];for(let K=0;K<E.mipmaps.length;K++)q.__webglFramebuffer[G][K]=i.createFramebuffer()}else q.__webglFramebuffer[G]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let G=0;G<E.mipmaps.length;G++)q.__webglFramebuffer[G]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(tt)for(let G=0,K=ut.length;G<K;G++){let st=n.get(ut[G]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Rt(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let G=0;G<ut.length;G++){let K=ut[G];q.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[G]);let st=s.convert(K.format,K.colorSpace),J=s.convert(K.type),j=w(K.internalFormat,st,J,K.colorSpace,D.isXRRenderTarget===!0),ft=ae(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,j,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,q.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),St(i.TEXTURE_CUBE_MAP,E);for(let G=0;G<6;G++)if(E.mipmaps&&E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)vt(q.__webglFramebuffer[G][K],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,K);else vt(q.__webglFramebuffer[G],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(E)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let G=0,K=ut.length;G<K;G++){let st=ut[G],J=n.get(st),j=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,J.__webglTexture),St(j,st),vt(q.__webglFramebuffer,D,st,i.COLOR_ATTACHMENT0+G,j,0),m(st)&&u(j)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Q.__webglTexture),St(G,E),E.mipmaps&&E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)vt(q.__webglFramebuffer[K],D,E,i.COLOR_ATTACHMENT0,G,K);else vt(q.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,G,0);m(E)&&u(G),e.unbindTexture()}D.depthBuffer&&Yt(D)}function oe(D){let E=D.textures;for(let q=0,Q=E.length;q<Q;q++){let ut=E[q];if(m(ut)){let k=T(D),tt=n.get(ut).__webglTexture;e.bindTexture(k,tt),u(k),e.unbindTexture()}}}let kt=[],Bt=[];function Et(D){if(D.samples>0){if(Rt(D)===!1){let E=D.textures,q=D.width,Q=D.height,ut=i.COLOR_BUFFER_BIT,k=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(D),G=E.length>1;if(G)for(let st=0;st<E.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);let K=D.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let st=0;st<E.length;st++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[st]);let J=n.get(E[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,q,Q,0,0,q,Q,ut,i.NEAREST),c===!0&&(kt.length=0,Bt.length=0,kt.push(i.COLOR_ATTACHMENT0+st),D.depthBuffer&&D.resolveDepthBuffer===!1&&(kt.push(k),Bt.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let st=0;st<E.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,tt.__webglColorRenderbuffer[st]);let J=n.get(E[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ae(D){return Math.min(r.maxSamples,D.samples)}function Rt(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function pe(D,E){let q=D.colorSpace,Q=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Xi&&q!==Un&&(se.getTransfer(q)===ue?(Q!==nn||ut!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=at,this.setTextureCube=$,this.rebindTextures=we,this.setupRenderTarget=z,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Rt}function Xx(i,t){function e(n,r=Un){let s,o=se.getTransfer(r);if(n===Dn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===nn)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Wr)return i.DEPTH_STENCIL;if(n===Xr)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Dc)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===Js||n===$s||n===Ks||n===js)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===za||n===ka||n===Va)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Ha||n===Wa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ga||n===Ha)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===rl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===ol||n===al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===sl)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Os(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ve({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends ti{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new nh,u={},T=e.getContextAttributes(),w=null,S=null,y=[],b=[],C=new Ct,R=null,v=new me;v.viewport=new he;let M=new me;M.viewport=new he;let I=[v,M],B=new Ma,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let dt=y[ot];return dt===void 0&&(dt=new Lr,y[ot]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(ot){let dt=y[ot];return dt===void 0&&(dt=new Lr,y[ot]=dt),dt.getGripSpace()},this.getHand=function(ot){let dt=y[ot];return dt===void 0&&(dt=new Lr,y[ot]=dt),dt.getHandSpace()};function W(ot){let dt=b.indexOf(ot.inputSource);if(dt===-1)return;let vt=y[dt];vt!==void 0&&(vt.update(ot.inputSource,ot.frame,l||o),vt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function H(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",at);for(let ot=0;ot<y.length;ot++){let dt=b[ot];dt!==null&&(b[ot]=null,y[ot].disconnect(dt))}V=null,X=null,m.reset();for(let ot in u)delete u[ot];t.setRenderTarget(w),f=null,p=null,d=null,r=null,S=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){s=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ot){if(r=ot,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",H),r.addEventListener("inputsourceschange",at),T.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,It=null;T.depth&&(It=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=T.stencil?Wr:Cr,Tt=T.stencil?Hr:Ri);let Yt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(Yt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new Ye(p.textureWidth,p.textureHeight,{format:nn,type:Dn,depthTexture:new Yi(p.textureWidth,p.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ye(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(ot){for(let dt=0;dt<ot.removed.length;dt++){let vt=ot.removed[dt],Tt=b.indexOf(vt);Tt>=0&&(b[Tt]=null,y[Tt].disconnect(vt))}for(let dt=0;dt<ot.added.length;dt++){let vt=ot.added[dt],Tt=b.indexOf(vt);if(Tt===-1){for(let Yt=0;Yt<y.length;Yt++)if(Yt>=b.length){b.push(vt),Tt=Yt;break}else if(b[Yt]===null){b[Yt]=vt,Tt=Yt;break}if(Tt===-1)break}let It=y[Tt];It&&It.connect(vt)}}let $=new O,pt=new O;function _t(ot,dt,vt){$.setFromMatrixPosition(dt.matrixWorld),pt.setFromMatrixPosition(vt.matrixWorld);let Tt=$.distanceTo(pt),It=dt.projectionMatrix.elements,Yt=vt.projectionMatrix.elements,we=It[14]/(It[10]-1),z=It[14]/(It[10]+1),oe=(It[9]+1)/It[5],kt=(It[9]-1)/It[5],Bt=(It[8]-1)/It[0],Et=(Yt[8]+1)/Yt[0],ae=we*Bt,Rt=we*Et,Ot=Tt/(-Bt+Et),pe=Ot*-Bt;if(dt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(pe),ot.translateZ(Ot),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),It[10]===-1)ot.projectionMatrix.copy(dt.projectionMatrix),ot.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let xe=we+Ot,D=z+Ot,E=ae-pe,q=Rt+(Tt-pe),Q=oe*z/D*xe,ut=kt*z/D*xe;ot.projectionMatrix.makePerspective(E,q,Q,ut,xe,D),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function Ut(ot,dt){dt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(dt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(r===null)return;let dt=ot.near,vt=ot.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),B.near=M.near=v.near=dt,B.far=M.far=v.far=vt,(V!==B.near||X!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,X=B.far),B.layers.mask=ot.layers.mask|6,v.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;let Tt=ot.parent,It=B.cameras;Ut(B,Tt);for(let Yt=0;Yt<It.length;Yt++)Ut(It[Yt],Tt);It.length===2?_t(B,v,M):B.projectionMatrix.copy(v.projectionMatrix),St(ot,B,Tt)};function St(ot,dt,vt){vt===null?ot.matrix.copy(dt.matrixWorld):(ot.matrix.copy(vt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(dt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(dt.projectionMatrix),ot.projectionMatrixInverse.copy(dt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Rr*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(ot){c=ot,p!==null&&(p.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(ot){return u[ot]};let ie=null;function Dt(ot,dt){if(h=dt.getViewerPose(l||o),x=dt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Tt=!1;vt.length!==B.cameras.length&&(B.cameras.length=0,Tt=!0);for(let z=0;z<vt.length;z++){let oe=vt[z],kt=null;if(f!==null)kt=f.getViewport(oe);else{let Et=d.getViewSubImage(p,oe);kt=Et.viewport,z===0&&(t.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(S))}let Bt=I[z];Bt===void 0&&(Bt=new me,Bt.layers.enable(z),Bt.viewport=new he,I[z]=Bt),Bt.matrix.fromArray(oe.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(oe.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(kt.x,kt.y,kt.width,kt.height),z===0&&(B.matrix.copy(Bt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Tt===!0&&B.cameras.push(Bt)}let It=r.enabledFeatures;if(It&&It.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let z=d.getDepthInformation(vt[0]);z&&z.isValid&&z.texture&&m.init(z,r.renderState)}if(It&&It.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let z=0;z<vt.length;z++){let oe=vt[z].camera;if(oe){let kt=u[oe];kt||(kt=new Os,u[oe]=kt);let Bt=d.getCameraImage(oe);kt.sourceTexture=Bt}}}}for(let vt=0;vt<y.length;vt++){let Tt=b[vt],It=y[vt];Tt!==null&&It!==void 0&&It.update(Tt,dt,l||o)}ie&&ie(ot,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),x=null}let ee=new vf;ee.setAnimationLoop(Dt),this.setAnimationLoop=function(ot){ie=ot},this.dispose=function(){}}},er=new En,Zx=new le;function Jx(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,zc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,T,w,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),d(m,u)):u.isMeshPhongMaterial?(s(m,u),h(m,u)):u.isMeshStandardMaterial?(s(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,S)):u.isMeshMatcapMaterial?(s(m,u),x(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),g(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,T,w):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ve&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ve&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=t.get(u),w=T.envMap,S=T.envMapRotation;w&&(m.envMap.value=w,er.copy(S),er.x*=-1,er.y*=-1,er.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(er)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,T,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=w*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ve&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){let T=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $x(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,w){let S=w.program;n.uniformBlockBinding(T,S)}function l(T,w){let S=r[T.id];S===void 0&&(x(T),S=h(T),r[T.id]=S,T.addEventListener("dispose",m));let y=w.program;n.updateUBOMapping(T,y);let b=t.render.frame;s[T.id]!==b&&(p(T),s[T.id]=b)}function h(T){let w=d();T.__bindingPointIndex=w;let S=i.createBuffer(),y=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let w=r[T.id],S=T.uniforms,y=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,C=S.length;b<C;b++){let R=Array.isArray(S[b])?S[b]:[S[b]];for(let v=0,M=R.length;v<M;v++){let I=R[v];if(f(I,b,v,y)===!0){let B=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],X=0;for(let W=0;W<V.length;W++){let H=V[W],at=g(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,B+X,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,X),X+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,w,S,y){let b=T.value,C=w+"_"+S;if(y[C]===void 0)return typeof b=="number"||typeof b=="boolean"?y[C]=b:y[C]=b.clone(),!0;{let R=y[C];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return y[C]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function x(T){let w=T.uniforms,S=0,y=16;for(let C=0,R=w.length;C<R;C++){let v=Array.isArray(w[C])?w[C]:[w[C]];for(let M=0,I=v.length;M<I;M++){let B=v[M],V=Array.isArray(B.value)?B.value:[B.value];for(let X=0,W=V.length;X<W;X++){let H=V[X],at=g(H),$=S%y,pt=$%at.boundary,_t=$+pt;S+=pt,_t!==0&&y-_t<at.storage&&(S+=y-_t),B.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=at.storage}}}let b=S%y;return b>0&&(S+=y-b),T.__size=S,T.__cache={},this}function g(T){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function m(T){let w=T.target;w.removeEventListener("dispose",m);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function u(){for(let T in r)i.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:c,update:l,dispose:u}}var ml=class{constructor(t={}){let{canvas:e=Hu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,u=null,T=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,y=!1;this._outputColorSpace=Oe;let b=0,C=0,R=null,v=-1,M=null,I=new he,B=new he,V=null,X=new Lt(0),W=0,H=e.width,at=e.height,$=1,pt=null,_t=null,Ut=new he(0,0,H,at),St=new he(0,0,H,at),ie=!1,Dt=new Fr,ee=!1,ot=!1,dt=new le,vt=new O,Tt=new he,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function we(){return R===null?$:1}let z=n;function oe(_,P){return e.getContext(_,P)}try{let _={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),z===null){let P="webgl2";if(z=oe(P,_),z===null)throw oe(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let kt,Bt,Et,ae,Rt,Ot,pe,xe,D,E,q,Q,ut,k,tt,G,K,st,J,j,ft,mt,lt,wt;function F(){kt=new pg(z),kt.init(),mt=new Xx(z,kt),Bt=new ag(z,kt,t,mt),Et=new Hx(z,kt),Bt.reversedDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),ae=new xg(z),Rt=new Ix,Ot=new Wx(z,kt,Et,Rt,Bt,mt,ae),pe=new cg(S),xe=new dg(S),D=new Sp(z),lt=new sg(z,D),E=new mg(z,D,ae,lt),q=new vg(z,E,D,ae),J=new _g(z,Bt,Ot),G=new lg(Rt),Q=new Rx(S,pe,xe,kt,Bt,lt,G),ut=new Jx(S,Rt),k=new Dx,tt=new Ox(kt),st=new rg(S,pe,xe,Et,q,f,c),K=new Vx(S,q,Bt),wt=new $x(z,ae,Bt,Et),j=new og(z,kt,ae),ft=new gg(z,kt,ae),ae.programs=Q.programs,S.capabilities=Bt,S.extensions=kt,S.properties=Rt,S.renderLists=k,S.shadowMap=K,S.state=Et,S.info=ae}F();let rt=new ih(S,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=kt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=kt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(_){_!==void 0&&($=_,this.setSize(H,at,!1))},this.getSize=function(_){return _.set(H,at)},this.setSize=function(_,P,N=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,at=P,e.width=Math.floor(_*$),e.height=Math.floor(P*$),N===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(H*$,at*$).floor()},this.setDrawingBufferSize=function(_,P,N){H=_,at=P,$=N,e.width=Math.floor(_*N),e.height=Math.floor(P*N),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(I)},this.getViewport=function(_){return _.copy(Ut)},this.setViewport=function(_,P,N,U){_.isVector4?Ut.set(_.x,_.y,_.z,_.w):Ut.set(_,P,N,U),Et.viewport(I.copy(Ut).multiplyScalar($).round())},this.getScissor=function(_){return _.copy(St)},this.setScissor=function(_,P,N,U){_.isVector4?St.set(_.x,_.y,_.z,_.w):St.set(_,P,N,U),Et.scissor(B.copy(St).multiplyScalar($).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(_){Et.setScissorTest(ie=_)},this.setOpaqueSort=function(_){pt=_},this.setTransparentSort=function(_){_t=_},this.getClearColor=function(_){return _.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,N=!0){let U=0;if(_){let L=!1;if(R!==null){let Y=R.texture.format;L=Y===Ba||Y===Fa||Y===Na}if(L){let Y=R.texture.type,nt=Y===Dn||Y===Ri||Y===Gr||Y===Hr||Y===La||Y===Ua,Z=st.getClearColor(),it=st.getClearAlpha(),xt=Z.r,At=Z.g,bt=Z.b;nt?(x[0]=xt,x[1]=At,x[2]=bt,x[3]=it,z.clearBufferuiv(z.COLOR,0,x)):(g[0]=xt,g[1]=At,g[2]=bt,g[3]=it,z.clearBufferiv(z.COLOR,0,g))}else U|=z.COLOR_BUFFER_BIT}P&&(U|=z.DEPTH_BUFFER_BIT),N&&(U|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),st.dispose(),k.dispose(),tt.dispose(),Rt.dispose(),pe.dispose(),xe.dispose(),q.dispose(),lt.dispose(),wt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ht),rt.removeEventListener("sessionend",$t),re.stop()};function ct(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let _=ae.autoReset,P=K.enabled,N=K.autoUpdate,U=K.needsUpdate,L=K.type;F(),ae.autoReset=_,K.enabled=P,K.autoUpdate=N,K.needsUpdate=U,K.type=L}function ht(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function et(_){let P=_.target;P.removeEventListener("dispose",et),Mt(P)}function Mt(_){Nt(_),Rt.remove(_)}function Nt(_){let P=Rt.get(_).programs;P!==void 0&&(P.forEach(function(N){Q.releaseProgram(N)}),_.isShaderMaterial&&Q.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,N,U,L,Y){P===null&&(P=It);let nt=L.isMesh&&L.matrixWorld.determinant()<0,Z=co(_,P,N,U,L);Et.setMaterial(U,nt);let it=N.index,xt=1;if(U.wireframe===!0){if(it=E.getWireframeAttribute(N),it===void 0)return;xt=2}let At=N.drawRange,bt=N.attributes.position,Ft=At.start*xt,Vt=(At.start+At.count)*xt;Y!==null&&(Ft=Math.max(Ft,Y.start*xt),Vt=Math.min(Vt,(Y.start+Y.count)*xt)),it!==null?(Ft=Math.max(Ft,0),Vt=Math.min(Vt,it.count)):bt!=null&&(Ft=Math.max(Ft,0),Vt=Math.min(Vt,bt.count));let zt=Vt-Ft;if(zt<0||zt===1/0)return;lt.setup(L,U,Z,N,it);let Gt,Zt=j;if(it!==null&&(Gt=D.get(it),Zt=ft,Zt.setIndex(Gt)),L.isMesh)U.wireframe===!0?(Et.setLineWidth(U.wireframeLinewidth*we()),Zt.setMode(z.LINES)):Zt.setMode(z.TRIANGLES);else if(L.isLine){let Pt=U.linewidth;Pt===void 0&&(Pt=1),Et.setLineWidth(Pt*we()),L.isLineSegments?Zt.setMode(z.LINES):L.isLineLoop?Zt.setMode(z.LINE_LOOP):Zt.setMode(z.LINE_STRIP)}else L.isPoints?Zt.setMode(z.POINTS):L.isSprite&&Zt.setMode(z.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Zt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Pt=L._multiDrawStarts,te=L._multiDrawCounts,Qt=L._multiDrawCount,rn=it?D.get(it).bytesPerElement:1,ar=Rt.get(U).currentProgram.getUniforms();for(let sn=0;sn<Qt;sn++)ar.setValue(z,"_gl_DrawID",sn),Zt.render(Pt[sn]/rn,te[sn])}else if(L.isInstancedMesh)Zt.renderInstances(Ft,zt,L.count);else if(N.isInstancedBufferGeometry){let Pt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,te=Math.min(N.instanceCount,Pt);Zt.renderInstances(Ft,zt,te)}else Zt.render(Ft,zt)};function ne(_,P,N){_.transparent===!0&&_.side===Ze&&_.forceSinglePass===!1?(_.side=Ve,_.needsUpdate=!0,Fi(_,P,N),_.side=Qn,_.needsUpdate=!0,Fi(_,P,N),_.side=Ze):Fi(_,P,N)}this.compile=function(_,P,N=null){N===null&&(N=_),u=tt.get(N),u.init(P),w.push(u),N.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),_!==N&&_.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();let U=new Set;return _.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let Y=L.material;if(Y)if(Array.isArray(Y))for(let nt=0;nt<Y.length;nt++){let Z=Y[nt];ne(Z,N,L),U.add(Z)}else ne(Y,N,L),U.add(Y)}),u=w.pop(),U},this.compileAsync=function(_,P,N=null){let U=this.compile(_,P,N);return new Promise(L=>{function Y(){if(U.forEach(function(nt){Rt.get(nt).currentProgram.isReady()&&U.delete(nt)}),U.size===0){L(_);return}setTimeout(Y,10)}kt.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let jt=null;function Ee(_){jt&&jt(_)}function Ht(){re.stop()}function $t(){re.start()}let re=new vf;re.setAnimationLoop(Ee),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(_){jt=_,rt.setAnimationLoop(_),_===null?re.stop():re.start()},rt.addEventListener("sessionstart",Ht),rt.addEventListener("sessionend",$t),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(P),P=rt.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,P,R),u=tt.get(_,w.length),u.init(P),w.push(u),dt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Dt.setFromProjectionMatrix(dt,wn,P.reversedDepth),ot=this.localClippingEnabled,ee=G.init(this.clippingPlanes,ot),m=k.get(_,T.length),m.init(),T.push(m),rt.enabled===!0&&rt.isPresenting===!0){let Y=S.xr.getDepthSensingMesh();Y!==null&&Se(Y,P,-1/0,S.sortObjects)}Se(_,P,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(pt,_t),Yt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Yt&&st.addToRenderList(m,_),this.info.render.frame++,ee===!0&&G.beginShadows();let N=u.state.shadowsArray;K.render(N,_,P),ee===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let U=m.opaque,L=m.transmissive;if(u.setupLights(),P.isArrayCamera){let Y=P.cameras;if(L.length>0)for(let nt=0,Z=Y.length;nt<Z;nt++){let it=Y[nt];ui(U,L,_,it)}Yt&&st.render(_);for(let nt=0,Z=Y.length;nt<Z;nt++){let it=Y[nt];Nn(m,_,it,it.viewport)}}else L.length>0&&ui(U,L,_,P),Yt&&st.render(_),Nn(m,_,P);R!==null&&C===0&&(Ot.updateMultisampleRenderTarget(R),Ot.updateRenderTargetMipmap(R)),_.isScene===!0&&_.onAfterRender(S,_,P),lt.resetDefaultState(),v=-1,M=null,w.pop(),w.length>0?(u=w[w.length-1],ee===!0&&G.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Se(_,P,N,U){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)u.pushLight(_),_.castShadow&&u.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Dt.intersectsSprite(_)){U&&Tt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(dt);let nt=q.update(_),Z=_.material;Z.visible&&m.push(_,nt,Z,N,Tt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Dt.intersectsObject(_))){let nt=q.update(_),Z=_.material;if(U&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Tt.copy(_.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),Tt.copy(nt.boundingSphere.center)),Tt.applyMatrix4(_.matrixWorld).applyMatrix4(dt)),Array.isArray(Z)){let it=nt.groups;for(let xt=0,At=it.length;xt<At;xt++){let bt=it[xt],Ft=Z[bt.materialIndex];Ft&&Ft.visible&&m.push(_,nt,Ft,N,Tt.z,bt)}}else Z.visible&&m.push(_,nt,Z,N,Tt.z,null)}}let Y=_.children;for(let nt=0,Z=Y.length;nt<Z;nt++)Se(Y[nt],P,N,U)}function Nn(_,P,N,U){let L=_.opaque,Y=_.transmissive,nt=_.transparent;u.setupLightsView(N),ee===!0&&G.setGlobalState(S.clippingPlanes,N),U&&Et.viewport(I.copy(U)),L.length>0&&fi(L,P,N),Y.length>0&&fi(Y,P,N),nt.length>0&&fi(nt,P,N),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ui(_,P,N,U){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[U.id]===void 0&&(u.state.transmissionRenderTarget[U.id]=new Ye(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?gn:Dn,minFilter:kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Y=u.state.transmissionRenderTarget[U.id],nt=U.viewport||I;Y.setSize(nt.z*S.transmissionResolutionScale,nt.w*S.transmissionResolutionScale);let Z=S.getRenderTarget(),it=S.getActiveCubeFace(),xt=S.getActiveMipmapLevel();S.setRenderTarget(Y),S.getClearColor(X),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),Yt&&st.render(N);let At=S.toneMapping;S.toneMapping=ri;let bt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),u.setupLightsView(U),ee===!0&&G.setGlobalState(S.clippingPlanes,U),fi(_,N,U),Ot.updateMultisampleRenderTarget(Y),Ot.updateRenderTargetMipmap(Y),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Vt=0,zt=P.length;Vt<zt;Vt++){let Gt=P[Vt],Zt=Gt.object,Pt=Gt.geometry,te=Gt.material,Qt=Gt.group;if(te.side===Ze&&Zt.layers.test(U.layers)){let rn=te.side;te.side=Ve,te.needsUpdate=!0,os(Zt,N,U,Pt,te,Qt),te.side=rn,te.needsUpdate=!0,Ft=!0}}Ft===!0&&(Ot.updateMultisampleRenderTarget(Y),Ot.updateRenderTargetMipmap(Y))}S.setRenderTarget(Z,it,xt),S.setClearColor(X,W),bt!==void 0&&(U.viewport=bt),S.toneMapping=At}function fi(_,P,N){let U=P.isScene===!0?P.overrideMaterial:null;for(let L=0,Y=_.length;L<Y;L++){let nt=_[L],Z=nt.object,it=nt.geometry,xt=nt.group,At=nt.material;At.allowOverride===!0&&U!==null&&(At=U),Z.layers.test(N.layers)&&os(Z,P,N,it,At,xt)}}function os(_,P,N,U,L,Y){_.onBeforeRender(S,P,N,U,L,Y),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),L.onBeforeRender(S,P,N,U,_,Y),L.transparent===!0&&L.side===Ze&&L.forceSinglePass===!1?(L.side=Ve,L.needsUpdate=!0,S.renderBufferDirect(N,P,U,L,_,Y),L.side=Qn,L.needsUpdate=!0,S.renderBufferDirect(N,P,U,L,_,Y),L.side=Ze):S.renderBufferDirect(N,P,U,L,_,Y),_.onAfterRender(S,P,N,U,L,Y)}function Fi(_,P,N){P.isScene!==!0&&(P=It);let U=Rt.get(_),L=u.state.lights,Y=u.state.shadowsArray,nt=L.state.version,Z=Q.getParameters(_,L.state,Y,P,N),it=Q.getProgramCacheKey(Z),xt=U.programs;U.environment=_.isMeshStandardMaterial?P.environment:null,U.fog=P.fog,U.envMap=(_.isMeshStandardMaterial?xe:pe).get(_.envMap||U.environment),U.envMapRotation=U.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,xt===void 0&&(_.addEventListener("dispose",et),xt=new Map,U.programs=xt);let At=xt.get(it);if(At!==void 0){if(U.currentProgram===At&&U.lightsStateVersion===nt)return di(_,Z),At}else Z.uniforms=Q.getUniforms(_),_.onBeforeCompile(Z,S),At=Q.acquireProgram(Z,it),xt.set(it,At),U.uniforms=Z.uniforms;let bt=U.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(bt.clippingPlanes=G.uniform),di(_,Z),U.needsLights=uo(_),U.lightsStateVersion=nt,U.needsLights&&(bt.ambientLightColor.value=L.state.ambient,bt.lightProbe.value=L.state.probe,bt.directionalLights.value=L.state.directional,bt.directionalLightShadows.value=L.state.directionalShadow,bt.spotLights.value=L.state.spot,bt.spotLightShadows.value=L.state.spotShadow,bt.rectAreaLights.value=L.state.rectArea,bt.ltc_1.value=L.state.rectAreaLTC1,bt.ltc_2.value=L.state.rectAreaLTC2,bt.pointLights.value=L.state.point,bt.pointLightShadows.value=L.state.pointShadow,bt.hemisphereLights.value=L.state.hemi,bt.directionalShadowMap.value=L.state.directionalShadowMap,bt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,bt.spotShadowMap.value=L.state.spotShadowMap,bt.spotLightMatrix.value=L.state.spotLightMatrix,bt.spotLightMap.value=L.state.spotLightMap,bt.pointShadowMap.value=L.state.pointShadowMap,bt.pointShadowMatrix.value=L.state.pointShadowMatrix),U.currentProgram=At,U.uniformsList=null,At}function or(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=Zr.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function di(_,P){let N=Rt.get(_);N.outputColorSpace=P.outputColorSpace,N.batching=P.batching,N.batchingColor=P.batchingColor,N.instancing=P.instancing,N.instancingColor=P.instancingColor,N.instancingMorph=P.instancingMorph,N.skinning=P.skinning,N.morphTargets=P.morphTargets,N.morphNormals=P.morphNormals,N.morphColors=P.morphColors,N.morphTargetsCount=P.morphTargetsCount,N.numClippingPlanes=P.numClippingPlanes,N.numIntersection=P.numClipIntersection,N.vertexAlphas=P.vertexAlphas,N.vertexTangents=P.vertexTangents,N.toneMapping=P.toneMapping}function co(_,P,N,U,L){P.isScene!==!0&&(P=It),Ot.resetTextureUnits();let Y=P.fog,nt=U.isMeshStandardMaterial?P.environment:null,Z=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xi,it=(U.isMeshStandardMaterial?xe:pe).get(U.envMap||nt),xt=U.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,At=!!N.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),bt=!!N.morphAttributes.position,Ft=!!N.morphAttributes.normal,Vt=!!N.morphAttributes.color,zt=ri;U.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=S.toneMapping);let Gt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Zt=Gt!==void 0?Gt.length:0,Pt=Rt.get(U),te=u.state.lights;if(ee===!0&&(ot===!0||_!==M)){let Ke=_===M&&U.id===v;G.setState(U,_,Ke)}let Qt=!1;U.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==te.state.version||Pt.outputColorSpace!==Z||L.isBatchedMesh&&Pt.batching===!1||!L.isBatchedMesh&&Pt.batching===!0||L.isBatchedMesh&&Pt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Pt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Pt.instancing===!1||!L.isInstancedMesh&&Pt.instancing===!0||L.isSkinnedMesh&&Pt.skinning===!1||!L.isSkinnedMesh&&Pt.skinning===!0||L.isInstancedMesh&&Pt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Pt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Pt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Pt.instancingMorph===!1&&L.morphTexture!==null||Pt.envMap!==it||U.fog===!0&&Pt.fog!==Y||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==G.numPlanes||Pt.numIntersection!==G.numIntersection)||Pt.vertexAlphas!==xt||Pt.vertexTangents!==At||Pt.morphTargets!==bt||Pt.morphNormals!==Ft||Pt.morphColors!==Vt||Pt.toneMapping!==zt||Pt.morphTargetsCount!==Zt)&&(Qt=!0):(Qt=!0,Pt.__version=U.version);let rn=Pt.currentProgram;Qt===!0&&(rn=Fi(U,P,L));let ar=!1,sn=!1,as=!1,ye=rn.getUniforms(),hn=Pt.uniforms;if(Et.useProgram(rn.program)&&(ar=!0,sn=!0,as=!0),U.id!==v&&(v=U.id,sn=!0),ar||M!==_){Et.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",_.projectionMatrix),ye.setValue(z,"viewMatrix",_.matrixWorldInverse);let tn=ye.map.cameraPosition;tn!==void 0&&tn.setValue(z,vt.setFromMatrixPosition(_.matrixWorld)),Bt.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&ye.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),M!==_&&(M=_,sn=!0,as=!0)}if(L.isSkinnedMesh){ye.setOptional(z,L,"bindMatrix"),ye.setOptional(z,L,"bindMatrixInverse");let Ke=L.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ye.setValue(z,"boneTexture",Ke.boneTexture,Ot))}L.isBatchedMesh&&(ye.setOptional(z,L,"batchingTexture"),ye.setValue(z,"batchingTexture",L._matricesTexture,Ot),ye.setOptional(z,L,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",L._indirectTexture,Ot),ye.setOptional(z,L,"batchingColorTexture"),L._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",L._colorsTexture,Ot));let un=N.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&J.update(L,N,rn),(sn||Pt.receiveShadow!==L.receiveShadow)&&(Pt.receiveShadow=L.receiveShadow,ye.setValue(z,"receiveShadow",L.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(hn.envMap.value=it,hn.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&P.environment!==null&&(hn.envMapIntensity.value=P.environmentIntensity),sn&&(ye.setValue(z,"toneMappingExposure",S.toneMappingExposure),Pt.needsLights&&ho(hn,as),Y&&U.fog===!0&&ut.refreshFogUniforms(hn,Y),ut.refreshMaterialUniforms(hn,U,$,at,u.state.transmissionRenderTarget[_.id]),Zr.upload(z,or(Pt),hn,Ot)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Zr.upload(z,or(Pt),hn,Ot),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&ye.setValue(z,"center",L.center),ye.setValue(z,"modelViewMatrix",L.modelViewMatrix),ye.setValue(z,"normalMatrix",L.normalMatrix),ye.setValue(z,"modelMatrix",L.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){let Ke=U.uniformsGroups;for(let tn=0,Dl=Ke.length;tn<Dl;tn++){let Bi=Ke[tn];wt.update(Bi,rn),wt.bind(Bi,rn)}}return rn}function ho(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function uo(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(_,P,N){let U=Rt.get(_);U.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Rt.get(_.texture).__webglTexture=P,Rt.get(_.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:N,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let N=Rt.get(_);N.__webglFramebuffer=P,N.__useDefaultFramebuffer=P===void 0};let fo=z.createFramebuffer();this.setRenderTarget=function(_,P=0,N=0){R=_,b=P,C=N;let U=!0,L=null,Y=!1,nt=!1;if(_){let it=Rt.get(_);if(it.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(z.FRAMEBUFFER,null),U=!1;else if(it.__webglFramebuffer===void 0)Ot.setupRenderTarget(_);else if(it.__hasExternalTextures)Ot.rebindTextures(_,Rt.get(_.texture).__webglTexture,Rt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let bt=_.depthTexture;if(it.__boundDepthTexture!==bt){if(bt!==null&&Rt.has(bt)&&(_.width!==bt.image.width||_.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(_)}}let xt=_.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(nt=!0);let At=Rt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(At[P])?L=At[P][N]:L=At[P],Y=!0):_.samples>0&&Ot.useMultisampledRTT(_)===!1?L=Rt.get(_).__webglMultisampledFramebuffer:Array.isArray(At)?L=At[N]:L=At,I.copy(_.viewport),B.copy(_.scissor),V=_.scissorTest}else I.copy(Ut).multiplyScalar($).floor(),B.copy(St).multiplyScalar($).floor(),V=ie;if(N!==0&&(L=fo),Et.bindFramebuffer(z.FRAMEBUFFER,L)&&U&&Et.drawBuffers(_,L),Et.viewport(I),Et.scissor(B),Et.setScissorTest(V),Y){let it=Rt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+P,it.__webglTexture,N)}else if(nt){let it=P;for(let xt=0;xt<_.textures.length;xt++){let At=Rt.get(_.textures[xt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+xt,At.__webglTexture,N,it)}}else if(_!==null&&N!==0){let it=Rt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,it.__webglTexture,N)}v=-1},this.readRenderTargetPixels=function(_,P,N,U,L,Y,nt,Z=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=Rt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&nt!==void 0&&(it=it[nt]),it){Et.bindFramebuffer(z.FRAMEBUFFER,it);try{let xt=_.textures[Z],At=xt.format,bt=xt.type;if(!Bt.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-U&&N>=0&&N<=_.height-L&&(_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Z),z.readPixels(P,N,U,L,mt.convert(At),mt.convert(bt),Y))}finally{let xt=R!==null?Rt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(_,P,N,U,L,Y,nt,Z=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=Rt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&nt!==void 0&&(it=it[nt]),it)if(P>=0&&P<=_.width-U&&N>=0&&N<=_.height-L){Et.bindFramebuffer(z.FRAMEBUFFER,it);let xt=_.textures[Z],At=xt.format,bt=xt.type;if(!Bt.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.bufferData(z.PIXEL_PACK_BUFFER,Y.byteLength,z.STREAM_READ),_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Z),z.readPixels(P,N,U,L,mt.convert(At),mt.convert(bt),0);let Vt=R!==null?Rt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,Vt);let zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wu(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Y),z.deleteBuffer(Ft),z.deleteSync(zt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,N=0){let U=Math.pow(2,-N),L=Math.floor(_.image.width*U),Y=Math.floor(_.image.height*U),nt=P!==null?P.x:0,Z=P!==null?P.y:0;Ot.setTexture2D(_,0),z.copyTexSubImage2D(z.TEXTURE_2D,N,0,0,nt,Z,L,Y),Et.unbindTexture()};let Pl=z.createFramebuffer(),A=z.createFramebuffer();this.copyTextureToTexture=function(_,P,N=null,U=null,L=0,Y=null){Y===null&&(L!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=L,L=0):Y=0);let nt,Z,it,xt,At,bt,Ft,Vt,zt,Gt=_.isCompressedTexture?_.mipmaps[Y]:_.image;if(N!==null)nt=N.max.x-N.min.x,Z=N.max.y-N.min.y,it=N.isBox3?N.max.z-N.min.z:1,xt=N.min.x,At=N.min.y,bt=N.isBox3?N.min.z:0;else{let un=Math.pow(2,-L);nt=Math.floor(Gt.width*un),Z=Math.floor(Gt.height*un),_.isDataArrayTexture?it=Gt.depth:_.isData3DTexture?it=Math.floor(Gt.depth*un):it=1,xt=0,At=0,bt=0}U!==null?(Ft=U.x,Vt=U.y,zt=U.z):(Ft=0,Vt=0,zt=0);let Zt=mt.convert(P.format),Pt=mt.convert(P.type),te;P.isData3DTexture?(Ot.setTexture3D(P,0),te=z.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ot.setTexture2DArray(P,0),te=z.TEXTURE_2D_ARRAY):(Ot.setTexture2D(P,0),te=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,P.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,P.unpackAlignment);let Qt=z.getParameter(z.UNPACK_ROW_LENGTH),rn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ar=z.getParameter(z.UNPACK_SKIP_PIXELS),sn=z.getParameter(z.UNPACK_SKIP_ROWS),as=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Gt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,At),z.pixelStorei(z.UNPACK_SKIP_IMAGES,bt);let ye=_.isDataArrayTexture||_.isData3DTexture,hn=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let un=Rt.get(_),Ke=Rt.get(P),tn=Rt.get(un.__renderTarget),Dl=Rt.get(Ke.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,tn.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,Dl.__webglFramebuffer);for(let Bi=0;Bi<it;Bi++)ye&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(_).__webglTexture,L,bt+Bi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(P).__webglTexture,Y,zt+Bi)),z.blitFramebuffer(xt,At,nt,Z,Ft,Vt,nt,Z,z.DEPTH_BUFFER_BIT,z.NEAREST);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(L!==0||_.isRenderTargetTexture||Rt.has(_)){let un=Rt.get(_),Ke=Rt.get(P);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Pl),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let tn=0;tn<it;tn++)ye?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,L,bt+tn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,L),hn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.__webglTexture,Y,zt+tn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ke.__webglTexture,Y),L!==0?z.blitFramebuffer(xt,At,nt,Z,Ft,Vt,nt,Z,z.COLOR_BUFFER_BIT,z.NEAREST):hn?z.copyTexSubImage3D(te,Y,Ft,Vt,zt+tn,xt,At,nt,Z):z.copyTexSubImage2D(te,Y,Ft,Vt,xt,At,nt,Z);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else hn?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(te,Y,Ft,Vt,zt,nt,Z,it,Zt,Pt,Gt.data):P.isCompressedArrayTexture?z.compressedTexSubImage3D(te,Y,Ft,Vt,zt,nt,Z,it,Zt,Gt.data):z.texSubImage3D(te,Y,Ft,Vt,zt,nt,Z,it,Zt,Pt,Gt):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,Ft,Vt,nt,Z,Zt,Pt,Gt.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,Ft,Vt,Gt.width,Gt.height,Zt,Gt.data):z.texSubImage2D(z.TEXTURE_2D,Y,Ft,Vt,nt,Z,Zt,Pt,Gt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Qt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ar),z.pixelStorei(z.UNPACK_SKIP_ROWS,sn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,as),Y===0&&P.generateMipmaps&&z.generateMipmap(te),Et.unbindTexture()},this.initRenderTarget=function(_){Rt.get(_).__webglFramebuffer===void 0&&Ot.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ot.setTextureCube(_,0):_.isData3DTexture?Ot.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ot.setTexture2DArray(_,0):Ot.setTexture2D(_,0),Et.unbindTexture()},this.resetState=function(){b=0,C=0,R=null,Et.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Ii=(...i)=>new O(...i),$e=Math.PI,Kr=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function xl(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new In(n);return r.anisotropy=4,r.wrapS=r.wrapT=dn,r}function Kx(){return xl(256,256,(i,t,e)=>{let n=i.createImageData(t,e),r=Kr(544);for(let s=0;s<t*e*4;s+=4){let o=r()*255;n.data.set([o,o,o,255],s)}i.putImageData(n,0,0)})}function jx(){return xl(1536,1024,(i,t,e)=>{let n=Kr(54723);i.fillStyle="#cfb28c",i.fillRect(0,0,t,e);for(let l=0;l<4200;l++){i.strokeStyle=l%4?"rgba(86,44,12,.071)":"rgba(255,237,200,.11)",i.lineWidth=.3+n()*3;let h=n()*t*1.4-t*.4,d=n()*e,p=n()*800+85;i.beginPath(),i.moveTo(h,d),i.bezierCurveTo(h+p*.32,d+3,h+p*.69,d+n()*13-7,h+p,d+n()*5-2.5),i.stroke()}function r(l,h,d,p,f){i.fillStyle=f,i.fillRect(l,h,d,p)}for(let l=0;l<80;l++)i.strokeStyle="rgba(55,19,7,"+(1-l/80)*.115+")",i.lineWidth=2,i.strokeRect(l*.52,l*.64,t-l*1.04,e-l*1.28);let s="#29251e",o="#fffbe8";function a(l,h,d,p,f=s,x="Arial"){i.fillStyle=f,i.font="bold "+p+"px "+x,i.fillText(l,h,d)}function c(l,h,d,p){for(let f=0;f<d;){let x=1+Math.floor(n()*5);r(l+f,h,x,p,s),f+=x+1+Math.floor(n()*5)}}for(let l of[228,1308]){r(l-28,1,56,e-2,"#49372e99"),r(l-21,0,42,e,"#243637");for(let h=-17;h<19;h+=6)r(l+h,0,1,e,"#617473");r(l-25,700,50,110,"#747973"),r(l-23,703,46,2,"#efeac9"),r(l-22,732,44,5,"#485359")}r(335,175,532,42,s),a("COMPUTE    /    ACCELERATOR    SERIES",349,205,23,o),a("04 / 017",320,378,145),r(333,415,537,6,s),a("RACK MODULES    \u2022    8 UNITS",335,477,33),a("HOLD FOR INSTALLATION",336,536,36),a("DRY STORE     +15  \u2014  25 \xB0C",337,586,25),r(927,172,304,420,"#4a361d77"),r(922,166,304,420,o),r(932,178,284,55,s),a("R  08      /     BAY    17",946,215,26,o),c(943,245,258,87),a("A-02   0435  71200144",945,352,21,s,"monospace"),a("DELIVERY     02   /   04",944,400,22),r(943,415,259,3,s);for(let l=0;l<4;l++)r(945,435+l*13,125+n()*100,5,"#4c4640");c(943,502,254,65);for(let l=0;l<4;l++)i.lineWidth=5,i.strokeStyle=s,i.strokeRect(334+l*159,670,135,133);for(let l of[378,423])r(l-6,710,12,62,s),i.fillStyle=s,i.beginPath(),i.moveTo(l,689),i.lineTo(l-18,718),i.lineTo(l+18,718),i.fill();r(357,774,88,7,s),i.beginPath(),i.arc(561,739,48,$e,2*$e),i.fill(),r(557,730,8,50,s),i.beginPath(),i.arc(546,769,15,0,$e),i.stroke(),i.beginPath(),i.arc(719,724,33,0,$e),i.lineTo(686,695),i.lineTo(752,695),i.fill(),r(716,734,7,46,s),r(691,774,56,7,s),a("ESD",833,750,43),a("SENSITIVE",828,777,18),r(992,669,234,135,"#ed6723"),a("FRAGILE",1006,725,44),a("HANDLE WITH CARE",1007,776,21)})}function Qx(){return xl(1536,1024,i=>{let t=Kr(5324);for(let e=0;e<16;e++){i.save(),i.translate(e%4*384,Math.floor(e/4)*256);let n=e%3===1;i.fillStyle=n?"#c9bfac":e%5===0?"#847968":"#b49778",i.fillRect(0,0,384,256);for(let o=0;o<440;o++){i.fillStyle=o%3?"#34261910":"#ffffcc12";let a=t()*384;i.fillRect(a,t()*255,(384-a)*t(),1)}for(let o of[49,322])i.fillStyle="#172122",i.fillRect(o,0,10,256),i.fillStyle="#736e62",i.fillRect(o-1,174+e%3*14,12,24);let r=75+e%3*68,s=33+e%4*21;i.fillStyle="#f9f6ec",i.fillRect(r,s,91,70),i.fillStyle="#1f2428",i.fillRect(r+3,s+5,85,14),i.fillStyle="#f9f6ec",i.font="bold 11px monospace",i.fillText("STAGE / "+(10+3*e),r+7,s+16),i.fillStyle="#242428";for(let o=0;o<80;o+=3)i.fillRect(r+5+o,s+24,1+t(),21);for(let o=0;o<3;o++)i.fillRect(r+5,s+49+o*7,t()*31+45,3);e%4!==0&&(i.fillStyle=e%7?"#ae542b":"#dc9e31",i.fillRect(r,s+75,31,19),i.fillStyle="#342923",i.fillRect(r+3,s+78,25,3)),i.fillStyle="#3f3228",i.font="bold 16px monospace",i.fillText("\u2191\u2191   "+(84+e)+" / A",e%3===0?195:80,208),i.lineWidth=3,i.strokeStyle="#3f302665",i.strokeRect(2,2,380,252),i.restore()}})}function t1(){return xl(512,2048,(i,t,e)=>{let n=Kr(823455);function r(o,a,c,l,h){i.fillStyle=h,i.fillRect(o,a,c,l)}function s(o,a,c,l,h){i.fillStyle=h,i.font="bold "+l+"px monospace",i.fillText(o,a,c)}r(0,0,t,e,"#131921");for(let o of[0,494]){r(o,0,18,e,"#404650"),r(o,0,1,e,"#aebfc1");for(let a=0;a<140;a++)r(o+6,6+a*14.5,6,7,"#15191c")}for(let o=0;o<10;o++){let a=16+201*o;r(22,a,467,197,"#4c5459"),r(23,a+1,464,194,"#171c22"),r(30,a+6,444,4,"#050709");for(let c=0;c<6;c++){let l=46+c*68;r(l,a+15,63,33,"#38424a"),r(l+4,a+19,55,22,"#14232c"),r(l+4,a+19,55,2,"#687581");for(let h=0;h<6;h++)r(l+8+h*6,a+23,2,13,"#52616b");r(l+48,a+20,8,10,"#81613a")}for(let c=0;c<4;c++){let l=104+100*c;i.beginPath(),i.arc(l,a+109,44,0,2*$e),i.fillStyle="#0a1016",i.fill();for(let h=0;h<11;h++)i.beginPath(),i.arc(l,a+109,39,h*.5712,h*.5712+.31),i.lineTo(l,a+109),i.fillStyle="#2a363b",i.fill();for(let h=12;h<44;h+=4)i.beginPath(),i.arc(l,a+109,h,0,2*$e),i.lineWidth=1,i.strokeStyle="#49545a",i.stroke();i.beginPath(),i.arc(l,a+109,10,0,2*$e),i.fillStyle="#1d2125",i.fill()}r(38,a+160,432,30,"#343f46");for(let c=0;c<16;c++)r(236+12*c,a+166,7,16,"#11131b");r(56,a+164,82,20,"#acbbc0");for(let c=0;c<76;c+=3)r(59+c,a+166,n()*3,12,"#232023");s("X"+(18+o),160,a+182,19,"#bfcccc");for(let c of[32,462])r(c,a+55,15,91,"#586063"),r(c+4,a+58,10,83,"#191f22"),r(c+3,a+64,6,72,"#849095")}})}var e1=`
 varying vec3 p,n,tint;
 varying vec2 tex;
 varying float kind;
 attribute float part;
 void main(){
   vec4 W=modelMatrix*instanceMatrix*vec4(position,1.);
   p=W.xyz;n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
   tex=uv;tint=instanceColor;kind=part;
   gl_Position=projectionMatrix*viewMatrix*W;
 }`,n1=`
 varying vec3 p,n,tint;
 varying vec2 tex;
 varying float kind;
 uniform float clock;
 uniform sampler2D grains,printMap,forms;
 float sq(float x){return x*x;}
 float sat(float v){return clamp(v,0.,1.);}
 float cell(float x,float d){return abs(mod(x+d*.5,d)-d*.5);}
 float strip(float x,float w,float f){return 1.-smoothstep(w-f,w+f,abs(x));}
 float rand(float i){return fract(sin(i*.381)*2317.254);}
 float fresnel(vec3 ray){return pow(1.-abs(dot(n,ray)),4.);}
 vec3 printed(vec2 uv){vec3 v=texture2D(printMap,uv).rgb;return v*v;}
 float grain(vec2 uv){return texture2D(grains,uv).r-.5;}
`;function Tf(i,t,e=t){let n=new ze,r=new me(45,1,.014,160),s={value:0},o=new ve({vertexShader:e1,fragmentShader:n1+i,uniforms:{clock:s,grains:{value:Kx()},printMap:{value:t},forms:{value:e}}}),a=[[],[]],c=new ge;function l(x,g,m,u,T,w,S,y,b=0,C=0,R=0,v=0){c.position.set(g,m,u),c.scale.set(T,w,S),c.rotation.set(C,R,v),c.updateMatrix(),a[x].push([c.matrix.clone(),new Lt(y),b])}let h=(...x)=>l(0,...x),d=(x,g,m,u,T,w,S=0,y=0,b=0,C=0)=>l(1,x,g,m,u,T,u,w,S,y,b,C);function p(){a.forEach((x,g)=>{let m=g?new Pn(1,1,1,12):new Me,u=new pn(m,o,x.length),T=new Float32Array(x.length);x.forEach(([w,S,y],b)=>{u.setMatrixAt(b,w),u.setColorAt(b,S),T[b]=y}),m.setAttribute("part",new bi(T,1)),u.frustumCulled=!1,n.add(u),x.length=0})}function f(x,g,m,u,T){r.position.copy(m),r.lookAt(u),r.aspect=g,r.fov=Math.min(86,T+Math.max(0,1.42-g)*23),r.updateProjectionMatrix(),r.updateMatrixWorld(),s.value=x}return{box:h,pipe:d,scene:n,camera:r,finish:p,aim:f,clock:s}}var i1=`
 // Project the roof lights and glazing bars down through the building.
 float shaft(vec3 w){
  vec2 q=w.xz-w.y*vec2(.324,.67);
  return strip(q.x+.64,1.33,.28)*strip(cell(q.y,8.),2.25,.29);
 }
 void main(){
  vec3 ray=normalize(cameraPosition-p);
  float dist=distance(cameraPosition,p),x=abs(p.x);
  float day=shaft(p);
  vec2 floorPt=p.xz-p.y*vec2(.324,.67);
  day*=1.-.67*strip(cell(floorPt.x+.35,.86),.037,.034);
  day*=1.-.49*strip(cell(floorPt.y-.38,1.52),.036,.032);
  vec3 base=tint;
  float ao=1.,spec=0.;
  vec3 lit=vec3(0.);
  vec3 sun=normalize(vec3(.324,1.,.67));
  float height=sat(p.y/9.);
  if(kind==1.||kind==6.){
   vec2 u=tex;
   if(kind==6.){
    float key=floor((p.z+.2)/1.8)+17.*floor(p.y/1.59)+5.*sign(p.x);
    vec2 at=vec2(mod(key,4.),mod(floor(key*.25),4.));
    // Keep each plate within its tile of the atlas.
    vec3 ink=texture2D(forms,(at+.004+.992*u)*.25).rgb;
    base*=ink*ink;
    float under=smoothstep(.0,.19,tex.y)*(1.-smoothstep(.79,1.,tex.y));
    ao*=.4+.6*under;
   }else{
    if(abs(n.x)>.5){
      base*=vec3(.545,.372,.203)*(1.+grain(p.zy*vec2(.12,2.6))*.11);
      base*=1.-.42*strip(cell(p.y-.06,.36),.002,.002);
    }else base*=printed(u);
   }
   float edge=min(min(tex.x,1.-tex.x),min(tex.y,1.-tex.y));
   ao*=.45+.55*smoothstep(0.,.055,edge);
   if(abs(n.y)>.5){
    base=tint*vec3(.57,.395,.246)*(1.+grain(p.xz*vec2(.1,1.2))*.13);
    base=mix(base,vec3(.013,.026,.024),strip(abs(tex.x-.5)-.352,.015,.001));
   }
  }else if(kind==2.){
   base*=1.+grain(vec2((p.x+p.z)*.16,p.y*3.76))*.24;
  }else if(kind==3.){
   // Concrete with chalk, expansion joints, pallet and rack contact.
   float dust=grain(p.xz*.31)*.17+grain(p.xz*.025)*.34+grain(p.xz*1.4)*.06;
   base*=1.+dust;
   float lane=strip(x-2.19,.049,.005);
   lane=max(lane,strip(x-2.39,.028,.005)*strip(cell(p.z,1.6),.38,.012));
   base=mix(base,vec3(.89,.49,.079),lane*sat(.91+dust*1.9));
   base*=1.-.63*strip(min(cell(x,3.),cell(p.z,4.)),.009,.004);
   ao*=1.-.85*smoothstep(2.1,3.,x);
   vec2 d=abs(p.xz+vec2(.33,0.))-vec2(.795,.586);
   ao*=.18+.82*smoothstep(-.02,.45,length(max(d,vec2(0.))));
   vec2 s=abs(p.xz+vec2(.33,0.)+vec2(.24,.51))-vec2(.875,.67);
   day*=smoothstep(-.12,.12,max(s.x,s.y));
   float gloss=pow(max(0.,dot(reflect(-sun,n),ray)),18.);
   lit+=vec3(1.,.69,.31)*gloss*.55*day*(1.+dust*1.8);
   lit+=vec3(.38,.57,.68)*sq(fresnel(ray))*.29*(1.+dust)*ao;
  }else if(kind==4.){
   lit+=base*5.;
  }else if(kind==5.){
   // Recessed corrugations of a rolling door.
   base*=.74+.26*strip(cell(p.y,.13),.04,.011);
  }else {
   spec=pow(max(0.,dot(reflect(-sun,n),ray)),22.)*.66;
  }
  float underRoof=1.-.55*height;
  float enclosed=1.-.6*sat((x-2.86)*1.6)*(1.-smoothstep(7.8,9.,p.y));
  float ambient=(.7+n.y*.31-n.x*sign(p.x)*.08)*(.66+.34*smoothstep(0.,.3,p.y));
  ambient*=.93+.077*cos(.87*p.z-.4*floor(p.y*.63));
  vec3 light=vec3(.19,.305,.42)*ambient*enclosed*underRoof;
  light+=vec3(.57,.31,.16)*exp(-x*.49)*.23;
  float direct=max(0.,dot(sun,n));
  light+=vec3(1.91,1.19,.559)*direct*day;
  light+=vec3(.57,.40,.24)*direct*max(0.,n.y)*height;
  lit+=ao*(base*light+spec*day+vec3(.046,.061,.086)*fresnel(ray));
  // Short integration through each bay. The beams remain fixed as the
  // camera moves and end at the actual depth of the first opaque surface.
  float fog=1.-exp(-.023*dist);
  float march=min(dist,27.);
  float sum=0.;
  for(int i=0;i<14;i++){
   float z=(float(i)+.5)/14.;
   vec3 w=cameraPosition-ray*march*z;
   sum+=shaft(w)*(.25+.75*smoothstep(.36,5.,w.y))*(1.-z*.41);
  }
  vec3 air=vec3(.044,.108,.173)*(.79+.85*height);
  air+=vec3(.31,.325,.37)*pow(max(0.,ray.z),34.)*.22;
  lit=mix(lit,air,fog)+vec3(.96,.63,.278)*sum*(march/14.)*.015;
  gl_FragColor=vec4(lit,1.);
 }`;function r1(i,t){let e=[],n=Kr(820);for(let o=0;o<4600;o++)e.push(n()*7-3.5,n()*7,n()*29-21);let r=new fe;r.setAttribute("position",new Kt(e,3));let s=new Rn(r,new ve({uniforms:{clock:t},depthWrite:!1,transparent:!0,blending:en,vertexShader:`
    uniform float clock;varying float k;
    void main(){
     vec3 p=position;
     p.x+=sin(clock*.39+p.y*6.)*.12;
     p.y+=cos(clock*.49+p.z*15.)*.13;
     p.z+=.145*sin(clock*.68+p.x*6.1);
     vec2 u=p.xz-p.y*vec2(.324,.67);
     float a=(1.-smoothstep(.75,1.57,abs(u.x+.64)))*(1.-smoothstep(1.87,2.37,abs(mod(u.y+4.,8.)-4.)));
     vec4 v=modelViewMatrix*vec4(p,1.);
     k=(.013+a*.38)*smoothstep(.31,.99,-v.z)*(1.-smoothstep(4.,15.,-v.z));
     gl_Position=projectionMatrix*v;gl_PointSize=clamp(4.1/-v.z,1.1,6.);
    }`,fragmentShader:`
    varying float k;void main(){gl_FragColor=vec4(1.36,1.,.6,k*(1.-smoothstep(.09,.51,length(gl_PointCoord-.5))));}`}));s.frustumCulled=!1,i.add(s)}function wf(){let{scene:i,camera:t,box:e,pipe:n,aim:r,finish:s,clock:o}=Tf(i1,jx(),Qx()),a=Kr(794),c=5267826,l=3691113,h=12151350,d=13217156;e(0,-.08,-25,32,.16,106,7896445,3),e(0,5.9,-63,30,12,.3,5924979,5),e(0,12.1,-23,32,.16,92,5003621);for(let g of[-1,1]){e(g*13.9,6,-27,.2,12,98,7372938),e(g*2.62,2.37,-62.8,4.74,4.74,.22,2570307),e(g*2.62,2.24,-62.58,4.32,4.44,.22,10199716,5);for(let m=0;m<4;m++)e(g*2.62+(m-1.5)*.94,2.12,-62.45,.86,.62,.03,13956095,4);e(g*6.7,8.2,-62.72,12.9,2.8,.16,16772820,4);for(let m=0;m<13;m++)e(g*(m+.47),8.2,-62.55,.073,3,.15,c);n(g*2.65,9.13,-22,.105,88,9977130,0,$e/2);for(let m=0;m<3;m++)n(g*(3+m*.21),9.36,-22,.066,88,6715011,0,$e/2);for(let m=0;m<13;m++){let u=18-6.6*m;e(g*5.88,5.31,u,.31,10.62,.37,c),e(g*5.88,10.01,u-.02,.21,1.53,.39,c),e(g*2.65,9.38,u,.12,1.05,.09,c),e(g*1.95,8.61,u,.025,2.54,.025,2567737),n(g*1.95,7.32,u,.245,.18,2832193),n(g*1.95,7.216,u,.205,.03,16770481,4)}}for(let g=0;g<11;g++){let m=16.04-g*8;e(0,10.98,m,27.8,.17,.19,c),e(0,9.78,m,27.8,.185,.18,c);for(let u=-9;u<9;u++)e(1.5*(u+.5),10.38,m,.091,1.92,.09,5265767,0,0,0,(u%2?1:-1)*.896);for(let u=-6;u<=6;u+=3){e(u,11.49,m,.13,1.13,.13,c),e(u,11.69,m,2.78,.08,4.7,u===3?16772559:9283253,4);for(let T=-1;T<2;T++)e(u+T*.82,11.59,m,.07,.095,4.73,4281186);e(u,11.61,m,2.8,.09,.07,c)}}for(let g of[-1,1]){for(let m=0;m<=21;m++){let u=16-m*3.6;for(let T of[2.81,4.24])if(e(g*T,3.96,u,.097,7.93,.116,l),T===2.81){e(g*(T-.06),.34,u,.116,.68,.19,13803843);for(let w=0;w<4;w++)e(g*(T-.12),.14+.127*w,u,.015,.04,.19,2434339)}for(let T=0;T<5;T++)e(3.52*g,.78+T*1.59,u,2.086,.055,.047,c,0,0,0,(T%2?1:-1)*.837);if(m!==21)for(let T=0;T<5;T++){let w=.15+T*1.59;for(let S of[2.83,4.22])e(g*S,w-.081,u-1.8,.13,.16,3.6,h);for(let S of[.91,2.69]){if(a()<.058)continue;let y=.62+.42*a(),b=new Lt(y,y*(.96+a()*.07),y*(.88+a()*.12)),C=3.48*g,R=u-S+a()*.075-.0375,v=.91+a()*.24,M=(I,B,V,X,W,H,at=0)=>e(C,w+I,R+B,W,V,X,H,at);M(.146,0,.052,1.54,1.32,d,2),M(.02,0,.04,1.54,1.32,9334860,2);for(let I of[-.684,0,.684])M(.082,I,.086,.116,1.235,d,2);if(M(.176+v/2,0,v,1.49,1.214,b,6),M(.176+v,0,.038,1.51,1.25,d,2),m<10)for(let I of[-.719,.719])M(.176+v/2,I,v,.057,1.24,d,2)}}}e(5.39*g,4,-22,1.27,8,79,3291968)}let p=-.33,f=(g,m,u,T,w,S,y,b=0)=>e(p+g,m,u,T,w,S,y,b);for(let g of[-.704,0,.704]){f(g,.025,0,.176,.044,1.178,d,2);for(let m of[-.484,0,.484])f(g,.087,m,.156,.1,.156,12096865,2)}for(let g=-3;g<=3;g++)f(0,.151,g*.17,1.59,.035,.147,d,2);f(0,.724,0,1.53,1.108,1.141,16777215,1);for(let g of[-1,1]){f(0,.208,g*.576,1.539,.073,.037,d,2),f(0,1.239,g*.576,1.539,.074,.037,d,2),f(g*.769,.213,0,.036,.082,1.14,d,2),f(g*.769,1.24,0,.036,.075,1.14,d,2);for(let m of[-1,1]){f(.732*m,.721,g*.579,.066,1.005,.041,d,2),f(.769*m,.721,g*.534,.036,1.001,.076,d,2);for(let u of[.287,.487,.969,1.162])n(.732*m+p,u,g*.601,.006,.006,4278864,0,$e/2);f(.538*m,.733,g*.585,.041,1.126,.022,2372914),f(.538*m,.459,g*.6,.053,.105,.013,10001813);for(let u of[.431,.452,.473])f(.538*m,u,g*.608,.052,.007,.006,4342850)}f(.538*g,1.287,0,.041,.02,1.183,2701878);for(let m of[-1,1])f(.734*m,.193,.575*g,.097,.047,.045,7370616)}for(let g=-2;g<=2;g++)f(0,1.277,g*.228,1.528,.016,.226,12097128,2);return r1(i,o),s(),{scene:i,camera:t,update:(g,m,u,T={})=>{let w=T.orbit,S=Math.min(1.7,Math.max(0,(.887-u)*2.65));if(w){let R=.36+w.yaw,v=.33+w.pitch*.78,M=(2.78+S*.78)*w.zoom,I=Ii(p,.715,0);r(m,u,I.clone().add(Ii(M*Math.sin(R)*Math.cos(v),M*Math.sin(v),M*Math.cos(R)*Math.cos(v))),I,41);return}let y=.44*g+.56*g*g,b=Ii(.61-.8*g,1.048+2.32*y,2.755+5.335*y+.86*S*(1-g)),C=Ii(-.28+.43*g-.135*S*(1-g),.69+2.151*y,.22-10.8*g*g*g);r(m,u,b,C,35.7+17.1*g)}}}var s1=`
 // Each tray is four rack units high. Render the fan grilles and activity
 // lamps in its local coordinates so they remain legible during the glide.
 vec3 face(vec2 u, float id){
  vec3 c=printed(u);
  float row=floor((1.-u.y)*10.);
  vec2 f=vec2(u.x,fract((1.-u.y)*10.));
  float m=rand(id+row*71.);
  float dim=.84+.39*m;
  vec2 mesh=vec2(f.x*67.,f.y*26.);
  mesh.x+=.5*mod(floor(mesh.y),2.);
  float fine=1.-smoothstep(.28,.94,max(length(dFdx(mesh)),length(dFdy(mesh))));
  float cover=strip(length(fract(mesh)-.5),.32,.14);
  vec3 grille=mix(c*.39,vec3(.004,.009,.016),cover);
  c=mix(c,grille,strip(f.y-.531,.238,.012)*fine*.72);
  float dx=(f.x-.505)*16.;
  float pin=floor(dx);
  float lamp=rand(109.*id+row*79.+pin*3.);
  float blink=.5+.5*sin(6.283*lamp+clock*(.84+lamp*9.6));
  float litPin=(.06+.94*smoothstep(.27,.41,blink))*step(.25,lamp);
  vec2 d=vec2((fract(dx)-.5)*2.2,(f.y-.879)*12.7);
  float l=length(d);
  float r=length(fwidth(d));
  float dotlight=1.-smoothstep(.081,.147+r*.42,l);
  dotlight*=1./(1.+r*r*1.48);
  vec3 glow=lamp>.93?vec3(4.91,1.17,.075):lamp>.68?vec3(.056,2.75,.57):vec3(.062,2.02,3.72);
  vec3 lights=glow*(dotlight+.078*exp(-l*3.77))*litPin*step(.05,pin)*step(pin,5.99);
  vec2 status=vec2((f.x-.364)*20.,(f.y-.133)*9.);
  lights+=mix(vec3(.008,1.76,2.4),vec3(3.8,1.2,.16),step(.89,m))*
    (.58+.36*blink)*strip(status.x,.28,.047)*strip(status.y,.077,.063);
  float fanMask=strip(f.y-.54,.215,.08)*strip(f.x-.49,.37,.08);
  float cold=.56+.44*sin(clock*1.73+m*9.);
  lights+=vec3(.002,.041,.074)*fanMask*smoothstep(.29,.58,m)*(.65+.35*cold);
  return c*dim*vec3(.52,.77,1.14)+lights;
 }
 void main(){
  float x=abs(p.x),z=p.z,y=p.y,D=distance(cameraPosition,p);
  vec3 ray=normalize(cameraPosition-p);
  vec3 base=tint;
  vec3 lit=vec3(0.);
  float rz=cell(z,3.24);
  float stripLight=1.-smoothstep(.94,1.61,rz);
  float lux=.53+.47*stripLight;
  float ao=1.,shine=0.;
  if(kind==1.&&abs(n.x)>.5){
   // Recessed server fronts.
   float id=floor((p.z+.324)/.648)+100.*sign(p.x);
   vec2 uv=tex;
   vec3 front=face(uv,id);
   float edge=min(min(tex.x,1.-tex.x),min(tex.y,1.-tex.y)*3.5);
   ao=.39+.61*smoothstep(.012,.118,edge);
   float edgeLight=exp(-abs(tex.x-.04)*23.);
   lit+=front*(.86+.15*lux)+vec3(.008,.022,.038)*edgeLight*lux;
   base*=.12;
   shine=.069;
  }else if(kind==2.){
   // Powder-coated uprights and the occasional bare latch.
   shine=.56;
   ao=.35+.65*smoothstep(.015,.22,y);
  }else if(kind==3.){
   // Raised plenum floor. Reflect the luminaires and the columns of
   // status lights as broad, defocused bands in the polished surface.
   float fleck=grain(p.xz*.92)*.064+grain(p.xz*3.)*.05+grain(p.xz*.27)*.027;
   vec2 tile=vec2(cell(x,.648),cell(z,.648));
   vec2 width=max(vec2(.004),fwidth(p.xz));
   vec2 gap=(1.-smoothstep(vec2(0.),width,tile))*.004/width;
   float seam=max(gap.x,gap.y);
   base*=(1.+fleck)*(1.-seam*.53);
   ao*=1.-.83*smoothstep(.91,1.283,x);
   if(x>.683&&x<1.25){
    vec2 lattice=p.xz*51.;
    float perforated=strip(length(fract(lattice)-.5),.34,.08);
    float fade=1.-smoothstep(.27,1.1,length(fwidth(lattice)));
    base*=1.-mix(.33,perforated*.86,fade)*smoothstep(.03,.064,tile.y);
   }
   vec2 sight=ray.xz/max(ray.y,.0001);
   vec2 lamp=p.xz-sight*3.1;
   float blur=.19+D*.028;
   float source=exp(-sq((abs(lamp.x)-.646+fleck*1.8)/blur));
   lit+=vec3(.23,.33,.42)*source*(.14+.27*fresnel(ray))*(.28+.72*strip(cell(lamp.y,3.24),1.04,.36));
   lit+=vec3(.08,.12,.185)*sq(fresnel(ray))*(1.-seam*.5);
   lit+=vec3(.006,.028,.052)*smoothstep(.34,.89,x)*(.59+.4*sin(z*13.+x*3.))*ao;
   lit+=vec3(.002,.086,.123)*exp(-abs(x-1.216)*19.)*lux;
  }else if(kind==4.){
   lit=base*4.4;
  }else if(kind==5.){
   // Cable bundles catch highlights at the edge of each tray.
   shine=.42;
  }else if(kind==6.){
   float u=tex.x;
   base*=.68+.32*strip(cell(u,.071),.022,.0025);
  }else if(kind==7.){
   // Far airlock glass and a cool strip of reflected light.
   lit=vec3(.07,.195,.29)*(.6+.34*tex.y);
   lit+=vec3(.37,.59,.76)*strip(tex.x-.49,.15,.008)*strip(tex.y-.89,.022,.012);
  }
  vec3 bulb=normalize(vec3(.647*sign(p.x)-p.x,3.11-y,clamp(z,-36.,13.)-z));
  vec3 light=vec3(.29,.45,.63)*(.7+.4*n.y);
  light+=vec3(.41,.62,.79)*max(0.,dot(bulb,n))*lux;
  light+=vec3(.026,.082,.102)*smoothstep(1.1,2.04,y);
  float edge=pow(max(0.,dot(reflect(-bulb,n),ray)),32.);
  lit+=base*light+shine*lux*(vec3(.37,.53,.72)*edge+vec3(.066,.096,.128)*fresnel(ray));
  lit*=ao;
  float fog=1.-exp(-.017*D);
  vec3 mist=vec3(.036,.101,.166)*(.74+.38*ray.z*ray.z);
  lit=mix(lit,mist,fog);
  gl_FragColor=vec4(lit,1.);
 }`;function Ef(){let{scene:i,camera:t,box:e,pipe:n,aim:r,finish:s}=Tf(s1,t1()),o=5726571,a=10069677,c=1449252,l=461582,h=1586757,d=.648,p=1.295;e(0,-.065,-11.4,9,.13,51,5265763,3),e(0,4.39,-11,11,.24,51,2106927),e(0,2.19,-36.91,8,4.38,.24,5464940);for(let x of[-1,1]){e(x*3.42,2.2,-11,.21,4.4,51,2107440),e(x*.512,1.291,-36.715,.99,2.57,.18,o),e(x*.512,1.32,-36.61,.888,2.37,.06,1122605,7),e(x*.104,1.23,-36.56,.024,.43,.07,a);for(let g=-56;g<20;g++){let m=g*d,u=(T,w,S,y,b,C,R,v=2)=>e(x*(p+T),w,m+S,y,b,C,R,v);u(.585,1.175,0,1.16,2.35,d-.009,c),u(.018,1.203,0,.073,2.074,d-.08,l,1);for(let T of[-1,1])u(-.019,1.199,.297*T,.074,2.288,.044,2699322),u(-.06,1.199,.297*T,.012,2.287,.014,4674659);u(-.019,2.292,0,.106,.095,.628,3884624),u(-.014,2.372,0,.12,.058,.632,l),u(-.021,.117,0,.098,.087,.634,2699835),u(-.064,.085,0,.01,.016,.578,880788,4),u(-.068,2.305,.189*x,.018,.017,.095,g%5===0?16028981:3766413,4),u(-.075,2.287,-.135*x,.013,.038,.214,9016467);for(let T of[.26,1.975])u(-.064,T,.298*x,.038,.113,.038,6383220);if(g>-27&&g<=9)for(let T=0;T<10;T++){let w=.284+T*.203;u(-.03,w-.102,0,.033,.007,.532,6120292);for(let S of[-1,1])u(-.045,w,.246*S,.049,.099,.014,4015953),u(-.074,w,.246*S,.009,.072,.007,9673630)}u(.096,2.484,0,.066,.23,.094,l),u(.383,2.495,0,.18,.23,.225,3294291),u(.818,2.47,0,.122,.25,.192,8868663)}for(let g=0;g<3;g++){let m=x*(1.019+.189*g),u=2.676+g*.032;n(m,u,-11.4,.072,50.9,g===2?8010788:10704173,5,$e/2);for(let T=-11;T<=4;T++)n(m,u,T*3.24,.093,.091,8291718,2,$e/2)}e(x*.99,3.071,-11.4,.081,.282,50.9,c);for(let g of[2.931,3.012,3.102])e(x*.948,g,-11.4,.041,.037,50.9,a);for(let g=0;g<8;g++){let m=x*(1.09+g*.057);n(m,2.936,-11.4,.025,50.9,g===1?14321470:g===4?5546410:6322313,5,$e/2)}n(x*.347,3.743,-11.4,.159,50.9,6649468,5,$e/2),n(x*.164,3.69,-11.4,.027,50.9,11628858,5,$e/2);for(let g=-11;g<=4;g++){let m=g*3.24;e(x*.644,3.17,m,.222,.14,2.54,4609121),e(x*.644,3.091,m,.143,.034,2.487,15924479,4);for(let u=0;u<4;u++){let T=m+(u-1.5)*.815;e(x*1.365,2.888,T,.88,.044,.026,o),e(x*1.365,2.566,T,.88,.059,.028,o)}e(x*.918,3.609,m,.041,1.213,.056,o),e(x*1.69,3.316,m,.048,1.537,.064,a),e(x*.167,3.199,m,.307,.053,.554,3555403,6),x===1&&e(0,3.265,m,4.26,.067,.112,o)}}return s(),{scene:i,camera:t,update:(x,g,m,u={})=>{let T=u.orbit;if(T){let R=.31+T.yaw*.8,v=.985*T.zoom,M=T.pitch,I=Ii(1.27,1.283,-3.24);r(g,m,I.clone().add(Ii(-Math.cos(R)*v,Math.sin(M)*v,Math.sin(R)*v)),I,53);return}let w=1-x,S=w*w*w,y=Ii(.685*S,1.289+.14*Math.sin(x*$e),3.73-2.49*x-11.1*x*x),b=.917*S-.012,C=y.clone().add(Ii(Math.sin(b),.014+.03*x,-Math.cos(b)));r(g,m,y,C,54.3+4.8*x)}}}var{sin:o1,exp:xy,floor:sh,abs:oh,min:a1,max:Af,PI:l1,pow:c1}=Math,Pi=i=>i<=0?0:i>=1?1:i*i*(3-2*i);var to=(i,t,e)=>new O(i,t,e);function h1(){let i=2812,t=()=>(i=i*16807%2147483647)/2147483647,e=Float32Array.from({length:65536},t),n=(l,h)=>e[(l&255)+(h&255)*256];function r(l,h){let d=sh(l),p=sh(h),f=Pi(l-d),x=Pi(h-p);return(1-x)*((1-f)*n(d,p)+f*n(d+1,p))+x*((1-f)*n(d,p+1)+f*n(d+1,p+1))}function s(l,h){let d=0,p=.58;for(let f=0;f<7;f++){let x=1-oh(2*r(l,h)-1);d+=x*x*p,p*=.52;let g=l*1.79-h*1.01;h=l*1.01+h*1.79+23,l=g+11}return d}function o(l,h){let d=oh(l),p=Pi((d-195)/405),f=Pi((d-470)/1250),x=Pi((d-458)/370)+Pi((110-h)/430);return x?22+x*(11+82*s(l/321,h/250)+Pi((90-h)/919)*105*s(l/721,h/601)):22}let a=new Uint8Array(256*256*4);for(let l=0;l<65536;l++){let h=l%256,d=sh(l/256);a.set([n(h,d)*255,n(h+53,d+111)*255,255*(.46*r(h/16,d/16)+.26*r(h/8,d/8)+.14*r(h/4,d/4)+.09*r(h/2,d/2)+.05*r(h,d)),255*n(221-d,11+h)],l*4)}let c=new Cn(a,256,256);return c.wrapS=c.wrapT=dn,c.magFilter=Ne,c.generateMipmaps=!0,c.minFilter=wc,c.needsUpdate=!0,{rand:t,h:o,tex:c}}var Rf=`
 uniform sampler2D tex,solarDepth,coast;
 uniform mat4 sunView;
 uniform vec3 sun;
 uniform float clockS;
 float sat(float x){return clamp(x,0.,1.);}
 
 float noiseAt(vec2 p){return texture2D(tex,p).b;}
 float hardShadow(vec3 pos){
  vec3 q=(sunView*vec4(pos,1.)).xyz*.5+.5;
  float border=max(abs(q.x-.5),abs(q.y-.5));
  if(border>=.5)return 1.;
  float d=q.z-.00034;
  vec2 uv=q.xy*2048.-.5, f=fract(uv);
  vec2 b=(floor(uv)+.5)/2048.;
  const vec2 s=vec2(1./2048.,0.);
  float a=mix(step(d,texture2D(solarDepth,b).r),step(d,texture2D(solarDepth,b+s).r),f.x);
  float c=mix(step(d,texture2D(solarDepth,b+s.yx).r),step(d,texture2D(solarDepth,b+s.xx).r),f.x);
  return mix(mix(a,c,f.y),1.,smoothstep(.47,.5,border));
 }
 vec3 haze(vec3 dir){
  float h=1.-sat(dot(dir,sun));
  return vec3(.44,.36,.317)+vec3(.34,.205,.10)*exp(-h*3.7)+vec3(.69,.32,.108)*exp(-h*38.);
 }
 vec3 air(vec3 rgb,vec3 ray){
  float dist=length(ray);
  float f=exp(-pow(max(.000001,dist*.000375),1.51));
  return mix(haze(ray/dist)*vec3(.84,.70,.58),rgb,f);
 }
 vec3 sky(vec3 rd){
  float y=max(0.,rd.y);
  float d=length(rd-sun);
  vec3 rgb=mix(vec3(.038,.173,.345),haze(rd),exp(-11.9*y));
  vec2 q=rd.xz/(y+.004);
  q.x+=clockS*.004;
  float a=noiseAt(q*vec2(.057,.11))+.3*noiseAt(q.yx*.25)+.1*noiseAt(q*1.2);
  float cirrus=smoothstep(.68,.98,a)*smoothstep(.025,.165,y);
  rgb+=cirrus*vec3(.61,.415,.24);
  rgb+=vec3(1.,.36,.079)*(.57*exp(-9.*d)+1.2*exp(-35.*d)+3.*exp(-100.*d));
  rgb+=vec3(15.,11.,6.)*(1.-smoothstep(.009,.011,d));
  return rgb;
 }
`,If=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,Pf=`
 varying vec3 world,norm;
 varying vec2 local;
 varying vec3 tint;
 void main(){
  world=position;
  norm=normal;
  tint=color;
  #ifdef USE_INSTANCING
    world=(instanceMatrix*vec4(world,1.)).xyz;
    norm=normalize(mat3(instanceMatrix)*norm);
    tint=instanceColor;
  #endif
  local=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }
`;function Df(i){return Rf+`
 varying vec3 world,norm;
 varying vec2 local;
 varying vec3 tint;
 void main(){
  vec3 ray=world-cameraPosition;
  vec3 rd=normalize(ray);
  vec3 N=normalize(norm);
  vec3 direct=vec3(5.1,3.1,1.52)*hardShadow(world+N*.12);
  vec3 ambient=vec3(.36,.414,.605);
  vec3 radiance;
 `+i+`
  gl_FragColor=vec4(air(radiance,ray),1.);
 `+If}var u1=Df(`
 vec2 p=world.xz+world.y*vec2(.43,.58);
 float b=noiseAt(p*.0028);
 float f=noiseAt(p*.015)+.52*noiseAt(p*.094)+.19*noiseAt(p*.42);
 float layers=noiseAt(vec2(world.x*.007+world.z*.001,world.y*.049+world.x*.0025));
 float slope=sat(1.-N.y);
 vec3 face=normalize(cross(dFdx(world),dFdy(world)));
 N=normalize(mix(N,face,.38));
 vec3 sand=mix(vec3(.075,.086,.036),vec3(.415,.243,.086),smoothstep(.33,.77,b+.10*f));
 vec3 stone=mix(vec3(.135,.102,.087),vec3(.365,.21,.123),layers);
 float rock=smoothstep(.075,.43,slope+(b+f*.72-.92)*.43);
 vec3 col=mix(sand,stone,rock);
 col*=.4+f*.55;
 float wet=1.-smoothstep(-.1,1.3,world.y);
 col=mix(col,col*.4,wet);
 float strip=smoothstep(.31,.39,fract(p.x/107.+.02))*.146;
 col*=1.-strip;
 float ao=sat(.55+.45*N.y-.21*rock);
 radiance=col*(ambient*ao+direct*max(.0,dot(N,sun)));
`),Cf=Df(`
 if(!gl_FrontFacing)N=-N;vec3 c=tint*(.87+noiseAt(world.xz*.09+world.y*.06)*.23);
 if(world.z>100.&&world.z<212.&&abs(world.x+35.)<114.) {
  c*=.9+.10*noiseAt(world.xz*.36);
  float occlusion=sat((world.y-22.12)/2.4);
  if(world.y>22.36)c*=.65+.35*occlusion;
  if(world.y>22.43&&N.z>.9)c*=.89+.14*smoothstep(.09,.16,abs(fract(world.x*1.37)-.5));
 }
 if(world.z<0.) {
  vec2 uv=(world.xz+world.y*vec2(.95,.73));
  float grit=texture2D(tex,.391*uv).b;
  float streak=noiseAt(world.xz*.56+world.y*.011);
  float salt=1.-smoothstep(.35,2.2,world.y+streak*.81);
  c*=(.78+.29*grit+.17*streak)*(.68+.32*smoothstep(0.,4.,world.y));
  c+=salt*vec3(.08,.056,.025)*grit;
 }
 radiance=c*(ambient*(.53+.47*abs(N.y))+direct*max(.0,dot(N,sun)));
 if(world.z<0.){
  float rim=pow(1.-sat(abs(dot(N,rd))),4.);
  radiance+=vec3(.22,.32,.49)*rim*(.17+sat(N.y)*.66);
  radiance+=vec3(.054,.071,.093)*sat(reflect(rd,N).y);
  if(tint.r>.93&&tint.g<.10&&tint.b<.03)radiance=vec3(8.,1.1,.1);
 }
 radiance+=vec3(.09,.057,.027)*pow(sat(dot(N,normalize(sun-rd))),65.)*direct;
`);function f1(i,t,e,n){let r=new ve({vertexShader:Pf,fragmentShader:n,uniforms:e,vertexColors:!0}),s=new de(t,r);return i.add(s),s}function d1(i,t,e){let n=new ke(2560,3584,512,640).rotateX(-l1/2),r=n.getAttribute("position"),s=new Uint8Array(r.count);for(let a=0;a<r.count;a++){let c=(p,f)=>p+c1(Af(0,oh(p)-f),2)*.048*Math.sign(p),l=c(r.getX(a),1040),h=c(r.getZ(a),1480),d=t(l,h);s[a]=a1(255,Af(0,(20-d)*255/48)),r.setXYZ(a,l,d,h)}n.computeVertexNormals();let o=new Cn(s,513,641,Xr);o.minFilter=o.magFilter=Ne,o.needsUpdate=!0,e.coast.value=o,f1(i,n,e,u1)}function p1(i,t,e){let n=[],r=[],s=[],o=new ge;function a(y,b,C,R,v,M,I,B=0,V=0,X=0,W=n){o.position.set(y,b,C),o.scale.set(R,v,M),o.rotation.set(B,V,X),o.updateMatrix(),W.push([o.matrix.clone(),new Lt(I)])}let c=12950645,l=8812133,h=2367773,d=13221804,p=15064009,f=7630441,x=9274487;function g(y,b,C,R,v){a(y,22.26,b,C+4,.51,R+5,x),a(y,22.26+v/2,b,C,v,R,d),a(y,22.26+v,b,C+.5,.45,R+.5,p);for(let I of[-1,1]){a(y,22.26+v+.22,b+I*R/2,C+.4,.7,.22,x),a(y+I*C/2,22.26+v+.22,b,.22,.7,R,x),a(y,22.26+v*.8,b+I*R/2,C-.1,1.2,.11,h),a(y+I*C/2,22.26+v*.6,b,.11,1.2,R-.1,h);for(let B=-C/2+1;B<=C/2;B+=4)a(y+B,22.26+v*.5,b+I*R/2,.27,v,.28,p)}for(let I=-C/2+2;I<C/2;I+=1.41)a(y+I,22.26+v+.25,b,.068,.18,R,x);for(let I=-R/2+5;I<R/2;I+=5.53)for(let B of[-1,1])a(y+C*.28*B,22.26+v+.62,b+I,1.89,.83,3.9,f),a(y+C*.28*B,22.26+v+1.02,b+I,1.54,.075,3.48,h);for(let I=-C/2+5;I<C/2-2;I+=7)a(y+I,22.26+2.9,b+R/2+.2,4.55,5.36,.4,l),a(y+I,22.26+5.6,b+R/2+.66,4.86,.19,1.81,p)}let m=[];function u(y,b,C,R,v,M,I,B){let V=to(y,b,C),X=to(R,v,M),W=X.clone().sub(V);o.position.copy(V).lerp(X,.5),o.scale.set(I,W.length(),I),o.quaternion.setFromUnitVectors(to(0,1,0),W.clone().normalize()),o.updateMatrix(),m.push([o.matrix.clone(),new Lt(B)])}let T=new Pn(1,1,1,10),w=[165,413,661,909,1157,1405,1653],S=6575173;for(let y of[0,138])for(let b=0;b<w.length;b++){let C=w[b],R=(M,I,B,V,X,W,H=.126,at=S)=>u(y+M,I+22,C+B,y+V,X+22,C+W,H,at),v=M=>M<29?6.9-M*.182:1.622-(M-29)*.042;for(let M of[-1,1])for(let I of[-1,1]){a(y+M*6.9,22.53,C+I*6.9,2,1.34,2,x);for(let B=0;B<16;B++){let V=B*3.5,X=V+3.5,W=v(V),H=v(X);R(W*M,V,W*I,H*M,X,H*I,.176),R(W*M,V,W*I,H*M,X,-H*I,.087),R(W*M,V,W*I,-H*M,X,H*I,.087),M>0&&R(W*M,V,W*I,-W*M,V,W*I,.105),I>0&&R(W*M,V,W*I,W*M,V,-W*I,.105)}}for(let M=0;M<4;M++)for(let I of[-1,1]){let B=30+M*9,V=[11,13,10,6][M],X=M===3?0:3.2;for(let W of[-1,1]){let H=v(B);R(0,B,H*W,I*V,B,.55*W,.145),R(0,B-3.7,(H+.2)*W,I*V,B,.55*W,.139);for(let at=0;at<6;at++)R(at*V*I/6,B,H*W*(1-at/7),I*V*(at+1)/6,B-3.7*(5-at)/6,H*W*(1-(at+1)/7),.073)}if(R(I*V,B,-.55,I*V,B,.55,.115),X>0){R(I*V,B,0,I*V,B-X,0,.18,1255461);for(let W=1;W<19;W++)R(I*V,B-W*.166,0,I*V,B-W*.166-.081,0,.31,6722441)}if(b<w.length-1){let W=H=>B-X-(X?8.1:5.3)*4*H*(1-H);for(let H of X?[-.21,.21]:[0])for(let at=0;at<24;at++){let $=at/24,pt=(at+1)/24;R(I*V+H,W($),$*248,I*V+H,W(pt),pt*248,.055,2696997)}}}}for(let y of[-232,337])for(let b=0;b<3;b++)g(y,219+130*b,180,85,15);a(0,22.108,149,861,.2,11,6773581);for(let y of[-288,-88,65,254]){a(y,22.11,821,7,.21,1301,5786946);for(let b=0;b<2;b++)a(y+3.13*(b?1:-1),22.24,820,.143,.02,1300,p)}for(let y of[-52,88])for(let b=218;b<450;b+=26){a(y,22.18,b,36,.32,25,9338986),a(y,24.84,b,12,5.4,6.4,6583671);for(let C of[-1,1]){for(let R=-12;R<=12;R++)a(y+R*.46,25,b+C*3.5,.14,4.32,1.34,f);for(let R=-1;R<=1;R++){let v=y+R*3.92;u(v,27,b+C*2,v,31,b+C*2,.32,4337960);for(let M=0;M<10;M++)u(v,28+.25*M,b+C*2,v,28.105+.25*M,b+C*2,.51,4863013);u(v,31,b+C*2,v,37,b+C*7,.104,h)}for(let R of[-1,1])a(y+R*7,29.4,b+C*7,.45,15,.45,x);a(y,36.94,b+C*7,15,.44,.42,f)}}for(let[y,b,C]of[[new Me,Cf,n],[T,Cf,m]]){let R=new ve({uniforms:e,vertexColors:!0,vertexShader:Pf,fragmentShader:b}),v=new pn(y,R,C.length);C.forEach(([M,I],B)=>{v.setMatrixAt(B,M),v.setColorAt(B,I)}),i.add(v)}}function Lf(i){let t=new ze,e=new me(40,1,.48,26e3),{rand:n,h:r,tex:s}=h1(),o=to(.347,.177,-1).normalize(),a={tex:{value:s},coast:{value:null},sun:{value:o},clockS:{value:0},sunView:{value:new le},solarDepth:{value:null}};d1(t,r,a),p1(t,n,a);let c=new Ye(2048,2048,{depthTexture:new Yi(2048,2048)});c.depthTexture.minFilter=c.depthTexture.magFilter=qe;let l=new ni(-860,860,415,-415,100,6200),h=to(0,84,363);l.position.copy(h).addScaledVector(o,3300),l.lookAt(h),l.updateMatrixWorld(),a.sunView.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let d=i.getRenderTarget(),p=new Or({side:Ze});t.overrideMaterial=p;try{i.setRenderTarget(c),i.clear(),i.render(t,l)}finally{i.setRenderTarget(d),t.overrideMaterial=null,p.dispose()}a.solarDepth.value=c.depthTexture;let f=new ve({uniforms:a,side:Ve,depthWrite:!1,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:Rf+"varying vec3 ray; void main(){gl_FragColor=vec4(sky(normalize(ray)),1.);"+If}),x=new de(new Me,f);x.frustumCulled=!1,x.renderOrder=2,t.add(x);function g(m,u,T,w={}){a.clockS.value=u;let S=w.orbit;if(e.aspect=T,e.fov=40+10*(1-Pi(T-.45)),S){let y=.75+S.yaw,b=83*S.zoom;e.position.set(b*o1(y),59+(.23+S.pitch)*b,661+b*Math.cos(y)),e.lookAt(0,56,661)}else e.position.set(-56+33*m,54+30*m,830-352*m),e.lookAt(25-9*m,51-12*m,492-339*m);e.updateProjectionMatrix()}return g(0,0,1.78),{scene:t,camera:e,update:g,dispose(){c.dispose(),s.dispose(),a.coast.value.dispose()}}}var eo=new O;function xn(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;eo.copy(t),eo[n]=0,eo.normalize();let l=.5*o/(o+a),h=1-eo.angleTo(i)/c;return Math.sign(eo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var jr=class i extends Me{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,h=new O(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,x=d.length/6,g=new O,m=.5/o;for(let u=0,T=0;u<d.length;u+=3,T+=2)switch(c.fromArray(d,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[u+0]=h.x*Math.sign(c.x)+l.x*s,d[u+1]=h.y*Math.sign(c.y)+l.y*s,d[u+2]=h.z*Math.sign(c.z)+l.z*s,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/x)){case 0:g.set(1,0,0),f[T+0]=xn(g,l,"z","y",s,n),f[T+1]=1-xn(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[T+0]=1-xn(g,l,"z","y",s,n),f[T+1]=1-xn(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[T+0]=1-xn(g,l,"x","z",s,t),f[T+1]=xn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[T+0]=1-xn(g,l,"x","z",s,t),f[T+1]=1-xn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[T+0]=1-xn(g,l,"x","y",s,t),f[T+1]=1-xn(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[T+0]=xn(g,l,"x","y",s,t),f[T+1]=1-xn(g,l,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Qr=(i=31)=>()=>(i=i*16807%2147483647)/2147483647;function Di(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new In(n);return r.colorSpace=Oe,r.anisotropy=8,r}function Li(i,t,e,n=0,r=0,s=0){let o=new de(t,e);return o.position.set(n,r,s),i.add(o),o}var Fe=(i,t=.15,e=.32,n=null)=>new wi({color:i,metalness:t,roughness:e,map:n}),Le=(i,t,e,n,r,s,o,a,c=.03)=>Li(i,c?new jr(r,s,o,2,c):new Me(r,s,o),a,t,e,n),Hn=(i,t,e,n,r,s,o)=>Li(i,new ke(r,s).rotateX(-Math.PI/2),o,t,e,n);function _l(i){let t=new ze,e=new me(32,1,.05,160);t.background=new Lt(264467);let n=512,r=256,s=new Uint16Array(n*r*4);for(let l=0;l<r;l++)for(let h=0;h<n;h++){let d=h/n,p=l/r,f=(T,w,S,y)=>Math.exp(-(((d-T)/S)**4+((p-w)/y)**4)),x=4*f(.33,.7,.132,.073)+2.8*f(.98,.67,.024,.22),g=6*f(.71,.74,.05,.25)+3*f(.15,.58,.06,.18),m=1.7*f(.56,.85,.12,.065),u=[.018+x*.44+g+m,.022+x*.78+g*.55+m,.041+x+g*.2+m,1];for(let T=0;T<4;T++)s[(l*n+h)*4+T]=Is.toHalfFloat(u[T])}let o=new Cn(s,n,r,nn,gn);o.mapping=Vr,o.needsUpdate=!0;let a=new Jr(i);t.environment=a.fromEquirectangular(o).texture,a.dispose(),o.dispose();let c=(l,h,d,p,f)=>{let x=new Ci(p,f);return x.position.set(l,h,d),t.add(x),x};return c(-2,3,-4,16762506,2.25),c(3,.7,1,7582463,1.3),{scene:t,camera:e,lamp:c}}function vl(i){let t=Di(256,256,n=>{let r=n.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,"#000"),r.addColorStop(.52,"#000d"),r.addColorStop(.76,"#0005"),r.addColorStop(1,"#0000"),n.fillStyle=r,n.fillRect(0,0,256,256)}),e=new Ie({map:t,transparent:!0,depthWrite:!1});return(n,r,s,o,a=0)=>Hn(i,n,a,r,s,o,e)}function Uf(i){let{scene:t,camera:e,lamp:n}=_l(i),r=vl(t),s=Qr(441),o=Fe(15248733,.9,.24),a=Fe(14985040,.9,.26),c=Fe(1317666,.56,.39),l=Fe(9018793,.88,.27),h=Fe(1652528,.38,.37),d=n(.3,1,-2,15006463,.82);t.fog=new qi(397339,.026);let p=Di(2048,2048,(y,b,C)=>{y.fillStyle="#0b2829",y.fillRect(0,0,b,C);for(let v=0;v<4800;v++){y.strokeStyle=["#396060","#204341","#3a5549","#a27642"][v%4],y.globalAlpha=.28+s()*.5;let M=Math.floor(s()*256)*8,I=Math.floor(s()*256)*8,B=16+Math.floor(s()*18)*4;y.lineWidth=1+s()*1.1,y.beginPath(),y.moveTo(M,I),y.lineTo(M+B,I),y.lineTo(M+B*1.5,I+B/2),y.lineTo(M+B*1.5,I+B),y.stroke(),y.fillStyle="#ad9259",y.fillRect(M-2,I-2,4,4)}y.globalAlpha=1,y.strokeStyle="#c9d6cc",y.lineWidth=2;for(let v=0;v<400;v++){let M=s()*b,I=s()*C;y.strokeRect(M,I,45,16),y.fillStyle="#b9c9ba",y.font="12px monospace",y.fillText("R"+v,M,I-3)}let R=y.createRadialGradient(1024,1024,120,1024,1024,1024);R.addColorStop(0,"#0000"),R.addColorStop(1,"#000d"),y.fillStyle=R,y.fillRect(0,0,b,C)});p.wrapS=p.wrapT=dn,p.repeat.set(3,3),Hn(t,0,-.004,0,78,78,Fe(9808571,.21,.56,p)),r(.2,.2,15.8,15.8,.001);let f=[],x=[];function g(y,b,C,R,v,M,I,B=f){B.push([y,b,C,R,v,M,I])}function m(y,b){let C=new pn(new Me,Fe(16777215,b,.34),y.length),R=new ge;y.forEach(([v,M,I,B,V,X,W],H)=>{R.position.set(v,M,I),R.scale.set(B,V,X),R.updateMatrix(),C.setMatrixAt(H,R.matrix),C.setColorAt(H,new Lt(W))}),t.add(C)}for(let y=-13;y<=13;y++)for(let b=-23;b<=23;b++){let C=y*1.03,R=b*.58;if(Math.abs(C)<5.54&&Math.abs(R)<5.36||s()<.36||(Math.abs(C)>10||Math.abs(R)>10)&&s()>.33)continue;if((y+b)%5===0||s()<.25){for(let M=-1;M<2;M++)for(let I=-1;I<=1;I++)g(C+M*.255,.053,R+I*.143,.175,.093,.086,I===0?3425089:9007952,x);continue}let v=s()<.33;g(C,.08,R,.82,v?.55:.24,.44,v?2241856:594454);for(let M of[-1,1])g(C+M*.35,.105,R,.125,v?.53:.21,.442,6912382,x)}Le(t,0,.195,0,10.42,.38,10.02,c,.13),Le(t,0,.4,0,10.3,.22,9.9,l,.11),Le(t,0,.54,0,9.66,.14,9.26,h,.06),Hn(t,0,.614,0,9.56,9.12,Fe(9743234,.44,.44,p));for(let y of[-1,1])for(let b of[-1,1]){let C=y*4.65,R=b*4.41;for(let[v,M,I,B]of[[.39,.65,.12,c],[.32,.732,.12,a],[.231,.817,.12,l],[.11,.882,.02,c]])Li(t,new Pn(v,v,I,24),B,C,M,R);Le(t,C,.905,R,.24,.026,.056,c,0).rotation.y=.61}for(let y of[-1,1]){for(let b=-21;b<=21;b++){let C=b*.184;for(let R=0;R<2;R++){let v=R?4.06*y:C,M=R?C:4.06*y;g(v,.633,M,R?.48:.06,.05,R?.06:.36,12159821,x),g(v,.69,M,R?.23:.106,.105,R?.106:.18,b%7===0?14928265:2633005)}}for(let b=-17;b<=17;b++)for(let C=0;C<3;C++){let R=(3.15+C*.172)*y;g(b*.182,.688,R,.122,.121,.094,13089173,x)}}let u=Fe(1911347,.67,.25);Le(t,0,.728,0,7.58,.226,6.04,a,.09),Le(t,0,.83,0,7.39,.22,5.89,c,.075),Le(t,0,.941,0,7.1,.12,5.6,u,.05);for(let y of[-1,1])for(let b=-1;b<=1;b++){let C=y*2.59,R=b*1.665;Le(t,C,1.06,R,1.34,.13,1.58,o,.04),Le(t,C,1.134,R,1.297,.135,1.543,c,.044);for(let v=0;v<4;v++)for(let M=0;M<5;M++)g(C+(v-1.5)*.301,1.214,R+(M-2)*.28,.29,.029,.264,2505799);g(C-.49,1.235,R+.54,.054,.01,.054,13812902,x)}Le(t,0,1.065,0,3.506,.18,5.12,o,.03);let T=Di(1024,1536,(y,b,C)=>{y.fillStyle="#16232d",y.fillRect(0,0,b,C);for(let R=0;R<2;R++){y.save(),R&&(y.translate(b,0),y.scale(-1,1));for(let v=0;v<4;v++)for(let M=0;M<8;M++){let I=v*116+11,B=M*191+8;y.fillStyle=["#34525c","#283d55","#7d6556","#426565"][(M+v)%4],y.fillRect(I,B,112,184);for(let V=0;V<7;V++)for(let X=0;X<15;X++)y.fillStyle=["#15202b","#385373","#4f8a85","#9c8969","#573c3f","#2a3d4e"][Math.floor(s()*6)],y.fillRect(I+3+V*15,B+4+X*12,14,10);y.fillStyle="#c89559",y.fillRect(I,B+121,109,3)}for(let v=0;v<17;v++)y.fillStyle=v%2?"#222a31":"#be945b",y.fillRect(480+v*2,12,1,1512);y.restore()}}),w=new Ws({map:T,metalness:.75,roughness:.21,iridescence:.63,clearcoat:.51,clearcoatRoughness:.16});Le(t,0,1.18,0,3.42,.098,5.055,w,.028);let S=Di(1024,120,y=>{y.fillStyle="#101f24",y.fillRect(0,0,1024,120),y.fillStyle="#e7e2cb",y.font="600 58px monospace",y.fillText("04 / 017",24,82);for(let b=0;b<230;b++)y.fillRect(370+2.5*b,24,s()*2.7,70)});return Hn(t,0,.668,4.51,3.05,.356,Fe(16777215,.12,.48,S)),m(x,.74),m(f,.31),{scene:t,camera:e,update(y,b,C,{orbit:R,cover:v=!1,x:M=0,y:I=0}={}){let B=v?23.7+.55*Math.sin(b*.15):R?20*R.zoom:10.9+13.2*y,V=v?.43+M*.055+.048*Math.sin(.194*b):R?.56+R.yaw*1.45:1.31-.83*y,X=v?.716+.031*Math.sin(.23*b)+I*.04:R?.8+R.pitch*1.32:.365+.55*y,W=Math.cos(X)*B;e.position.set(W*Math.sin(V),1+B*Math.sin(X),W*Math.cos(V)),e.lookAt(0,.88,0),e.aspect=C,e.fov=34+Math.max(0,1.18-C)*28,e.clearViewOffset(),v&&C>1.1?e.setViewOffset(C*1e3,1e3,-C*226,0,C*1e3,1e3):R&&C>1.2&&e.setViewOffset(C*1e3,1e3,C*119,0,C*1e3,1e3),e.updateProjectionMatrix(),d.position.set(-2+4*Math.sin(.29*b),2,-3)}}}function Nf(){let i=Qr(854),t=new ze,e=new me(36,1,.1,120);t.background=new Lt(66578);let n={value:0},r={value:1},s=[],o=[],a=[],c=150,l=6;for(let g=0;g<154;g++){let m=s.length/3,u=g*.618%1*6.283,T=1.04*Math.sqrt(i()),w=T*Math.cos(u),S=T*Math.sin(u),y=g%6,b=i()*5,C=i(),R=i(),v=R<.68?0:R<.92?1:2;for(let M=0;M<=c;M++){let I=M/c,B=(I-.5)*94,V=I*9,X=He((I-.36)/.51),W=2.35*Math.sin(8.6*I+1.47)+w*Math.cos(V)-S*Math.sin(V)+X*((y-2.5)*4.15+w*3.2),H=3.1*Math.sin(I*9)+S*Math.cos(V)+w*Math.sin(V)+X*(Math.sin(y*3.22)*9+S*3.32);for(let at=0;at<l;at++){let $=at*2*Math.PI/l;if(s.push(B,W+.052*Math.cos($),H+.052*Math.sin($)),o.push(I,b,v,C),M<c){let pt=m+M*l+at,_t=m+M*l+(at+1)%l;a.push(pt,_t,pt+l,_t,_t+l,pt+l)}}}}let h=new fe;h.setAttribute("position",new Kt(s,3)),h.setAttribute("ray",new Kt(o,4)),h.setIndex(a),h.computeVertexNormals();let d=new ve({uniforms:{tick:n,fill:r},side:Ze,vertexShader:`attribute vec4 ray;varying vec4 r;varying vec3 N,P;
 void main(){r=ray;N=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);P=p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform float tick,fill;varying vec4 r;varying vec3 N,P;
 void main(){
  float fres=pow(1.-abs(dot(normalize(N),normalize(P))),1.9);
  vec3 rgb=r.z<.5?vec3(.12,.56,.98):r.z<1.5?vec3(1.,.37,.058):vec3(.37,1.,.90);
  float f=fract(r.x*3.2-tick*(.25+.13*r.w)+r.y);
  float flash=pow(1.-f,24.)+.06*pow(1.-f,4.);
  float power=smoothstep(r.w-.08,r.w+.14,fill-r.x*.12);
  vec3 glass=vec3(.05,.12,.21)*(.22+1.9*fres);
  float fall=exp(-.0011*dot(P,P));
  gl_FragColor=vec4((glass+rgb*power*(.29+fres*.84+flash*8.3))*fall,1.);
 }`});t.add(new de(h,d));let p=[];for(let g=0;g<1950;g++)p.push((i()-.5)*71,(i()-.5)*46,(i()-.5)*36);let f=new fe;f.setAttribute("position",new Kt(p,3));let x=new Rn(f,new Si({size:.034,color:4686234,transparent:!0,opacity:.47,blending:en,depthWrite:!1}));return t.add(x),{scene:t,camera:e,update(g,m,u,{orbit:T,reach:w}={}){n.value=m,r.value=T?1.36*w-.08:.045+1.25*He((g-.25)/.64);let S=T?.32+T.yaw:-.95+1.22*g,y=T?16*T.zoom:13.4+4.8*g,b=T?7:-16+32*g,C=2.35*Math.sin((b/94+.5)*8.6+1.47),R=3.1*Math.sin((b/94+.5)*9);e.position.set(b+Math.sin(S)*y,C+(T?3+T.pitch*15:4.1-4.35*g),R+Math.cos(S)*y),e.aspect=u,e.fov=36+Math.max(0,1-u)*18,e.lookAt(b,C,R),e.rotateZ(-.22+.35*g),e.updateProjectionMatrix(),x.position.x=Math.sin(.12*m)*3}}}function Ff(i){let{scene:t,camera:e}=_l(i),n=vl(t),r=Qr(81);t.fog=new qi(528155,.031);let s=Di(2048,2048,(u,T,w)=>{for(let S=0;S<8;S++)for(let y=0;y<8;y++){let b=S%2===y%2;u.save(),u.translate(S*256+128,y*256+128),u.rotate(b?Math.PI/2:0),u.translate(-128,-128),u.fillStyle=b?"#be995c":"#291913",u.fillRect(0,0,256,256),u.beginPath(),u.rect(0,0,256,256),u.clip();for(let C=0;C<500;C++){let R=r()*256;u.strokeStyle=r()<.45?"#120b04":"#fac98a",u.globalAlpha=.12*r(),u.lineWidth=r()*3,u.beginPath(),u.moveTo(0,R),u.bezierCurveTo(65,R+18*Math.sin(R/39),178,R+10,256,R-r()*13),u.stroke()}u.globalAlpha=.47,u.lineWidth=1,u.strokeStyle="#090602",u.strokeRect(0,0,256,256),u.restore()}}),o=Fe(3020816,.08,.37),a=Fe(14130772,.78,.27),c=Fe(16769457,.04,.29),l=Fe(1841184,.21,.3);Hn(t,0,-.49,0,160,160,Fe(527894,.03,.82)),n(0,0,18,18,-.48),Le(t,0,-.252,0,8.94,.47,8.94,o,.091);for(let u of[8.61,8.11,8.032])Le(t,0,-.034,0,u,.058,u,a,.015),Le(t,0,-.027,0,u-.037,.053,u-.037,o,.012);Hn(t,0,.002,0,8,8,Fe(16777215,.165,.375,s));let h=Di(2048,2048,(u,T,w)=>{u.font="bold 40px Georgia",u.textAlign="center",u.fillStyle="#d9ac68";for(let S=0;S<8;S++){let y=1024+(S-3.5)*2048/8.9;u.fillText("ABCDEFGH"[S],y,2023),u.fillText(8-S+"",37,y+12)}});Hn(t,0,.005,0,8.9,8.9,new Ie({map:h,transparent:!0,depthWrite:!1}));let d=[[.02,.002],[.35,.002],[.374,.025],[.374,.062],[.351,.083],[.349,.104],[.371,.112],[.389,.136],[.385,.172],[.35,.2],[.341,.233],[.295,.279],[.271,.29],[.258,.34],[.273,.36],[.272,.388],[.223,.405]];function p(u,T,w,S){let y=new ln;t.add(y),y.position.set(u,.008,T);let b=d.concat(S?[[.206,.445],[.169,.597],[.143,.82],[.132,1.008],[.153,1.15],[.216,1.198],[.259,1.211],[.277,1.243],[.255,1.268],[.18,1.28],[.2,1.303],[.198,1.329],[.165,1.345],[.165,1.387],[.246,1.547],[.25,1.601],[.222,1.617],[.146,1.633],[.068,1.67],[0,1.67]]:[[.198,.538],[.193,.767],[.205,.834],[.234,.872],[.254,.883],[.259,.928],[.298,.941],[.307,1.058],[.213,1.072],[.192,1.019],[0,1.02]]);if(Li(y,new Vs(b.map(([v,M])=>new Ct(v,M)),72),w),S)Le(y,0,1.783,0,.08,.273,.093,w,.014),Le(y,0,1.82,0,.218,.083,.082,w,.014);else for(let v=0;v<6;v++){let M=v*Math.PI/3,I=Le(y,.246*Math.sin(M),1.101,.246*Math.cos(M),.16,.14,.111,w,.011);I.rotation.y=M}Li(y,new Zi(.356,.014,8,64),a,0,.095,0).rotation.x=Math.PI*.5;let C=n(u,T,1.04,1.04,.016),R=n(u+.157,T+.32,1.17,S?2.4:1.75,.011);return(v,M,I)=>{y.position.set(v,.008+I,M),C.position.set(v,.016,M),R.position.set(v+.157,.011,M+.32)}}p(3.5,-3.5,l,!0),p(2.5,-1.5,c,!0);let f=p(-.5,3.5,c,!1),x=new Ie({color:16759630,transparent:!0,opacity:.16,depthWrite:!1,blending:en}),g=Hn(t,-.5,.015,0,.085,7,x),m=Li(t,new Gs(.37,.41,64).rotateX(-Math.PI/2),x,-.5,.018,-3.5);return{scene:t,camera:e,update(u,T,w,{orbit:S,move:y=0}={}){let b=S?y?1:0:He((u-.74)/.132),C=y===2?-2.5:-3.5;f(-.5,cr(3.5,C,b),Math.sin(Math.PI*b)*.195),g.visible=m.visible=!!S&&!!y,g.position.z=y===2?.5:0,g.scale.z=y===2?6/7:1,m.position.z=C,x.opacity=.29+.085*Math.sin(T*2.4);let R=S?S.yaw:.75-.99*u,v=S?Ge(1.206+S.pitch*1.2,.66,1.55):.214+.72*He(u*.93),M=S?0:2.87-2.67*He(u*1.8),I=S?-.06:-2.73+2.78*He(u*1.7)-1.55*He((u-.66)/.39),B=S?18.3*S.zoom*Math.max(1,(w>.95?1.43:.96)/w):(6.91+7*He(u*1.5)-2.85*He((u-.67)/.45))*(1+.64*Math.max(0,1.31-w));l.emissive.setHex(S?2238265:0),e.near=S?.85:.05,e.aspect=w,e.fov=34,e.position.set(M+B*Math.cos(v)*Math.sin(R),.59+B*Math.sin(v),I+B*Math.cos(v)*Math.cos(R)),e.lookAt(M,.65,I),e.clearViewOffset(),S&&e.setViewOffset(w*1e3,1e3,w>.95?w*130:0,w>.95?42:144,w*1e3,1e3),e.updateProjectionMatrix()}}}function Of(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new fe,l=0;for(let h=0;h<i.length;++h){let d=i[h],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let x=0;x<f.count;++x)d.push(f.getX(x)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(let h in s){let d=Bf(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][p]);let x=Bf(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Bf(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Re(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let p=0,f=h.count;p<f;p++)for(let x=0;x<e;x++){let g=h.getComponent(p,x);a.setComponent(p+d,x,g)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function zf(i){let t=new ze,e=new me(32,1,.008,40),{sin:n,cos:r,PI:s,exp:o,pow:a,max:c,min:l}=Math,h=s*2,d=(...A)=>new O(...A),p=41103,f=()=>((p=Math.imul(p,1664525)+1013904223|0)>>>0)/4294967296,x=(A,_,P)=>{let N=document.createElement("canvas");N.width=A,N.height=_,P?.(N.getContext("2d"),A,_);let U=new In(N);return U.colorSpace=Oe,U.anisotropy=4,U},g=(A,_=.53,P=0,N={})=>new wi({color:A,roughness:_,metalness:P,...N}),m=(A,_=1)=>new Ie({color:new Lt(A).multiplyScalar(_)}),u=(A,_=0,P=0,N=0,U=0)=>{let L=new ln;return A.add(L),L.position.set(_,P,N),L.rotation.y=U,L},T=(A,_,P,N,U,L)=>{let Y=new de(_,P);return A.add(Y),Y.position.set(N,U,L),Y},w=(A,_,P,N,U,L,Y,nt,Z=0)=>T(A,Z?new jr(L,Y,nt,1,Z):new Me(L,Y,nt),_,P,N,U),S=(A,_,P,N,U,L,Y,nt=!1)=>{let Z=T(A,new ke(L,Y),_,P,N,U);return nt&&(Z.rotation.x=-s/2),Z},y=(A,_,P,N,U,L,Y,nt=24,Z=L)=>T(A,new Pn(L,Z,Y,nt),_,P,N,U),b=(A,_,P,N,U,L=12)=>{let Y=d(...N).sub(d(...P)),nt=Y.clone().multiplyScalar(.5).add(d(...P)),Z=y(A,_,...nt.toArray(),U,Y.length(),L);return Z.quaternion.setFromUnitVectors(d(0,1,0),Y.normalize()),Z},C=(A,_,P,N)=>T(A,new Hs(new Ti(P.map(U=>d(...U))),46,N,7),_,0,0,0),R=g(1383973,.64,.12),v=g(2831674,.45,.34),M=g(857112,.59),I=g(10593955,.33,.72),B=g(14588742,.28,.74),V=g(592137,.82),X=g(14538686,.38),W=g(12476481,.31,.36),H=g(6648185,.27,.68),at=m(16764547,3.9),$=m(7405512,2.8),pt=(A,_,P=!1)=>{A.beginPath();for(let[N,U]of _)A.lineTo(N,U);P&&A.closePath(),A.stroke()},_t=(A,_,P,N,U)=>{A.fillStyle=U,A.beginPath(),A.arc(_,P,N,0,h),A.fill()},Ut=x(2048,768,(A,_,P)=>{let N=A.createLinearGradient(0,0,_*.22,P*.94);[[0,"#071932"],[.4,"#285983"],[.63,"#82a4bd"],[.76,"#ce9d84"],[1,"#132238"]].forEach(([Y,nt])=>N.addColorStop(Y,nt)),A.fillStyle=N,A.fillRect(0,0,_,P);for(let Y=0;Y<4;Y++){let nt=420+Y*77;for(let Z=0;Z<_;){let it=20+f()*73,xt=nt-f()*170-20*r(Z*.009);A.fillStyle=["#53677d","#344f66","#213a50","#182738"][Y],A.fillRect(Z,xt,it,P-xt),A.fillRect(Z+4,xt-5,it*.4,6);for(let At=0;At<5;At++)A.fillRect(Z+6+f()*(it-10),xt-f()*23,2,24);for(let At=Z+4;At<Z+it-4;At+=9)for(let bt=xt+12;bt<P;bt+=12)if(f()>.74){let Ft=f()>.22?"#ffbc70":"#a5d4ff";A.fillStyle=Ft,A.globalAlpha=.22+f()*.65,A.fillRect(At,bt,5,5),A.globalAlpha=.13,_t(A,At+2,bt+2,6,Ft),A.globalAlpha=1}Z+=it+f()*14}}let U=document.createElement("canvas");U.width=_,U.height=P;let L=U.getContext("2d");L.filter="blur(3px)",L.drawImage(A.canvas,0,0),A.drawImage(U,0,0)}),St=new Ie({map:Ut,color:new Lt(1.4,1.7,2)});S(t,St,0,.33,-1.1,5.3,1.9),t.background=new Lt(1193815);let ie=x(2048,1024,(A,_,P)=>{A.fillStyle="#805436",A.fillRect(0,0,_,P);for(let U=0;U<1e4;U++){let L=f()*P,Y=f()*_*1.45-_*.65,nt=f()*_*.76;A.strokeStyle=f()>.45?"rgba(41,12,4,.14)":"rgba(235,178,115,.12)",A.lineWidth=.3+f()**5*2.8,A.beginPath();for(let Z=0;Z<13;Z++){let it=Y+Z*nt/12;A.lineTo(it,L+3*n(L*.043+it*.013)+4*n(L*.051+it*.005)+f())}A.stroke()}for(let U=1;U<6;U++)A.fillStyle="#30130370",A.fillRect(0,U*P/6,_,.9);function N(U,L,Y,nt,Z){A.save(),A.translate((U/1.9+.5)*_,(L/.95+.5)*P),A.scale(Y*_/1.9,nt*P/.95);let it=A.createRadialGradient(0,0,0,0,0,1);it.addColorStop(0,"rgba(6,4,5,"+Z+")"),it.addColorStop(1,"rgba(6,4,5,0)"),A.fillStyle=it,A.fillRect(-1,-1,2,2),A.restore()}N(-.6,-.14,.54,.47,.96),N(.14,-.23,.45,.3,.7),N(.25,.09,.39,.12,.65),N(.74,-.15,.25,.22,.63),N(-.31,-.06,.24,.17,.74),N(-.2,.19,.34,.26,.68)}),Dt=u(t),ee=g(16777215,.44,.06,{map:ie,bumpMap:ie,bumpScale:45e-5});w(Dt,R,0,-.044,0,1.9,.08,.95,.008),w(Dt,v,0,-.424,-.339,1.9,.737,.061),w(Dt,M,0,-.782,0,4,.08,4);for(let A=0;A<3;A++)w(Dt,A%2?v:R,0,-.145-.216*A,.117,1.72,.208,.494,.008);S(Dt,ee,0,0,0,1.9,.95,!0);let ot=x(2048,1024,(A,_,P)=>{A.fillStyle="#fff",A.fillRect(0,0,_,P);let N=_/1.9;function U(L,Y,nt,Z,it,xt,At){let bt=[];for(let Vt=0;Vt<28;Vt++){let zt=Vt*h/28,Gt=te=>At?te:Math.sign(te)*a(Math.abs(te),.108),Zt=nt*.5*Gt(r(zt)),Pt=Z*.5*Gt(n(zt));bt.push([L+Zt*r(it)+Pt*n(it),Y+Pt*r(it)-Zt*n(it)])}function Ft(Vt,zt,Gt,Zt,Pt){A.save(),A.shadowColor="rgba(0,0,0,"+Pt+")",A.shadowBlur=Zt*N,A.shadowOffsetX=_*1.5,A.beginPath();for(let[te,Qt]of bt)A.lineTo((L+Vt+(te-L)*Gt)*N-_,(Y+zt+(Qt-Y)*Gt)*N+P*.5);A.closePath(),A.fill(),A.restore()}Ft(0,.001,1.025,.015,.84),Ft(0,.002,1.09,.048,.38);for(let Vt=1;Vt<=5;Vt++){let zt=xt*Vt/5;if(Ft(.65*zt,1.24*zt,1,.003+.48*zt,.125),zt<.35){let Gt=.394/(.394-zt);Ft((L-.403)*(Gt-1),(Y-.066)*(Gt-1),Gt,.003+.19*zt,.127)}}}U(-.586,-.146,.236,.445,.163,.43),U(-.316,-.057,.203,.203,0,.029,!0),U(-.316,-.057,.138,.133,0,.209,!0),U(-.195,.225,.365,.255,-.154,.014),U(-.098,-.173,.078,.078,0,.11,!0),U(.248,.081,.346,.12,.066,.025),U(.513,.099,.068,.112,-.113,.032,!0),U(.096,-.262,.289,.163,-.07,.013),U(.096,-.299,.083,.023,-.07,.17),U(.732,-.189,.196,.196,0,.03,!0),U(.683,.18,.083,.086,0,.107,!0),U(-.812,.249,.15,.192,0,.116)});ot.colorSpace=Un,ee.onBeforeCompile=A=>{A.uniforms.shadowInk={value:ot},A.fragmentShader=`uniform sampler2D shadowInk;
`+A.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= 0.035+0.965*texture2D(shadowInk,vMapUv).r;
#include <opaque_fragment>`)};for(let A=-3;A<=3;A++)w(Dt,v,.064+A*.53,.56,-.78,.035,2,.073),w(Dt,H,.054+A*.53,.56,-.742,.005,2,.004);for(let A of[-.06,.76,1.24])w(Dt,R,0,A,-.784,4.8,.04,.067);for(let A=0;A<19;A++){let _=w(Dt,H,0,.66+A*.033,-.685,5,.002,.041);_.rotation.x=.66}w(Dt,v,0,-.033,-.664,4,.066,.238,.006);for(let A of[-1,1]){w(Dt,v,A*1.34,.2,0,.08,2,3);for(let _=0;_<6;_++){w(Dt,H,1.1*A,_*.21-.18,-.16,.42,.013,1);for(let P=0;P<10;P++)w(Dt,P%3?v:R,1.13*A,_*.21-.09,-.6+P*.084,.19,.16,.079)}}let dt=x(256,256,(A,_,P)=>{let N=A.createRadialGradient(128,128,0,128,128,128);N.addColorStop(0,"#000"),N.addColorStop(.63,"#000a"),N.addColorStop(1,"#0000"),A.fillStyle=N,A.fillRect(0,0,_,P)}),vt=(A,_,P,N,U,L,Y=.84)=>{let nt=new Ie({transparent:!0,map:dt,depthWrite:!1,opacity:Y});return S(A,nt,_,P,N,U,L,!0)},Tt=u(Dt,-.586,0,-.146,.163);vt(Tt,0,5e-4,0,.48,.81);for(let A of[-.088,.088])for(let _ of[-.18,.18])y(Tt,V,A,.01,_,.019,.019);w(Tt,v,0,.255,0,.242,.48,.46,.008),w(Tt,M,0,.255,.229,.236,.464,.012,.004);let It=x(512,768,(A,_,P)=>{A.fillStyle="#444952",A.fillRect(0,0,_,P);for(let N=0;N<_;N+=10)for(let U=0;U<87;U++){let L=U*9,Y=N+U%2*5;_t(A,Y,L+.8,4.3,"#808992"),_t(A,Y,L,4.2,"#000307")}}),Yt=g(13421772,.58,.3,{map:It,bumpMap:It,bumpScale:45e-5,emissiveMap:It,emissive:4350081});S(Tt,Yt,0,.229,.2352,.199,.318);for(let A=0;A<3;A++){let _=.089+A*.141;w(Tt,v,0,_,.236,.201,.004,.002);for(let P of[-1,1])b(Tt,H,[P*.096,_,.237],[P*.096,_,.239],.0016,8)}let we=S(Tt,Yt,.1211,.243,.023,.256,.38);we.rotation.y=s/2;for(let A=0;A<6;A++)w(Tt,R,.122,.125+A*.04,.025,.005,.003,.26);for(let A of[-.11,.11]){w(Tt,H,A,.26,.234,.011,.422,.012,.003);for(let _ of[.055,.455])b(Tt,I,[A,_,.24],[A,_,.241],.003,8)}w(Tt,R,0,.44,.237,.205,.059,.005,.002);let z=x(512,156,(A,_,P)=>{A.fillStyle="#d1cbb6",A.fillRect(0,0,_,P),A.fillStyle="#191f24",A.font="bold 27px monospace",A.fillText("MATERIALS    /    LAB",22,37),A.font="bold 76px monospace",A.fillText("04 / 017",14,123);for(let N=405;N<493;N+=5+f()*6)A.fillRect(N,20,2+f()*4,115)});S(Tt,g(16777215,.52,.08,{map:z,emissive:3888998,emissiveMap:z}),-.027,.44,.2402,.131,.04);for(let A=0;A<2;A++)w(Tt,V,.072,.439+A*.011,.241,.018,.007,.003);let oe=m(5897471,.8);b(Tt,H,[.073,.416,.239],[.073,.416,.244],.007),b(Tt,oe,[.073,.416,.244],[.073,.416,.245],.004);for(let A=0;A<8;A++)w(Tt,v,-.085+A*.024,.046,.237,.021,.025,.003,.001),w(Tt,A%4?oe:$,-.085+A*.024,.044,.239,.002,.004,.001);for(let A=0;A<3;A++)C(Dt,V,[[-.67+A*.04,.15,-.35],[-.63+A*.04,.09,-.396],[-.564+A*.03,.022,-.426],[-.49,.009,-.438+A*.021],[-.32,.008,-.408+A*.017],[-.19,.008,-.405+A*.017],[-.054,.008,-.409+A*.017],[-.005,.012,-.4+A*.017],[.017,.026,-.39+A*.017],[.033,.113,-.348+A*.014],[.041+A*.008,.192,-.282]],.004);let kt=[],Bt=[];for(let A=-1;A<=1;A++)for(let _=-1;_<=1;_++)for(let P=-1;P<=1;P++)kt.push([A,_,P,0]);for(let A of[-.5,.5])for(let _ of[-.5,.5])for(let P of[-.5,.5])kt.forEach(([N,U,L],Y)=>{Math.abs(N-A)===.5&&Math.abs(U-_)===.5&&Math.abs(L-P)===.5&&Bt.push([Y,kt.length])}),kt.push([A,_,P,1]);let Et=u(Dt,-.316,0,-.057,-.46);vt(Et,0,6e-4,0,.29,.29),y(Et,R,0,.015,0,.101,.028,64),y(Et,B,0,.018,0,.102,.002,64),y(Et,v,0,.03,0,.097,.002,64);let ae=u(Et,0,.155,0);ae.rotation.z=.13;let Rt=kt.map(([A,_,P,N])=>{let U=[A*.071,_*.071,P*.071];return T(ae,new Br(N?.016:.011,24,16),N?W:X,...U),U});for(let[A,_]of Bt)b(ae,H,Rt[A],Rt[_],.0015,8);for(let A of[-1,1])for(let _ of[-1,1])b(Et,B,[A*.061,.03,_*.071],[A*.071+.009,.084+A*.009,_*.071],.0026);let Ot=u(Dt,-.195,0,.225,-.154),pe=g(13352350,.82),xe=g(1454652,.81),D=x(2048,1430,(A,_,P)=>{A.fillStyle="#eadfbe",A.fillRect(0,0,_,P);for(let Z=0;Z<51e3;Z++)A.fillStyle=f()>.54?"#6a593817":"#fff9df5e",A.fillRect(f()*_,f()*P,1+f()*2,1);A.fillStyle="#80786665";for(let Z=30;Z<_;Z+=29)for(let it=46;it<P;it+=29)A.fillRect(Z,it,2.6,2.6);let N=A.createLinearGradient(780,0,1280,0);[[0,"#4d312000"],[.31,"#30120800"],[.47,"#40251650"],[.49,"#2a170788"],[.5,"#240d05e0"],[.55,"#4c2e1d55"],[.83,"#46280c00"],[1,"#46341100"]].forEach(([Z,it])=>N.addColorStop(Z,it)),A.fillStyle=N,A.fillRect(780,0,500,P);function U(Z,it,xt,At,bt=3,Ft="#193349d1"){A.strokeStyle=Ft;for(let Vt=0;Vt<2;Vt++){A.beginPath(),A.lineWidth=bt*(.35+f()*.55);for(let zt=0;zt<=16;zt++){let Gt=zt/16;A.lineTo(Z+(xt-Z)*Gt+f()*2+n(Gt*3)*f()*2,it+(At-it)*Gt+f()*2+n(Gt*3)*f()*2)}A.stroke()}}let L=(Z,it,xt,At=38,bt="#263b4f",Ft=-.032)=>{A.save(),A.translate(Z,it),A.rotate(Ft),A.fillStyle=bt,A.font="italic "+At+'px "Bradley Hand", "Snell Roundhand", "Times New Roman",serif';for(let Vt of xt)A.save(),A.rotate((f()-.5)*.053),A.fillText(Vt,0,3*f()),A.restore(),A.translate(A.measureText(Vt).width*(.94+f()*.08),0);A.restore()},Y=(Z,it,xt)=>{let At=Z+xt*.39,bt=it+xt*-.39,Ft=[[Z,it],[Z+xt,it],[Z+xt,it-xt],[Z,it-xt],[Z-xt*.61,it-xt*.39],[At,bt],[At,bt-xt],[Z-xt*.61,it-xt*1.39]],Vt=[Z+xt*.195,it-xt*.695];for(let zt=0;zt<8;zt++)U(...Ft[zt],...Ft[zt-zt%4+(zt+1)%4],3.4),zt<4&&U(...Ft[zt],...Ft[zt+4],3.5),U(...Vt,...Ft[zt],2,"#2e52667a");for(let[zt,[Gt,Zt]]of Ft.concat([Vt]).entries()){let Pt=zt===8?.089*xt:xt*.046;_t(A,Gt,Zt,Pt,zt===8?"#bf5d2a":"#b4b3a8"),A.strokeStyle="#172b40e8",A.lineWidth=2.4;for(let te=0;te<2;te++)A.beginPath(),A.ellipse(Gt+f()*2,Zt+f()*2,Pt+f()*2,Pt+f(),2,h*.08,h*1.08),A.stroke();for(let te=0;te<5;te++){let Qt=.95-te*.22;U(Gt+Pt*Qt,Zt+.3*Pt,Gt+.3*Pt,Zt+Pt*Qt,1.5)}}};L(88,138,"Crystal structures",57),U(89,152,530,138),L(732,127,"17 / IV",37),Y(409,852,418),U(389,927,857,927,2),U(405,912,405,943),U(829,911,829,943),L(595,979,"a",40),L(74,1080,"2 atoms per unit cell",43),L(85,1176,"8 nearest neighbours",43),L(91,1281,"Fe    /    \u03B1   phase",43,"#844822"),L(1137,138,"Lattice relaxation",62),U(1139,163,1692,143),L(1153,261,"E (a)   \u2192   minimum",48),U(1230,337,1230,820),U(1224,818,1918,804),L(1165,398,"E",48),L(1894,861,"a",48);let nt=Z=>708-542*(Z-.476)**2-5400*c(0,.48-Z)**4;for(let Z=0;Z<65;Z++){let it=Z/65;U(1255+it*630,nt(it),1255+(it+1/65)*630,nt(it+1/65),3),Z%6===0&&_t(A,1255+it*630,nt(it)+f()*21-9,7,"#b35129")}A.strokeStyle="#99391d",A.lineWidth=2.6,A.setLineDash([17,8]),pt(A,[[1556,700],[1557,847]]),A.setLineDash([]),L(1527,898,"a\u2080",43,"#982903"),Y(1300,1229,172),L(1540,1065,"r = \u221A3 a / 4",42),L(1542,1162,"\u03C1 = 2 m / a\xB3",42),L(1520,1291,"Try larger cells",43,"#8c3a1a"),A.strokeStyle="#99452e",A.lineWidth=3,A.beginPath(),A.ellipse(1692,1276,213,53,-.072,.03,6.48),A.stroke()});for(let A of[-1,1]){w(Ot,xe,A*.091,.002,0,.183,.004,.257,.002),w(Ot,pe,A*.089,.008,0,.178,.009,.25,.001);for(let _=0;_<3;_++)w(Ot,pe,A*.089,.005+_*.0027,0,.1784,.0014,.2506);vt(Ot,A*.091,28e-5,0,.31,.372)}w(Ot,xe,0,.006,0,.01,.009,.257,.003);let E=new ke(.358,.251,140,1);E.rotateX(-s/2);for(let A=0;A<E.attributes.position.count;A++){let _=Math.abs(E.attributes.position.getX(A));E.attributes.position.setY(A,.0129+.018*(1-o(-_*127))*o(-_*39)-.0045*o(-_*560)+.0015*(_/.179)**10)}E.computeVertexNormals(),T(Ot,E,g(16777215,.8,0,{map:D,bumpMap:D,bumpScale:4e-5,side:Ze}),0,0,0);let q=g(12144418);C(Ot,q,[[.102,.011,.122],[.101,.01,.136],[.096,.004,.144],[.088,.001,.157],[.084,.001,.172]],.00105);let Q=u(Ot,.124,.019,-.004,.315),ut=g(14125863,.45),k=g(3353898,.5,.2),tt=y(Q,ut,0,0,0,.00435,.153,6);tt.rotation.x=s/2,y(Q,pe,0,0,.082,97e-5,.012,18,.00435).rotation.x=s/2,y(Q,k,0,0,.089,2e-4,.003,12,.001).rotation.x=s/2,y(Q,B,0,0,-.078,.00452,.012).rotation.x=s/2,y(Q,R,0,0,-.086,.0043,.005).rotation.x=s/2;for(let A=0;A<3;A++)y(Q,I,0,0,-.075-A*.002,.00466,8e-4).rotation.x=s/2;vt(Q,-.0034,-.0041,0,.018,.268,.79);let G=u(Dt,.096,0,-.274,-.07);vt(G,0,6e-4,0,.434,.27),w(G,v,0,.007,.012,.294,.012,.168,.006),w(G,H,0,.013,.011,.286,.002,.157,.001),w(G,H,0,.176,-.032,.084,.329,.019,.007),w(G,I,0,.167,-.025,.062,.282,.008,.003);let K=u(G,0,.331,0);K.rotation.x=-.055,w(K,R,0,0,0,.656,.38,.038,.011),w(K,M,0,0,.018,.651,.376,.007,.003),w(K,H,0,-.181,.021,.634,.006,.001,3e-4),w(K,$,.306,-.181,.022,.004,.0011,.001);let st=x(1920,1080,(A,_,P)=>{A.fillStyle="#081928",A.fillRect(0,0,_,P);let N=A.createRadialGradient(692,512,60,692,512,690);N.addColorStop(0,"#1d4958"),N.addColorStop(1,"#061120"),A.fillStyle=N,A.fillRect(0,0,_,P),A.fillStyle="#bbecfa4a";for(let U=42;U<1340;U+=42)for(let L=112;L<1040;L+=42)A.fillRect(U,L,2,2);A.fillStyle="#b3ecff39",A.fillRect(0,88,_,2),A.fillRect(1370,90,2,P),A.fillStyle="#dff8ff",A.font="bold 28px monospace",A.fillText("UNIT CELL    /    \u03B1-Fe",44,58),A.font="25px monospace",A.fillStyle="#7ea1b3",A.fillText("04   /   017",1161,58),A.fillStyle="#e1f9ff",A.fillText("LATTICE RELAXATION",1440,58),A.fillText("ENERGY",1440,167),A.fillText("DENSITY OF STATES",1440,607);for(let U=0;U<2;U++){let L=220+U*439;A.strokeStyle="#62959e5a",A.lineWidth=2;for(let nt=0;nt<11;nt++)pt(A,[[1440+nt*40,L],[1440+nt*40,L+294]]);for(let nt=0;nt<8;nt++)pt(A,[[1440,L+nt*42],[1840,L+nt*42]]);A.lineWidth=4,A.strokeStyle=U?"#e9a967":"#8acfdb";let Y=[];for(let nt=0;nt<220;nt++){let Z=nt/219,it=U?n(Z*17)*.11+n(Z*53)*.085+.17*o(-120*(Z-.66)**2)+.06*n(Z*192)+.24:o(-Z*6)*.83+.065*o(-Z*2)*n(Z*39)+.026;Y.push([1440+400*Z,L+268-it*255])}pt(A,Y)}A.fillStyle="#a2c2ca",A.fillText("SUPERCELL    2 \xD7 2 \xD7 2",41,1028),A.fillText("RUN  026",1690,1028),_t(A,1657,1019,9,"#65ffcc"),A.strokeStyle="#84cbd5",A.lineWidth=3,pt(A,[[97,912],[97,845]]),pt(A,[[147,943],[97,912],[45,936]]),A.fillStyle="#bce8fa",A.font="18px monospace",A.fillText("z",92,833),A.fillText("y",31,952),A.fillText("x",153,952)}),J=(A,_)=>new Ie({map:A,color:new Lt(_,_,_)});S(K,J(st,1.45),0,0,.022,.633,.356);let j=x(768,768);j.generateMipmaps=!1,j.minFilter=Ne;let ft=J(j,1.4);ft.transparent=!0,S(K,ft,-.092,0,.0222,.316,.316);let mt=j.image.getContext("2d"),lt=[["#d0eaf1","#529bb3","#133e58"],["#ffd5a4","#dc813b","#692723"]].map(([A,_,P])=>x(112,112,N=>{let U=N.createRadialGradient(40,30,1,58,60,61);U.addColorStop(0,"#fff"),U.addColorStop(.18,A),U.addColorStop(.57,_),U.addColorStop(.83,P),U.addColorStop(1,_),_t(N,56,56,54,U)}).image);function wt(A){mt.clearRect(0,0,768,768);let _=A*.245,P=-.34+.12*r(A*.36),N=r(_),U=n(_),L=r(P),Y=n(P),nt=kt.map(([Z,it,xt,At],bt)=>{let Ft=.057*r(A*3.5+Z*2.4+xt+it*.4);Z+=Ft,it+=.83*Ft;let Vt=N*Z+U*xt,zt=U*Z-N*xt,Gt=zt*L-it*Y,Zt=187/(1+Gt*.054);return[384+Zt*Vt,384-Zt*(it*L+zt*Y),Gt,At]});mt.lineWidth=3,mt.strokeStyle="#afdeeb93";for(let[Z,it]of Bt)pt(mt,[nt[Z],nt[it]]);nt.sort((Z,it)=>it[2]-Z[2]);for(let[Z,it,xt,At]of nt){let bt=(At?35:23)*(1-xt*.054);mt.drawImage(lt[At],Z-bt,it-bt,2*bt,2*bt)}j.needsUpdate=!0}let F=u(Dt,.248,0,.081,.066);vt(F,0,45e-5,.004,.49,.21),w(F,M,0,.009,0,.352,.015,.121,.005),w(F,H,0,.015,0,.35,.008,.118,.003);let rt=g(2634296,.49),ct=["111111111111111111","11111111111111211","21111111111111111","2111111111111211","211111111111311","111711111111"];for(let A=0;A<6;A++){let _=-.17;for(let P of ct[A]){let N=.0188*Number(P);if(_+N>.175)break;let U=w(F,A===0&&_<-.166?W:rt,_+N/2,.022,(A-2.5)*.0188,N-.0016,.009,.017,.0011);U.scale.y=.95,_+=N}}let gt=x(1440,480,A=>{A.fillStyle="#c5c4b5",A.font="23px monospace";let _=[""," 1234567890-="," QWERTYUIOP[]"," ASDFGHJKL;"," ZXCVBNM,./",""];for(let P=0;P<6;P++){let N=0,U=0;for(let L of ct[P])A.fillText(_[P][U]||"",N+14,P*80+36),N+=80*Number(L),U++}});S(F,new Ie({map:gt,transparent:!0,opacity:.61}),-.001,.0264,0,.338,.113,!0);let ht=u(Dt,.513,0,.099,-.113);vt(ht,0,8e-4,0,.124,.19),w(ht,R,0,.012,0,.065,.023,.115,.011),T(ht,new Br(.04,28,18),v,0,.014,.005).scale.set(.86,.74,1.38),b(ht,M,[-.005,.038,-.015],[.005,.038,-.015],.009);let et=u(Dt,.732,0,-.189);vt(et,0,58e-5,0,.324,.26),y(et,v,0,.013,0,.094,.024,48,.102),y(et,B,0,.019,0,.097,.002,48);let Mt=[[0,.024,0],[.08,.281,.018],[-.063,.545,.137],[-.208,.541,.21]];for(let A=1;A<Mt.length;A++){for(let U of[-.006,.006])b(et,v,Mt[A-1].map((L,Y)=>L+(Y===2?U:0)),Mt[A].map((L,Y)=>L+(Y===2?U:0)),.0044);let[_,P,N]=Mt[A];b(et,H,[_,P,N-.018],[_,P,N+.018],.018,24),b(et,B,[_,P,N-.019],[_,P,N+.019],.008,20)}C(et,M,[[0,.012,-.069],[-.015,.165,-.025],[.062,.286,-.005],[-.07,.56,.124],[-.206,.536,.197]],.0023);let Nt=u(et,-.208,.542,.21);Nt.rotation.z=-.659,Nt.rotation.x=-.217,y(Nt,v,0,-.032,0,.031,.075,48),y(Nt,B,0,-.05,0,.0317,.005,48),y(Nt,v,0,-.103,0,.032,.115,48,.093),y(Nt,B,0,-.161,0,.093,.003,48),y(Nt,at,0,-.163,0,.088,.002,48);let ne=u(Dt,.683,0,.18,-.17);vt(ne,0,5e-4,0,.23,.21),y(ne,pe,0,.002,0,.073,.003,36),y(ne,X,0,.056,0,.048,.103,48,.042),y(ne,g(2561295,.25),0,.1075,0,.043,.001,48),T(ne,new Zi(.029,.006,10,32),X,.049,.059,0);for(let A=0;A<3;A++){let _=u(Dt,-.812,.021+A*.038,.249,A*.17);w(_,[R,W,v][A],0,0,0,.151,.037,.206,.003),w(_,pe,0,0,.001,.147,.031,.206,.001)}let jt=u(Dt);C(jt,M,[[.38,.011,.02],[.338,.013,-.056],[.301,.009,-.169],[.259,.01,-.333],[.176,.012,-.391],[.131,.07,-.364],[.147,.188,-.29]],.0025);let Ee=x(450,240,A=>{A.fillStyle="#d0bd89",A.fillRect(0,0,450,240),A.fillStyle="#48443e",A.font="bold 24px monospace",A.fillText("SOLID STATE PHYSICS",32,48),A.font="23px monospace",A.fillText("E X P   /   2027",32,90);for(let _=0;_<48;_++)A.fillRect(30+8*_,135,1+f()*5,75)});S(Dt,g(16777215,.7,0,{map:Ee}),.237,3e-4,.264,.112,.06,!0).rotation.z=.15;let Ht=u(Dt,-.098,0,-.173);vt(Ht,0,5e-4,0,.133,.14),y(Ht,v,0,.049,0,.039,.093,32),y(Ht,V,0,.096,0,.036,.003,32);for(let A=0;A<8;A++){let _=A*2.34,P=.027*r(_),N=.027*n(_);b(Ht,[B,v,X,H][A%4],[P*.34,.018,N*.34],[P*1.67,.146+f()*.065,N*1.67],.0038,8)}Dt.updateMatrixWorld(!0);let $t=new Map,re=[];Dt.traverse(A=>{if(!A.isMesh||A.material.transparent||A.material.map)return;re.push(A);let _=A.geometry.index?A.geometry.toNonIndexed():A.geometry;_.applyMatrix4(A.matrixWorld),$t.has(A.material)||$t.set(A.material,[]),$t.get(A.material).push(_)});for(let A of re)A.removeFromParent();for(let[A,_]of $t)T(t,Of(_),A,0,0,0);let Se=new qs(11259119,14589796,.52);t.add(Se);let Nn=new Ci(9884927,1.96);Nn.position.set(-.65,.62,-1),t.add(Nn);let ui=new kr(16760693,1.5,1.88,1.7);ui.position.set(.403,.388,.066),t.add(ui);let fi=new kr(8443390,.18,.9,1.8);fi.position.set(.018,.19,-.12),t.add(fi);let os=new Ci(12179700,.65);os.position.set(1,1,.5),t.add(os);let Fi=x(128,128,(A,_,P)=>{let N=A.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"#fff"),N.addColorStop(.36,"#fff5"),N.addColorStop(1,"#fff0"),A.fillStyle=N,A.fillRect(0,0,_,P)}),or=new Fs(new Nr({map:Fi,transparent:!0,blending:en,color:16750649,opacity:.27,depthWrite:!1}));or.position.copy(ui.position),or.scale.setScalar(.42),t.add(or);let di=new Float32Array(3*330);for(let A=0;A<di.length;A+=3)di[A]=f()*1.56-.78,di[A+1]=f()*.72,di[A+2]=f()*.89-.36;let co=new fe;co.setAttribute("position",new Re(di,3));let ho=new Rn(co,new Si({size:.0017,map:Fi,transparent:!0,depthWrite:!1,color:16769445,opacity:.57,blending:en}));t.add(ho);let uo=new Ti([d(-.218,.48,.699),d(-.132,.49,.726),d(-.024,.494,.71),d(.09,.49,.691),d(.164,.491,.759),d(.195,.496,.972),d(.186,.5,1.197),d(.086,.474,1.336),d(-.071,.455,1.408)]),fo=new Ti([d(-.461,.307,.053),d(-.415,.227,.063),d(-.349,.102,.107),d(-.252,.036,.164),d(-.191,.012,.18),d(-.138,.069,.09),d(-.097,.154,-.046),d(-.051,.21,-.151),d(-.048,.226,-.186)]);function Pl(A,_,P,N={}){let U=N.orbit,L=U?.91:c(-.08,l(1,A)),Y=uo.getPoint(c(0,L)),nt=fo.getPoint(c(0,L));if(L<0&&(Y.lerp(uo.getPoint(.001),L*1e3),nt.lerp(fo.getPoint(.001),L*1e3)),e.aspect=P,e.fov=32.7,U){let Z=new $i().setFromVector3(Y.sub(nt));Z.radius*=U.zoom,Z.theta+=U.yaw*.68,Z.phi=c(.48,l(1.627,Z.phi-U.pitch)),Y.setFromSpherical(Z).add(nt)}P<1.44&&(Y.sub(nt).multiplyScalar(l(1.79,a(1.44/P,.49))).add(nt),nt.x+=.085*c(0,l(1,(L-.55)*3))-.092*c(0,1-L*5)),e.position.copy(Y),e.lookAt(nt),e.updateProjectionMatrix(),wt(_),ho.position.set(.072*n(_*.174),.041*n(_*.31),.027*r(_*.127)),oe.color.setRGB(.12,1.7,1.62).multiplyScalar(.82+.18*n(_*5.4)),fi.intensity=.186+.024*n(_*1.3)}return{scene:t,camera:e,update:Pl}}function kf(i){let t=2307409,e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,{sin:n,cos:r,exp:s,abs:o,PI:a,floor:c,max:l,min:h}=Math,d=new ze,p=new me(40,1,.8,14500),f=new me,x=new Ye(480,272,{type:gn}),g=new Cn(Uint8Array.from({length:256*256*4},()=>c(e()*256)),256,256);function m(k){return k.generateMipmaps=!0,k.minFilter=kn,k.magFilter=Ne,k.wrapS=k.wrapT=dn,k.needsUpdate=!0,k}let u=document.createElement("canvas");u.width=u.height=1024;let T=u.getContext("2d");T.fillStyle="#000",T.fillRect(0,0,1024,1024);for(let k=0;k<64;k++){let tt=null;for(let G=0;G<64;G++){if(e()<.57||!tt){let j=e();tt=j<.18?"#99deff":j<.26?"#62adc8":j<.66?"#ffa449":j<.91?"#ffdba1":"#ff7c2e"}let K=G*16,st=k*16,J=e();T.fillStyle=tt,T.globalAlpha=J<.64?.002+e()*.005:.053+.86*e()**2.5,T.fillRect(K+3,st+4,10,8),T.globalAlpha*=.6,T.fillRect(K+3,st+4,10,2),T.fillStyle="#000",T.globalAlpha=.48+e()*.5,e()<.28&&T.fillRect(K+2,st+3,12,1+e()*7),e()<.36&&T.fillRect(K+2,st+3,3+e()*4,10),T.fillRect(K+8,st+3,1,10)}}let w={time:{value:0},reach:{value:0},noiseTex:{value:m(g)},windows:{value:m(new In(u))},waterView:{value:x.texture}},S=`
 uniform float time,reach;
 float night(){return smoothstep(.02,1.07,reach);}
 uniform sampler2D noiseTex;
 const vec3 honey=vec3(1.,.438,.13);
 const vec3 skyLight=vec3(.14,.24,.38);
 const vec3 sun=vec3(.055,.013,-.9984);
 float cloud(vec2 v){return texture2D(noiseTex,v/256.).r;}
 vec3 dusk(vec3 eye){
   float nearSun=pow(max(0.,dot(normalize(eye.xz),sun.xz)),10.);
   return mix(vec3(.056,.103,.184)+vec3(.229,.091,.047)*nearSun,vec3(.018,.039,.078)+vec3(.059,.024,.023)*nearSun,night());
 }
 vec3 haze(vec3 rgb,vec3 world){
   vec3 eye=world-cameraPosition;
   float dist=length(eye);

   vec3 ambient=dusk(eye);
   float extinction=dist*(.000306-.000000085*min(800.,max(0.,world.y)));
   float fog=1.-exp(-extinction*extinction*.44-extinction*.24);
   fog=mix(fog,1.,smoothstep(3600.,5100.,dist));
   return mix(rgb,ambient,fog);
 }
 float centre(float z){return 165.*sin(z*.00184)+50.*sin(z*.0031);}
 float halfWidth(float z){return 185.+23.*cos(z*.003);}
 float bank(vec2 p){return abs(p.x-centre(p.y))-halfWidth(p.y);}
 float roll(vec2 p){
   float river=centre(p.y);
   float roadDist=.64*abs(p.x-river)+abs(p.y+735.);
   float band=cloud(floor(p/125.)+vec2(.5));
   float onset=roadDist*.000388+band*.18+step(river,p.x)*.156;
   return smoothstep(onset-.12,onset+.08,reach);
 }
 `;function y(k,tt,G={}){return new ve({uniforms:w,vertexShader:k,fragmentShader:S+tt,...G})}function b(k){return d.add(k),k}let C=b(new de(new ke(2,2),y(`
 varying vec3 direction;
 void main(){
  vec3 ray=vec3(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
  direction=ray*mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
 }`,`
 varying vec3 direction;
 float ridge(vec2 x){
  float f=0.;
  for(int i=0;i<6;i++){
    f+=abs(cloud(x)-.5)*exp2(-float(i)*.875);
    x=x*2.05+vec2(38.,11.);
  }
  return f;
 }
 void main(){
  vec3 v=normalize(direction);
  float facing=dot(sun,v);
  float afternoon=pow(max(0.,facing),6.);
  float elevation=max(0.,v.y);
  vec3 horizon=mix(vec3(.285,.50,.69),vec3(1.54,.575,.225),afternoon);
  vec3 blue=mix(vec3(.008,.029,.084),vec3(.053,.143,.31),exp(-elevation*4.));
  vec3 light=mix(blue,horizon,exp(-elevation*9.6));
  vec2 u=v.xz/max(.022,v.y)*vec2(1.6,3.1)+time*.008;
  float veil=cloud(u)*.5+.3*cloud(u*2.1)+.145*cloud(u*4.15)+.055*cloud(u*8.);
  light=mix(light,light*.48+vec3(.63,.23,.115)*afternoon*exp(-elevation*3.7),
            .48*smoothstep(.464,.68,veil)*smoothstep(.03,.12,elevation));
  light+=vec3(1.88,.55,.1)*pow(max(0.,facing),218.);
  float az=atan(v.x,-v.z);
  light*=mix(vec3(.86,.83,.95),vec3(.205,.166,.256),night());
  light+=vec3(.59,.145,.034)*exp(-abs(az-.055)*7.-elevation*19.);
  float viewHill=v.y+abs(cameraPosition.y)/5150.;
  vec3 tone=dusk(v);
  for(int i=0;i<3;i++){
   float j=float(i);
   vec2 pos=vec2(az*(9.+j*4.),.5+j*17.);
   float peak=ridge(pos)+.19*cloud(pos*vec2(.23,.8))+.065*sin(az*30.+j*3.)-.134;
   float h=.011+(.124-.043*j)*peak-abs(cameraPosition.y)/(19300.-j*6560.);
   h-=.029*exp(-abs(az-.04)*8.);
   vec3 mountain=tone*(1.83-j*.5);
   mountain+=afternoon*vec3(.28,.092,.038)*(1.-.38*j)*(1.-night()*.74);
   float angle=abs(h-v.y);
   vec2 stone=vec2(az,v.y);
   vec2 ravine=vec2(az*129.+v.y*60.*sin(az*22.+j*4.)+cloud(stone*83.)*1.1,v.y*49.+j*30.);
   float cut=.55*cloud(ravine)+.28*cloud(ravine*2.8)+.17*cloud(ravine*7.8);
   float snow=smoothstep(.52,.82,cut+peak*.37-angle*3.6-.15*j)
              *exp(-angle*23.)*smoothstep(.22,.55,peak);
   float valley=1.-exp(-angle*23.);
   mountain*=.74+.3*valley+cut*.18;
   mountain+=skyLight*(snow*.215+valley*.104)*(1.-night()*.7);
   mountain+=vec3(.73,.34,.22)*snow*afternoon*.21*(1.-night()*.77);
   mountain+=vec3(.018,.029,.038)*cloud(vec2(az*6.,j*4.))*(1.-night()*.45);
   light=mix(light,mountain,1.-smoothstep(h-.0007,h+.0007,v.y));
  }
  float mist=cloud(vec2(az*3.,v.y*38.)+time*.004)+cloud(vec2(az*5.,v.y*62.)+time*.005)*.45;
  light=mix(tone,light,smoothstep(0.,.092,viewHill));
  light+=tone*.26*mist*exp(-abs(viewHill-.065)*31.)*smoothstep(.0,.051,viewHill);

  gl_FragColor=vec4(light,1.);
 }`,{depthWrite:!1})));C.frustumCulled=!1,C.renderOrder=8;let R=`
 varying vec3 world;
 varying vec4 projected;
 void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   projected=projectionMatrix*viewMatrix*vec4(world,1.);
   gl_Position=projected;
 }`;function v(k,tt){let G=b(new de(new ke(16300,16300),y(R,tt)));return G.rotation.x=-a/2,G.position.set(0,k,-1200),G}let M=v(0,`
 varying vec3 world;
 varying vec4 projected;
 uniform sampler2D waterView;
 void main(){
   if(length(world-cameraPosition)>5150.)discard;
   vec2 uv=projected.xy/projected.w*vec2(.5,-.5)+.5;
   vec2 q=world.xz*vec2(.19,.78);
   vec2 v=vec2(.33,.95)*time;
   float a=cloud(q*.25+v*.33)-.5;
   float b=cloud(q+v)-.5;
   float c=cloud(q*.056-v*.14)-.5;
   vec2 d=vec2((b+c)*.008,a*.062+b*.064+c*.027);
   d*=min(1.,.5+length(world-cameraPosition)*.00013);
   vec3 l=texture2D(waterView,uv+d).rgb;
   l+=texture2D(waterView,uv-d*.58+vec2(.001,.002)).rgb*.55;
   l+=texture2D(waterView,uv+vec2(.001,.52*d.y)).rgb*.54;
   float cosA=normalize(cameraPosition-world).y;
   vec3 base=(.8+a*.13+b*.13+c*.15)*vec3(.022,.061,.089);
   vec3 value=base+l*vec3(.31,.33,.35)*pow(max(0.,1.-cosA),1.55);
   value+=vec3(.035,.054,.068)*smoothstep(.4,.92,a+b+c*.42);
   float bow=1490.-mod(1160.+time*5.7,6800.);
   vec2 rel=vec2(world.x-centre(world.z)-48.,world.z-bow-13.);
   float wave=abs(rel.x)-rel.y*.172;
   float wash=exp(-abs(wave)*.84);
   wash+=exp(-abs(rel.x)*.4);
   value+=vec3(.24,.34,.38)*max(0.,(.64+a+b+c*.52))*wash*smoothstep(-6.,9.,rel.y)*(1.-smoothstep(30.,120.,rel.y));
   gl_FragColor=vec4(mix(value,haze(value,world),.38+smoothstep(2900.,4950.,length(world-cameraPosition))*.62),1.);
 }`);d.onBeforeRender=(k,tt,G,K)=>{if(G===f)return;f.position.copy(p.position),f.position.y*=-1;let st=p.getWorldDirection(new O);st.y*=-1,f.lookAt(st.add(f.position)),f.projectionMatrix.copy(p.projectionMatrix),M.visible=!1,k.setRenderTarget(x),k.render(d,f),k.setRenderTarget(K),M.visible=!0};let I=v(3.1,`
 varying vec3 world;
 float band(float d,float a,float w){return 1.-smoothstep(a-w,a+w,d);}
 void main(){
  vec2 p=world.xz;
  if(length(world-cameraPosition)>5150.)discard;
  float x=bank(p);
  if(x<0.)discard;
  float reachHere=roll(p);
  vec2 block=vec2(x-13.,p.y);
  vec2 q=abs(mod(block+vec2(48.,44.),vec2(96.,88.))-vec2(48.,44.));

  float road=min(q.x,q.y);
  float w=max(.48,.48*length(fwidth(p)));
  vec3 colour=mix(vec3(.012,.019,.026),vec3(.029,.039,.058),band(road,7.,w));
  float avenue=mix(.13,.43,pow(cloud(floor(block/vec2(96.,88.))+.5),.54));
  colour+=honey*(.053+reachHere*avenue)*exp(-.175*road);
  float len=q.x<q.y?p.y:x;
  float stripe=abs(road-2.55);
  float moving=len+sign((q.x<q.y?sin(block.x*.06545):sin(p.y*.0714)))*time*12.;
  float traffic=pow(cloud(vec2(moving*.23,floor((q.x<q.y?x:p.y)*.01)+.5)),3.);
  colour+=honey*(.48+reachHere)*traffic*band(stripe,.85,w)*min(1.,1.6/w);
  float dock=abs(x-4.);
  colour+=honey*.62*band(dock,1.,w);
  float lamp=length(vec2(abs(road-6.5),mod(len+11.,22.)-11.));
  colour+=vec3(1.7,.81,.27)*band(lamp,.82,w)*min(1.,1.15/w);
  gl_FragColor=vec4(haze(colour,world),1.);
 }`);I.renderOrder=-2;let B=k=>165*n(k*.00184)+50*n(k*.0031),V=k=>185+23*r(k*.003),X=[],W=[],H=[],at=[],$=[],pt=new ge,_t=new Lt(1,1,1);function Ut(k,tt,G,K,st,J,j,ft,mt,lt){k.push([tt,G,K,st,J,j,ft,mt,lt])}let St=(k,tt,G,K,st,J,j=.049,ft=.062,mt=.076)=>Ut(W,k,tt,G,K,st,J,j,ft,mt);function ie(k,tt,G,K,st){at.push(...k,...tt),$.push(G,K,st,G,K,st)}function Dt(k,tt,G,K,st,J,j=2,ft=0){H.push([k,tt,G,K,st,J,j,ft])}function ee(k,tt,G,K,st){let J=e(),j=e(),ft=3.1,mt=e(),lt=K>90&&mt<.64,wt=lt?K*(.68+.18*e()):K;if(Ut(X,k,wt*.5+ft,tt,G,wt,st,J,j,mt),lt&&(G*=.76,st*=.75,Ut(X,k,wt+(K-wt)*.5+ft,tt,G,K-wt,st,J,j,mt)),K>66||o(tt)<1250&&o(k)<1200&&e()<.54){let F=1.6+h(12,K*.033);if(St(k,K+ft+F*.5,tt,G*.44,F,st*.46),K>90&&mt>.64&&St(k,K+ft-.69,tt,G+.22,.84,st+.24,.32,.41,.45),K>156&&e()<.72){let rt=K+ft+F,ct=10+e()*31;St(k,rt+ct*.5,tt,.94,ct,.94),Dt(k,rt+ct,tt,5,.055,.004,4,1)}if(K>38&&K<155)for(let rt=-1;rt<2;rt++)St(k+G*rt*.21,K+ft+1,tt+st*.34,G*.14,2,st*.12,.085,.095,.117)}}for(let k of[-1,1])for(let tt=-46;tt<24;tt++)for(let G=0;G<29;G++){let K=tt*88+44,st=B(K)+k*(V(K)+61+96*G),J=(wt,F,rt)=>s(-((st-wt)**2+(K-F)**2)/(rt*rt)),j=.89*J(-680,-803,445)+.45*J(450,-1690,420)+.54*J(685,120,363)+.51*J(-477,553,220)+.45*J(-1550,-1560,403),ft=o(st)<1530&&o(K)<1900;if(e()<.05+.05*h(1,G/15))continue;let mt=ft&&e()>.17?2:1,lt=ft&&e()>.32?2:1;for(let wt=0;wt<mt;wt++)for(let F=0;F<lt;F++){let rt=(wt-(mt-1)*.5)*37,ct=(F-(lt-1)*.5)*36,gt=B(K+ct)+k*(V(K+ct)+61+96*G+rt),ht=(54+e()*14)/mt,et=(49+e()*17)/lt;G<5&&[0,1056,-1232,-2288].some(Nt=>o(Nt-K)<=44)&&(et*=.75);let Mt=6+e()**2*24+c(j*(.08+e()**2.35)*278/3.3)*3.3;o(gt+502)<47&&o(K+745)<47||o(gt-346)<52&&o(K+391)<50||ee(gt,K+ct,ht,Mt,et)}}function ot(k,tt,G,K){let st=3.1;for(let[J,j]of[[.59,1],[.22,.78],[.085,.62],[.045,.48],[.033,.32],[.027,.25]]){let ft=G*J,mt=K*j;Ut(X,k,st+ft*.5,tt,mt,ft,mt,.34,.44,.98);for(let lt of[-1,1]){for(let wt of[-1,1])St(k+lt*mt*.49,st+ft*.5,tt+wt*mt*.49,1.1,ft*1.015,1.1,.37,.24,.15);for(let wt of[-.32,-.23,.23,.32])St(k+wt*mt,st+ft*.5,tt+lt*mt*.51,1.25,ft,1.1,.18,.12,.08),St(k+lt*mt*.51,st+ft*.5,tt+wt*mt,1.1,ft,1.25,.18,.12,.08)}st+=ft,St(k,st,tt,mt+1.3,1.4,mt+1.3,.94,.38,.12)}St(k,st+26,tt,1.76,52,1.76,1.33,.54,.22),Dt(k,st+52,tt,8,.04,.01,4.4,1)}ot(-502,-745,384,58),ot(346,-391,183,43);let dt=y(`
 varying vec3 P,N,key;
 varying vec2 panes;
 void main(){
  key=instanceColor;
  P=(instanceMatrix*vec4(position,1.)).xyz;N=normal;
  float floors=max(1.,floor(instanceMatrix[1].y/3.4));
  float columns=floor((instanceMatrix[0].x*abs(normal.z)+instanceMatrix[2].z*abs(normal.x))/(1.85+1.7*key.x));
  panes=uv*vec2(columns,floors)+floor(key.xy*63.);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,`
 varying vec3 P,N,key;
 varying vec2 panes;
 uniform sampler2D windows;
 void main(){
   vec3 V=normalize(cameraPosition-P);
   vec3 ray=reflect(-V,N);
   float top=step(.5,N.y);
   float fill=.38+.62*smoothstep(4.,90.,P.y);
   float lit=roll(P.xz);
   float facing=pow(max(0.,dot(ray,sun)),15.);
   vec3 elevation=mix(vec3(.012,.021,.036),vec3(.068,.106,.156),key.x);
   vec3 wall=elevation*(.6+.3*N.x)*fill;
   vec3 skyWindow=vec3(.83,.366,.125)*facing*step(.53,key.y)*fill;
   wall+=skyWindow*.67;
   vec3 interior=texture2D(windows,panes/64.).rgb;

   float occlusion=smoothstep(2.,14.,P.y);
   float off=.031+.18*step(.914,key.z);
   float warm=mix(off,.48+1.82*key.y*key.y,lit)*(.59+.52*occlusion);
   wall*=1.-.66*night();
   wall+=interior*warm*vec3(1.22,.76,.59);
   wall+=honey*.23*exp(-.18*(P.y-3.))*lit;
   vec3 roof=vec3(.033,.055,.079)*(.55+.84*key.z)*fill;
   roof*=(.76+.4*cloud(P.xz*.13))*(1.-.59*night());
   gl_FragColor=vec4(haze(mix(wall,roof,top),P),1.);
 }`);function vt(k,tt){let G=b(new pn(new Me,tt,k.length));return k.forEach(([K,st,J,j,ft,mt,lt,wt,F,rt=0],ct)=>{pt.rotation.z=rt,pt.position.set(K,st,J),pt.scale.set(j,ft,mt),pt.updateMatrix(),G.setMatrixAt(ct,pt.matrix),G.setColorAt(ct,_t.setRGB(lt,wt,F))}),G}vt(X,dt);let Tt=[];function It(k,tt){let G=B(k),K=V(k),st=K*.635,J=91*tt,j=4.55+22*tt,ft=19*tt,mt=[.082,.116,.142],lt=6.9*tt;St(G,j-1.9,k,K*2+21,3.8,ft,.013,.021,.032),St(G,j+.18,k,K*2+21,.36,.64,.4,.39,.22);for(let F of[-1,1]){St(G,j+.06,k+F*ft*.39,K*2+21,.125,.24,.62,.45,.25);for(let rt=-16;rt<16;rt++)St(G+rt*12.5,j+.04,k+F*ft*.197,5,.14,.22,.66,.61,.5)}for(let F of[-1,1]){let Ee=function(Ht,$t,re,Se,Nn){let ui=Math.hypot(Nt,Mt);St(ne,3.11+Nt*.5+Se,k+Ht,ui,$t,re,...Nn),W.at(-1).push(jt)};var wt=Ee;let rt=G+F*st;St(rt,2,k,14*tt,4,ft+7),St(rt,5,k,11.5*tt,2.4,ft+5);for(let Ht of[-1,1]){let $t=k+Ht*ft*.5;St(rt,j*.5+J*.5,$t,lt,j+J,lt*.88,...mt),St(rt,j*.5+J*.5,$t+Ht*lt*.46,lt*.31,j+J,.75,.24,.14,.07);for(let re of[-1,1])St(rt+re*lt*.44,j*.5+J*.5,$t,lt*.2,j+J+3.4,5.8*tt,.16,.169,.181),St(rt+re*lt*.39,j+J*.5,$t+Ht*lt*.44,.35,J,.14,.65,.32,.105);St(rt,j+J,$t,lt*.85,3,lt*.74,.29,.258,.24),Dt(rt,j+J+3.78,$t,7,.054,.01,3.2,1),Dt(rt,j+J+1.65,$t,2,.71,.18,2)}for(let Ht of[-.08,.36,.7,.947])St(rt,j+J*Ht,k,lt*.75,4.7*tt,ft,...mt),St(rt,j+J*Ht-2.1*tt,k,lt*.82,.36*tt,ft,1.12,.46,.17);let ct=K+9,gt=k+F*ft*.5;St(G,j+.5,gt,2*ct,1.12,.42,.28,.22,.146),St(G,j-1.22,gt,2*ct,.33,.49,2.15,.69,.121);let ht=Ht=>{let $t=o(Ht)/st;return j+tt*6.5+(J-6.5*tt)*($t<1?$t*$t:1-($t-1)*1.49)},et=72;for(let Ht=0;Ht<et;Ht++){let $t=2*ct*(Ht/et-.5),re=$t+2*ct/et,Se=ht($t),Nn=ht(re);ie([G+$t,Se,gt],[G+re,Nn,gt],1,.54,.2),ie([G+$t,Se-.88,gt],[G+re,Nn-.88,gt],.29,.21,.124),ie([G+$t,j+.5,gt],[G+$t,Se,gt],.11,.156,.19),ie([G+$t,j-.08,gt],[G+re,j-3.8,gt],.175,.181,.15),Ht%2===0&&(Dt(G+$t,Se,gt,3.5,1.75,.58,1.1),St(G+$t,j+2.12,gt,.24,4.23,.24),Dt(G+$t,j+4.27,gt,3,1.95,.85,1.25))}let Mt=320*tt,Nt=j-3.11,ne=G+F*(ct+Mt*.5),jt=-F*Math.atan(Nt/Mt);Ee(0,2.72,ft,-1.36,[.019,.025,.037]),Ee(0,.36,.64,.19,[.4,.39,.22]);for(let Ht of[-1,1])Ee(Ht*ft*.49,1.08,.4,.54,[.2,.15,.091]),Ee(Ht*ft*.49,.33,.53,-.93,[1.4,.58,.152]),St(G+F*(ct+2),j*.5,k+Ht*ft*.5,8,j+4,4.4,.14,.132,.09);for(let Ht=0;Ht<8;Ht++){let $t=(Ht+.5)/8,re=G+F*(ct+$t*Mt),Se=j-$t*Nt;St(re,Se*.5,k,3.7,Se-3.6,ft*.49),Dt(re,Se+3.6,k+F*ft*.47,1.72,.77,.26,1.23),St(re,Se+1.7,k+F*ft*.47,.2,3.5,.2)}for(let Ht of[-1,1]){let $t=Ht===1?[3,.03,.002]:[1.84,1.97,2.25];for(let re=0;re<22;re++){let Se=F*(2.3+(Ht+1)*1.6);Tt.push([G,k+Se*tt,j+.81,ct,F*(Ht>0?12:15),e(),...$t,Mt])}}}}It(0,1),It(-1232,.66),It(-2288,.57),It(1056,.52);for(let k of[-1,1])for(let tt=-147;tt<62;tt++){let G=tt*31,K=B(G)+k*V(G);if(Dt(K+k*4,8.24,G,3.75,1.79,.5,1.8),St(K+k*4,5.6,G,.24,5.2,.24),e()<.13&&[0,1056,-1232,-2288].every(st=>o(G-st)>49)){St(K-k*14,1,G,37,2.2,11),St(K-k*29,1,G,6,2,32);for(let st of[-1,1])Dt(K-k*29,2.5,G+st*15,1.34,.365,.061,1.4)}}function Yt(k){return y(`
 varying vec3 world,shade;
 void main(){
  ${k}
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,`
 varying vec3 world,shade;
 void main(){gl_FragColor=vec4(haze(shade,world),1.);}
 `)}let we=Yt(`
 world=(instanceMatrix*vec4(position,1.)).xyz;
 shade=instanceColor*max(.35,.69+dot(normal,vec3(.28,.47,.073)));
 `);vt(W,we);function z(k,tt){return new Kt(k,tt)}let oe=new fe;oe.setAttribute("position",z(at,3)),oe.setAttribute("rgb",z($,3));let kt=Yt("world=position;shade=rgb;");kt.vertexShader=`attribute vec3 rgb;
`+kt.vertexShader,b(new Bs(oe,kt));let Bt=H.length+Tt.length,Et=new Float32Array(3*Bt),ae=new Float32Array(Bt*3),Rt=new Float32Array(Bt*2);H.forEach(([k,tt,G,K,st,J,j,ft],mt)=>{Et.set([k,tt,G],mt*3),ae.set([K,st,J],mt*3),Rt.set([j,ft],mt*2)}),Tt.forEach(([k,tt,G,K,st,J,j,ft,mt],lt)=>{let wt=lt+H.length;ae.set([j,ft,mt],wt*3),Rt.set([1.01,0],wt*2)});let Ot=new pn(new Me,new Ie,Tt.length);Ot.frustumCulled=!1;for(let k=0;k<Tt.length;k++)Ot.setColorAt(k,_t.setRGB(.076,.088,.092));b(Ot);let pe=b(new ln),xe=new Me;function D(k,tt,G,K,st){let J=new de(xe,new Ie({color:new Lt(...st)}));J.position.y=k,J.scale.set(tt,G,K),pe.add(J)}D(.89,7.4,1.91,27,[.036,.05,.077]),D(2,6.8,1.15,22,[.41,.43,.426]),D(3.08,6.51,1.05,19,[1.93,.79,.19]),D(3.83,6.81,.54,20.2,[.36,.42,.49]),D(4.64,4.3,1.45,6,[.22,.294,.335]),D(6.35,.43,3.56,.43,[.12,.13,.165]),D(8.15,.66,.76,.66,[3,.04,.018]);let E=new fe;E.setAttribute("position",z(Et,3)),E.setAttribute("radiance",z(ae,3)),E.setAttribute("kind",z(Rt,2));let q=y(`
 attribute vec3 radiance;
 attribute vec2 kind;
 varying vec3 tint;
 uniform float time;
 void main(){
  vec4 at=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*at;
  float flash=.93+.07*cos(time);
  if(kind.y>.5)flash=.16+.84*pow(.5+.5*cos(4.12*time+position.x),5.);
  float size=kind.x*2100./max(1.,-at.z);
  gl_PointSize=clamp(size,2.8,15.);
  tint=radiance*flash*clamp(size*.42,.36,1.)*(1.-smoothstep(2050.,4380.,-at.z));
 }`,`
 varying vec3 tint;
 void main(){
  vec2 p=gl_PointCoord-.5;
  float r=dot(p,p);
  gl_FragColor=vec4(tint*(exp(-r*88.)+.13*exp(-r*15.)),1.);
 }`,{transparent:!0,blending:en,depthWrite:!1}),Q=b(new Rn(E,q));Q.frustumCulled=!1;function ut(k,tt,G,K={}){let st=K.orbit,J=st?.66:l(-.085,h(1,k));w.time.value=tt,w.reach.value=st?(K.reach??.8)*1.26:.005+J*1.27,p.aspect=G;let j=89+420*J**2,ft=99+113*J+408*J**2,mt=296+497*J+770*J**2,lt=new O(-69-67*J,78+145*J,-385-128*J);if(p.fov=41+J*2+l(0,1-G)*26,p.position.set(j,ft,mt),st){let F=new $i().setFromVector3(p.position.clone().sub(lt));F.theta+=(st.yaw??0)*.96,F.phi=Bc.clamp(F.phi-(st.pitch??0),.29,1.43),F.radius*=st.zoom??1,p.position.setFromSpherical(F).add(lt),lt.x+=G>1.14?210:0}p.lookAt(lt),p.updateProjectionMatrix(),p.updateMatrixWorld(),Tt.forEach(([F,rt,ct,gt,ht,et,Mt,Nt,ne,jt],Ee)=>{let Ht=gt+jt,re=(((et+tt*ht/(2*Ht))%1+1)%1-.5)*2*Ht,Se=ct-l(0,o(re)-gt)/jt*(ct-3.92);E.attributes.position.setXYZ(H.length+Ee,F+re,Se,rt),pt.position.set(F+re-Math.sign(ht)*1.8,Se-.12,rt),pt.rotation.z=o(re)>gt?-Math.sign(re)*Math.atan((ct-3.92)/jt):0,pt.scale.set(3.36,1.22,1.38),pt.updateMatrix(),Ot.setMatrixAt(Ee,pt.matrix)}),Ot.instanceMatrix.needsUpdate=!0;let wt=1490-(1160+tt*5.7)%6800;pe.position.set(B(wt)+48,0,wt),pe.rotation.y=Math.atan2(B(wt+1)-B(wt-1),2),E.attributes.position.needsUpdate=!0}return{scene:d,camera:p,update:ut}}var m1="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Ui=i=>({value:i});function Vf(i){let t=(f=!1,x=0)=>new Ye(2,2,{type:gn,depthBuffer:f,samples:x}),e=t(!0,4),n=t(!0,4),r=[t(),t(),t(),t(),t()],s=new ze,o=new ni(-1,1,1,-1,0,1),a=new de(new ke(2,2));a.frustumCulled=!1,s.add(a);let c=(f,x)=>new ve({uniforms:f,vertexShader:m1,fragmentShader:`varying vec2 v;
`+x,depthTest:!1,depthWrite:!1}),l=c({pic:Ui(null),d:Ui(new Ct)},`
 uniform sampler2D pic;uniform vec2 d;
 void main(){
 vec2 a=vec2(d.x,-d.y);
 vec3 l=texture2D(pic,v).rgb*4.;
 l+=texture2D(pic,v+d).rgb+texture2D(pic,v-d).rgb+texture2D(pic,v+a).rgb+texture2D(pic,v-a).rgb;
 l+=2.*(texture2D(pic,v+vec2(d.x,0.)).rgb+texture2D(pic,v-vec2(d.x,0.)).rgb+texture2D(pic,v+vec2(0.,d.y)).rgb+texture2D(pic,v-vec2(0.,d.y)).rgb);
 gl_FragColor=vec4(min(l/16.,vec3(11.)),1.);}`),h=c({pic:Ui(e.texture),other:Ui(n.texture),blend:Ui(0),glow:Ui(r.map(f=>f.texture)),fade:Ui(1),sea:Ui(0)},`
 uniform sampler2D pic,other,glow[5];uniform float blend,fade,sea;
 void main(){
 vec3 c=mix(texture2D(pic,v).rgb,texture2D(other,v).rgb,blend);
 vec3 halo=texture2D(glow[0],v).rgb*.08+texture2D(glow[1],v).rgb*.12+texture2D(glow[2],v).rgb*.22+texture2D(glow[3],v).rgb*.28+texture2D(glow[4],v).rgb*.3;
 c+=max(vec3(0.),halo-.048)*(.14+.13*sea)*(1.-blend)+max(vec3(0.),c-.95)*.043*blend;
 vec2 q=(v-.5);
 c*=1.-.92*dot(q,q);
 gl_FragColor=vec4(max(c,vec3(0.)),1.);
 #include <tonemapping_fragment>
 float y=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
 gl_FragColor.rgb=mix(vec3(y),gl_FragColor.rgb,1.05);
 gl_FragColor.rgb+=vec3(.00055,.0013,.0026)*sea;
 #include <colorspace_fragment>
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
 gl_FragColor.rgb=(gl_FragColor.rgb+grain*.013)*fade;
 }`),d=0,p=0;return{size(f,x){d=f,p=x,e.setSize(d,p),n.setSize(d,p),r.forEach((g,m)=>g.setSize(Math.max(1,d>>m+1),Math.max(1,p>>m+1)))},draw(f,x,g=!1){i.setRenderTarget(g?n:e),i.render(f,x)},finish(f,x,g){a.material=l;let m=e;for(let u of r)l.uniforms.pic.value=m.texture,l.uniforms.d.value.set(1.14/m.width,1.14/m.height),i.setRenderTarget(u),i.render(s,o),m=u;a.material=h,h.uniforms.blend.value=f,h.uniforms.fade.value=x,h.uniforms.sea.value=g,i.setRenderTarget(null),i.render(s,o)}}}async function Gf(i){let t=new ml({canvas:i,powerPreference:"high-performance",antialias:!1,alpha:!1});t.toneMapping=Ra,t.toneMappingExposure=1.1;let e=Vf(t),n=[wf,Lf,Ef,Uf,Nf,Ff,zf,kf].map(h=>h(t)),r=1;function s(h=1){let d=i.clientWidth,p=i.clientHeight;r=d/p;let f=Math.min(1.85,devicePixelRatio,2200/d,Math.sqrt(245e4/(d*p)))*h,x=Math.max(2,Math.round(d*f)),g=Math.max(2,Math.round(p*f));(i.width!==x||i.height!==g)&&(t.setSize(x,g,!1),e.size(x,g))}function o(h,d,p,f,x=!1){let g=n[h];g.update(d,p,r,f),e.draw(g.scene,g.camera,x)}function a(h,d={}){let p=Ge(Be.findLastIndex(u=>u<=h),0,7),f=Be[p+1],x=f-h,g=[1.12,.78,.9,.85,.81,.94,1.44,1.8][p];o(p,(h-Be[p])/(f-Be[p]),h,d);let m=0;return p<7&&x<g&&(m=He(1-x/g),o(p+1,-x/(Be[p+2]-f),h,d,!0)),e.finish(m,p===7?He(x/g):1,.85),p}function c(h,d,p={}){h<0?o(3,.55,d,{...p,cover:!0}):o(h,[.53,.6,.63,.74,.62,.8,.77,.67][h],d,p),e.finish(0,1,.85)}function l(){e.size(128,72),t.setSize(128,72,!1);for(let h=0;h<n.length;h++)o(h,.46,Be[h]+4,{},h%2===1);e.finish(.3,1,.85),s()}return{resize:s,view:c,film:a,warm:l,renderer:t}}var Wt=i=>document.getElementById(i),sr=i=>Array.from(document.querySelectorAll(i)),ph=document.body,so=ph.classList,is=Wt("world"),es=window.parent!==window&&new URLSearchParams(location.search).has("tour"),Ml=i=>{es&&parent.postMessage("computational-abundance:"+i,location.origin)},Hf=Wt("voyage").dataset,Te=null,li=!0,no=0,mh=sr("[data-voice]"),g1={play:'<path d="M6 3.7v16.6L20 12Z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',prev:'<path d="M5 5v14m13-14v14L8 12Z"/>',next:'<path d="M19 5v14M6 5v14l10-7Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM15.5 8.7a5 5 0 0 1 0 6.6M18.5 5.6a9 9 0 0 1 0 12.8"/>',voice:'<rect x="9" y="2.5" width="6" height="12.4" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4m-3.5 0h7"/>',silent:'<path d="M9 4.4a3 3 0 0 1 6 1.1v5M9 10.5v1.4a3 3 0 0 0 4.8 2.4M5.5 11a6.5 6.5 0 0 0 10.3 5.3M18.5 11a6 6 0 0 1-.4 2.2M12 17.5v4m-3.5 0h7M3 3l18 18"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',window:'<path d="M9 4v5H4m11-5v5h5m-5 11v-5h5M4 15h5v5"/>',cc:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 10a2.4 2.4 0 1 0 0 4m7-4a2.4 2.4 0 1 0 0 4"/>',arrow:'<path d="M5 19 19 5M6 5h13v13"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',reset:'<path d="M4 11a8 8 0 1 1 1.4 6M4 5v6h6"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1" stroke-width="1.9"/>'},Ni=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+g1[i]+"</svg>",uh=i=>Math.floor(i/60).toString().padStart(2,"0")+":"+Math.floor(i%60).toString().padStart(2,"0"),ah=(i,t)=>{Wt(i).textContent!==t&&(Wt(i).textContent=t)},gh=i=>Ge(Be.findLastIndex(t=>i>=t),0,lr.length-1),fh=yh();vh.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i,e.dataset.feature=t,Wt("modes").append(e)});var _n,Ce="cover",be=0,vn=!1,io=0,Yf=!1,si=!0,bl=!0,Tl=-1,oi=!1,oo=!1,Zf=0,lh=0,rr=-1,Jf=0,$f=0,Kf=0,ch=0,hh=0,ci=0,ts=0,yl=0,Sl=1,Wf=0,dh=sr("[data-feature]"),xh=sr("[data-sound]"),jf=sr("[data-screen]"),wl=(i,t)=>i.setAttribute("aria-pressed",String(t)),ro={yaw:0,pitch:0,zoom:1},ai={...ro},Qf=()=>performance.now()*.001;for(let i of sr("i[data-icon]"))i.innerHTML=Ni(i.dataset.icon);function ao(){Te?.mute(!si);for(let i of mh)i.innerHTML=Ni(li?"voice":"silent")+(i.classList.contains("text")?li?"Voice on":"Voice off":""),wl(i,li),i.setAttribute("aria-label","Narration");for(let i of xh)i.innerHTML=Ni(si?"sound":"mute")+(i.classList.contains("text")?si?"Sound on":"Sound off":""),wl(i,si),i.setAttribute("aria-label",si?"Mute sound":"Unmute sound")}function td(){li=!li,Te?.narrate(li),ao()}function ed(){si=!si,si&&Te?.unlock(),ao()}for(let i of mh)i.onclick=td;function nd(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}function id(){for(let i of jf)i.hidden=!document.fullscreenEnabled,i.innerHTML=Ni(document.fullscreenElement?"window":"full"),i.setAttribute("aria-label",document.fullscreenElement?"Exit full screen":"Full screen")}for(let i of xh)i.onclick=ed;for(let i of jf)i.onclick=nd;document.addEventListener("fullscreenchange",id);ao();id();function ss(){Zf=Qf(),so.remove("quiet")}function El(i,t){ci||!_n||(ci=1,so.add("switch"),setTimeout(()=>{Ce=i,ph.dataset.mode=Ce,Al(),ss(),ao(),t();let e=()=>{so.remove("switch"),ci=0};requestAnimationFrame(()=>requestAnimationFrame(e))},260))}function Al(){oi=!1,Wt("list").setAttribute("aria-expanded","false"),Wt("chapters").hidden=!0}function hi(i){vn=i,ss(),i?(be>=144&&(be=0),Te?.start(be,li)):Te?.stop(),Wt("play").innerHTML=Ni(i?"pause":"play"),Wt("play").setAttribute("aria-label",i?"Pause":"Play")}function Cl(i,t=!0){ci||!_n||(t&&Te?.unlock(),Ce==="lab"&&Te?.stop(.23),El("film",()=>{be=i,io=0,Tl=-1,hi(t)}))}function Rl(){if(ci)return;let i=be>=144-.01;if(hi(!1),es){Ml("close");return}El("cover",()=>{be=0,Wt("begin").querySelector("span").textContent=i?"Replay journey":"Begin journey"})}function Il(i){be=Ge(i,0,144-.005),vn&&Te?.start(be,li),Al(),ss()}function rd(i){if(i>0&&Tl===lr.length-1){Rl();return}Il(Be[Ge(gh(be)+i,0,lr.length-1)])}function sd(){bl=!bl,wl(Wt("sub"),bl)}function x1(){let i=gh(be);if(Tl!==i){Tl=i,ah("chapter",lr[i]);for(let[e,n]of Array.from(Wt("chapters").children).entries())n.setAttribute("aria-current",String(e===i))}oo||(Wt("time").value=be),ah("clock",uh(be)+" / "+uh(144));for(let[e,n]of Array.from(Wt("bars").children).entries()){let r=Ge((be-Be[e])/(Be[e+1]-Be[e]))*100+"%";n.style.getPropertyValue("--v")!==r&&n.style.setProperty("--v",r)}let t=bl&&!oi&&ls.find(e=>be>=e[0]&&be<e[1]);t?(ah("caption",t[2]),Wt("caption").style.opacity=He(Math.min(be-t[0],t[1]-be)/.44)):Wt("caption").style.opacity=0,so.toggle("quiet",vn&&!oo&&!oi&&Qf()-Zf>2.65&&!!document.hasFocus())}lr.forEach((i,t)=>{let e=document.createElement("button"),n=document.createElement("span");e.innerHTML=i+"<time>"+uh(Be[t])+"</time>",e.onclick=()=>Il(Be[t]),Wt("chapters").append(e),n.style.flex=String(Be[t+1]-Be[t]),Wt("bars").append(n)});Wt("time").onpointerdown=i=>{oo=!0,Yf=vn,hi(!1),Wt("time").setPointerCapture(i.pointerId)};Wt("time").onlostpointercapture=()=>{oo&&(oo=!1,hi(Yf))};Wt("time").oninput=()=>Il(+Wt("time").value);Wt("begin").onclick=()=>Cl(0);Wt("play").onclick=()=>hi(!vn);Wt("previous").onclick=()=>rd(-1);Wt("next").onclick=()=>rd(1);Wt("sub").onclick=sd;Wt("list").onclick=()=>{oi=!oi,Wt("chapters").hidden=!oi,Wt("list").setAttribute("aria-expanded",String(oi))};for(let i of sr("[data-return]"))i.onclick=Rl;function lo(i,t=!1){rr=i,ph.dataset.scene=i,Object.assign(ai,{yaw:0,pitch:0,zoom:1}),t&&Object.assign(ro,ai),dh.forEach((n,r)=>wl(n,i===r));let e=dh[i];Wt("modes").scrollLeft=e.offsetLeft-(Wt("modes").clientWidth-e.offsetWidth)/2,fh.show(i)}function od(){if(ci||!_n)return;let i=Ce==="film"?be:0;vn=!1,Jf=i,no=i+(i>=121.5?Fl:0),Te?.start(no,!1,!0),El("lab",()=>{Wt("resume").innerHTML=Ni("play")+(i>0?"Resume":"Begin journey"),lo(gh(i),!0)})}Wt("explore").onclick=Wt("dive").onclick=od;Wt("resume").onclick=()=>Cl(Jf,!0);function ad(i){!ci&&i!==rr&&El("lab",()=>lo(i,!0))}dh.forEach((i,t)=>i.onclick=()=>ad(t));var rs=i=>{ai.zoom=Ge(ai.zoom*i,.62,1.65)};Wt("out").onclick=()=>rs(1.22);Wt("in").onclick=()=>rs(.81);Wt("reset").onclick=()=>lo(rr);is.onwheel=i=>{Ce==="lab"&&(i.preventDefault(),rs(Math.exp(Ge(i.deltaY,-90,90)*.0028)))};var ns=new Map,Xf=()=>{let[i,t]=Array.from(ns.values());return Math.hypot(i.x-t.x,i.y-t.y)};is.onpointerdown=i=>{if(Ce==="film"){oi?Al():i.pointerType!=="touch"&&hi(!vn),ss();return}Ce==="lab"&&(is.setPointerCapture(i.pointerId),ns.set(i.pointerId,{x:i.clientX,y:i.clientY}))};is.onlostpointercapture=i=>ns.delete(i.pointerId);is.onpointermove=i=>{let t=ns.get(i.pointerId);if(!t||Ce!=="lab")return;let e=ns.size===2?Xf():0;ns.set(i.pointerId,{x:i.clientX,y:i.clientY}),e>0?rs(e/Math.max(1,Xf())):(ai.yaw=Ge(ai.yaw-(i.clientX-t.x)*.005,-1,1),ai.pitch=Ge(ai.pitch+(i.clientY-t.y)*.004,-.38,.38))};window.addEventListener("pointermove",i=>{ss(),i.pointerType!=="touch"&&($f=i.clientX/innerWidth-.5,Kf=.5-i.clientY/innerHeight)});window.addEventListener("keydown",i=>{if(ci||i.metaKey||i.ctrlKey||i.altKey||!_n)return;let t=i.key.toLowerCase();if(ss(),t==="escape"){oi?Al():(Ce!=="cover"||es)&&Rl();return}if(t==="v"&&Ce!=="lab"){td();return}if(t==="m"){ed();return}if(t==="f"){nd();return}i.target.tagName==="INPUT"&&t.startsWith("arrow")||t===" "&&i.target.tagName==="BUTTON"&&i.target.matches(":focus-visible")||(t===" "&&(i.preventDefault(),Ce==="cover"?Cl(0):Ce==="film"?hi(!vn):Wt("resume").click()),Ce==="film"?(t==="c"&&sd(),(t==="arrowleft"||t==="arrowright")&&(i.preventDefault(),Il(be+(t==="arrowleft"?-5:5))),t==="e"&&od()):Ce==="lab"&&((t==="arrowright"||t==="arrowleft")&&ad((rr+(t==="arrowright"?1:7))%8),(t==="+"||t==="=")&&rs(.8),t==="-"&&rs(1.25),t==="r"&&lo(rr)))});window.addEventListener("resize",()=>{_n?.resize(Sl),Ce==="lab"&&lo(rr,!0)});var qf=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(qf=vn,vn&&hi(!1),Ce==="lab"&&(no=Te?.time??no,Te?.stop())):(Ce==="film"&&qf&&hi(!0),Ce==="lab"&&Te?.start(no,!1,!0),io=0)});function ld(i){let t=i*.001,e=io?Math.max(0,t-io):0;io=t;let n=Math.min(e,.09);if(lh+=n,e>0&&e<.2&&!ci&&(ts=e>.032?ts+1:Math.max(0,ts-1),yl=e<.021?yl+1:0,t-Wf>4&&(ts>=16||yl>=320))){let r=Ge(Sl+(ts>=16?-.1:.05),.6,1);r!==Sl&&(_n.resize(r),Sl=r,Wf=t),ts=yl=0}if(ch+=($f-ch)*(1-Math.exp(-n*3.3)),hh+=(Kf-hh)*(1-Math.exp(-n*3.3)),Ce==="cover")_n.view(-1,lh,{x:ch,y:hh});else if(Ce==="film"){if(vn){let r=Te?.time,s=be+(Te&&!Te.running?0:e),o=r==null?0:r-s;be=Ge(Math.abs(o)>.12?r:s+o*.08,0,144)}_n.film(be,{x:0,y:0}),x1(),be>=144&&vn&&Rl()}else{let r=1-Math.exp(-n*10.3);for(let s of["yaw","pitch","zoom"])ro[s]=cr(ro[s],ai[s],r);_n.view(rr,lh,{orbit:ro,move:fh.move,reach:fh.reach})}requestAnimationFrame(ld)}async function _1(){try{let i=Th([Hf.music,Hf.narration]).catch(t=>(console.warn("Sound unavailable",t),null));if(await document.fonts.ready,_n=await Gf(is),_n.warm(),_n.view(-1,0),Te=await i,!Te){if(es)throw Error("Audio unavailable");si=!1,li=!1;for(let t of[...mh,...xh])t.hidden=!0}if(ao(),es){Te.unlock();for(let t of sr("[data-return]"))t.innerHTML=Ni("back")+"Back";Te.running||await new Promise(t=>setTimeout(t,140)),Te.running||(Wt("mast").querySelector("a").outerHTML='<button class="back" id="leave">'+Ni("back")+"Back</button>",Wt("leave").onclick=()=>Ml("close"))}requestAnimationFrame(()=>{so.remove("loading"),requestAnimationFrame(ld),Ml("ready"),es&&Te.running&&Cl(0)})}catch(i){Ml("error"),console.error(i),Wt("loading").innerHTML='<span>This experience needs WebGL 2.<br>Try a browser with graphics acceleration enabled.</span><a href="'+Nl+'">Read Computational Abundance</a>'}}_1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
