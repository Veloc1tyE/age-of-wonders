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
"use strict";(()=>{var Ve=[0,15,32,49,65,81,103,123,144],yr=["The pallet","Waiting for power","The slot","The second owner","Dark fibre","Stockfish","The laboratory","Ordinary light"],We=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Xe=i=>(i=We(i),i*i*(3-2*i)),Mr=(i,t,e)=>i+e*(t-i),xs=[[1.65,6.9,"This computer is already two years old."],[7.6,11.9,"Nobody has ever switched it on."],[15.9,20.7,"It\u2019s been waiting for a transformer."],[21.7,26.2,"You can build a datacentre in two years."],[26.8,31.4,"The grid connection can take seven."],[33,38.6,"By the time the power arrives, there\u2019s a newer chip."],[39.8,47.4,"It can do more work on the same electricity. So it gets the slot."],[50,55.6,"What happens to the chip on the pallet?"],[56.6,63.8,"It can still do trillions of multiplications a second. And now it\u2019s cheap."],[65.82,73.72,"At the turn of the century, telecom companies laid more fibre than anyone could use."],[74,80.3,"Some went bankrupt. Their cables became the backbone of the internet."],[82.3,88.1,"Consider what an ordinary computer can do at chess."],[89.1,95.2,"A small neural network judges the position."],[96,101.9,"The engine plays out the moves to see what follows."],[104,110.3,"Our chip has found a home in a university laboratory."],[111,116.4,"Yesterday, this crystal was a sketch in a notebook."],[117,122.2,"Tonight, they\u2019ll test a thousand variations."],[124.2,131.4,"The people who bought this machine could never have afforded to build it."],[132.6,136.9,"The first financiers inherit the loss."],[137.55,142.6,"Civilisation inherits ambient intelligence."]];function Lh(i,t){if(!(i>0)||![4,8,16].includes(t))throw Error("Invalid model");return i*t/8}function ql(i){if(!(i>0))throw Error("Invalid price");return 3350/i/(8e3/4e4)}var Zl="https://www.ageofwonders.org/essays/computational-abundance/",Dh=["Pallet","Grid","Hall","Chip","Fibre","Chess","Lab","City"],Rd=i=>"$"+i.toLocaleString("en-US"),Yl=[{title:"Crate 04 / 017",intro:"An accelerator can spend years waiting for power. Change the wait and see how much hardware can change before the crate is opened.",ref:"G",slider:["Time in storage",0,6,1,2],unit:i=>i+(i===1?" year":" years"),data:i=>[["New generations",Math.floor(i/2)],["Time between releases","2 years"]],note:()=>"The release interval is illustrative. The computer in this story is fictional."},{title:"The connection",intro:"A completed building can sit empty while the grid catches up. Start both jobs on the same day.",ref:"C",slider:["Grid lead time",1,7,1,7],unit:i=>i+(i===1?" year":" years"),data:i=>[["Building ready","Year 2"],["First power to racks","Year "+Math.max(i,2)],["Building waits",Math.max(0,i-2)*12+" months"]],note:()=>"The essay cites waits of up to seven years for some European connections."},{title:"A powered slot",intro:"Connection is only the first hurdle. How many of the installed chips have work to do?",ref:"D",slider:["Utilisation",0,100,1,35],unit:i=>i+"%",data:i=>[["Connected accelerators","1,000"],["Active on average",10*i],["Idle on average",1e3-10*i]],note:()=>"An example fleet. This fraction measures active time, independent of the fraction of ordered capacity already connected."},{title:"The second owner",intro:"When memory bandwidth limits the job, what does each dollar buy? Compare a used H100 with a new B200 at the essay\u2019s reference prices.",ref:"H",slider:["Used H100 price",5e3,35e3,250,15e3],unit:Rd,data:i=>[["H100 \xB7 GB/s per $",(3350/i).toFixed(3)],["B200 \xB7 GB/s per $","0.200"],["Break-even price","$16,750"]],note:i=>(i===16750?"Equal bandwidth per dollar.":(i<16750?"H100":"B200")+" gives "+(100*(Math.max(ql(i),1/ql(i))-1)).toFixed(1)+"% more bandwidth per dollar.")+" Excludes energy, memory capacity and software compatibility."},{title:"Dark fibre",intro:"Once laid, a cable could wait years for customers. Follow the light as connections reach the people who can use them.",ref:"K",slider:["Connections lit",0,100,1,68],unit:i=>i+"%",data:()=>[],note:()=>"A visual analogy. Signal speeds and strand counts are illustrative."},{title:"White to move",intro:"The white king covers g7 and h7. Which rook move leaves the black king no escape?",ref:"S",choices:["Start","Rd7","Rd8"],data:()=>[],note:(i,t)=>["Try each move and look at the eighth rank.","The black king can escape to g8.","Checkmate. The white king guards both escape squares on the seventh rank."][t]},{title:"Room for a model",intro:"Could one 80 GB accelerator hold the model weights? Try storing each weight with fewer bits.",ref:"H",slider:["Model size",1,120,1,70],unit:i=>i+" billion weights",choices:["16 bit","8 bit","4 bit"],initial:1,data:(i,t)=>{let e=Lh(i,[16,8,4][t]);return[["Weights",e+" GB"],[e>80?"Over capacity":"Space left",Math.abs(e-80)+" GB"]]},note:()=>"Weights alone. Running the model needs extra memory for activations, context and working space."},{title:"Ordinary light",intro:"Move the light from the backbone out to the edges of the city. The last windows are homes.",ref:"K",slider:["Reach",0,100,1,90],unit:i=>i+"%",data:()=>[],note:()=>"Adapted from Movement IV of Infinite Canvas. The lights tell the story of access."}];function Uh(){let i=r=>document.getElementById(r),t=Yl.map(r=>({n:r.slider?.[4]??0,i:r.initial??0})),e=0;function n(){let r=Yl[e],{n:s,i:o}=t[e];e===5&&(i("feature").textContent=["White to move","Black to move","Checkmate"][o],i("copy").textContent=[r.intro,"The rook attacks along the seventh rank, which the white king already covers.","On the eighth rank the rook attacks the king and covers g8."][o]),i("speed").textContent=r.unit?.(s)??"",i("risk").textContent=r.note(s,o),i("readings").replaceChildren(...r.data(s,o).map(([a,l])=>{let c=document.createElement("div"),h=document.createElement("b");return c.textContent=a,h.textContent=l,c.append(h),c})),i("readings").hidden=!i("readings").children.length,Array.from(i("capacity").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(o===l)))}return i("current").oninput=r=>{t[e].n=+r.target.value,n()},{show(r){e=r;let s=Yl[r];if(i("feature").textContent=s.title,i("copy").textContent=s.intro,i("source").href=Zl+(s.ref==="S"?"#ref-stockfish":"#appendix-"+s.ref.toLowerCase()),i("source").firstChild.textContent=s.ref==="S"?"Stockfish reference":"Appendix "+s.ref,i("capacity").replaceChildren(...(s.choices||[]).map((o,a)=>{let l=document.createElement("button");return l.textContent=o,l.onclick=()=>{t[e].i=a,n()},l})),i("capacity").hidden=!s.choices,i("current").hidden=i("currentLabel").hidden=!s.slider,s.slider){let[o,a,l,c]=s.slider;i("currentLabel").firstChild.textContent=o,Object.assign(i("current"),{min:a,max:l,step:c,value:t[r].n})}n(),i("details").scrollTop=0},get move(){return[0,2,1][t[5].i]},get reach(){return t[e].n/100}}}var Jl=24,Fh=Array.from({length:25},(i,t)=>t*Math.PI/48),Id=Fh.map(i=>[120+6*i/Math.PI,Math.cos(i)]),Bh=Fh.map(i=>[120+6*i/Math.PI,Math.sin(i)]);Bh.push([140,1],[144,0]);var To=[[0,1.04]],Pd=[5.24,10.67,18.87,25.95,29.61,36.97,46.08,52.87,62,73.15,80.04,86.48,92.58,100.16,109.26,115.19,121.11,128.99,136.26,142.05];for(let[i,[t]]of xs.entries()){let e=t<24?.66:t>131?.72:.415,n=Pd[i];To.push([t,e],[n,e]);let r=(xs[i+1]?.[0]??144)-n;r>1.7&&To.push([n+r*.48,Math.min(.98,e+r*.12)])}To.push([144,.83]);function Ld(i,t){let e=i.findIndex(a=>a[0]>t);if(e<0)return i.at(-1)[1];if(!e)return i[0][1];let[n,r]=i[e-1],[s,o]=i[e];return Mr(r,o,(t-n)/(s-n))}function Nh(i,t,e,n,r=0){let s=i.value;i.cancelScheduledValues(e),r&&i.setValueAtTime(s,e),i.linearRampToValueAtTime(Ld(t,n+r),e+r);for(let[o,a]of t)o>n+r&&i.linearRampToValueAtTime(a,e+o-n)}function Dd(i,[t,e],n,r=0,s=!0,o=!1){let a=i.currentTime,l=a-r,c=[],h=m=>{let u=i.createGain();return u.connect(m),u},d=h(n),p=h(d),f=h(d);function x(m,u,S,E,b=0,M=null){if(r>=E)return;let T=i.createBufferSource();if(T.buffer=m,M){let R=h(u);Nh(R.gain,M,a,r),T.connect(R)}else T.connect(u);let w=Math.max(r,S);o?(T.loop=!0,T.loopEnd=171,T.start(a,r%171)):T.start(l+w,b+w,E-w),c.push(T)}function g(m,u=!1){if(o)return;let S=i.currentTime;u?p.gain.value=+m:p.gain.setTargetAtTime(+m,S,.025),Nh(f.gain,m?To:[[0,1.07]],S,S-l,u?0:.27)}return o?(f.gain.value=.68,x(t,f,0,1/0)):(x(t,f,0,123,0,Id),x(t,f,120,144,Jl,Bh),x(e,p,0,144),g(s,!0)),d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(1,a+(o?.28:.022)),{narrate:g,position:()=>i.currentTime-l,stop(m=.024){let u=i.currentTime;d.gain.cancelScheduledValues(u),d.gain.setValueAtTime(d.gain.value,u),d.gain.linearRampToValueAtTime(0,u+m);for(let S of c)S.stop(u+m+.01);setTimeout(()=>d.disconnect(),(m+.06)*1e3)}}}async function Oh(i){let t=new AudioContext({latencyHint:"interactive"}),e=await Promise.all(i.map(async o=>{let a=await fetch(o);if(!a.ok)throw Error("Soundtrack unavailable");return t.decodeAudioData(await a.arrayBuffer())})),n=t.createGain();n.connect(t.destination);let r;function s(){t.state!=="running"&&t.resume().catch(()=>{})}return{unlock:s,get running(){return t.state==="running"},get time(){return r?.position()},mute(o){n.gain.setTargetAtTime(o?0:1,t.currentTime,.012)},narrate(o){r?.narrate(o)},start(o,a,l=!1){s(),r?.stop(l?.12:.025),r=Dd(t,e,n,o,a,l)},stop(o){r?.stop(o),r=null}}}var xu=0,Lc=1,_u=2;var Dc=1,La=2,Jn=3,li=0,He=1,Je=2,mi=0,tr=1,cn=2,Uc=3,Nc=4,vu=5,Ui=100,yu=101,Mu=102,bu=103,Su=104,Tu=200,wu=201,Eu=202,Au=203,Qo=204,ta=205,Cu=206,Ru=207,Iu=208,Pu=209,Lu=210,Du=211,Uu=212,Nu=213,Fu=214,Da=0,Ua=1,Na=2,er=3,Fa=4,Ba=5,Oa=6,za=7,Fc=0,Bu=1,Ou=2,gi=0,zu=1,ku=2,Vu=3,ka=4,Gu=5,Hu=6,Wu=7;var Bc=300,lr=301,cr=302,zi=303,Va=304,to=306,an=1e3,Di=1001,ea=1002,Ze=1003,Xu=1004;var eo=1005;var Re=1006,Ga=1007;var wn=1008,Oc=1008,Bn=1009,zc=1010,kc=1011,jr=1012,Ha=1013,$n=1014,On=1015,sn=1016,Wa=1017,Xa=1018,Qr=1020,Vc=35902,Gc=35899,Hc=1021,Wc=1022,$e=1023,kr=1026,ts=1027,es=1028,qa=1029,Xc=1030,Ya=1031;var Za=1033,no=33776,io=33777,ro=33778,so=33779,Ja=35840,$a=35841,Ka=35842,ja=35843,Qa=36196,tl=37492,el=37496,nl=37808,il=37809,rl=37810,sl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,xl=36494,_l=36495,vl=36283,yl=36284,Ml=36285,bl=36286;var Ds=2300,na=2301,jo=2302,Tc=2400,wc=2401,Ec=2402;var qu=3200,Yu=3201;var qc=0,Zu=1,zn="",Pe="srgb",nr="srgb-linear",Us="linear",pe="srgb";var Qi=7680;var Ac=519,Ju=512,$u=513,Ku=514,Yc=515,ju=516,Qu=517,tf=518,ef=519,ia=35044;var Zc="300 es",Un=2e3,Ns=2001;var ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,Rs=Math.PI/180,Vr=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Jc(i,t){return(i%t+t)%t}function Ud(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Nd(i,t,e){return i!==t?(e-i)/(t-i):0}function Is(i,t,e){return(1-e)*i+e*t}function Fd(i,t,e,n){return Is(i,t,1-Math.exp(-e*n))}function Bd(i,t=1){return t-Math.abs(Jc(i,t*2)-t)}function Od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vd(i,t){return i+Math.random()*(t-i)}function Gd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(zh=i);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wd(i){return i*Rs}function Xd(i){return i*Vr}function qd(i){return(i&i-1)===0&&i!==0}function Yd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jd(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),p=o((t-n)/2),f=s((n-t)/2),x=o((n-t)/2);switch(r){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $c={DEG2RAD:Rs,RAD2DEG:Vr,generateUUID:oi,clamp:Xt,euclideanModulo:Jc,mapLinear:Ud,inverseLerp:Nd,lerp:Is,damp:Fd,pingpong:Bd,smoothstep:Od,smootherstep:zd,randInt:kd,randFloat:Vd,randFloatSpread:Gd,seededRandom:Hd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:Jd,normalize:de,denormalize:Dn},St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],p=s[o+0],f=s[o+1],x=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(d!==g||l!==p||c!==f||h!==x){let m=1-a,u=l*p+c*f+h*x+d*g,S=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){let M=Math.sqrt(E),T=Math.atan2(M,u*S);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}let b=a*S;if(l=l*m+p*b,c=c*m+f*b,h=h*m+x*b,d=d*m+g*b,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[o],p=s[o+1],f=s[o+2],x=s[o+3];return t[e]=a*x+h*d+l*f-c*p,t[e+1]=l*x+h*p+c*d-a*f,t[e+2]=c*x+h*f+a*p-l*d,t[e+3]=h*x-a*d-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),d=a(s/2),p=l(n/2),f=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=p*h*d+c*f*x,this._y=c*f*d-p*h*x,this._z=c*h*x+p*f*d,this._w=c*h*d-p*f*x;break;case"YXZ":this._x=p*h*d+c*f*x,this._y=c*f*d-p*h*x,this._z=c*h*x-p*f*d,this._w=c*h*d+p*f*x;break;case"ZXY":this._x=p*h*d-c*f*x,this._y=c*f*d+p*h*x,this._z=c*h*x+p*f*d,this._w=c*h*d-p*f*x;break;case"ZYX":this._x=p*h*d-c*f*x,this._y=c*f*d+p*h*x,this._z=c*h*x-p*f*d,this._w=c*h*d+p*f*x;break;case"YZX":this._x=p*h*d+c*f*x,this._y=c*f*d+p*h*x,this._z=c*h*x-p*f*d,this._w=c*h*d-p*f*x;break;case"XZY":this._x=p*h*d-c*f*x,this._y=c*f*d-p*h*x,this._z=c*h*x+p*f*d,this._w=c*h*d+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new B,kh=new hi,Yt=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],f=n[5],x=n[8],g=r[0],m=r[3],u=r[6],S=r[1],E=r[4],b=r[7],M=r[2],T=r[5],w=r[8];return s[0]=o*g+a*S+l*M,s[3]=o*m+a*E+l*T,s[6]=o*u+a*b+l*w,s[1]=c*g+h*S+d*M,s[4]=c*m+h*E+d*T,s[7]=c*u+h*b+d*w,s[2]=p*g+f*S+x*M,s[5]=p*m+f*E+x*T,s[8]=p*u+f*b+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*s,f=c*s-o*l,x=e*d+n*p+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=d*g,t[1]=(r*c-h*n)*g,t[2]=(a*n-r*o)*g,t[3]=p*g,t[4]=(h*e-r*l)*g,t[5]=(r*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Yt;function Kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=Fs("canvas");return i.style.display="block",i}var Vh={};function Gr(i){i in Vh||(Vh[i]=!0,console.warn(i))}function rf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Gh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pe&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(r.r=zr(r.r),r.g=zr(r.g),r.b=zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?Us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var se=$d();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Fs("canvas")),br.width=t.width,br.height=t.height;let r=br.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(jl(r[o].image)):s.push(jl(r[o]))}else s=jl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jd=0,Ql=new B,nn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,r=Di,s=Re,o=wn,a=$e,l=Bn,c=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=oi(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Bc;nn.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],x=l[9],g=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(f+1)/2,M=(u+1)/2,T=(h+p)/4,w=(d+g)/4,R=(x+m)/4;return E>b&&E>M?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=T/n,s=w/n):b>M?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=T/r,s=R/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=w/s,r=R/s),this.set(n,r,s,e),this}let S=Math.sqrt((m-x)*(m-x)+(d-g)*(d-g)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(d-g)/S,this.z=(p-h)/S,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new nn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bs=class extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Eo.subVectors(this.max,_s),Sr.subVectors(t.a,_s),Tr.subVectors(t.b,_s),wr.subVectors(t.c,_s),Ai.subVectors(Tr,Sr),Ci.subVectors(wr,Tr),Ji.subVectors(Sr,wr);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Ji.y,Ji.x,0];return!tc(e,Sr,Tr,wr,Eo)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,Sr,Tr,wr,Eo))?!1:(Ao.crossVectors(Ai,Ci),e=[Ao.x,Ao.y,Ao.z],tc(e,Sr,Tr,wr,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new B,new B,new B,new B,new B,new B,new B,new B],In=new B,wo=new Wn,Sr=new B,Tr=new B,wr=new B,Ai=new B,Ci=new B,Ji=new B,_s=new B,Eo=new B,Ao=new B,$i=new B;function tc(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){$i.fromArray(i,s);let a=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qd=new Wn,vs=new B,ec=new B,Xn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(ec)),this.expandByPoint(vs.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ti=new B,nc=new B,Co=new B,Ri=new B,ic=new B,Ro=new B,rc=new B,Wr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){nc.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(nc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Ri.dot(this.direction),l=-Ri.dot(Co),c=Ri.lengthSq(),h=Math.abs(1-o*o),d,p,f,x;if(h>0)if(d=o*l-a,p=o*a-l,x=s*h,d>=0)if(p>=-x)if(p<=x){let g=1/h;d*=g,p*=g,f=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p<=-x?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+p*(p+2*l)+c):p<=x?(d=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+p*(p+2*l)+c);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(nc).addScaledVector(Co,p),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),r=ti.dot(ti)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,r,s){ic.subVectors(e,t),Ro.subVectors(n,t),rc.crossVectors(ic,Ro);let o=this.direction.dot(rc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(Ro.crossVectors(Ri,Ro));if(l<0)return null;let c=a*this.direction.dot(ic.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(rc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,r,s,o,a,l,c,h,d,p,f,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,d,p,f,x,g,m)}set(t,e,n,r,s,o,a,l,c,h,d,p,f,x,g,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=x,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Er.setFromMatrixColumn(t,0).length(),s=1/Er.setFromMatrixColumn(t,1).length(),o=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let p=o*h,f=o*d,x=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*d,x=c*h,g=c*d;e[0]=p+g*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*d,x=c*h,g=c*d;e[0]=p-g*a,e[4]=-o*d,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*d,x=a*h,g=a*d;e[0]=l*h,e[4]=x*c-f,e[8]=p*c+g,e[1]=l*d,e[5]=g*c+p,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-p*d,e[8]=x*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+x,e[10]=p-g*d}else if(t.order==="XZY"){let p=o*l,f=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+g,e[5]=o*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=a*h,e[10]=g*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let r=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ii.crossVectors(n,fn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ii.crossVectors(n,fn)),Ii.normalize(),Io.crossVectors(fn,Ii),r[0]=Ii.x,r[4]=Io.x,r[8]=fn.x,r[1]=Ii.y,r[5]=Io.y,r[9]=fn.y,r[2]=Ii.z,r[6]=Io.z,r[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],f=n[13],x=n[2],g=n[6],m=n[10],u=n[14],S=n[3],E=n[7],b=n[11],M=n[15],T=r[0],w=r[4],R=r[8],v=r[12],y=r[1],I=r[5],N=r[9],V=r[13],X=r[2],W=r[6],H=r[10],at=r[14],$=r[3],pt=r[7],_t=r[11],Ut=r[15];return s[0]=o*T+a*y+l*X+c*$,s[4]=o*w+a*I+l*W+c*pt,s[8]=o*R+a*N+l*H+c*_t,s[12]=o*v+a*V+l*at+c*Ut,s[1]=h*T+d*y+p*X+f*$,s[5]=h*w+d*I+p*W+f*pt,s[9]=h*R+d*N+p*H+f*_t,s[13]=h*v+d*V+p*at+f*Ut,s[2]=x*T+g*y+m*X+u*$,s[6]=x*w+g*I+m*W+u*pt,s[10]=x*R+g*N+m*H+u*_t,s[14]=x*v+g*V+m*at+u*Ut,s[3]=S*T+E*y+b*X+M*$,s[7]=S*w+E*I+b*W+M*pt,s[11]=S*R+E*N+b*H+M*_t,s[15]=S*v+E*V+b*at+M*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],f=t[14],x=t[3],g=t[7],m=t[11],u=t[15];return x*(+s*l*d-r*c*d-s*a*p+n*c*p+r*a*f-n*l*f)+g*(+e*l*f-e*c*p+s*o*p-r*o*f+r*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+u*(-r*a*h-e*l*d+e*a*p+r*o*d-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],f=t[11],x=t[12],g=t[13],m=t[14],u=t[15],S=d*m*c-g*p*c+g*l*f-a*m*f-d*l*u+a*p*u,E=x*p*c-h*m*c-x*l*f+o*m*f+h*l*u-o*p*u,b=h*g*c-x*d*c+x*a*f-o*g*f-h*a*u+o*d*u,M=x*d*l-h*g*l-x*a*p+o*g*p+h*a*m-o*d*m,T=e*S+n*E+r*b+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=S*w,t[1]=(g*p*s-d*m*s-g*r*f+n*m*f+d*r*u-n*p*u)*w,t[2]=(a*m*s-g*l*s+g*r*c-n*m*c-a*r*u+n*l*u)*w,t[3]=(d*l*s-a*p*s-d*r*c+n*p*c+a*r*f-n*l*f)*w,t[4]=E*w,t[5]=(h*m*s-x*p*s+x*r*f-e*m*f-h*r*u+e*p*u)*w,t[6]=(x*l*s-o*m*s-x*r*c+e*m*c+o*r*u-e*l*u)*w,t[7]=(o*p*s-h*l*s+h*r*c-e*p*c-o*r*f+e*l*f)*w,t[8]=b*w,t[9]=(x*d*s-h*g*s-x*n*f+e*g*f+h*n*u-e*d*u)*w,t[10]=(o*g*s-x*a*s+x*n*c-e*g*c-o*n*u+e*a*u)*w,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*f-e*a*f)*w,t[12]=M*w,t[13]=(h*g*r-x*d*r+x*n*p-e*g*p-h*n*m+e*d*m)*w,t[14]=(x*a*r-o*g*r-x*n*l+e*g*l+o*n*m-e*a*m)*w,t[15]=(o*d*r-h*a*r+h*n*l-e*d*l-o*n*p+e*a*p)*w,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,p=s*c,f=s*h,x=s*d,g=o*h,m=o*d,u=a*d,S=l*c,E=l*h,b=l*d,M=n.x,T=n.y,w=n.z;return r[0]=(1-(g+u))*M,r[1]=(f+b)*M,r[2]=(x-E)*M,r[3]=0,r[4]=(f-b)*T,r[5]=(1-(p+u))*T,r[6]=(m+S)*T,r[7]=0,r[8]=(x+E)*w,r[9]=(m-S)*w,r[10]=(1-(p+g))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Er.set(r[0],r[1],r[2]).length(),o=Er.set(r[4],r[5],r[6]).length(),a=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Pn.copy(this);let c=1/s,h=1/o,d=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Un,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-r),p=(e+t)/(e-t),f=(n+r)/(n-r),x,g;if(l)x=s/(o-s),g=o*s/(o-s);else if(a===Un)x=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ns)x=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Un,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-r),p=-(e+t)/(e-t),f=-(n+r)/(n-r),x,g;if(l)x=1/(o-s),g=o/(o-s);else if(a===Un)x=-2/(o-s),g=-(o+s)/(o-s);else if(a===Ns)x=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Er=new B,Pn=new oe,tp=new B(0,0,0),ep=new B(1,1,1),Ii=new B,Io=new B,fn=new B,Wh=new oe,Xh=new hi,Nn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,qh=new B,Ar=new hi,ei=new oe,Po=new B,ys=new B,ip=new B,rp=new hi,Yh=new B(1,0,0),Zh=new B(0,1,0),Jh=new B(0,0,1),$h={type:"added"},sp={type:"removed"},Cr={type:"childadded",child:null},sc={type:"childremoved",child:null},ge=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Nn,n=new hi,r=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new oe},normalMatrix:{value:new Yt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ys,Po,this.up):ei.lookAt(Po,ys,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Ar.setFromRotationMatrix(ei),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sp),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};ge.DEFAULT_UP=new B(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new B,ni=new B,oc=new B,ii=new B,Rr=new B,Ir=new B,Kh=new B,ac=new B,lc=new B,cc=new B,hc=new ce,uc=new ce,fc=new ce,ri=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ln.subVectors(t,e),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ln.subVectors(r,e),ni.subVectors(n,e),oc.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ni),l=Ln.dot(oc),c=ni.dot(ni),h=ni.dot(oc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let p=1/d,f=(c*l-a*h)*p,x=(o*h-a*l)*p;return s.set(1-f-x,x,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(hc,s.x),o.addScaledVector(uc,s.y),o.addScaledVector(fc,s.z),o}static isFrontFacing(t,e,n,r){return Ln.subVectors(n,e),ni.subVectors(t,e),Ln.cross(ni).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Rr.subVectors(r,n),Ir.subVectors(s,n),ac.subVectors(t,n);let l=Rr.dot(ac),c=Ir.dot(ac);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,r);let h=Rr.dot(lc),d=Ir.dot(lc);if(h>=0&&d<=h)return e.copy(r);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Rr,o);cc.subVectors(t,s);let f=Rr.dot(cc),x=Ir.dot(cc);if(x>=0&&f<=x)return e.copy(s);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Ir,a);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return Kh.subVectors(s,r),a=(d-h)/(d-h+(f-x)),e.copy(r).addScaledVector(Kh,a);let u=1/(m+g+p);return o=g*u,a=p*u,e.copy(n).addScaledVector(Rr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=se.workingColorSpace){if(t=Jc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=dc(o,s,t+1/3),this.g=dc(o,s,t),this.b=dc(o,s,t-1/3)}return se.colorSpaceToWorking(this,r),this}setStyle(t,e=Pe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return se.workingToColorSpace(Ye.copy(this),t),Math.round(Xt(Ye.r*255,0,255))*65536+Math.round(Xt(Ye.g*255,0,255))*256+Math.round(Xt(Ye.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,r=Ye.g,s=Ye.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Pe){se.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,r=Ye.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Lo);let n=Is(Pi.h,Lo.h,e),r=Is(Pi.s,Lo.s,e),s=Is(Pi.l,Lo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Rt;Rt.NAMES=sf;var op=0,pn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=tr,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ta,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Te=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},si=ap();function ap(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function lp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Xt(i,-65504,65504),si.floatView[0]=i;let t=si.uint32View[0],e=t>>23&511;return si.baseTable[e]+((t&8388607)>>si.shiftTable[e])}function cp(i){let t=i>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[t]+(i&1023)]+si.exponentTable[t],si.floatView[0]}var ir=class{static toHalfFloat(t){return lp(t)}static fromHalfFloat(t){return cp(t)}},Ce=new B,Do=new St,hp=0,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ia&&(t.usage=this.usage),t}};var zs=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ks=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=0,bn=new oe,pc=new ge,Pr=new B,dn=new Wn,Ms=new Wn,Oe=new B,fe=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?ks:zs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(dn.min,Ms.min),dn.expandByPoint(Oe),Oe.addVectors(dn.max,Ms.max),dn.expandByPoint(Oe)):(dn.expandByPoint(Ms.min),dn.expandByPoint(Ms.max))}dn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Oe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Oe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(t,c),Oe.add(Pr)),r=Math.max(r,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new B,l[R]=new B;let c=new B,h=new B,d=new B,p=new St,f=new St,x=new St,g=new B,m=new B;function u(R,v,y){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,y),p.fromBufferAttribute(s,R),f.fromBufferAttribute(s,v),x.fromBufferAttribute(s,y),h.sub(c),d.sub(c),f.sub(p),x.sub(p);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(g),a[v].add(g),a[y].add(g),l[R].add(m),l[v].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,v=S.length;R<v;++R){let y=S[R],I=y.start,N=y.count;for(let V=I,X=I+N;V<X;V+=3)u(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let E=new B,b=new B,M=new B,T=new B;function w(R){M.fromBufferAttribute(r,R),T.copy(M);let v=a[R];E.copy(v),E.sub(M.multiplyScalar(M.dot(v))).normalize(),b.crossVectors(T,v);let I=b.dot(l[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,I)}for(let R=0,v=S.length;R<v;++R){let y=S[R],I=y.start,N=y.count;for(let V=I,X=I+N;V<X;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let p=0,f=t.count;p<f;p+=3){let x=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let u=0;u<h;u++)p[x++]=c[f++]}return new Le(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new oe,Ki=new Wr,Uo=new Xn,Qh=new B,No=new B,Fo=new B,Bo=new B,mc=new B,Oo=new B,tu=new B,zo=new B,he=class extends ge{constructor(t=new fe,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Oo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(mc.fromBufferAttribute(d,t),o?Oo.addScaledVector(mc,h):Oo.addScaledVector(mc.sub(e),h))}e.add(Oo)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Ki.copy(t.ray).recast(t.near),!(Uo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Uo,Qh)===null||Ki.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(jh.copy(s).invert(),Ki.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let m=p[x],u=o[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,M=E;b<M;b+=3){let T=a.getX(b),w=a.getX(b+1),R=a.getX(b+2);r=ko(this,u,t,n,c,h,d,T,w,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,u=g;m<u;m+=3){let S=a.getX(m),E=a.getX(m+1),b=a.getX(m+2);r=ko(this,o,t,n,c,h,d,S,E,b),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let m=p[x],u=o[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,M=E;b<M;b+=3){let T=b,w=b+1,R=b+2;r=ko(this,u,t,n,c,h,d,T,w,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,u=g;m<u;m+=3){let S=m,E=m+1,b=m+2;r=ko(this,o,t,n,c,h,d,S,E,b),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function fp(i,t,e,n,r,s,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===li,a),l===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:i}}function ko(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,No),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Bo);let h=fp(i,t,e,n,No,Fo,Bo,tu);if(h){let d=new B;ri.getBarycoord(tu,No,Fo,Bo,d),r&&(h.uv=ri.getInterpolatedAttribute(r,a,l,c,d,new St)),s&&(h.uv1=ri.getInterpolatedAttribute(s,a,l,c,d,new St)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new B,materialIndex:0};ri.getNormal(No,Fo,Bo,p.normal),h.face=p,h.barycoord=d}return h}var xe=class i extends fe{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,f=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function x(g,m,u,S,E,b,M,T,w,R,v){let y=b/w,I=M/R,N=b/2,V=M/2,X=T/2,W=w+1,H=R+1,at=0,$=0,pt=new B;for(let _t=0;_t<H;_t++){let Ut=_t*I-V;for(let Tt=0;Tt<W;Tt++){let ie=Tt*y-N;pt[g]=ie*S,pt[m]=Ut*E,pt[u]=X,c.push(pt.x,pt.y,pt.z),pt[g]=0,pt[m]=0,pt[u]=T>0?1:-1,h.push(pt.x,pt.y,pt.z),d.push(Tt/w),d.push(1-_t/R),at+=1}}for(let _t=0;_t<R;_t++)for(let Ut=0;Ut<w;Ut++){let Tt=p+Ut+W*_t,ie=p+Ut+W*(_t+1),Dt=p+(Ut+1)+W*(_t+1),ee=p+(Ut+1)+W*_t;l.push(Tt,ie,ee),l.push(ie,Dt,ee),$+=6}a.addGroup(f,$,v),f+=$,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let r in n)t[r]=n[r]}return t}function dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var of={clone:hr,merge:Ke},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vs=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new B,eu=new St,nu=new St,ue=class extends Vs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lr=-90,Dr=1,aa=class extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ue(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let s=new ue(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let o=new ue(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new ue(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let l=new ue(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let c=new ue(Lr,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Gs=class extends nn{constructor(t=[],e=lr,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Gs(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xe(5,5,5),s=new ye({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:mi});s.uniforms.tEquirect.value=e;let o=new he(r,s),a=e.minFilter;return e.minFilter===wn&&(e.minFilter=Re),new aa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},en=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),u=this._getHandJoint(c,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&p>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qn=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var De=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new B,qr=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yr=class extends pn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ur,bs=new B,Nr=new B,Fr=new B,Br=new St,Ss=new St,af=new oe,Vo=new B,Ts=new B,Go=new B,iu=new St,gc=new St,ru=new St,Ws=class extends ge{constructor(t=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hs(e,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new qr(n,3,0,!1)),Ur.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Ur,this.material=t,this.center=new St(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Fr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ho(Vo.set(-.5,-.5,0),Fr,o,Nr,r,s),Ho(Ts.set(.5,-.5,0),Fr,o,Nr,r,s),Ho(Go.set(.5,.5,0),Fr,o,Nr,r,s),iu.set(0,0),gc.set(1,0),ru.set(1,1);let a=t.ray.intersectTriangle(Vo,Ts,Go,!1,bs);if(a===null&&(Ho(Ts.set(-.5,.5,0),Fr,o,Nr,r,s),gc.set(0,1),a=t.ray.intersectTriangle(Vo,Go,Ts,!1,bs),a===null))return;let l=t.ray.origin.distanceTo(bs);l<t.near||l>t.far||e.push({distance:l,point:bs.clone(),uv:ri.getInterpolation(bs,Vo,Ts,Go,iu,gc,ru,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ho(i,t,e,n,r,s){Br.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Ss.x=s*Br.x-r*Br.y,Ss.y=r*Br.x+s*Br.y):Ss.copy(Br),i.copy(t),i.x+=Ss.x,i.y+=Ss.y,i.applyMatrix4(af)}var rn=class extends nn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Ze,h=Ze,d,p){super(null,o,a,l,c,h,r,s,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends Le{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new oe,su=new oe,Wo=[],ou=new Wn,xp=new oe,ws=new he,Es=new Xn,ln=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),ou.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Es.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Or),su.multiplyMatrices(n,Or),ws.matrixWorld=su,ws.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=s,l.object=this,e.push(l)}Wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rn(new Float32Array(r*this.count),r,this.count,es,On));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xc=new B,_p=new B,vp=new Yt,Hn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=xc.subVectors(n,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vp.getNormalMatrix(t),r=this.coplanarPoint(xc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new Xn,yp=new St(.5,.5),Xo=new B,Zr=class{constructor(t=new Hn,e=new Hn,n=new Hn,r=new Hn,s=new Hn,o=new Hn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],p=s[6],f=s[7],x=s[8],g=s[9],m=s[10],u=s[11],S=s[12],E=s[13],b=s[14],M=s[15];if(r[0].setComponents(c-o,f-h,u-x,M-S).normalize(),r[1].setComponents(c+o,f+h,u+x,M+S).normalize(),r[2].setComponents(c+a,f+d,u+g,M+E).normalize(),r[3].setComponents(c-a,f-d,u-g,M-E).normalize(),n)r[4].setComponents(l,p,m,b).normalize(),r[5].setComponents(c-l,f-p,u-m,M-b).normalize();else if(r[4].setComponents(c-l,f-p,u-m,M-b).normalize(),e===Un)r[5].setComponents(c+l,f+p,u+m,M+b).normalize();else if(e===Ns)r[5].setComponents(l,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=yp.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Xo.x=r.normal.x>0?t.max.x:t.min.x,Xo.y=r.normal.y>0?t.max.y:t.min.y,Xo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ca=class extends pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ha=new B,ua=new B,au=new oe,As=new Wr,qo=new Xn,_c=new B,lu=new B,fa=class extends ge{constructor(t=new fe,e=new ca){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ha.fromBufferAttribute(e,r-1),ua.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),qo.radius+=s,t.ray.intersectsSphere(qo)===!1)return;au.copy(r).invert(),As.copy(t.ray).applyMatrix4(au);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=c){let u=h.getX(g),S=h.getX(g+1),E=Yo(this,t,As,l,u,S,g);E&&e.push(E)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),u=Yo(this,t,As,l,g,m,x-1);u&&e.push(u)}}else{let f=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=c){let u=Yo(this,t,As,l,g,g+1,g);u&&e.push(u)}if(this.isLineLoop){let g=Yo(this,t,As,l,x-1,f,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yo(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,r),ua.fromBufferAttribute(a,s),e.distanceSqToSegment(ha,ua,_c,lu)>n)return;_c.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:lu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cu=new B,hu=new B,Xs=class extends fa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)cu.fromBufferAttribute(e,r),hu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+cu.distanceTo(hu);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fi=class extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new oe,Cc=new Wr,Zo=new Xn,Jo=new B,Fn=class extends ge{constructor(t=new fe,e=new Fi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,t.ray.intersectsSphere(Zo)===!1)return;uu.copy(r).invert(),Cc.copy(t.ray).applyMatrix4(uu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=p,g=f;x<g;x++){let m=c.getX(x);Jo.fromBufferAttribute(d,m),fu(Jo,m,l,r,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=p,g=f;x<g;x++)Jo.fromBufferAttribute(d,x),fu(Jo,x,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fu(i,t,e,n,r,s,o){let a=Cc.distanceSqToPoint(i);if(a<e){let l=new B;Cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mn=class extends nn{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class extends nn{constructor(t,e,n=$n,r,s,o,a=Ze,l=Ze,c,h=kr,d=1){if(h!==kr&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qs=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ys=class i extends fe{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new B,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let f=n+d/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class i extends fe{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],p=[],f=[],x=0,g=[],m=n/2,u=0;S(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(f,2));function S(){let b=new B,M=new B,T=0,w=(e-t)/n;for(let R=0;R<=s;R++){let v=[],y=R/s,I=y*(e-t)+t;for(let N=0;N<=r;N++){let V=N/r,X=V*l+a,W=Math.sin(X),H=Math.cos(X);M.x=I*W,M.y=-y*n+m,M.z=I*H,d.push(M.x,M.y,M.z),b.set(W,w,H).normalize(),p.push(b.x,b.y,b.z),f.push(V,1-y),v.push(x++)}g.push(v)}for(let R=0;R<r;R++)for(let v=0;v<s;v++){let y=g[v][R],I=g[v+1][R],N=g[v+1][R+1],V=g[v][R+1];(t>0||v!==0)&&(h.push(y,I,V),T+=3),(e>0||v!==s-1)&&(h.push(I,N,V),T+=3)}c.addGroup(u,T,0),u+=T}function E(b){let M=x,T=new St,w=new B,R=0,v=b===!0?t:e,y=b===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,m*y,0),p.push(0,y,0),f.push(.5,.5),x++;let I=x;for(let N=0;N<=r;N++){let X=N/r*l+a,W=Math.cos(X),H=Math.sin(X);w.x=v*H,w.y=m*y,w.z=v*W,d.push(w.x,w.y,w.z),p.push(0,y,0),T.x=W*.5+.5,T.y=H*.5*y+.5,f.push(T.x,T.y),x++}for(let N=0;N<r;N++){let V=M+N,X=I+N;b===!0?h.push(X,X+1,V):h.push(X+1,X,V),R+=3}c.addGroup(u,R,b===!0?1:2),u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,f=(o-h)/p;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new St:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,r=[],s=[],o=[],a=new B,l=new oe;for(let f=0;f<=t;f++){let x=f/t;r[f]=this.getTangentAt(x,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Xt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Xt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],f*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zs=class extends Sn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*d+this.aX,c=p*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends Zs{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let p=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,f*=h,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var $o=new B,vc=new Qc,yc=new Qc,Mc=new Qc,Yn=class extends Sn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new B){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:($o.subVectors(r[0],r[1]).add(r[0]),c=$o);let d=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:($o.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),vc.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,x,g,m),yc.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,x,g,m),Mc.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),yc.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Mc.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(vc.calc(l),yc.calc(l),Mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function du(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function Mp(i,t){let e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function Sp(i,t){return i*i*t}function Ps(i,t,e,n){return Mp(i,t)+bp(i,e)+Sp(i,n)}function Tp(i,t){let e=1-i;return e*e*e*t}function wp(i,t){let e=1-i;return 3*e*e*i*t}function Ep(i,t){return 3*(1-i)*i*i*t}function Ap(i,t){return i*i*i*t}function Ls(i,t,e,n,r){return Tp(i,t)+wp(i,e)+Ep(i,n)+Ap(i,r)}var pa=class extends Sn{constructor(t=new St,e=new St,n=new St,r=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new St){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,r.x,s.x,o.x,a.x),Ls(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Sn{constructor(t=new B,e=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new B){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,r.x,s.x,o.x,a.x),Ls(t,r.y,s.y,o.y,a.y),Ls(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends Sn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Sn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Sn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Ps(t,r.x,s.x,o.x),Ps(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends Sn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Ps(t,r.x,s.x,o.x),Ps(t,r.y,s.y,o.y),Ps(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(du(a,l.x,c.x,h.x,d.x),du(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new St().fromArray(r))}return this}},Cp=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:Yn,CubicBezierCurve:pa,CubicBezierCurve3:ma,EllipseCurve:Zs,LineCurve:ga,LineCurve3:xa,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Js,SplineCurve:va});var rr=class i extends fe{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Xt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,d=new B,p=new St,f=new B,x=new B,g=new B,m=0,u=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,f.x=u*1,f.y=-m,f.z=u*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,f.x=u*1,f.y=-m,f.z=u*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(x)}for(let S=0;S<=e;S++){let E=n+S*h*r,b=Math.sin(E),M=Math.cos(E);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*b,d.y=t[T].y,d.z=t[T].x*M,o.push(d.x,d.y,d.z),p.x=S/e,p.y=T/(t.length-1),a.push(p.x,p.y);let w=l[3*T+0]*b,R=l[3*T+1],v=l[3*T+0]*M;c.push(w,R,v)}}for(let S=0;S<e;S++)for(let E=0;E<t.length-1;E++){let b=E+S*t.length,M=b,T=b+t.length,w=b+t.length+1,R=b+1;s.push(M,T,R),s.push(w,R,T)}this.setIndex(s),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ue=class i extends fe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,d=t/a,p=e/l,f=[],x=[],g=[],m=[];for(let u=0;u<h;u++){let S=u*p-o;for(let E=0;E<c;E++){let b=E*d-s;x.push(b,-S,0),g.push(0,0,1),m.push(E/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<a;S++){let E=S+c*u,b=S+c*(u+1),M=S+1+c*(u+1),T=S+1+c*u;f.push(E,b,T),f.push(b,M,T)}this.setIndex(f),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$s=class i extends fe{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],d=t,p=(e-t)/r,f=new B,x=new St;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){let u=s+m/n*o;f.x=d*Math.cos(u),f.y=d*Math.sin(u),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}d+=p}for(let g=0;g<r;g++){let m=g*(n+1);for(let u=0;u<n;u++){let S=u+m,E=S,b=S+n+1,M=S+n+2,T=S+1;a.push(E,b,T),a.push(b,M,T)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fi=class i extends fe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new B,p=new B,f=[],x=[],g=[],m=[];for(let u=0;u<=n;u++){let S=[],E=u/n,b=0;u===0&&o===0?b=.5/e:u===n&&l===Math.PI&&(b=-.5/e);for(let M=0;M<=e;M++){let T=M/e;d.x=-t*Math.cos(r+T*s)*Math.sin(o+E*a),d.y=t*Math.cos(o+E*a),d.z=t*Math.sin(r+T*s)*Math.sin(o+E*a),x.push(d.x,d.y,d.z),p.copy(d).normalize(),g.push(p.x,p.y,p.z),m.push(T+b,1-E),S.push(c++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let E=h[u][S+1],b=h[u][S],M=h[u+1][S],T=h[u+1][S+1];(u!==0||o>0)&&f.push(E,b,T),(u!==n-1||l<Math.PI)&&f.push(b,M,T)}this.setIndex(f),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var di=class i extends fe{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new B,d=new B,p=new B;for(let f=0;f<=n;f++)for(let x=0;x<=r;x++){let g=x/r*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(x/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=r;x++){let g=(r+1)*f+x-1,m=(r+1)*(f-1)+x-1,u=(r+1)*(f-1)+x,S=(r+1)*f+x;o.push(g,m,S),o.push(m,u,S)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sr=class i extends fe{constructor(t=new Js(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new St,h=new B,d=[],p=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(f,2));function g(){for(let E=0;E<e;E++)m(E);m(s===!1?e:0),S(),u()}function m(E){h=t.getPointAt(E/e,h);let b=o.normals[E],M=o.binormals[E];for(let T=0;T<=r;T++){let w=T/r*Math.PI*2,R=Math.sin(w),v=-Math.cos(w);l.x=v*b.x+R*M.x,l.y=v*b.y+R*M.y,l.z=v*b.z+R*M.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function u(){for(let E=1;E<=e;E++)for(let b=1;b<=r;b++){let M=(r+1)*(E-1)+(b-1),T=(r+1)*E+(b-1),w=(r+1)*E+b,R=(r+1)*(E-1)+b;x.push(M,T,R),x.push(T,w,R)}}function S(){for(let E=0;E<=e;E++)for(let b=0;b<=r;b++)c.x=E/e,c.y=b/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Cp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zn=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ks=class extends Zn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jr=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ko(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ma=class extends or{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:s=t,a=2*e-n;break;case Ec:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:o=t,l=2*n-e;break;case Ec:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(n-e)/(r-e),g=x*x,m=g*x,u=-p*m+2*p*g-p*x,S=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*x+1,E=(-1-f)*m+(1.5+f)*g+.5*x,b=f*m-f*g;for(let M=0;M!==a;++M)s[M]=u*o[h+M]+S*o[c+M]+E*o[l+M]+b*o[d+M];return s}},ba=class extends or{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(r-e),d=1-h;for(let p=0;p!==a;++p)s[p]=o[c+p]*d+o[l+p]*h;return s}},Sa=class extends or{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ds:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Rp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===jo,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let x=0;x!==n;++x){let g=e[d+x];if(g!==e[p+x]||g!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=na;var Bi=class extends xn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ds;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}};Ta.prototype.ValueTypeName="color";var wa=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}};wa.prototype.ValueTypeName="number";var Ea=class extends or{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)hi.slerpFlat(s,0,o,c-a,o,c,l);return s}},js=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends xn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ds;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends xn{constructor(t,e,n,r){super(t,e,n,r)}};Aa.prototype.ValueTypeName="vector";var Ca=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lf=new Ca,Ra=class{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qs=class extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bc=new oe,pu=new B,mu=new B,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gu=new oe,Cs=new B,Sc=new B,Rc=class extends Ia{constructor(){super(new ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cs),Sc.copy(n.position),Sc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sc),n.updateMatrixWorld(),r.makeTranslation(-Cs.x,-Cs.y,-Cs.z),gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,n.coordinateSystem,n.reversedDepth)}},Kr=class extends $r{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},pi=class extends Vs{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Ia{constructor(){super(new pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tn=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pa=class extends ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var th="\\[\\]\\.:\\/",Ip=new RegExp("["+th+"]","g"),eh="[^"+th+"]",Pp="[^"+th.replace("\\.","")+"]",Lp=/((?:WC+[\/:])*)/.source.replace("WC",eh),Dp=/(WCOD+)?/.source.replace("WCOD",Pp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),Fp=new RegExp("^"+Lp+Dp+Up+Np+"$"),Bp=["material","materials","bones","map"],Pc=class{constructor(t,e,n){let r=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(t){let e=Fp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Bp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Pc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var ar=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function nh(i,t,e,n){let r=Op(n);switch(e){case Hc:return i*t;case es:return i*t/r.components*r.byteLength;case qa:return i*t/r.components*r.byteLength;case Xc:return i*t*2/r.components*r.byteLength;case Ya:return i*t*2/r.components*r.byteLength;case Wc:return i*t*3/r.components*r.byteLength;case $e:return i*t*4/r.components*r.byteLength;case Za:return i*t*4/r.components*r.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case ja:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case Qa:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gl:case xl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Op(i){switch(i){case Bn:case zc:return{byteLength:1,components:1};case jr:case kc:case sn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case $n:case Ha:case On:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Hp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<d.length;f++){let x=d[p],g=d[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,d[p]=g)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){let g=d[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Gm=`struct PhysicalMaterial {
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
}`,Hm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:Jp,aomap_fragment:$p,aomap_pars_fragment:Kp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:tm,beginnormal_vertex:em,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:rm,clipping_planes_fragment:sm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:_m,emissivemap_pars_fragment:vm,colorspace_fragment:ym,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Tm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Fm,envmap_vertex:Em,fog_vertex:Am,fog_pars_vertex:Cm,fog_fragment:Rm,fog_pars_fragment:Im,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Um,lights_pars_begin:Nm,lights_toon_fragment:Bm,lights_toon_pars_fragment:Om,lights_phong_fragment:zm,lights_phong_pars_fragment:km,lights_physical_fragment:Vm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Hm,lights_fragment_maps:Wm,lights_fragment_end:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:$m,map_pars_fragment:Km,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:t0,metalnessmap_pars_fragment:e0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:r0,morphtarget_pars_vertex:s0,morphtarget_vertex:o0,normal_fragment_begin:a0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:_0,premultiplied_alpha_fragment:v0,project_vertex:y0,dithering_fragment:M0,dithering_pars_fragment:b0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:E0,shadowmap_vertex:A0,shadowmask_pars_fragment:C0,skinbase_vertex:R0,skinning_pars_vertex:I0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:U0,tonemapping_fragment:N0,tonemapping_pars_fragment:F0,transmission_fragment:B0,transmission_pars_fragment:O0,uv_pars_fragment:z0,uv_pars_vertex:k0,uv_vertex:V0,worldpos_vertex:G0,background_vert:H0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:Y0,cube_frag:Z0,depth_vert:J0,depth_frag:$0,distanceRGBA_vert:K0,distanceRGBA_frag:j0,equirect_vert:Q0,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:rg,meshlambert_vert:sg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:_g,shadow_vert:vg,shadow_frag:yg,sprite_vert:Mg,sprite_frag:bg},yt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Kn={basic:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ke([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ke([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ke([yt.points,yt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ke([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ke([yt.common,yt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ke([yt.sprite,yt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ke([yt.common,yt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ke([yt.lights,yt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Kn.physical={uniforms:Ke([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Sl={r:0,b:0,g:0},ur=new Nn,Sg=new oe;function Tg(i,t,e,n,r,s,o){let a=new Rt(0),l=s===!0?0:1,c,h,d=null,p=0,f=null;function x(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?e:t).get(b)),b}function g(E){let b=!1,M=x(E);M===null?u(a,l):M&&M.isColor&&(u(M,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,b){let M=x(b);M&&(M.isCubeTexture||M.mapping===to)?(h===void 0&&(h=new he(new xe(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:hr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ur.copy(b.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(ur)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,(d!==M||p!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new he(new Ue(2,2),new ye({name:"BackgroundMaterial",uniforms:hr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,p=M.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,b){E.getRGB(Sl,jc(i)),n.buffers.color.setClear(Sl.r,Sl.g,Sl.b,b,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),l=b,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(a,l)},render:g,addToRenderList:m,dispose:S}}function wg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(y,I,N,V,X){let W=!1,H=d(V,N,I);s!==H&&(s=H,c(s.object)),W=f(y,V,N,X),W&&x(y,V,N,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,b(y,I,N,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,I,N){let V=N.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let W=X[I.id];W===void 0&&(W={},X[I.id]=W);let H=W[V];return H===void 0&&(H=p(l()),W[V]=H),H}function p(y){let I=[],N=[],V=[];for(let X=0;X<e;X++)I[X]=0,N[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:V,object:y,attributes:{},index:null}}function f(y,I,N,V){let X=s.attributes,W=I.attributes,H=0,at=N.getAttributes();for(let $ in at)if(at[$].location>=0){let _t=X[$],Ut=W[$];if(Ut===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Ut=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Ut=y.instanceColor)),_t===void 0||_t.attribute!==Ut||Ut&&_t.data!==Ut.data)return!0;H++}return s.attributesNum!==H||s.index!==V}function x(y,I,N,V){let X={},W=I.attributes,H=0,at=N.getAttributes();for(let $ in at)if(at[$].location>=0){let _t=W[$];_t===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor));let Ut={};Ut.attribute=_t,_t&&_t.data&&(Ut.data=_t.data),X[$]=Ut,H++}s.attributes=X,s.attributesNum=H,s.index=V}function g(){let y=s.newAttributes;for(let I=0,N=y.length;I<N;I++)y[I]=0}function m(y){u(y,0)}function u(y,I){let N=s.newAttributes,V=s.enabledAttributes,X=s.attributeDivisors;N[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),X[y]!==I&&(i.vertexAttribDivisor(y,I),X[y]=I)}function S(){let y=s.newAttributes,I=s.enabledAttributes;for(let N=0,V=I.length;N<V;N++)I[N]!==y[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function E(y,I,N,V,X,W,H){H===!0?i.vertexAttribIPointer(y,I,N,X,W):i.vertexAttribPointer(y,I,N,V,X,W)}function b(y,I,N,V){g();let X=V.attributes,W=N.getAttributes(),H=I.defaultAttributeValues;for(let at in W){let $=W[at];if($.location>=0){let pt=X[at];if(pt===void 0&&(at==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),at==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),pt!==void 0){let _t=pt.normalized,Ut=pt.itemSize,Tt=t.get(pt);if(Tt===void 0)continue;let ie=Tt.buffer,Dt=Tt.type,ee=Tt.bytesPerElement,ot=Dt===i.INT||Dt===i.UNSIGNED_INT||pt.gpuType===Ha;if(pt.isInterleavedBufferAttribute){let dt=pt.data,vt=dt.stride,wt=pt.offset;if(dt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<$.locationSize;Pt++)u($.location+Pt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Pt=0;Pt<$.locationSize;Pt++)m($.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Pt=0;Pt<$.locationSize;Pt++)E($.location+Pt,Ut/$.locationSize,Dt,_t,vt*ee,(wt+Ut/$.locationSize*Pt)*ee,ot)}else{if(pt.isInstancedBufferAttribute){for(let dt=0;dt<$.locationSize;dt++)u($.location+dt,pt.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let dt=0;dt<$.locationSize;dt++)m($.location+dt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let dt=0;dt<$.locationSize;dt++)E($.location+dt,Ut/$.locationSize,Dt,_t,Ut*ee,Ut/$.locationSize*dt*ee,ot)}}else if(H!==void 0){let _t=H[at];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv($.location,_t);break;case 3:i.vertexAttrib3fv($.location,_t);break;case 4:i.vertexAttrib4fv($.location,_t);break;default:i.vertexAttrib1fv($.location,_t)}}}}S()}function M(){R();for(let y in n){let I=n[y];for(let N in I){let V=I[N];for(let X in V)h(V[X].object),delete V[X];delete I[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let N in I){let V=I[N];for(let X in V)h(V[X].object),delete V[X];delete I[N]}delete n[y.id]}function w(y){for(let I in n){let N=n[I];if(N[y.id]===void 0)continue;let V=N[y.id];for(let X in V)h(V[X].object),delete V[X];delete N[y.id]}}function R(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Eg(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x];e.update(f,n,1)}function l(c,h,d,p){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)o(c[x],h[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g]*p[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ag(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==$e&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==On&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:M,maxSamples:T}}function Cg(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Hn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||r;return r=p,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){let x=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{let S=s?0:n,E=S*4,b=u.clippingState||null;l.value=b,b=h(x,p,E,f);for(let M=0;M!==E;++M)b[M]=e[M];u.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,f,x){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let u=f+g*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,b=f;E!==g;++E,b+=4)o.copy(d[E]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Rg(i){let t=new WeakMap;function e(o,a){return a===zi?o.mapping=lr:a===Va&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zi||a===Va)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new la(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var is=4,cf=[.125,.215,.35,.446,.526,.582],pr=20,ih=new pi,hf=new Rt,rh=null,sh=0,oh=0,ah=!1,dr=(1+Math.sqrt(5))/2,ns=1/dr,uf=[new B(-dr,ns,0),new B(dr,ns,0),new B(-ns,0,dr),new B(ns,0,dr),new B(0,dr,-ns),new B(0,dr,ns),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ig=new B,ki=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ig}=s;rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rh,sh,oh),this._renderer.xr.enabled=ah,t.scissorTest=!1,Tl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:sn,format:$e,colorSpace:nr,depthBuffer:!1},r=ff(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ff(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(s)),this._blurMaterial=Lg(s,t,e)}return r}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,ih)}_sceneToCubeUV(t,e,n,r,s){let l=new ue(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(hf),d.toneMapping=gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let g=new Te({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new he(new xe,g),u=!1,S=t.background;S?S.isColor&&(g.color.copy(S),t.background=null,u=!0):(g.color.copy(hf),u=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[E],s.y,s.z)):b===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[E]));let M=this._cubeSize;Tl(r,b*M,E>2?M:0,M,M),d.setRenderTarget(r),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===lr||t.mapping===cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Tl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ih)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=uf[(r-s-1)%uf.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new he(this._lodPlanes[r],c),p=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*pr-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):pr;m>pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let u=[],S=0;for(let w=0;w<pr;++w){let R=w/g,v=Math.exp(-R*R/2);u.push(v),w===0?S+=v:w<m&&(S+=2*v)}for(let w=0;w<u.length;w++)u[w]=u[w]/S;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:E}=this;p.dTheta.value=x,p.mipInt.value=E-n;let b=this._sizeLods[r],M=3*b*(r>E-is?r-E+is:0),T=4*(this._cubeSize-b);Tl(e,M,T,3*b,2*b),l.setRenderTarget(e),l.render(d,ih)}};function Pg(i){let t=[],e=[],n=[],r=i,s=i-is+1+cf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-is?l=cf[o-i+is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,x=6,g=3,m=2,u=1,S=new Float32Array(g*x*f),E=new Float32Array(m*x*f),b=new Float32Array(u*x*f);for(let T=0;T<f;T++){let w=T%3*2/3-1,R=T>2?0:-1,v=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];S.set(v,g*x*T),E.set(p,m*x*T);let y=[T,T,T,T,T,T];b.set(y,u*x*T)}let M=new fe;M.setAttribute("position",new Le(S,g)),M.setAttribute("uv",new Le(E,m)),M.setAttribute("faceIndex",new Le(b,u)),t.push(M),r>is&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ff(i,t,e){let n=new Ge(i,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tl(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Lg(i,t,e){let n=new Float32Array(pr),r=new B(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function df(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function pf(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function Dg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===zi||l===Va,h=l===lr||l===cr;if(c||h){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new ki(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new ki(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ug(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ng(i,t,e,n){let r={},s=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(t.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function c(d){let p=[],f=d.index,x=d.attributes.position,g=0;if(f!==null){let S=f.array;g=f.version;for(let E=0,b=S.length;E<b;E+=3){let M=S[E+0],T=S[E+1],w=S[E+2];p.push(M,T,T,w,w,M)}}else if(x!==void 0){let S=x.array;g=x.version;for(let E=0,b=S.length/3-1;E<b;E+=3){let M=E+0,T=E+1,w=E+2;p.push(M,T,T,w,w,M)}}else return;let m=new(Kc(p)?ks:zs)(p,1);m.version=g;let u=s.get(d);u&&t.remove(u),s.set(d,m)}function h(d){let p=s.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Fg(i,t,e){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,s,p*o),e.update(f,n,1)}function c(p,f,x){x!==0&&(i.drawElementsInstanced(n,f,s,p*o,x),e.update(f,n,x))}function h(p,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,x);let m=0;for(let u=0;u<x;u++)m+=f[u];e.update(m,n,1)}function d(p,f,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)c(p[u]/o,f[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,g,0,x);let u=0;for(let S=0;S<x;S++)u+=f[S]*g[S];e.update(u,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Og(i,t,e){let n=new WeakMap,r=new ce;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let v=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),g===!0&&(E=3);let b=a.attributes.position.count*E,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*M*4*d),w=new Bs(T,b,M,d);w.type=On,w.needsUpdate=!0;let R=E*4;for(let y=0;y<d;y++){let I=m[y],N=u[y],V=S[y],X=b*M*4*y;for(let W=0;W<I.count;W++){let H=W*R;f===!0&&(r.fromBufferAttribute(I,W),T[X+H+0]=r.x,T[X+H+1]=r.y,T[X+H+2]=r.z,T[X+H+3]=0),x===!0&&(r.fromBufferAttribute(N,W),T[X+H+4]=r.x,T[X+H+5]=r.y,T[X+H+6]=r.z,T[X+H+7]=0),g===!0&&(r.fromBufferAttribute(V,W),T[X+H+8]=r.x,T[X+H+9]=r.y,T[X+H+10]=r.z,T[X+H+11]=V.itemSize===4?r.w:1)}}p={count:d,texture:w,size:new St(b,M)},n.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function zg(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Df=new nn,mf=new ui(1,1),Uf=new Bs,Nf=new oa,Ff=new Gs,gf=[],xf=[],_f=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=gf[r];if(s===void 0&&(s=new Float32Array(r),gf[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),Fe(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),Fe(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),Fe(e,n)}}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function e1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(mf.compareFunction=Yc,s=mf):s=Df,e.setTexture2D(t||s,r)}function n1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Nf,r)}function i1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ff,r)}function r1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Uf,r)}function s1(i){switch(i){case 5126:return kg;case 35664:return Vg;case 35665:return Gg;case 35666:return Hg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return r1}}function o1(i,t){i.uniform1fv(this.addr,t)}function a1(i,t){let e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function l1(i,t){let e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function c1(i,t){let e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function h1(i,t){let e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u1(i,t){let e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f1(i,t){let e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d1(i,t){i.uniform1iv(this.addr,t)}function p1(i,t){i.uniform2iv(this.addr,t)}function m1(i,t){i.uniform3iv(this.addr,t)}function g1(i,t){i.uniform4iv(this.addr,t)}function x1(i,t){i.uniform1uiv(this.addr,t)}function _1(i,t){i.uniform2uiv(this.addr,t)}function v1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function M1(i,t,e){let n=this.cache,r=t.length,s=Al(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Df,s[o])}function b1(i,t,e){let n=this.cache,r=t.length,s=Al(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Nf,s[o])}function S1(i,t,e){let n=this.cache,r=t.length,s=Al(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ff,s[o])}function T1(i,t,e){let n=this.cache,r=t.length,s=Al(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Uf,s[o])}function w1(i){switch(i){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return T1}}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s1(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function E1(i,t,e){let n=i.name,r=n.length;for(lh.lastIndex=0;;){let s=lh.exec(n),o=lh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Mf(e,c===void 0?new ch(a,i,t):new hh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new uh(a),Mf(e,d)),e=d}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);E1(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A1=37297,C1=0;function R1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sf=new Yt;function I1(i){se._getMatrix(Sf,se.workingColorSpace,i);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+R1(i.getShaderSource(t),a)}else return s}function P1(i,t){let e=I1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L1(i,t){let e;switch(t){case zu:e="Linear";break;case ku:e="Reinhard";break;case Vu:e="Cineon";break;case ka:e="ACESFilmic";break;case Hu:e="AgX";break;case Wu:e="Neutral";break;case Gu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new B;function D1(){se.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function N1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function oo(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B1=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(B1,z1)}var O1=new Map;function z1(i,t){let e=$t[t];if(e===void 0){let n=O1.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fh(e)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(k1,V1)}function V1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function G1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===La?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function H1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function X1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function q1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Y1(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=G1(e),c=H1(e),h=W1(e),d=X1(e),p=q1(e),f=U1(e),x=N1(s),g=r.createProgram(),m,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(oo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(oo).join(`
`),u.length>0&&(u+=`
`)):(m=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),u=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?$t.tonemapping_pars_fragment:"",e.toneMapping!==gi?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,P1("linearToOutputTexel",e.outputColorSpace),D1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=fh(o),o=wf(o,e),o=Ef(o,e),a=fh(a),a=wf(a,e),a=Ef(a,e),o=Af(o),a=Af(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=S+m+o,b=S+u+a,M=bf(r,r.VERTEX_SHADER,E),T=bf(r,r.FRAGMENT_SHADER,b);r.attachShader(g,M),r.attachShader(g,T),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(g)||"",V=r.getShaderInfoLog(M)||"",X=r.getShaderInfoLog(T)||"",W=N.trim(),H=V.trim(),at=X.trim(),$=!0,pt=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,M,T);else{let _t=Tf(r,M,"vertex"),Ut=Tf(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+_t+`
`+Ut)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||at==="")&&(pt=!1);pt&&(I.diagnostics={runnable:$,programLog:W,vertexShader:{log:H,prefix:m},fragmentShader:{log:at,prefix:u}})}r.deleteShader(M),r.deleteShader(T),R=new rs(r,g),v=F1(r,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(g,A1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var Z1=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Z1++,this.code=t,this.usedTimes=0}};function J1(i,t,e,n,r,s,o){let a=new Os,l=new dh,c=new Set,h=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,I,N,V){let X=N.fog,W=V.geometry,H=v.isMeshStandardMaterial?N.environment:null,at=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),$=at&&at.mapping===to?at.image.height:null,pt=x[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ut=_t!==void 0?_t.length:0,Tt=0;W.morphAttributes.position!==void 0&&(Tt=1),W.morphAttributes.normal!==void 0&&(Tt=2),W.morphAttributes.color!==void 0&&(Tt=3);let ie,Dt,ee,ot;if(pt){let jt=Kn[pt];ie=jt.vertexShader,Dt=jt.fragmentShader}else ie=v.vertexShader,Dt=v.fragmentShader,l.update(v),ee=l.getVertexShaderID(v),ot=l.getFragmentShaderID(v);let dt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),wt=V.isInstancedMesh===!0,Pt=V.isBatchedMesh===!0,Zt=!!v.map,Ee=!!v.matcap,z=!!at,ae=!!v.aoMap,kt=!!v.lightMap,Bt=!!v.bumpMap,At=!!v.normalMap,le=!!v.displacementMap,It=!!v.emissiveMap,Ot=!!v.metalnessMap,me=!!v.roughnessMap,_e=v.anisotropy>0,L=v.clearcoat>0,A=v.dispersion>0,q=v.iridescence>0,Q=v.sheen>0,ut=v.transmission>0,k=_e&&!!v.anisotropyMap,tt=L&&!!v.clearcoatMap,G=L&&!!v.clearcoatNormalMap,K=L&&!!v.clearcoatRoughnessMap,st=q&&!!v.iridescenceMap,J=q&&!!v.iridescenceThicknessMap,j=Q&&!!v.sheenColorMap,ft=Q&&!!v.sheenRoughnessMap,mt=!!v.specularMap,lt=!!v.specularColorMap,Et=!!v.specularIntensityMap,O=ut&&!!v.transmissionMap,rt=ut&&!!v.thicknessMap,ct=!!v.gradientMap,gt=!!v.alphaMap,ht=v.alphaTest>0,et=!!v.alphaHash,Mt=!!v.extensions,Nt=gi;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let ne={shaderID:pt,shaderType:v.type,shaderName:v.name,vertexShader:ie,fragmentShader:Dt,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&V._colorsTexture!==null,instancing:wt,instancingColor:wt&&V.instanceColor!==null,instancingMorph:wt&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:nr,alphaToCoverage:!!v.alphaToCoverage,map:Zt,matcap:Ee,envMap:z,envMapMode:z&&at.mapping,envMapCubeUVHeight:$,aoMap:ae,lightMap:kt,bumpMap:Bt,normalMap:At,displacementMap:p&&le,emissiveMap:It,normalMapObjectSpace:At&&v.normalMapType===Zu,normalMapTangentSpace:At&&v.normalMapType===qc,metalnessMap:Ot,roughnessMap:me,anisotropy:_e,anisotropyMap:k,clearcoat:L,clearcoatMap:tt,clearcoatNormalMap:G,clearcoatRoughnessMap:K,dispersion:A,iridescence:q,iridescenceMap:st,iridescenceThicknessMap:J,sheen:Q,sheenColorMap:j,sheenRoughnessMap:ft,specularMap:mt,specularColorMap:lt,specularIntensityMap:Et,transmission:ut,transmissionMap:O,thicknessMap:rt,gradientMap:ct,opaque:v.transparent===!1&&v.blending===tr&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:ht,alphaHash:et,combine:v.combine,mapUv:Zt&&g(v.map.channel),aoMapUv:ae&&g(v.aoMap.channel),lightMapUv:kt&&g(v.lightMap.channel),bumpMapUv:Bt&&g(v.bumpMap.channel),normalMapUv:At&&g(v.normalMap.channel),displacementMapUv:le&&g(v.displacementMap.channel),emissiveMapUv:It&&g(v.emissiveMap.channel),metalnessMapUv:Ot&&g(v.metalnessMap.channel),roughnessMapUv:me&&g(v.roughnessMap.channel),anisotropyMapUv:k&&g(v.anisotropyMap.channel),clearcoatMapUv:tt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(v.sheenRoughnessMap.channel),specularMapUv:mt&&g(v.specularMap.channel),specularColorMapUv:lt&&g(v.specularColorMap.channel),specularIntensityMapUv:Et&&g(v.specularIntensityMap.channel),transmissionMapUv:O&&g(v.transmissionMap.channel),thicknessMapUv:rt&&g(v.thicknessMap.channel),alphaMapUv:gt&&g(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(At||_e),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Zt||gt),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Tt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Zt&&v.map.isVideoTexture===!0&&se.getTransfer(v.map.colorSpace)===pe,decodeVideoTextureEmissive:It&&v.emissiveMap.isVideoTexture===!0&&se.getTransfer(v.emissiveMap.colorSpace)===pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Je,flipSided:v.side===He,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Mt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&v.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function u(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)y.push(I),y.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(S(y,v),E(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function S(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function E(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let y=x[v.type],I;if(y){let N=Kn[y];I=of.clone(N.uniforms)}else I=v.uniforms;return I}function M(v,y){let I;for(let N=0,V=h.length;N<V;N++){let X=h[N];if(X.cacheKey===y){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Y1(i,y,v,s),h.push(I)),I}function T(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function w(v){l.remove(v)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:M,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:R}}function $1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function K1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(d,p,f,x,g,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=g,u.group=m),t++,u}function a(d,p,f,x,g,m){let u=o(d,p,f,x,g,m);f.transmission>0?n.push(u):f.transparent===!0?r.push(u):e.push(u)}function l(d,p,f,x,g,m){let u=o(d,p,f,x,g,m);f.transmission>0?n.unshift(u):f.transparent===!0?r.unshift(u):e.unshift(u)}function c(d,p){e.length>1&&e.sort(d||K1),n.length>1&&n.sort(p||Rf),r.length>1&&r.sort(p||Rf)}function h(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function j1(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new If,i.set(n,[o])):r>=s.length?(o=new If,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Rt};break;case"SpotLight":e={position:new B,direction:new B,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ex=0;function nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ix(i){let t=new Q1,e=tx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let r=new B,s=new oe,o=new oe;function a(c){let h=0,d=0,p=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,x=0,g=0,m=0,u=0,S=0,E=0,b=0,M=0,T=0,w=0;c.sort(nx);for(let v=0,y=c.length;v<y;v++){let I=c[v],N=I.color,V=I.intensity,X=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*V,d+=N.g*V,p+=N.b*V;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],V);w++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let at=I.shadow,$=e.get(I);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(V),H.distance=X,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[g]=H;let at=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,at.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[g]=at.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,n.spotShadow[g]=$,n.spotShadowMap[g]=W,b++}g++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(N).multiplyScalar(V),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let at=I.shadow,$=e.get(I);$.shadowIntensity=at.intensity,$.shadowBias=at.bias,$.shadowNormalBias=at.normalBias,$.shadowRadius=at.radius,$.shadowMapSize=at.mapSize,$.shadowCameraNear=at.camera.near,$.shadowCameraFar=at.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=I.shadow.matrix,E++}n.point[x]=H,x++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(V),H.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[u]=H,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==f||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==S||R.numPointShadows!==E||R.numSpotShadows!==b||R.numSpotMaps!==M||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,R.directionalLength=f,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=S,R.numPointShadows=E,R.numSpotShadows=b,R.numSpotMaps=M,R.numLightProbes=w,n.version=ex++)}function l(c,h){let d=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let u=0,S=c.length;u<S;u++){let E=c[u];if(E.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(E.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Pf(i){let t=new ix(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function rx(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Pf(i),t.set(r,[a])):s>=o.length?(a=new Pf(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function ax(i,t,e){let n=new Zr,r=new St,s=new St,o=new ce,a=new Jr({depthPacking:Yu}),l=new ya,c={},h=e.maxTextureSize,d={[li]:He,[He]:li,[Je]:Je},p=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:sx,fragmentShader:ox}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new fe;x.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new he(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let u=this.type;this.render=function(T,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(mi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=u!==Jn&&this.type===Jn,X=u===Jn&&this.type!==Jn;for(let W=0,H=T.length;W<H;W++){let at=T[W],$=at.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let pt=$.getFrameExtents();if(r.multiply(pt),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/pt.x),r.x=s.x*pt.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/pt.y),r.y=s.y*pt.y,$.mapSize.y=s.y)),$.map===null||V===!0||X===!0){let Ut=this.type!==Jn?{minFilter:Ze,magFilter:Ze}:{};$.map!==null&&$.map.dispose(),$.map=new Ge(r.x,r.y,Ut),$.map.texture.name=at.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let _t=$.getViewportCount();for(let Ut=0;Ut<_t;Ut++){let Tt=$.getViewport(Ut);o.set(s.x*Tt.x,s.y*Tt.y,s.x*Tt.z,s.y*Tt.w),N.viewport(o),$.updateMatrices(at,Ut),n=$.getFrustum(),b(w,R,$.camera,at,this.type)}$.isPointLightShadow!==!0&&this.type===Jn&&S($,R),$.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,I)};function S(T,w){let R=t.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ge(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,R,p,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,R,f,g,null)}function E(T,w,R,v){let y=null,I=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)y=I;else if(y=R.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let N=y.uuid,V=w.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let W=X[V];W===void 0&&(W=y.clone(),X[V]=W,w.addEventListener("dispose",M)),y=W}if(y.visible=w.visible,y.wireframe=w.wireframe,v===Jn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=R}return y}function b(T,w,R,v,y){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let V=t.update(T),X=T.material;if(Array.isArray(X)){let W=V.groups;for(let H=0,at=W.length;H<at;H++){let $=W[H],pt=X[$.materialIndex];if(pt&&pt.visible){let _t=E(T,pt,v,y);T.onBeforeShadow(i,T,w,R,V,_t,$),i.renderBufferDirect(R,null,V,_t,T,$),T.onAfterShadow(i,T,w,R,V,_t,$)}}}else if(X.visible){let W=E(T,X,v,y);T.onBeforeShadow(i,T,w,R,V,W,null),i.renderBufferDirect(R,null,V,W,T,null),T.onAfterShadow(i,T,w,R,V,W,null)}}let N=T.children;for(let V=0,X=N.length;V<X;V++)b(N[V],w,R,v,y)}function M(T){T.target.removeEventListener("dispose",M);for(let R in c){let v=c[R],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var lx={[Da]:Ua,[Na]:Oa,[Fa]:za,[er]:Ba,[Ua]:Da,[Oa]:Na,[za]:Fa,[Ba]:er};function cx(i,t){function e(){let O=!1,rt=new ce,ct=null,gt=new ce(0,0,0,0);return{setMask:function(ht){ct!==ht&&!O&&(i.colorMask(ht,ht,ht,ht),ct=ht)},setLocked:function(ht){O=ht},setClear:function(ht,et,Mt,Nt,ne){ne===!0&&(ht*=Nt,et*=Nt,Mt*=Nt),rt.set(ht,et,Mt,Nt),gt.equals(rt)===!1&&(i.clearColor(ht,et,Mt,Nt),gt.copy(rt))},reset:function(){O=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,ct=null,gt=null,ht=null;return{setReversed:function(et){if(rt!==et){let Mt=t.get("EXT_clip_control");et?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),rt=et;let Nt=ht;ht=null,this.setClear(Nt)}},getReversed:function(){return rt},setTest:function(et){et?dt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(et){ct!==et&&!O&&(i.depthMask(et),ct=et)},setFunc:function(et){if(rt&&(et=lx[et]),gt!==et){switch(et){case Da:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=et}},setLocked:function(et){O=et},setClear:function(et){ht!==et&&(rt&&(et=1-et),i.clearDepth(et),ht=et)},reset:function(){O=!1,ct=null,gt=null,ht=null,rt=!1}}}function r(){let O=!1,rt=null,ct=null,gt=null,ht=null,et=null,Mt=null,Nt=null,ne=null;return{setTest:function(jt){O||(jt?dt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(jt){rt!==jt&&!O&&(i.stencilMask(jt),rt=jt)},setFunc:function(jt,Ae,Ht){(ct!==jt||gt!==Ae||ht!==Ht)&&(i.stencilFunc(jt,Ae,Ht),ct=jt,gt=Ae,ht=Ht)},setOp:function(jt,Ae,Ht){(et!==jt||Mt!==Ae||Nt!==Ht)&&(i.stencilOp(jt,Ae,Ht),et=jt,Mt=Ae,Nt=Ht)},setLocked:function(jt){O=jt},setClear:function(jt){ne!==jt&&(i.clearStencil(jt),ne=jt)},reset:function(){O=!1,rt=null,ct=null,gt=null,ht=null,et=null,Mt=null,Nt=null,ne=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,u=null,S=null,E=null,b=null,M=null,T=null,w=new Rt(0,0,0),R=0,v=!1,y=null,I=null,N=null,V=null,X=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,at=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec($)[1]),H=at>=1):$.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=at>=2);let pt=null,_t={},Ut=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),ie=new ce().fromArray(Ut),Dt=new ce().fromArray(Tt);function ee(O,rt,ct,gt){let ht=new Uint8Array(4),et=i.createTexture();i.bindTexture(O,et),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<ct;Mt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(rt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return et}let ot={};ot[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(er),Bt(!1),At(Lc),dt(i.CULL_FACE),ae(mi);function dt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function wt(O,rt){return d[O]!==rt?(i.bindFramebuffer(O,rt),d[O]=rt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=rt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Pt(O,rt){let ct=f,gt=!1;if(O){ct=p.get(rt),ct===void 0&&(ct=[],p.set(rt,ct));let ht=O.textures;if(ct.length!==ht.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Mt=ht.length;et<Mt;et++)ct[et]=i.COLOR_ATTACHMENT0+et;ct.length=ht.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function Zt(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let Ee={[Ui]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};Ee[bu]=i.MIN,Ee[Su]=i.MAX;let z={[Tu]:i.ZERO,[wu]:i.ONE,[Eu]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Iu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Au]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(O,rt,ct,gt,ht,et,Mt,Nt,ne,jt){if(O===mi){g===!0&&(vt(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),O!==vu){if(O!==m||jt!==v){if((u!==Ui||b!==Ui)&&(i.blendEquation(i.FUNC_ADD),u=Ui,b=Ui),jt)switch(O){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,E=null,M=null,T=null,w.set(0,0,0),R=0,m=O,v=jt}return}ht=ht||rt,et=et||ct,Mt=Mt||gt,(rt!==u||ht!==b)&&(i.blendEquationSeparate(Ee[rt],Ee[ht]),u=rt,b=ht),(ct!==S||gt!==E||et!==M||Mt!==T)&&(i.blendFuncSeparate(z[ct],z[gt],z[et],z[Mt]),S=ct,E=gt,M=et,T=Mt),(Nt.equals(w)===!1||ne!==R)&&(i.blendColor(Nt.r,Nt.g,Nt.b,ne),w.copy(Nt),R=ne),m=O,v=!1}function kt(O,rt){O.side===Je?vt(i.CULL_FACE):dt(i.CULL_FACE);let ct=O.side===He;rt&&(ct=!ct),Bt(ct),O.blending===tr&&O.transparent===!1?ae(mi):ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let gt=O.stencilWrite;a.setTest(gt),gt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),It(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function At(O){O!==xu?(dt(i.CULL_FACE),O!==I&&(O===Lc?i.cullFace(i.BACK):O===_u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),I=O}function le(O){O!==N&&(H&&i.lineWidth(O),N=O)}function It(O,rt,ct){O?(dt(i.POLYGON_OFFSET_FILL),(V!==rt||X!==ct)&&(i.polygonOffset(rt,ct),V=rt,X=ct)):vt(i.POLYGON_OFFSET_FILL)}function Ot(O){O?dt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function me(O){O===void 0&&(O=i.TEXTURE0+W-1),pt!==O&&(i.activeTexture(O),pt=O)}function _e(O,rt,ct){ct===void 0&&(pt===null?ct=i.TEXTURE0+W-1:ct=pt);let gt=_t[ct];gt===void 0&&(gt={type:void 0,texture:void 0},_t[ct]=gt),(gt.type!==O||gt.texture!==rt)&&(pt!==ct&&(i.activeTexture(ct),pt=ct),i.bindTexture(O,rt||ot[O]),gt.type=O,gt.texture=rt)}function L(){let O=_t[pt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(O){ie.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ie.copy(O))}function ft(O){Dt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Dt.copy(O))}function mt(O,rt){let ct=c.get(rt);ct===void 0&&(ct=new WeakMap,c.set(rt,ct));let gt=ct.get(O);gt===void 0&&(gt=i.getUniformBlockIndex(rt,O.name),ct.set(O,gt))}function lt(O,rt){let gt=c.get(rt).get(O);l.get(rt)!==gt&&(i.uniformBlockBinding(rt,gt,O.__bindingPointIndex),l.set(rt,gt))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,_t={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,u=null,S=null,E=null,b=null,M=null,T=null,w=new Rt(0,0,0),R=0,v=!1,y=null,I=null,N=null,V=null,X=null,ie.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:dt,disable:vt,bindFramebuffer:wt,drawBuffers:Pt,useProgram:Zt,setBlending:ae,setMaterial:kt,setFlipSided:Bt,setCullFace:At,setLineWidth:le,setPolygonOffset:It,setScissorTest:Ot,activeTexture:me,bindTexture:_e,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:st,texImage3D:J,updateUBOMapping:mt,uniformBlockBinding:lt,texStorage2D:G,texStorage3D:K,texSubImage2D:Q,texSubImage3D:ut,compressedTexSubImage2D:k,compressedTexSubImage3D:tt,scissor:j,viewport:ft,reset:Et}}function hx(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return f?new OffscreenCanvas(L,A):Fs("canvas")}function g(L,A,q){let Q=1,ut=_e(L);if((ut.width>q||ut.height>q)&&(Q=q/Math.max(ut.width,ut.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let k=Math.floor(Q*ut.width),tt=Math.floor(Q*ut.height);d===void 0&&(d=x(k,tt));let G=A?x(k,tt):d;return G.width=k,G.height=tt,G.getContext("2d").drawImage(L,0,0,k,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+k+"x"+tt+")."),G}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function m(L){return L.generateMipmaps}function u(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,A,q,Q,ut=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let k=A;if(A===i.RED&&(q===i.FLOAT&&(k=i.R32F),q===i.HALF_FLOAT&&(k=i.R16F),q===i.UNSIGNED_BYTE&&(k=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.R8UI),q===i.UNSIGNED_SHORT&&(k=i.R16UI),q===i.UNSIGNED_INT&&(k=i.R32UI),q===i.BYTE&&(k=i.R8I),q===i.SHORT&&(k=i.R16I),q===i.INT&&(k=i.R32I)),A===i.RG&&(q===i.FLOAT&&(k=i.RG32F),q===i.HALF_FLOAT&&(k=i.RG16F),q===i.UNSIGNED_BYTE&&(k=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RG8UI),q===i.UNSIGNED_SHORT&&(k=i.RG16UI),q===i.UNSIGNED_INT&&(k=i.RG32UI),q===i.BYTE&&(k=i.RG8I),q===i.SHORT&&(k=i.RG16I),q===i.INT&&(k=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RGB8UI),q===i.UNSIGNED_SHORT&&(k=i.RGB16UI),q===i.UNSIGNED_INT&&(k=i.RGB32UI),q===i.BYTE&&(k=i.RGB8I),q===i.SHORT&&(k=i.RGB16I),q===i.INT&&(k=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),q===i.UNSIGNED_INT&&(k=i.RGBA32UI),q===i.BYTE&&(k=i.RGBA8I),q===i.SHORT&&(k=i.RGBA16I),q===i.INT&&(k=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),A===i.RGBA){let tt=ut?Us:se.getTransfer(Q);q===i.FLOAT&&(k=i.RGBA32F),q===i.HALF_FLOAT&&(k=i.RGBA16F),q===i.UNSIGNED_BYTE&&(k=tt===pe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function b(L,A){let q;return L?A===null||A===$n||A===Qr?q=i.DEPTH24_STENCIL8:A===On?q=i.DEPTH32F_STENCIL8:A===jr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$n||A===Qr?q=i.DEPTH_COMPONENT24:A===On?q=i.DEPTH_COMPONENT32F:A===jr&&(q=i.DEPTH_COMPONENT16),q}function M(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ze&&L.minFilter!==Re?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){let A=L.target;A.removeEventListener("dispose",T),R(A),A.isVideoTexture&&h.delete(A)}function w(L){let A=L.target;A.removeEventListener("dispose",w),y(A)}function R(L){let A=n.get(L);if(A.__webglInit===void 0)return;let q=L.source,Q=p.get(q);if(Q){let ut=Q[A.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&v(L),Object.keys(Q).length===0&&p.delete(q)}n.remove(L)}function v(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let q=L.source,Q=p.get(q);delete Q[A.__cacheKey],o.memory.textures--}function y(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let ut=0;ut<A.__webglFramebuffer[Q].length;ut++)i.deleteFramebuffer(A.__webglFramebuffer[Q][ut]);else i.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[Q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=L.textures;for(let Q=0,ut=q.length;Q<ut;Q++){let k=n.get(q[Q]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(q[Q])}n.remove(L)}let I=0;function N(){I=0}function V(){let L=I;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),I+=1,L}function X(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function W(L,A){let q=n.get(L);if(L.isVideoTexture&&Ot(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(q,L,A);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function H(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ot(q,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function at(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ot(q,L,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function $(L,A){let q=n.get(L);if(L.version>0&&q.__version!==L.version){dt(q,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let pt={[an]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},_t={[Ze]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},Ut={[Ju]:i.NEVER,[ef]:i.ALWAYS,[$u]:i.LESS,[Yc]:i.LEQUAL,[Ku]:i.EQUAL,[tf]:i.GEQUAL,[ju]:i.GREATER,[Qu]:i.NOTEQUAL};function Tt(L,A){if(A.type===On&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Re||A.magFilter===Ga||A.magFilter===eo||A.magFilter===wn||A.minFilter===Re||A.minFilter===Ga||A.minFilter===eo||A.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,pt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,pt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,pt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,_t[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,_t[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ut[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ze||A.minFilter!==eo&&A.minFilter!==wn||A.type===On&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ie(L,A){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",T));let Q=A.source,ut=p.get(Q);ut===void 0&&(ut={},p.set(Q,ut));let k=X(A);if(k!==L.__cacheKey){ut[k]===void 0&&(ut[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[k].usedTimes++;let tt=ut[L.__cacheKey];tt!==void 0&&(ut[L.__cacheKey].usedTimes--,tt.usedTimes===0&&v(A)),L.__cacheKey=k,L.__webglTexture=ut[k].texture}return q}function Dt(L,A,q){return Math.floor(Math.floor(L/q)/A)}function ee(L,A,q,Q){let k=L.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,Q,A.data);else{k.sort((J,j)=>J.start-j.start);let tt=0;for(let J=1;J<k.length;J++){let j=k[tt],ft=k[J],mt=j.start+j.count,lt=Dt(ft.start,A.width,4),Et=Dt(j.start,A.width,4);ft.start<=mt+1&&lt===Et&&Dt(ft.start+ft.count-1,A.width,4)===lt?j.count=Math.max(j.count,ft.start+ft.count-j.start):(++tt,k[tt]=ft)}k.length=tt+1;let G=i.getParameter(i.UNPACK_ROW_LENGTH),K=i.getParameter(i.UNPACK_SKIP_PIXELS),st=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let J=0,j=k.length;J<j;J++){let ft=k[J],mt=Math.floor(ft.start/4),lt=Math.ceil(ft.count/4),Et=mt%A.width,O=Math.floor(mt/A.width),rt=lt,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Et,O,rt,ct,q,Q,A.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,G),i.pixelStorei(i.UNPACK_SKIP_PIXELS,K),i.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function ot(L,A,q){let Q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=i.TEXTURE_3D);let ut=ie(L,A),k=A.source;e.bindTexture(Q,L.__webglTexture,i.TEXTURE0+q);let tt=n.get(k);if(k.version!==tt.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);let G=se.getPrimaries(se.workingColorSpace),K=A.colorSpace===zn?null:se.getPrimaries(A.colorSpace),st=A.colorSpace===zn||G===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let J=g(A.image,!1,r.maxTextureSize);J=me(A,J);let j=s.convert(A.format,A.colorSpace),ft=s.convert(A.type),mt=E(A.internalFormat,j,ft,A.colorSpace,A.isVideoTexture);Tt(Q,A);let lt,Et=A.mipmaps,O=A.isVideoTexture!==!0,rt=tt.__version===void 0||ut===!0,ct=k.dataReady,gt=M(A,J);if(A.isDepthTexture)mt=b(A.format===ts,A.type),rt&&(O?e.texStorage2D(i.TEXTURE_2D,1,mt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,mt,J.width,J.height,0,j,ft,null));else if(A.isDataTexture)if(Et.length>0){O&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,mt,Et[0].width,Et[0].height);for(let ht=0,et=Et.length;ht<et;ht++)lt=Et[ht],O?ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,lt.width,lt.height,j,ft,lt.data):e.texImage2D(i.TEXTURE_2D,ht,mt,lt.width,lt.height,0,j,ft,lt.data);A.generateMipmaps=!1}else O?(rt&&e.texStorage2D(i.TEXTURE_2D,gt,mt,J.width,J.height),ct&&ee(A,J,j,ft)):e.texImage2D(i.TEXTURE_2D,0,mt,J.width,J.height,0,j,ft,J.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){O&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,mt,Et[0].width,Et[0].height,J.depth);for(let ht=0,et=Et.length;ht<et;ht++)if(lt=Et[ht],A.format!==$e)if(j!==null)if(O){if(ct)if(A.layerUpdates.size>0){let Mt=nh(lt.width,lt.height,A.format,A.type);for(let Nt of A.layerUpdates){let ne=lt.data.subarray(Nt*Mt/lt.data.BYTES_PER_ELEMENT,(Nt+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Nt,lt.width,lt.height,1,j,ne)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,lt.width,lt.height,J.depth,j,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,mt,lt.width,lt.height,J.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,lt.width,lt.height,J.depth,j,ft,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,mt,lt.width,lt.height,J.depth,0,j,ft,lt.data)}else{O&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,mt,Et[0].width,Et[0].height);for(let ht=0,et=Et.length;ht<et;ht++)lt=Et[ht],A.format!==$e?j!==null?O?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,lt.width,lt.height,j,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,mt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,lt.width,lt.height,j,ft,lt.data):e.texImage2D(i.TEXTURE_2D,ht,mt,lt.width,lt.height,0,j,ft,lt.data)}else if(A.isDataArrayTexture)if(O){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,mt,J.width,J.height,J.depth),ct)if(A.layerUpdates.size>0){let ht=nh(J.width,J.height,A.format,A.type);for(let et of A.layerUpdates){let Mt=J.data.subarray(et*ht/J.data.BYTES_PER_ELEMENT,(et+1)*ht/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,J.width,J.height,1,j,ft,Mt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,j,ft,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,J.width,J.height,J.depth,0,j,ft,J.data);else if(A.isData3DTexture)O?(rt&&e.texStorage3D(i.TEXTURE_3D,gt,mt,J.width,J.height,J.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,j,ft,J.data)):e.texImage3D(i.TEXTURE_3D,0,mt,J.width,J.height,J.depth,0,j,ft,J.data);else if(A.isFramebufferTexture){if(rt)if(O)e.texStorage2D(i.TEXTURE_2D,gt,mt,J.width,J.height);else{let ht=J.width,et=J.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,mt,ht,et,0,j,ft,null),ht>>=1,et>>=1}}else if(Et.length>0){if(O&&rt){let ht=_e(Et[0]);e.texStorage2D(i.TEXTURE_2D,gt,mt,ht.width,ht.height)}for(let ht=0,et=Et.length;ht<et;ht++)lt=Et[ht],O?ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j,ft,lt):e.texImage2D(i.TEXTURE_2D,ht,mt,j,ft,lt);A.generateMipmaps=!1}else if(O){if(rt){let ht=_e(J);e.texStorage2D(i.TEXTURE_2D,gt,mt,ht.width,ht.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j,ft,J)}else e.texImage2D(i.TEXTURE_2D,0,mt,j,ft,J);m(A)&&u(Q),tt.__version=k.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function dt(L,A,q){if(A.image.length!==6)return;let Q=ie(L,A),ut=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let k=n.get(ut);if(ut.version!==k.__version||Q===!0){e.activeTexture(i.TEXTURE0+q);let tt=se.getPrimaries(se.workingColorSpace),G=A.colorSpace===zn?null:se.getPrimaries(A.colorSpace),K=A.colorSpace===zn||tt===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,J=A.image[0]&&A.image[0].isDataTexture,j=[];for(let et=0;et<6;et++)!st&&!J?j[et]=g(A.image[et],!0,r.maxCubemapSize):j[et]=J?A.image[et].image:A.image[et],j[et]=me(A,j[et]);let ft=j[0],mt=s.convert(A.format,A.colorSpace),lt=s.convert(A.type),Et=E(A.internalFormat,mt,lt,A.colorSpace),O=A.isVideoTexture!==!0,rt=k.__version===void 0||Q===!0,ct=ut.dataReady,gt=M(A,ft);Tt(i.TEXTURE_CUBE_MAP,A);let ht;if(st){O&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Et,ft.width,ft.height);for(let et=0;et<6;et++){ht=j[et].mipmaps;for(let Mt=0;Mt<ht.length;Mt++){let Nt=ht[Mt];A.format!==$e?mt!==null?O?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,Nt.width,Nt.height,mt,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Et,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,Nt.width,Nt.height,mt,lt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Et,Nt.width,Nt.height,0,mt,lt,Nt.data)}}}else{if(ht=A.mipmaps,O&&rt){ht.length>0&&gt++;let et=_e(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Et,et.width,et.height)}for(let et=0;et<6;et++)if(J){O?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,j[et].width,j[et].height,mt,lt,j[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Et,j[et].width,j[et].height,0,mt,lt,j[et].data);for(let Mt=0;Mt<ht.length;Mt++){let ne=ht[Mt].image[et].image;O?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,ne.width,ne.height,mt,lt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Et,ne.width,ne.height,0,mt,lt,ne.data)}}else{O?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt,lt,j[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Et,mt,lt,j[et]);for(let Mt=0;Mt<ht.length;Mt++){let Nt=ht[Mt];O?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,mt,lt,Nt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Et,mt,lt,Nt.image[et])}}}m(A)&&u(i.TEXTURE_CUBE_MAP),k.__version=ut.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function vt(L,A,q,Q,ut,k){let tt=s.convert(q.format,q.colorSpace),G=s.convert(q.type),K=E(q.internalFormat,tt,G,q.colorSpace),st=n.get(A),J=n.get(q);if(J.__renderTarget=A,!st.__hasExternalTextures){let j=Math.max(1,A.width>>k),ft=Math.max(1,A.height>>k);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,k,K,j,ft,A.depth,0,tt,G,null):e.texImage2D(ut,k,K,j,ft,0,tt,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ut,J.__webglTexture,0,le(A)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ut,J.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(L,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let Q=A.depthTexture,ut=Q&&Q.isDepthTexture?Q.type:null,k=b(A.stencilBuffer,ut),tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=le(A);It(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,k,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,k,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,k,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,L)}else{let Q=A.textures;for(let ut=0;ut<Q.length;ut++){let k=Q[ut],tt=s.convert(k.format,k.colorSpace),G=s.convert(k.type),K=E(k.internalFormat,tt,G,k.colorSpace),st=le(A);q&&It(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,K,A.width,A.height):It(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(A.depthTexture);Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let ut=Q.__webglTexture,k=le(A);if(A.depthTexture.format===kr)It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(A.depthTexture.format===ts)It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Zt(L){let A=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){let ut=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",ut)};Q.addEventListener("dispose",ut),A.__depthDisposeCallback=ut}A.__boundDepthTexture=Q}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=L.texture.mipmaps;Q&&Q.length>0?Pt(A.__webglFramebuffer[0],L):Pt(A.__webglFramebuffer,L)}else if(q){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=i.createRenderbuffer(),wt(A.__webglDepthbuffer[Q],L,!1);else{let ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=A.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,k)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),wt(A.__webglDepthbuffer,L,!1);else{let ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,k)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(L,A,q){let Q=n.get(L);A!==void 0&&vt(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Zt(L)}function z(L){let A=L.texture,q=n.get(L),Q=n.get(A);L.addEventListener("dispose",w);let ut=L.textures,k=L.isWebGLCubeRenderTarget===!0,tt=ut.length>1;if(tt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=A.version,o.memory.textures++),k){q.__webglFramebuffer=[];for(let G=0;G<6;G++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[G]=[];for(let K=0;K<A.mipmaps.length;K++)q.__webglFramebuffer[G][K]=i.createFramebuffer()}else q.__webglFramebuffer[G]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let G=0;G<A.mipmaps.length;G++)q.__webglFramebuffer[G]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(tt)for(let G=0,K=ut.length;G<K;G++){let st=n.get(ut[G]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&It(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let G=0;G<ut.length;G++){let K=ut[G];q.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[G]);let st=s.convert(K.format,K.colorSpace),J=s.convert(K.type),j=E(K.internalFormat,st,J,K.colorSpace,L.isXRRenderTarget===!0),ft=le(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,j,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,q.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,A);for(let G=0;G<6;G++)if(A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)vt(q.__webglFramebuffer[G][K],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,K);else vt(q.__webglFramebuffer[G],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(A)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let G=0,K=ut.length;G<K;G++){let st=ut[G],J=n.get(st),j=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,J.__webglTexture),Tt(j,st),vt(q.__webglFramebuffer,L,st,i.COLOR_ATTACHMENT0+G,j,0),m(st)&&u(j)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(G=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Q.__webglTexture),Tt(G,A),A.mipmaps&&A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)vt(q.__webglFramebuffer[K],L,A,i.COLOR_ATTACHMENT0,G,K);else vt(q.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,G,0);m(A)&&u(G),e.unbindTexture()}L.depthBuffer&&Zt(L)}function ae(L){let A=L.textures;for(let q=0,Q=A.length;q<Q;q++){let ut=A[q];if(m(ut)){let k=S(L),tt=n.get(ut).__webglTexture;e.bindTexture(k,tt),u(k),e.unbindTexture()}}}let kt=[],Bt=[];function At(L){if(L.samples>0){if(It(L)===!1){let A=L.textures,q=L.width,Q=L.height,ut=i.COLOR_BUFFER_BIT,k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(L),G=A.length>1;if(G)for(let st=0;st<A.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);let K=L.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let st=0;st<A.length;st++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[st]);let J=n.get(A[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,q,Q,0,0,q,Q,ut,i.NEAREST),l===!0&&(kt.length=0,Bt.length=0,kt.push(i.COLOR_ATTACHMENT0+st),L.depthBuffer&&L.resolveDepthBuffer===!1&&(kt.push(k),Bt.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let st=0;st<A.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,tt.__webglColorRenderbuffer[st]);let J=n.get(A[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function le(L){return Math.min(r.maxSamples,L.samples)}function It(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ot(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function me(L,A){let q=L.colorSpace,Q=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==nr&&q!==zn&&(se.getTransfer(q)===pe?(Q!==$e||ut!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function _e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=at,this.setTextureCube=$,this.rebindTextures=Ee,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=It}function ux(i,t){function e(n,r=zn){let s,o=se.getTransfer(r);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===kc)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===$e)return i.RGBA;if(n===kr)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===es)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===no||n===io||n===ro||n===so)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===no)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===no)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===$a||n===Ka||n===ja)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===tl||n===el)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qa||n===tl)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===el)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===nl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===xl||n===_l)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===gl)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===yl||n===Ml||n===bl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:fx,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends ci{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new mh,u={},S=e.getContextAttributes(),E=null,b=null,M=[],T=[],w=new St,R=null,v=new ue;v.viewport=new ce;let y=new ue;y.viewport=new ce;let I=[v,y],N=new Pa,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let dt=M[ot];return dt===void 0&&(dt=new Xr,M[ot]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(ot){let dt=M[ot];return dt===void 0&&(dt=new Xr,M[ot]=dt),dt.getGripSpace()},this.getHand=function(ot){let dt=M[ot];return dt===void 0&&(dt=new Xr,M[ot]=dt),dt.getHandSpace()};function W(ot){let dt=T.indexOf(ot.inputSource);if(dt===-1)return;let vt=M[dt];vt!==void 0&&(vt.update(ot.inputSource,ot.frame,c||o),vt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function H(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",at);for(let ot=0;ot<M.length;ot++){let dt=T[ot];dt!==null&&(T[ot]=null,M[ot].disconnect(dt))}V=null,X=null,m.reset();for(let ot in u)delete u[ot];t.setRenderTarget(E),f=null,p=null,d=null,r=null,b=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){s=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ot){if(r=ot,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",H),r.addEventListener("inputsourceschange",at),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,wt=null,Pt=null;S.depth&&(Pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=S.stencil?ts:kr,wt=S.stencil?Qr:$n);let Zt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(Zt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Ge(p.textureWidth,p.textureHeight,{format:$e,type:Bn,depthTexture:new ui(p.textureWidth,p.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ge(f.framebufferWidth,f.framebufferHeight,{format:$e,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(ot){for(let dt=0;dt<ot.removed.length;dt++){let vt=ot.removed[dt],wt=T.indexOf(vt);wt>=0&&(T[wt]=null,M[wt].disconnect(vt))}for(let dt=0;dt<ot.added.length;dt++){let vt=ot.added[dt],wt=T.indexOf(vt);if(wt===-1){for(let Zt=0;Zt<M.length;Zt++)if(Zt>=T.length){T.push(vt),wt=Zt;break}else if(T[Zt]===null){T[Zt]=vt,wt=Zt;break}if(wt===-1)break}let Pt=M[wt];Pt&&Pt.connect(vt)}}let $=new B,pt=new B;function _t(ot,dt,vt){$.setFromMatrixPosition(dt.matrixWorld),pt.setFromMatrixPosition(vt.matrixWorld);let wt=$.distanceTo(pt),Pt=dt.projectionMatrix.elements,Zt=vt.projectionMatrix.elements,Ee=Pt[14]/(Pt[10]-1),z=Pt[14]/(Pt[10]+1),ae=(Pt[9]+1)/Pt[5],kt=(Pt[9]-1)/Pt[5],Bt=(Pt[8]-1)/Pt[0],At=(Zt[8]+1)/Zt[0],le=Ee*Bt,It=Ee*At,Ot=wt/(-Bt+At),me=Ot*-Bt;if(dt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(me),ot.translateZ(Ot),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),Pt[10]===-1)ot.projectionMatrix.copy(dt.projectionMatrix),ot.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let _e=Ee+Ot,L=z+Ot,A=le-me,q=It+(wt-me),Q=ae*z/L*_e,ut=kt*z/L*_e;ot.projectionMatrix.makePerspective(A,q,Q,ut,_e,L),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function Ut(ot,dt){dt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(dt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(r===null)return;let dt=ot.near,vt=ot.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),N.near=y.near=v.near=dt,N.far=y.far=v.far=vt,(V!==N.near||X!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,X=N.far),N.layers.mask=ot.layers.mask|6,v.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;let wt=ot.parent,Pt=N.cameras;Ut(N,wt);for(let Zt=0;Zt<Pt.length;Zt++)Ut(Pt[Zt],wt);Pt.length===2?_t(N,v,y):N.projectionMatrix.copy(v.projectionMatrix),Tt(ot,N,wt)};function Tt(ot,dt,vt){vt===null?ot.matrix.copy(dt.matrixWorld):(ot.matrix.copy(vt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(dt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(dt.projectionMatrix),ot.projectionMatrixInverse.copy(dt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Vr*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(ot){l=ot,p!==null&&(p.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(ot){return u[ot]};let ie=null;function Dt(ot,dt){if(h=dt.getViewerPose(c||o),x=dt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let wt=!1;vt.length!==N.cameras.length&&(N.cameras.length=0,wt=!0);for(let z=0;z<vt.length;z++){let ae=vt[z],kt=null;if(f!==null)kt=f.getViewport(ae);else{let At=d.getViewSubImage(p,ae);kt=At.viewport,z===0&&(t.setRenderTargetTextures(b,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(b))}let Bt=I[z];Bt===void 0&&(Bt=new ue,Bt.layers.enable(z),Bt.viewport=new ce,I[z]=Bt),Bt.matrix.fromArray(ae.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(ae.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(kt.x,kt.y,kt.width,kt.height),z===0&&(N.matrix.copy(Bt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),wt===!0&&N.cameras.push(Bt)}let Pt=r.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let z=d.getDepthInformation(vt[0]);z&&z.isValid&&z.texture&&m.init(z,r.renderState)}if(Pt&&Pt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let z=0;z<vt.length;z++){let ae=vt[z].camera;if(ae){let kt=u[ae];kt||(kt=new qs,u[ae]=kt);let Bt=d.getCameraImage(ae);kt.sourceTexture=Bt}}}}for(let vt=0;vt<M.length;vt++){let wt=T[vt],Pt=M[vt];wt!==null&&Pt!==void 0&&Pt.update(wt,dt,c||o)}ie&&ie(ot,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),x=null}let ee=new Lf;ee.setAnimationLoop(Dt),this.setAnimationLoop=function(ot){ie=ot},this.dispose=function(){}}},fr=new Nn,px=new oe;function mx(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,jc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,S,E,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),d(m,u)):u.isMeshPhongMaterial?(s(m,u),h(m,u)):u.isMeshStandardMaterial?(s(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,b)):u.isMeshMatcapMaterial?(s(m,u),x(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),g(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,S,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===He&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===He&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let S=t.get(u),E=S.envMap,b=S.envMapRotation;E&&(m.envMap.value=E,fr.copy(b),fr.x*=-1,fr.y*=-1,fr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(fr)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,S,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*S,m.scale.value=E*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,S){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===He&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){let S=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function gx(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){let b=E.program;n.uniformBlockBinding(S,b)}function c(S,E){let b=r[S.id];b===void 0&&(x(S),b=h(S),r[S.id]=b,S.addEventListener("dispose",m));let M=E.program;n.updateUBOMapping(S,M);let T=t.render.frame;s[S.id]!==T&&(p(S),s[S.id]=T)}function h(S){let E=d();S.__bindingPointIndex=E;let b=i.createBuffer(),M=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let E=r[S.id],b=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,w=b.length;T<w;T++){let R=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,y=R.length;v<y;v++){let I=R[v];if(f(I,T,v,M)===!0){let N=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],X=0;for(let W=0;W<V.length;W++){let H=V[W],at=g(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+X,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,X),X+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,E,b,M){let T=S.value,w=E+"_"+b;if(M[w]===void 0)return typeof T=="number"||typeof T=="boolean"?M[w]=T:M[w]=T.clone(),!0;{let R=M[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return M[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function x(S){let E=S.uniforms,b=0,M=16;for(let w=0,R=E.length;w<R;w++){let v=Array.isArray(E[w])?E[w]:[E[w]];for(let y=0,I=v.length;y<I;y++){let N=v[y],V=Array.isArray(N.value)?N.value:[N.value];for(let X=0,W=V.length;X<W;X++){let H=V[X],at=g(H),$=b%M,pt=$%at.boundary,_t=$+pt;b+=pt,_t!==0&&M-_t<at.storage&&(b+=M-_t),N.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=at.storage}}}let T=b%M;return T>0&&(b+=M-T),S.__size=b,S.__cache={},this}function g(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){let E=S.target;E.removeEventListener("dispose",m);let b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function u(){for(let S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}var El=class{constructor(t={}){let{canvas:e=nf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,u=null,S=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=Pe;let T=0,w=0,R=null,v=-1,y=null,I=new ce,N=new ce,V=null,X=new Rt(0),W=0,H=e.width,at=e.height,$=1,pt=null,_t=null,Ut=new ce(0,0,H,at),Tt=new ce(0,0,H,at),ie=!1,Dt=new Zr,ee=!1,ot=!1,dt=new oe,vt=new B,wt=new ce,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ee(){return R===null?$:1}let z=n;function ae(_,P){return e.getContext(_,P)}try{let _={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),z===null){let P="webgl2";if(z=ae(P,_),z===null)throw ae(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let kt,Bt,At,le,It,Ot,me,_e,L,A,q,Q,ut,k,tt,G,K,st,J,j,ft,mt,lt,Et;function O(){kt=new Ug(z),kt.init(),mt=new ux(z,kt),Bt=new Ag(z,kt,t,mt),At=new cx(z,kt),Bt.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),le=new Bg(z),It=new $1,Ot=new hx(z,kt,At,It,Bt,mt,le),me=new Rg(b),_e=new Dg(b),L=new Hp(z),lt=new wg(z,L),A=new Ng(z,L,le,lt),q=new zg(z,A,L,le),J=new Og(z,Bt,Ot),G=new Cg(It),Q=new J1(b,me,_e,kt,Bt,lt,G),ut=new mx(b,It),k=new j1,tt=new rx(kt),st=new Tg(b,me,_e,At,q,f,l),K=new ax(b,q,Bt),Et=new gx(z,le,Bt,At),j=new Eg(z,kt,le),ft=new Fg(z,kt,le),le.programs=Q.programs,b.capabilities=Bt,b.extensions=kt,b.properties=It,b.renderLists=k,b.shadowMap=K,b.state=At,b.info=le}O();let rt=new gh(b,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=kt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=kt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(_){_!==void 0&&($=_,this.setSize(H,at,!1))},this.getSize=function(_){return _.set(H,at)},this.setSize=function(_,P,F=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,at=P,e.width=Math.floor(_*$),e.height=Math.floor(P*$),F===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(H*$,at*$).floor()},this.setDrawingBufferSize=function(_,P,F){H=_,at=P,$=F,e.width=Math.floor(_*F),e.height=Math.floor(P*F),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(I)},this.getViewport=function(_){return _.copy(Ut)},this.setViewport=function(_,P,F,U){_.isVector4?Ut.set(_.x,_.y,_.z,_.w):Ut.set(_,P,F,U),At.viewport(I.copy(Ut).multiplyScalar($).round())},this.getScissor=function(_){return _.copy(Tt)},this.setScissor=function(_,P,F,U){_.isVector4?Tt.set(_.x,_.y,_.z,_.w):Tt.set(_,P,F,U),At.scissor(N.copy(Tt).multiplyScalar($).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(_){At.setScissorTest(ie=_)},this.setOpaqueSort=function(_){pt=_},this.setTransparentSort=function(_){_t=_},this.getClearColor=function(_){return _.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,F=!0){let U=0;if(_){let D=!1;if(R!==null){let Y=R.texture.format;D=Y===Za||Y===Ya||Y===qa}if(D){let Y=R.texture.type,nt=Y===Bn||Y===$n||Y===jr||Y===Qr||Y===Wa||Y===Xa,Z=st.getClearColor(),it=st.getClearAlpha(),xt=Z.r,Ct=Z.g,bt=Z.b;nt?(x[0]=xt,x[1]=Ct,x[2]=bt,x[3]=it,z.clearBufferuiv(z.COLOR,0,x)):(g[0]=xt,g[1]=Ct,g[2]=bt,g[3]=it,z.clearBufferiv(z.COLOR,0,g))}else U|=z.COLOR_BUFFER_BIT}P&&(U|=z.DEPTH_BUFFER_BIT),F&&(U|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),st.dispose(),k.dispose(),tt.dispose(),It.dispose(),me.dispose(),_e.dispose(),q.dispose(),lt.dispose(),Et.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ht),rt.removeEventListener("sessionend",Kt),re.stop()};function ct(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let _=le.autoReset,P=K.enabled,F=K.autoUpdate,U=K.needsUpdate,D=K.type;O(),le.autoReset=_,K.enabled=P,K.autoUpdate=F,K.needsUpdate=U,K.type=D}function ht(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function et(_){let P=_.target;P.removeEventListener("dispose",et),Mt(P)}function Mt(_){Nt(_),It.remove(_)}function Nt(_){let P=It.get(_).programs;P!==void 0&&(P.forEach(function(F){Q.releaseProgram(F)}),_.isShaderMaterial&&Q.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,F,U,D,Y){P===null&&(P=Pt);let nt=D.isMesh&&D.matrixWorld.determinant()<0,Z=yo(_,P,F,U,D);At.setMaterial(U,nt);let it=F.index,xt=1;if(U.wireframe===!0){if(it=A.getWireframeAttribute(F),it===void 0)return;xt=2}let Ct=F.drawRange,bt=F.attributes.position,Ft=Ct.start*xt,Vt=(Ct.start+Ct.count)*xt;Y!==null&&(Ft=Math.max(Ft,Y.start*xt),Vt=Math.min(Vt,(Y.start+Y.count)*xt)),it!==null?(Ft=Math.max(Ft,0),Vt=Math.min(Vt,it.count)):bt!=null&&(Ft=Math.max(Ft,0),Vt=Math.min(Vt,bt.count));let zt=Vt-Ft;if(zt<0||zt===1/0)return;lt.setup(D,U,Z,F,it);let Gt,Jt=j;if(it!==null&&(Gt=L.get(it),Jt=ft,Jt.setIndex(Gt)),D.isMesh)U.wireframe===!0?(At.setLineWidth(U.wireframeLinewidth*Ee()),Jt.setMode(z.LINES)):Jt.setMode(z.TRIANGLES);else if(D.isLine){let Lt=U.linewidth;Lt===void 0&&(Lt=1),At.setLineWidth(Lt*Ee()),D.isLineSegments?Jt.setMode(z.LINES):D.isLineLoop?Jt.setMode(z.LINE_LOOP):Jt.setMode(z.LINE_STRIP)}else D.isPoints?Jt.setMode(z.POINTS):D.isSprite&&Jt.setMode(z.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Lt=D._multiDrawStarts,te=D._multiDrawCounts,Qt=D._multiDrawCount,hn=it?L.get(it).bytesPerElement:1,vr=It.get(U).currentProgram.getUniforms();for(let un=0;un<Qt;un++)vr.setValue(z,"_gl_DrawID",un),Jt.render(Lt[un]/hn,te[un])}else if(D.isInstancedMesh)Jt.renderInstances(Ft,zt,D.count);else if(F.isInstancedBufferGeometry){let Lt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,te=Math.min(F.instanceCount,Lt);Jt.renderInstances(Ft,zt,te)}else Jt.render(Ft,zt)};function ne(_,P,F){_.transparent===!0&&_.side===Je&&_.forceSinglePass===!1?(_.side=He,_.needsUpdate=!0,Yi(_,P,F),_.side=li,_.needsUpdate=!0,Yi(_,P,F),_.side=Je):Yi(_,P,F)}this.compile=function(_,P,F=null){F===null&&(F=_),u=tt.get(F),u.init(P),E.push(u),F.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),_!==F&&_.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),u.setupLights();let U=new Set;return _.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let Y=D.material;if(Y)if(Array.isArray(Y))for(let nt=0;nt<Y.length;nt++){let Z=Y[nt];ne(Z,F,D),U.add(Z)}else ne(Y,F,D),U.add(Y)}),u=E.pop(),U},this.compileAsync=function(_,P,F=null){let U=this.compile(_,P,F);return new Promise(D=>{function Y(){if(U.forEach(function(nt){It.get(nt).currentProgram.isReady()&&U.delete(nt)}),U.size===0){D(_);return}setTimeout(Y,10)}kt.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let jt=null;function Ae(_){jt&&jt(_)}function Ht(){re.stop()}function Kt(){re.start()}let re=new Lf;re.setAnimationLoop(Ae),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(_){jt=_,rt.setAnimationLoop(_),_===null?re.stop():re.start()},rt.addEventListener("sessionstart",Ht),rt.addEventListener("sessionend",Kt),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(P),P=rt.getCamera()),_.isScene===!0&&_.onBeforeRender(b,_,P,R),u=tt.get(_,E.length),u.init(P),E.push(u),dt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Dt.setFromProjectionMatrix(dt,Un,P.reversedDepth),ot=this.localClippingEnabled,ee=G.init(this.clippingPlanes,ot),m=k.get(_,S.length),m.init(),S.push(m),rt.enabled===!0&&rt.isPresenting===!0){let Y=b.xr.getDepthSensingMesh();Y!==null&&Se(Y,P,-1/0,b.sortObjects)}Se(_,P,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(pt,_t),Zt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Zt&&st.addToRenderList(m,_),this.info.render.frame++,ee===!0&&G.beginShadows();let F=u.state.shadowsArray;K.render(F,_,P),ee===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let U=m.opaque,D=m.transmissive;if(u.setupLights(),P.isArrayCamera){let Y=P.cameras;if(D.length>0)for(let nt=0,Z=Y.length;nt<Z;nt++){let it=Y[nt];Ti(U,D,_,it)}Zt&&st.render(_);for(let nt=0,Z=Y.length;nt<Z;nt++){let it=Y[nt];Gn(m,_,it,it.viewport)}}else D.length>0&&Ti(U,D,_,P),Zt&&st.render(_),Gn(m,_,P);R!==null&&w===0&&(Ot.updateMultisampleRenderTarget(R),Ot.updateRenderTargetMipmap(R)),_.isScene===!0&&_.onAfterRender(b,_,P),lt.resetDefaultState(),v=-1,y=null,E.pop(),E.length>0?(u=E[E.length-1],ee===!0&&G.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Se(_,P,F,U){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)u.pushLight(_),_.castShadow&&u.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Dt.intersectsSprite(_)){U&&wt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(dt);let nt=q.update(_),Z=_.material;Z.visible&&m.push(_,nt,Z,F,wt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Dt.intersectsObject(_))){let nt=q.update(_),Z=_.material;if(U&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),wt.copy(_.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),wt.copy(nt.boundingSphere.center)),wt.applyMatrix4(_.matrixWorld).applyMatrix4(dt)),Array.isArray(Z)){let it=nt.groups;for(let xt=0,Ct=it.length;xt<Ct;xt++){let bt=it[xt],Ft=Z[bt.materialIndex];Ft&&Ft.visible&&m.push(_,nt,Ft,F,wt.z,bt)}}else Z.visible&&m.push(_,nt,Z,F,wt.z,null)}}let Y=_.children;for(let nt=0,Z=Y.length;nt<Z;nt++)Se(Y[nt],P,F,U)}function Gn(_,P,F,U){let D=_.opaque,Y=_.transmissive,nt=_.transparent;u.setupLightsView(F),ee===!0&&G.setGlobalState(b.clippingPlanes,F),U&&At.viewport(I.copy(U)),D.length>0&&wi(D,P,F),Y.length>0&&wi(Y,P,F),nt.length>0&&wi(nt,P,F),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ti(_,P,F,U){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[U.id]===void 0&&(u.state.transmissionRenderTarget[U.id]=new Ge(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?sn:Bn,minFilter:wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Y=u.state.transmissionRenderTarget[U.id],nt=U.viewport||I;Y.setSize(nt.z*b.transmissionResolutionScale,nt.w*b.transmissionResolutionScale);let Z=b.getRenderTarget(),it=b.getActiveCubeFace(),xt=b.getActiveMipmapLevel();b.setRenderTarget(Y),b.getClearColor(X),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),Zt&&st.render(F);let Ct=b.toneMapping;b.toneMapping=gi;let bt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),u.setupLightsView(U),ee===!0&&G.setGlobalState(b.clippingPlanes,U),wi(_,F,U),Ot.updateMultisampleRenderTarget(Y),Ot.updateRenderTargetMipmap(Y),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Vt=0,zt=P.length;Vt<zt;Vt++){let Gt=P[Vt],Jt=Gt.object,Lt=Gt.geometry,te=Gt.material,Qt=Gt.group;if(te.side===Je&&Jt.layers.test(U.layers)){let hn=te.side;te.side=He,te.needsUpdate=!0,ms(Jt,F,U,Lt,te,Qt),te.side=hn,te.needsUpdate=!0,Ft=!0}}Ft===!0&&(Ot.updateMultisampleRenderTarget(Y),Ot.updateRenderTargetMipmap(Y))}b.setRenderTarget(Z,it,xt),b.setClearColor(X,W),bt!==void 0&&(U.viewport=bt),b.toneMapping=Ct}function wi(_,P,F){let U=P.isScene===!0?P.overrideMaterial:null;for(let D=0,Y=_.length;D<Y;D++){let nt=_[D],Z=nt.object,it=nt.geometry,xt=nt.group,Ct=nt.material;Ct.allowOverride===!0&&U!==null&&(Ct=U),Z.layers.test(F.layers)&&ms(Z,P,F,it,Ct,xt)}}function ms(_,P,F,U,D,Y){_.onBeforeRender(b,P,F,U,D,Y),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),D.onBeforeRender(b,P,F,U,_,Y),D.transparent===!0&&D.side===Je&&D.forceSinglePass===!1?(D.side=He,D.needsUpdate=!0,b.renderBufferDirect(F,P,U,D,_,Y),D.side=li,D.needsUpdate=!0,b.renderBufferDirect(F,P,U,D,_,Y),D.side=Je):b.renderBufferDirect(F,P,U,D,_,Y),_.onAfterRender(b,P,F,U,D,Y)}function Yi(_,P,F){P.isScene!==!0&&(P=Pt);let U=It.get(_),D=u.state.lights,Y=u.state.shadowsArray,nt=D.state.version,Z=Q.getParameters(_,D.state,Y,P,F),it=Q.getProgramCacheKey(Z),xt=U.programs;U.environment=_.isMeshStandardMaterial?P.environment:null,U.fog=P.fog,U.envMap=(_.isMeshStandardMaterial?_e:me).get(_.envMap||U.environment),U.envMapRotation=U.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,xt===void 0&&(_.addEventListener("dispose",et),xt=new Map,U.programs=xt);let Ct=xt.get(it);if(Ct!==void 0){if(U.currentProgram===Ct&&U.lightsStateVersion===nt)return Ei(_,Z),Ct}else Z.uniforms=Q.getUniforms(_),_.onBeforeCompile(Z,b),Ct=Q.acquireProgram(Z,it),xt.set(it,Ct),U.uniforms=Z.uniforms;let bt=U.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(bt.clippingPlanes=G.uniform),Ei(_,Z),U.needsLights=bo(_),U.lightsStateVersion=nt,U.needsLights&&(bt.ambientLightColor.value=D.state.ambient,bt.lightProbe.value=D.state.probe,bt.directionalLights.value=D.state.directional,bt.directionalLightShadows.value=D.state.directionalShadow,bt.spotLights.value=D.state.spot,bt.spotLightShadows.value=D.state.spotShadow,bt.rectAreaLights.value=D.state.rectArea,bt.ltc_1.value=D.state.rectAreaLTC1,bt.ltc_2.value=D.state.rectAreaLTC2,bt.pointLights.value=D.state.point,bt.pointLightShadows.value=D.state.pointShadow,bt.hemisphereLights.value=D.state.hemi,bt.directionalShadowMap.value=D.state.directionalShadowMap,bt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,bt.spotShadowMap.value=D.state.spotShadowMap,bt.spotLightMatrix.value=D.state.spotLightMatrix,bt.spotLightMap.value=D.state.spotLightMap,bt.pointShadowMap.value=D.state.pointShadowMap,bt.pointShadowMatrix.value=D.state.pointShadowMatrix),U.currentProgram=Ct,U.uniformsList=null,Ct}function _r(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=rs.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function Ei(_,P){let F=It.get(_);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function yo(_,P,F,U,D){P.isScene!==!0&&(P=Pt),Ot.resetTextureUnits();let Y=P.fog,nt=U.isMeshStandardMaterial?P.environment:null,Z=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:nr,it=(U.isMeshStandardMaterial?_e:me).get(U.envMap||nt),xt=U.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ct=!!F.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),bt=!!F.morphAttributes.position,Ft=!!F.morphAttributes.normal,Vt=!!F.morphAttributes.color,zt=gi;U.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=b.toneMapping);let Gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Jt=Gt!==void 0?Gt.length:0,Lt=It.get(U),te=u.state.lights;if(ee===!0&&(ot===!0||_!==y)){let Qe=_===y&&U.id===v;G.setState(U,_,Qe)}let Qt=!1;U.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==te.state.version||Lt.outputColorSpace!==Z||D.isBatchedMesh&&Lt.batching===!1||!D.isBatchedMesh&&Lt.batching===!0||D.isBatchedMesh&&Lt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Lt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Lt.instancing===!1||!D.isInstancedMesh&&Lt.instancing===!0||D.isSkinnedMesh&&Lt.skinning===!1||!D.isSkinnedMesh&&Lt.skinning===!0||D.isInstancedMesh&&Lt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Lt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Lt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Lt.instancingMorph===!1&&D.morphTexture!==null||Lt.envMap!==it||U.fog===!0&&Lt.fog!==Y||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==G.numPlanes||Lt.numIntersection!==G.numIntersection)||Lt.vertexAlphas!==xt||Lt.vertexTangents!==Ct||Lt.morphTargets!==bt||Lt.morphNormals!==Ft||Lt.morphColors!==Vt||Lt.toneMapping!==zt||Lt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Lt.__version=U.version);let hn=Lt.currentProgram;Qt===!0&&(hn=Yi(U,P,D));let vr=!1,un=!1,gs=!1,Me=hn.getUniforms(),yn=Lt.uniforms;if(At.useProgram(hn.program)&&(vr=!0,un=!0,gs=!0),U.id!==v&&(v=U.id,un=!0),vr||y!==_){At.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Me.setValue(z,"projectionMatrix",_.projectionMatrix),Me.setValue(z,"viewMatrix",_.matrixWorldInverse);let on=Me.map.cameraPosition;on!==void 0&&on.setValue(z,vt.setFromMatrixPosition(_.matrixWorld)),Bt.logarithmicDepthBuffer&&Me.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Me.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,un=!0,gs=!0)}if(D.isSkinnedMesh){Me.setOptional(z,D,"bindMatrix"),Me.setOptional(z,D,"bindMatrixInverse");let Qe=D.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Me.setValue(z,"boneTexture",Qe.boneTexture,Ot))}D.isBatchedMesh&&(Me.setOptional(z,D,"batchingTexture"),Me.setValue(z,"batchingTexture",D._matricesTexture,Ot),Me.setOptional(z,D,"batchingIdTexture"),Me.setValue(z,"batchingIdTexture",D._indirectTexture,Ot),Me.setOptional(z,D,"batchingColorTexture"),D._colorsTexture!==null&&Me.setValue(z,"batchingColorTexture",D._colorsTexture,Ot));let Mn=F.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&J.update(D,F,hn),(un||Lt.receiveShadow!==D.receiveShadow)&&(Lt.receiveShadow=D.receiveShadow,Me.setValue(z,"receiveShadow",D.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(yn.envMap.value=it,yn.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&P.environment!==null&&(yn.envMapIntensity.value=P.environmentIntensity),un&&(Me.setValue(z,"toneMappingExposure",b.toneMappingExposure),Lt.needsLights&&Mo(yn,gs),Y&&U.fog===!0&&ut.refreshFogUniforms(yn,Y),ut.refreshMaterialUniforms(yn,U,$,at,u.state.transmissionRenderTarget[_.id]),rs.upload(z,_r(Lt),yn,Ot)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(rs.upload(z,_r(Lt),yn,Ot),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Me.setValue(z,"center",D.center),Me.setValue(z,"modelViewMatrix",D.modelViewMatrix),Me.setValue(z,"normalMatrix",D.normalMatrix),Me.setValue(z,"modelMatrix",D.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){let Qe=U.uniformsGroups;for(let on=0,Xl=Qe.length;on<Xl;on++){let Zi=Qe[on];Et.update(Zi,hn),Et.bind(Zi,hn)}}return hn}function Mo(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function bo(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(_,P,F){let U=It.get(_);U.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),It.get(_.texture).__webglTexture=P,It.get(_.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:F,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let F=It.get(_);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0};let So=z.createFramebuffer();this.setRenderTarget=function(_,P=0,F=0){R=_,T=P,w=F;let U=!0,D=null,Y=!1,nt=!1;if(_){let it=It.get(_);if(it.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(z.FRAMEBUFFER,null),U=!1;else if(it.__webglFramebuffer===void 0)Ot.setupRenderTarget(_);else if(it.__hasExternalTextures)Ot.rebindTextures(_,It.get(_.texture).__webglTexture,It.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let bt=_.depthTexture;if(it.__boundDepthTexture!==bt){if(bt!==null&&It.has(bt)&&(_.width!==bt.image.width||_.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(_)}}let xt=_.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(nt=!0);let Ct=It.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?D=Ct[P][F]:D=Ct[P],Y=!0):_.samples>0&&Ot.useMultisampledRTT(_)===!1?D=It.get(_).__webglMultisampledFramebuffer:Array.isArray(Ct)?D=Ct[F]:D=Ct,I.copy(_.viewport),N.copy(_.scissor),V=_.scissorTest}else I.copy(Ut).multiplyScalar($).floor(),N.copy(Tt).multiplyScalar($).floor(),V=ie;if(F!==0&&(D=So),At.bindFramebuffer(z.FRAMEBUFFER,D)&&U&&At.drawBuffers(_,D),At.viewport(I),At.scissor(N),At.setScissorTest(V),Y){let it=It.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+P,it.__webglTexture,F)}else if(nt){let it=P;for(let xt=0;xt<_.textures.length;xt++){let Ct=It.get(_.textures[xt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,F,it)}}else if(_!==null&&F!==0){let it=It.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,it.__webglTexture,F)}v=-1},this.readRenderTargetPixels=function(_,P,F,U,D,Y,nt,Z=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=It.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&nt!==void 0&&(it=it[nt]),it){At.bindFramebuffer(z.FRAMEBUFFER,it);try{let xt=_.textures[Z],Ct=xt.format,bt=xt.type;if(!Bt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-U&&F>=0&&F<=_.height-D&&(_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Z),z.readPixels(P,F,U,D,mt.convert(Ct),mt.convert(bt),Y))}finally{let xt=R!==null?It.get(R).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(_,P,F,U,D,Y,nt,Z=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=It.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&nt!==void 0&&(it=it[nt]),it)if(P>=0&&P<=_.width-U&&F>=0&&F<=_.height-D){At.bindFramebuffer(z.FRAMEBUFFER,it);let xt=_.textures[Z],Ct=xt.format,bt=xt.type;if(!Bt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.bufferData(z.PIXEL_PACK_BUFFER,Y.byteLength,z.STREAM_READ),_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Z),z.readPixels(P,F,U,D,mt.convert(Ct),mt.convert(bt),0);let Vt=R!==null?It.get(R).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Vt);let zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rf(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Y),z.deleteBuffer(Ft),z.deleteSync(zt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,F=0){let U=Math.pow(2,-F),D=Math.floor(_.image.width*U),Y=Math.floor(_.image.height*U),nt=P!==null?P.x:0,Z=P!==null?P.y:0;Ot.setTexture2D(_,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,nt,Z,D,Y),At.unbindTexture()};let Wl=z.createFramebuffer(),C=z.createFramebuffer();this.copyTextureToTexture=function(_,P,F=null,U=null,D=0,Y=null){Y===null&&(D!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=D,D=0):Y=0);let nt,Z,it,xt,Ct,bt,Ft,Vt,zt,Gt=_.isCompressedTexture?_.mipmaps[Y]:_.image;if(F!==null)nt=F.max.x-F.min.x,Z=F.max.y-F.min.y,it=F.isBox3?F.max.z-F.min.z:1,xt=F.min.x,Ct=F.min.y,bt=F.isBox3?F.min.z:0;else{let Mn=Math.pow(2,-D);nt=Math.floor(Gt.width*Mn),Z=Math.floor(Gt.height*Mn),_.isDataArrayTexture?it=Gt.depth:_.isData3DTexture?it=Math.floor(Gt.depth*Mn):it=1,xt=0,Ct=0,bt=0}U!==null?(Ft=U.x,Vt=U.y,zt=U.z):(Ft=0,Vt=0,zt=0);let Jt=mt.convert(P.format),Lt=mt.convert(P.type),te;P.isData3DTexture?(Ot.setTexture3D(P,0),te=z.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ot.setTexture2DArray(P,0),te=z.TEXTURE_2D_ARRAY):(Ot.setTexture2D(P,0),te=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,P.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,P.unpackAlignment);let Qt=z.getParameter(z.UNPACK_ROW_LENGTH),hn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),vr=z.getParameter(z.UNPACK_SKIP_PIXELS),un=z.getParameter(z.UNPACK_SKIP_ROWS),gs=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Gt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ct),z.pixelStorei(z.UNPACK_SKIP_IMAGES,bt);let Me=_.isDataArrayTexture||_.isData3DTexture,yn=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let Mn=It.get(_),Qe=It.get(P),on=It.get(Mn.__renderTarget),Xl=It.get(Qe.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,on.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xl.__webglFramebuffer);for(let Zi=0;Zi<it;Zi++)Me&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(_).__webglTexture,D,bt+Zi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(P).__webglTexture,Y,zt+Zi)),z.blitFramebuffer(xt,Ct,nt,Z,Ft,Vt,nt,Z,z.DEPTH_BUFFER_BIT,z.NEAREST);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(D!==0||_.isRenderTargetTexture||It.has(_)){let Mn=It.get(_),Qe=It.get(P);At.bindFramebuffer(z.READ_FRAMEBUFFER,Wl),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,C);for(let on=0;on<it;on++)Me?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mn.__webglTexture,D,bt+on):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mn.__webglTexture,D),yn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.__webglTexture,Y,zt+on):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qe.__webglTexture,Y),D!==0?z.blitFramebuffer(xt,Ct,nt,Z,Ft,Vt,nt,Z,z.COLOR_BUFFER_BIT,z.NEAREST):yn?z.copyTexSubImage3D(te,Y,Ft,Vt,zt+on,xt,Ct,nt,Z):z.copyTexSubImage2D(te,Y,Ft,Vt,xt,Ct,nt,Z);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else yn?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(te,Y,Ft,Vt,zt,nt,Z,it,Jt,Lt,Gt.data):P.isCompressedArrayTexture?z.compressedTexSubImage3D(te,Y,Ft,Vt,zt,nt,Z,it,Jt,Gt.data):z.texSubImage3D(te,Y,Ft,Vt,zt,nt,Z,it,Jt,Lt,Gt):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,Ft,Vt,nt,Z,Jt,Lt,Gt.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,Ft,Vt,Gt.width,Gt.height,Jt,Gt.data):z.texSubImage2D(z.TEXTURE_2D,Y,Ft,Vt,nt,Z,Jt,Lt,Gt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Qt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,hn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,vr),z.pixelStorei(z.UNPACK_SKIP_ROWS,un),z.pixelStorei(z.UNPACK_SKIP_IMAGES,gs),Y===0&&P.generateMipmaps&&z.generateMipmap(te),At.unbindTexture()},this.initRenderTarget=function(_){It.get(_).__webglFramebuffer===void 0&&Ot.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ot.setTextureCube(_,0):_.isData3DTexture?Ot.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ot.setTexture2DArray(_,0):Ot.setTexture2D(_,0),At.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,At.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var ao=new B;function En(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ao.copy(t),ao[n]=0,ao.normalize();let c=.5*o/(o+a),h=1-ao.angleTo(i)/l;return Math.sign(ao[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Vi=class i extends xe{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,x=d.length/6,g=new B,m=.5/o;for(let u=0,S=0;u<d.length;u+=3,S+=2)switch(l.fromArray(d,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[u+0]=h.x*Math.sign(l.x)+c.x*s,d[u+1]=h.y*Math.sign(l.y)+c.y*s,d[u+2]=h.z*Math.sign(l.z)+c.z*s,p[u+0]=c.x,p[u+1]=c.y,p[u+2]=c.z,Math.floor(u/x)){case 0:g.set(1,0,0),f[S+0]=En(g,c,"z","y",s,n),f[S+1]=1-En(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),f[S+0]=1-En(g,c,"z","y",s,n),f[S+1]=1-En(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),f[S+0]=1-En(g,c,"x","z",s,t),f[S+1]=En(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[S+0]=1-En(g,c,"x","z",s,t),f[S+1]=1-En(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[S+0]=1-En(g,c,"x","y",s,t),f[S+1]=1-En(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),f[S+0]=En(g,c,"x","y",s,t),f[S+1]=1-En(g,c,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Cl=(...i)=>new B(...i),Rl=(i=31)=>()=>(i=i*16807%2147483647)/2147483647;function lo(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new mn(n);return r.colorSpace=Pe,r.anisotropy=8,r}function kn(i,t,e,n=0,r=0,s=0){let o=new he(t,e);return o.position.set(n,r,s),i.add(o),o}var ze=(i,t=.15,e=.32,n=null)=>new Zn({color:i,metalness:t,roughness:e,map:n}),xi=(i,t,e,n,r,s,o,a,l=.03)=>kn(i,l?new Vi(r,s,o,2,l):new xe(r,s,o),a,t,e,n),Bf=(i,t,e,n,r,s,o)=>kn(i,new Ue(r,s).rotateX(-Math.PI/2),o,t,e,n);function Of(i){let t=new De,e=new ue(32,1,.05,160);t.background=new Rt(264467);let n=512,r=256,s=new Uint16Array(n*r*4);for(let c=0;c<r;c++)for(let h=0;h<n;h++){let d=h/n,p=c/r,f=(M,T,w,R)=>Math.exp(-(((d-M)/w)**4+((p-T)/R)**4)),x=4*f(.33,.7,.132,.073)+2.8*f(.98,.67,.024,.22),g=6*f(.71,.74,.05,.25)+3*f(.15,.58,.06,.18),m=1.7*f(.56,.85,.12,.065),u=1-.85*(Math.abs(Math.sin(92*d))<.1||Math.abs(Math.sin(61*p))<.075),S=14*f(.22,.57,.003,.089)+7*f(.612,.52,.013,.1),E=.025+.047*f(.51,.28,.49,.16),b=[E+(x*.49+g+m)*u+S,E*.91+(x*.79+g*.59+m)*u+S*.96,E*.81+.023+(x+g*.27+m)*u+S*.89,1];for(let M=0;M<4;M++)s[(c*n+h)*4+M]=ir.toHalfFloat(b[M])}let o=new rn(s,n,r,$e,sn);o.mapping=zi,o.needsUpdate=!0;let a=new ki(i);t.environment=a.fromEquirectangular(o).texture,a.dispose(),o.dispose();let l=(c,h,d,p,f)=>{let x=new Tn(p,f);return x.position.set(c,h,d),t.add(x),x};return l(-2,3,-4,16762506,2.25),l(3,.7,1,7582463,1.3),{scene:t,camera:e,lamp:l}}var xx={Library:.003,Shell:.008,Page:.012,Tailor:.013,Bread:.015,Cradle:.01,Vigil:.008,Go:.016,Faraday:.014,Grids:.011,Chip:.013,Fibre:.009,Chess:.016,Lab:.012};function zf(i,t,e){let n=i.userData;if(n.stop=e?0:xx[t]||0,!n.stop||n.focusMark)return;let r=i.lookAt;n.focusMark=new B,i.lookAt=function(s,o,a){let l=s?.isVector3?s:n.focusMark.set(s,o,a);return n.distance=this.position.distanceTo(l),r.call(this,l)}}function kf(i,t,e,n=[0,0,0],r=!1,s=i){let o=t.target;i.add(o),o.position.set(...n),t.position.normalize().multiplyScalar(e*1.9).add(o.position),t.castShadow=!0;let a=t.shadow,l=e*.5;a.mapSize.set(1024,1024),Object.assign(a.camera,{left:-l,right:l,top:l,bottom:-l,near:.3,far:e*4}),a.camera.updateProjectionMatrix(),a.bias=-12e-5,a.normalBias=8e-4*e,a.autoUpdate=r,a.needsUpdate=!0;let c=h=>h.isMesh&&!h.material?.transparent;return i.traverse(h=>{c(h)&&h.material?.isMeshStandardMaterial&&(h.receiveShadow=!0)}),s.traverse(h=>{c(h)&&!h.material.isShaderMaterial&&!h.material.isMeshBasicMaterial&&h.geometry.type!=="PlaneGeometry"&&(h.castShadow=!0)}),a}var os=(i,t=1)=>new Te({color:new Rt(i).multiplyScalar(t)}),co=(i,t,e,n)=>{let r=new en;return i.add(r),r.position.set(t,e,n),r};function mr(i,t,e,n,r,s,o){return kn(i,new di(r,s,9,64),o,t,e,n)}var ho=(i,t,e,n,r)=>kn(i,new rr(n.map(s=>new St(...s)),56),r,t,0,e);function Vf(i){let t=new Map,e=(r,s,o,a,l,c,h)=>{t.has(r)||t.set(r,[]),t.get(r).push(new oe().makeScale(l,c,h).setPosition(s,o,a))};function n(){for(let[r,s]of t){let o=new ln(new xe(1,1,1),r,s.length);s.forEach((a,l)=>o.setMatrixAt(l,a)),i.add(o)}}return{box:e,build:n}}function _x(i,t){let e=Rl(771),{box:n,build:r}=Vf(i),s=ze(4399894,.1,.31),o=ze(13210956,.78,.235),a=ze(1984316,.22,.58),l=ze(2236970,.8,.26),c=ze(14998987,.12,.185),h=os(16759652,6),d=ze(1579544,.04,.9);for(let w of i.children.filter(R=>R.isGroup&&R.children[0]?.geometry.type==="LatheGeometry"))kn(w,new gn(.357,.339,.037,48),d,0,.007,0);for(let w of i.children)w.geometry?.type==="PlaneGeometry"&&w.geometry.parameters.width===8&&(w.material.roughness=.516),w.geometry?.type==="PlaneGeometry"&&w.geometry.parameters.width===1.17&&(w.visible=!1);let p=i.children.find(w=>w.isMesh&&w.geometry.parameters?.width===160);p.visible=!1;let f=ze(9791299,.095,.4,lo(1024,1024,(w,R,v)=>{w.fillStyle="#916c52",w.fillRect(0,0,R,v);for(let y=0;y<14e3;y++){let I=e()*v;w.lineWidth=.3+e()*1.4,w.strokeStyle=y%2?"#ebbc8914":"#2614142b",w.beginPath(),w.moveTo(0,I),w.bezierCurveTo(300,I+Math.sin(I*.24)*4,560,I+e()*14,1024,I+8),w.stroke()}}));f.bumpMap=f.map,f.bumpScale=.018,xi(i,0,-.8,0,18,.62,16,f,.19),xi(i,0,-1.128,0,17.94,.055,15.94,o,.03);let x=co(i,-2.42,-.49,-5.86);x.rotation.y=.19,xi(x,0,1,0,4.26,2.06,1.08,s,.18),xi(x,0,.08,0,4.5,.18,1.3,s,.07),xi(x,0,.18,0,4.36,.027,1.2,o,.009);let g=lo(512,512,(w,R,v)=>{w.translate(256,256),w.fillStyle="#f3debf",w.fillRect(-256,-256,512,512),w.fillStyle="#311e1a",w.font="bold 48px Georgia",w.textAlign="center",w.textBaseline="middle";for(let y=0;y<60;y++)w.fillRect(-2,-242,4,y%5===0?31:16),y%5===0&&(w.save(),w.translate(0,-174),w.rotate(-Math.PI*y/30),w.fillText(String(y/5||12),0,0),w.restore()),w.rotate(Math.PI/30);w.font="18px Georgia",w.fillText("W I E N",0,83)}),m=[];for(let w of[-1,1]){let R=w*1.02;kn(x,new Ys(.84,64),ze(16777215,0,.67,g),R,1.08,.555),mr(x,R,1.08,.582,.852,.061,o);for(let v=0;v<3;v++){let y=co(x,R,1.08,.61+.023*v);xi(y,0,[.23,.31,.32][v],0,[.066,.038,.019][v],[.59,.75,.93][v],.026,v===2?ze(10363156):l,0),y.rotation.z=[w*.72,1.72*w,.7][v],w>0&&v===2&&m.push(y)}ho(x,R,0,[[.07,1.98],[.07,2.26],[.245,2.26],[.245,2.34],[0,2.34]],o).position.y=w===1?0:-.19}for(let w of[-1,1]){let R=w<0?ze(15649680,0,.35):ze(1644578,.15,.265);for(let v=0;v<7;v++){let y=w*(5.08+.77*(v%2)+e()*.11),I=-3.5+Math.floor(v/2)*.86+e()*.14,N=v%5===0?1.32:.95,V=co(i,y,-.49,I);ho(V,0,0,[[0,.006],[.305,.006],[.32,.059],[.29,.11],[.25,.125],[.25,.16],[.174,.211],[.1,.44*N],[.19,.55*N],[.208,.58*N],[.17,.632*N],[0,.65*N]],R),kn(V,new fi(.197,24,16),R,0,.77*N,0)}}let u=co(i,6.47,-.49,2.56);ho(u,0,0,[[0,0],[.89,.02],[1.26,.108],[1.26,.15],[.9,.127],[0,.059]],c),ho(u,0,0,[[.29,.088],[.36,.099],[.395,.165],[.48,.2],[.595,.36],[.676,.959],[.624,.96],[.595,.74],[0,.71]],c),mr(u,.703,.58,0,.33,.061,c),mr(u,0,.958,0,.658,.017,o).rotation.x=Math.PI/2,ho(u,0,0,[[0,.807],[.614,.82],[.627,.86]],ze(3413254,0,.175));let S=co(i,-6.06,-.485,2.7);S.rotation.y=-.24;let E=lo(512,800,(w,R,v)=>{w.fillStyle="#e7d5b6",w.fillRect(0,0,R,v),w.fillStyle="#31251c",w.font="38px Georgia",w.fillText("Schach",40,65),w.strokeStyle="#7a6748",w.font="italic 24px Georgia";for(let y=0;y<17;y++){let I=y*40+96;w.strokeRect(28,I,451,40),w.fillText(y+1+".",45,I+28),y<8&&w.fillText(["e4      e5","Nf3    Nc6","Bb5    a6","Ba4    Nf6","O-O    Be7","Re1    b5","Bb3    d6","c3      O-O"][y],146,I+27)}});xi(S,0,.022,0,2.61,.04,4,c,.02),Bf(S,0,.048,0,2.6,4,ze(16777215,0,.82,E)),xi(S,.73,.125,.16,.12,.136,3.51,l,.028).rotation.y=-.18;let b=i.children.find(w=>w.isDirectionalLight);t.shadowMap.enabled=!0,t.shadowMap.type=La,kf(i,b,19,[0,.07,0],!0),b.intensity=2.02,i.fog=new qn(4867139,.022),i.background=new Rt(3753819);for(let w of[-1,1])mr(i,0,-1,w*9.2,2.42,.134,s),mr(i,0,-1,w*9.2,1.93,.11,s);let M=os(8562895,.66),T=os(16759661,3.4);for(let w=-7;w<=7;w++){let R=5*w;n(s,R,4,-19,.44,36,.48),n(o,R,4,-18.68,.091,38,.041),n(a,R,-3,-19,5,5,.5);for(let y=0;y<11;y++)n(s,R,2.7*y-.5,-19,5,.123,.16),n(l,R+2.5,3,-19,.064,29,.13);let v=e()*14+31;n(l,R,6,-v,4.6,e()*25+13,3);for(let y=0;y<14;y++)for(let I=-1;I<2;I++)n(e()>.36?M:T,R+1.47*I,2.2*y-6,-v+1.6,1,1.47,.086);w%2===0&&(n(o,R,10,-14,.075,11,.075),kn(i,new fi(.73,24,12),h,R,4.5,-14),mr(i,R,4.5,-14,.75,.058,o).rotation.x=Math.PI/2)}return r(),w=>{m[0].rotation.z=-.75-w*Math.PI/30}}function vx(i,t){let{box:e,build:n}=Vf(i),r=Rl(1243),s=ze(1383464,.28,.38),o=ze(9809346,.87,.22),a=ze(13992759,.71,.27),l=ze(2185863,.43,.29),c=os(16756803,2.35),h=os(4259058,1.4),d=os(11852031,1.08),p=m=>Cl(m,2.35*Math.sin((m/94+.5)*8.6+1.47),3.1*Math.sin((m/94+.5)*9));i.environment=Of(t).scene.environment,i.environmentIntensity=.58,i.fog=new qn(4904,.028);let f=new Tn(11852031,1.4);f.position.set(2,3,1),i.add(f);function x(m,u,S,E,b=0,M=0){let T=new Yn(Array.from({length:25},(w,R)=>p(u+(m-u)*R/24).add(Cl(0,b,M))));kn(i,new sr(T,44,S,32,!1),E)}x(-14,-48,1.38,s);for(let m=0;m<36;m++){let u=m*Math.PI/18;x(-14,-46,.117,o,1.19*Math.sin(u),1.19*Math.cos(u))}function g(m,u,S,E){let b=p(m);mr(i,b.x,b.y,b.z,u,S,E).quaternion.setFromUnitVectors(Cl(0,0,1),p(m+.1).sub(p(m-.1)).normalize())}for(let m=-28;m<-17;m+=.43)g(m,1.395,.11,s);for(let m=0;m<17;m++)g(-17+m*.185,1.395+m*.009,.161,m===2||m===4?a:m>11?o:l);for(let m=0;m<3;m++)g(-13.86+m*.082,1.1+m*.081,.092,a);for(let m=-5;m<=6;m++){let u=9*m,S=-15-r()*7;e(s,u,0,S,8.9,52,1.7);for(let E=-13;E<14;E++){let b=1.46*E;e(l,u,b,S+1,8.3,1.26,.57),e(o,u,b+.585,S+1.34,8.3,.044,.04);for(let M=0;M<8;M++){let T=u+M-3.5;e(s,T,b,S+1.31,.81,.72,.26),e(o,T,b+.24,S+1.47,.7,.09,.1),r()>.37&&e(r()>.25?h:c,T+.23,b+.16,S+1.55,.13,.09,.056)}}e(o,u+4.37,0,S+1,.15,52,.31),m%3===0&&e(d,u+4.36,0,S+1.22,.074,49,.2)}return n(),()=>{}}function Gf(i,t,e,n,r,s){zf(i.camera,["","","","Chip","Fibre","Chess","Lab"][t],r.orbit),(t===4||t===5)&&(i.relight??=(t===4?vx:_x)(i.scene,s),i.relight(n))}var Vn;function yx(){if(Vn)return Vn;let i=512,t=new Uint8Array(i*i*4),e=3199,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<i;r++){let s=n(),o=n()<.056?1:0;for(let a=0;a<i;a++){let l=4*(a+i*r);t[l]=n()*255,t[l+1]=(s*.55+n()*.45)*255,t[l+2]=o*(.5+.5*Math.cos(a*.02455+s*28))**4*255,t[l+3]=255}}return Vn=new rn(t,i,i),Vn.wrapS=Vn.wrapT=an,Vn.generateMipmaps=!0,Vn.minFilter=wn,Vn.magFilter=Re,Vn.anisotropy=4,Vn.needsUpdate=!0,Vn}var Hf=new WeakSet;function Wf(i){Hf.has(i)||(Hf.add(i),i.traverse(t=>{if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])!e?.isMeshStandardMaterial||e.transparent||e.normalMap||e.onBeforeCompile!==pn.prototype.onBeforeCompile||(e.onBeforeCompile=n=>{n.uniforms.patinaMap={value:yx()},n.vertexShader=`varying vec3 objectPos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 objectPos=position;`),n.fragmentShader=`varying vec3 objectPos; uniform sampler2D patinaMap;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 p=objectPos.xy+vec2(.411,.817)*objectPos.z;
     vec3 streak=texture2D(patinaMap,p*vec2(.59,2.21)).rgb;
     vec2 marks=texture2D(patinaMap,p*.066).rg;
     float variation=dot(vec2(.5)-marks,vec2(.115,.084));
     diffuseColor.rgb*=1.-variation+dot(streak.rg-.5,vec2(.044,.062))-.079*streak.b;
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+variation*1.6+(streak.g-.5)*.112+.169*streak.b,.061,1.);`)},e.needsUpdate=!0)}))}var Gi=(...i)=>new B(...i),je=Math.PI,as=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function Il(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new mn(n);return r.anisotropy=4,r.wrapS=r.wrapT=an,r}function Mx(){return Il(256,256,(i,t,e)=>{let n=i.createImageData(t,e),r=as(544);for(let s=0;s<t*e*4;s+=4){let o=r()*255;n.data.set([o,o,o,255],s)}i.putImageData(n,0,0)})}function bx(){return Il(1536,1024,(i,t,e)=>{let n=as(54723);i.fillStyle="#cfb28c",i.fillRect(0,0,t,e);for(let c=0;c<4200;c++){i.strokeStyle=c%4?"rgba(86,44,12,.071)":"rgba(255,237,200,.11)",i.lineWidth=.3+n()*3;let h=n()*t*1.4-t*.4,d=n()*e,p=n()*800+85;i.beginPath(),i.moveTo(h,d),i.bezierCurveTo(h+p*.32,d+3,h+p*.69,d+n()*13-7,h+p,d+n()*5-2.5),i.stroke()}function r(c,h,d,p,f){i.fillStyle=f,i.fillRect(c,h,d,p)}for(let c=0;c<80;c++)i.strokeStyle="rgba(55,19,7,"+(1-c/80)*.115+")",i.lineWidth=2,i.strokeRect(c*.52,c*.64,t-c*1.04,e-c*1.28);let s="#29251e",o="#fffbe8";function a(c,h,d,p,f=s,x="Arial"){i.fillStyle=f,i.font="bold "+p+"px "+x,i.fillText(c,h,d)}function l(c,h,d,p){for(let f=0;f<d;){let x=1+Math.floor(n()*5);r(c+f,h,x,p,s),f+=x+1+Math.floor(n()*5)}}for(let c of[228,1308]){r(c-28,1,56,e-2,"#49372e99"),r(c-21,0,42,e,"#243637");for(let h=-17;h<19;h+=6)r(c+h,0,1,e,"#617473");r(c-25,700,50,110,"#747973"),r(c-23,703,46,2,"#efeac9"),r(c-22,732,44,5,"#485359")}r(335,175,532,42,s),a("COMPUTE    /    ACCELERATOR    SERIES",349,205,23,o),a("04 / 017",320,378,145),r(333,415,537,6,s),a("RACK MODULES    \u2022    8 UNITS",335,477,33),a("HOLD FOR INSTALLATION",336,536,36),a("DRY STORE     +15  \u2014  25 \xB0C",337,586,25),r(927,172,304,420,"#4a361d77"),r(922,166,304,420,o),r(932,178,284,55,s),a("R  08      /     BAY    17",946,215,26,o),l(943,245,258,87),a("A-02   0435  71200144",945,352,21,s,"monospace"),a("DELIVERY     02   /   04",944,400,22),r(943,415,259,3,s);for(let c=0;c<4;c++)r(945,435+c*13,125+n()*100,5,"#4c4640");l(943,502,254,65);for(let c=0;c<4;c++)i.lineWidth=5,i.strokeStyle=s,i.strokeRect(334+c*159,670,135,133);for(let c of[378,423])r(c-6,710,12,62,s),i.fillStyle=s,i.beginPath(),i.moveTo(c,689),i.lineTo(c-18,718),i.lineTo(c+18,718),i.fill();r(357,774,88,7,s),i.beginPath(),i.arc(561,739,48,je,2*je),i.fill(),r(557,730,8,50,s),i.beginPath(),i.arc(546,769,15,0,je),i.stroke(),i.beginPath(),i.arc(719,724,33,0,je),i.lineTo(686,695),i.lineTo(752,695),i.fill(),r(716,734,7,46,s),r(691,774,56,7,s),a("ESD",833,750,43),a("SENSITIVE",828,777,18),r(992,669,234,135,"#ed6723"),a("FRAGILE",1006,725,44),a("HANDLE WITH CARE",1007,776,21)})}function Sx(){return Il(1536,1024,i=>{let t=as(5324);for(let e=0;e<16;e++){i.save(),i.translate(e%4*384,Math.floor(e/4)*256);let n=e%3===1;i.fillStyle=n?"#c9bfac":e%5===0?"#847968":"#b49778",i.fillRect(0,0,384,256);for(let o=0;o<440;o++){i.fillStyle=o%3?"#34261910":"#ffffcc12";let a=t()*384;i.fillRect(a,t()*255,(384-a)*t(),1)}for(let o of[49,322])i.fillStyle="#172122",i.fillRect(o,0,10,256),i.fillStyle="#736e62",i.fillRect(o-1,174+e%3*14,12,24);let r=75+e%3*68,s=33+e%4*21;i.fillStyle="#f9f6ec",i.fillRect(r,s,91,70),i.fillStyle="#1f2428",i.fillRect(r+3,s+5,85,14),i.fillStyle="#f9f6ec",i.font="bold 11px monospace",i.fillText("STAGE / "+(10+3*e),r+7,s+16),i.fillStyle="#242428";for(let o=0;o<80;o+=3)i.fillRect(r+5+o,s+24,1+t(),21);for(let o=0;o<3;o++)i.fillRect(r+5,s+49+o*7,t()*31+45,3);e%4!==0&&(i.fillStyle=e%7?"#ae542b":"#dc9e31",i.fillRect(r,s+75,31,19),i.fillStyle="#342923",i.fillRect(r+3,s+78,25,3)),i.fillStyle="#3f3228",i.font="bold 16px monospace",i.fillText("\u2191\u2191   "+(84+e)+" / A",e%3===0?195:80,208),i.lineWidth=3,i.strokeStyle="#3f302665",i.strokeRect(2,2,380,252),i.restore()}})}function Tx(){return Il(512,2048,(i,t,e)=>{let n=as(823455);function r(o,a,l,c,h){i.fillStyle=h,i.fillRect(o,a,l,c)}function s(o,a,l,c,h){i.fillStyle=h,i.font="bold "+c+"px monospace",i.fillText(o,a,l)}r(0,0,t,e,"#131921");for(let o of[0,494]){r(o,0,18,e,"#404650"),r(o,0,1,e,"#aebfc1");for(let a=0;a<140;a++)r(o+6,6+a*14.5,6,7,"#15191c")}for(let o=0;o<10;o++){let a=16+201*o;r(22,a,467,197,"#4c5459"),r(23,a+1,464,194,"#171c22"),r(30,a+6,444,4,"#050709");for(let l=0;l<6;l++){let c=46+l*68;r(c,a+15,63,33,"#38424a"),r(c+4,a+19,55,22,"#14232c"),r(c+4,a+19,55,2,"#687581");for(let h=0;h<6;h++)r(c+8+h*6,a+23,2,13,"#52616b");r(c+48,a+20,8,10,"#81613a")}for(let l=0;l<4;l++){let c=104+100*l;i.beginPath(),i.arc(c,a+109,44,0,2*je),i.fillStyle="#0a1016",i.fill();for(let h=0;h<11;h++)i.beginPath(),i.arc(c,a+109,39,h*.5712,h*.5712+.31),i.lineTo(c,a+109),i.fillStyle="#2a363b",i.fill();for(let h=12;h<44;h+=4)i.beginPath(),i.arc(c,a+109,h,0,2*je),i.lineWidth=1,i.strokeStyle="#49545a",i.stroke();i.beginPath(),i.arc(c,a+109,10,0,2*je),i.fillStyle="#1d2125",i.fill()}r(38,a+160,432,30,"#343f46");for(let l=0;l<16;l++)r(236+12*l,a+166,7,16,"#11131b");r(56,a+164,82,20,"#acbbc0");for(let l=0;l<76;l+=3)r(59+l,a+166,n()*3,12,"#232023");s("X"+(18+o),160,a+182,19,"#bfcccc");for(let l of[32,462])r(l,a+55,15,91,"#586063"),r(l+4,a+58,10,83,"#191f22"),r(l+3,a+64,6,72,"#849095")}})}var wx=`
 varying vec3 p,n,tint;
 varying vec2 tex;
 varying float kind;
 attribute float part;
 void main(){
   vec4 W=modelMatrix*instanceMatrix*vec4(position,1.);
   p=W.xyz;n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
   tex=uv;tint=instanceColor;kind=part;
   gl_Position=projectionMatrix*viewMatrix*W;
 }`,Ex=`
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
`;function Xf(i,t,e=t){let n=new De,r=new ue(45,1,.014,160),s={value:0},o=new ye({vertexShader:wx,fragmentShader:Ex+i,uniforms:{clock:s,grains:{value:Mx()},printMap:{value:t},forms:{value:e}}}),a=[[],[]],l=new ge;function c(x,g,m,u,S,E,b,M,T=0,w=0,R=0,v=0){l.position.set(g,m,u),l.scale.set(S,E,b),l.rotation.set(w,R,v),l.updateMatrix(),a[x].push([l.matrix.clone(),new Rt(M),T])}let h=(...x)=>c(0,...x),d=(x,g,m,u,S,E,b=0,M=0,T=0,w=0)=>c(1,x,g,m,u,S,u,E,b,M,T,w);function p(){a.forEach((x,g)=>{let m=g?new gn(1,1,1,12):new xe,u=new ln(m,o,x.length),S=new Float32Array(x.length);x.forEach(([E,b,M],T)=>{u.setMatrixAt(T,E),u.setColorAt(T,b),S[T]=M}),m.setAttribute("part",new Ni(S,1)),u.frustumCulled=!1,n.add(u),x.length=0})}function f(x,g,m,u,S){r.position.copy(m),r.lookAt(u),r.aspect=g,r.fov=Math.min(86,S+Math.max(0,1.42-g)*23),r.updateProjectionMatrix(),r.updateMatrixWorld(),s.value=x}return{box:h,pipe:d,scene:n,camera:r,finish:p,aim:f,clock:s}}var Ax=`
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
 }`;function Cx(i,t){let e=[],n=as(820);for(let o=0;o<4600;o++)e.push(n()*7-3.5,n()*7,n()*29-21);let r=new fe;r.setAttribute("position",new qt(e,3));let s=new Fn(r,new ye({uniforms:{clock:t},depthWrite:!1,transparent:!0,blending:cn,vertexShader:`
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
    varying float k;void main(){gl_FragColor=vec4(1.36,1.,.6,k*(1.-smoothstep(.09,.51,length(gl_PointCoord-.5))));}`}));s.frustumCulled=!1,i.add(s)}function qf(){let{scene:i,camera:t,box:e,pipe:n,aim:r,finish:s,clock:o}=Xf(Ax,bx(),Sx()),a=as(794),l=5267826,c=3691113,h=12151350,d=13217156;e(0,-.08,-25,32,.16,106,7896445,3),e(0,5.9,-63,30,12,.3,5924979,5),e(0,12.1,-23,32,.16,92,5003621);for(let g of[-1,1]){e(g*13.9,6,-27,.2,12,98,7372938),e(g*2.62,2.37,-62.8,4.74,4.74,.22,2570307),e(g*2.62,2.24,-62.58,4.32,4.44,.22,10199716,5);for(let m=0;m<4;m++)e(g*2.62+(m-1.5)*.94,2.12,-62.45,.86,.62,.03,13956095,4);e(g*6.7,8.2,-62.72,12.9,2.8,.16,16772820,4);for(let m=0;m<13;m++)e(g*(m+.47),8.2,-62.55,.073,3,.15,l);n(g*2.65,9.13,-22,.105,88,9977130,0,je/2);for(let m=0;m<3;m++)n(g*(3+m*.21),9.36,-22,.066,88,6715011,0,je/2);for(let m=0;m<13;m++){let u=18-6.6*m;e(g*5.88,5.31,u,.31,10.62,.37,l),e(g*5.88,10.01,u-.02,.21,1.53,.39,l),e(g*2.65,9.38,u,.12,1.05,.09,l),e(g*1.95,8.61,u,.025,2.54,.025,2567737),n(g*1.95,7.32,u,.245,.18,2832193),n(g*1.95,7.216,u,.205,.03,16770481,4)}}for(let g=0;g<11;g++){let m=16.04-g*8;e(0,10.98,m,27.8,.17,.19,l),e(0,9.78,m,27.8,.185,.18,l);for(let u=-9;u<9;u++)e(1.5*(u+.5),10.38,m,.091,1.92,.09,5265767,0,0,0,(u%2?1:-1)*.896);for(let u=-6;u<=6;u+=3){e(u,11.49,m,.13,1.13,.13,l),e(u,11.69,m,2.78,.08,4.7,u===3?16772559:9283253,4);for(let S=-1;S<2;S++)e(u+S*.82,11.59,m,.07,.095,4.73,4281186);e(u,11.61,m,2.8,.09,.07,l)}}for(let g of[-1,1]){for(let m=0;m<=21;m++){let u=16-m*3.6;for(let S of[2.81,4.24])if(e(g*S,3.96,u,.097,7.93,.116,c),S===2.81){e(g*(S-.06),.34,u,.116,.68,.19,13803843);for(let E=0;E<4;E++)e(g*(S-.12),.14+.127*E,u,.015,.04,.19,2434339)}for(let S=0;S<5;S++)e(3.52*g,.78+S*1.59,u,2.086,.055,.047,l,0,0,0,(S%2?1:-1)*.837);if(m!==21)for(let S=0;S<5;S++){let E=.15+S*1.59;for(let b of[2.83,4.22])e(g*b,E-.081,u-1.8,.13,.16,3.6,h);for(let b of[.91,2.69]){if(a()<.058)continue;let M=.62+.42*a(),T=new Rt(M,M*(.96+a()*.07),M*(.88+a()*.12)),w=3.48*g,R=u-b+a()*.075-.0375,v=.91+a()*.24,y=(I,N,V,X,W,H,at=0)=>e(w,E+I,R+N,W,V,X,H,at);y(.146,0,.052,1.54,1.32,d,2),y(.02,0,.04,1.54,1.32,9334860,2);for(let I of[-.684,0,.684])y(.082,I,.086,.116,1.235,d,2);if(y(.176+v/2,0,v,1.49,1.214,T,6),y(.176+v,0,.038,1.51,1.25,d,2),m<10)for(let I of[-.719,.719])y(.176+v/2,I,v,.057,1.24,d,2)}}}e(5.39*g,4,-22,1.27,8,79,3291968)}let p=-.33,f=(g,m,u,S,E,b,M,T=0)=>e(p+g,m,u,S,E,b,M,T);for(let g of[-.704,0,.704]){f(g,.025,0,.176,.044,1.178,d,2);for(let m of[-.484,0,.484])f(g,.087,m,.156,.1,.156,12096865,2)}for(let g=-3;g<=3;g++)f(0,.151,g*.17,1.59,.035,.147,d,2);f(0,.724,0,1.53,1.108,1.141,16777215,1);for(let g of[-1,1]){f(0,.208,g*.576,1.539,.073,.037,d,2),f(0,1.239,g*.576,1.539,.074,.037,d,2),f(g*.769,.213,0,.036,.082,1.14,d,2),f(g*.769,1.24,0,.036,.075,1.14,d,2);for(let m of[-1,1]){f(.732*m,.721,g*.579,.066,1.005,.041,d,2),f(.769*m,.721,g*.534,.036,1.001,.076,d,2);for(let u of[.287,.487,.969,1.162])n(.732*m+p,u,g*.601,.006,.006,4278864,0,je/2);f(.538*m,.733,g*.585,.041,1.126,.022,2372914),f(.538*m,.459,g*.6,.053,.105,.013,10001813);for(let u of[.431,.452,.473])f(.538*m,u,g*.608,.052,.007,.006,4342850)}f(.538*g,1.287,0,.041,.02,1.183,2701878);for(let m of[-1,1])f(.734*m,.193,.575*g,.097,.047,.045,7370616)}for(let g=-2;g<=2;g++)f(0,1.277,g*.228,1.528,.016,.226,12097128,2);return Cx(i,o),s(),{scene:i,camera:t,update:(g,m,u,S={})=>{let E=S.orbit,b=Math.min(1.7,Math.max(0,(.887-u)*2.65));if(E){let R=.36+E.yaw,v=.33+E.pitch*.78,y=(2.78+b*.78)*E.zoom,I=Gi(p,.715,0);r(m,u,I.clone().add(Gi(y*Math.sin(R)*Math.cos(v),y*Math.sin(v),y*Math.cos(R)*Math.cos(v))),I,41);return}let M=.44*g+.56*g*g,T=Gi(.61-.8*g,1.048+2.32*M,2.755+5.335*M+.86*b*(1-g)),w=Gi(-.28+.43*g-.135*b*(1-g),.69+2.151*M,.22-10.8*g*g*g);r(m,u,T,w,35.7+17.1*g)}}}var Rx=`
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
 }`;function Yf(){let{scene:i,camera:t,box:e,pipe:n,aim:r,finish:s}=Xf(Rx,Tx()),o=5726571,a=10069677,l=1449252,c=461582,h=1586757,d=.648,p=1.295;e(0,-.065,-11.4,9,.13,51,5265763,3),e(0,4.39,-11,11,.24,51,2106927),e(0,2.19,-36.91,8,4.38,.24,5464940);for(let x of[-1,1]){e(x*3.42,2.2,-11,.21,4.4,51,2107440),e(x*.512,1.291,-36.715,.99,2.57,.18,o),e(x*.512,1.32,-36.61,.888,2.37,.06,1122605,7),e(x*.104,1.23,-36.56,.024,.43,.07,a);for(let g=-56;g<20;g++){let m=g*d,u=(S,E,b,M,T,w,R,v=2)=>e(x*(p+S),E,m+b,M,T,w,R,v);u(.585,1.175,0,1.16,2.35,d-.009,l),u(.018,1.203,0,.073,2.074,d-.08,c,1);for(let S of[-1,1])u(-.019,1.199,.297*S,.074,2.288,.044,2699322),u(-.06,1.199,.297*S,.012,2.287,.014,4674659);u(-.019,2.292,0,.106,.095,.628,3884624),u(-.014,2.372,0,.12,.058,.632,c),u(-.021,.117,0,.098,.087,.634,2699835),u(-.064,.085,0,.01,.016,.578,880788,4),u(-.068,2.305,.189*x,.018,.017,.095,g%5===0?16028981:3766413,4),u(-.075,2.287,-.135*x,.013,.038,.214,9016467);for(let S of[.26,1.975])u(-.064,S,.298*x,.038,.113,.038,6383220);if(g>-27&&g<=9)for(let S=0;S<10;S++){let E=.284+S*.203;u(-.03,E-.102,0,.033,.007,.532,6120292);for(let b of[-1,1])u(-.045,E,.246*b,.049,.099,.014,4015953),u(-.074,E,.246*b,.009,.072,.007,9673630)}u(.096,2.484,0,.066,.23,.094,c),u(.383,2.495,0,.18,.23,.225,3294291),u(.818,2.47,0,.122,.25,.192,8868663)}for(let g=0;g<3;g++){let m=x*(1.019+.189*g),u=2.676+g*.032;n(m,u,-11.4,.072,50.9,g===2?8010788:10704173,5,je/2);for(let S=-11;S<=4;S++)n(m,u,S*3.24,.093,.091,8291718,2,je/2)}e(x*.99,3.071,-11.4,.081,.282,50.9,l);for(let g of[2.931,3.012,3.102])e(x*.948,g,-11.4,.041,.037,50.9,a);for(let g=0;g<8;g++){let m=x*(1.09+g*.057);n(m,2.936,-11.4,.025,50.9,g===1?14321470:g===4?5546410:6322313,5,je/2)}n(x*.347,3.743,-11.4,.159,50.9,6649468,5,je/2),n(x*.164,3.69,-11.4,.027,50.9,11628858,5,je/2);for(let g=-11;g<=4;g++){let m=g*3.24;e(x*.644,3.17,m,.222,.14,2.54,4609121),e(x*.644,3.091,m,.143,.034,2.487,15924479,4);for(let u=0;u<4;u++){let S=m+(u-1.5)*.815;e(x*1.365,2.888,S,.88,.044,.026,o),e(x*1.365,2.566,S,.88,.059,.028,o)}e(x*.918,3.609,m,.041,1.213,.056,o),e(x*1.69,3.316,m,.048,1.537,.064,a),e(x*.167,3.199,m,.307,.053,.554,3555403,6),x===1&&e(0,3.265,m,4.26,.067,.112,o)}}return s(),{scene:i,camera:t,update:(x,g,m,u={})=>{let S=u.orbit;if(S){let R=.31+S.yaw*.8,v=.985*S.zoom,y=S.pitch,I=Gi(1.27,1.283,-3.24);r(g,m,I.clone().add(Gi(-Math.cos(R)*v,Math.sin(y)*v,Math.sin(R)*v)),I,53);return}let E=1-x,b=E*E*E,M=Gi(.685*b,1.289+.14*Math.sin(x*je),3.73-2.49*x-11.1*x*x),T=.917*b-.012,w=M.clone().add(Gi(Math.sin(T),.014+.03*x,-Math.cos(T)));r(g,m,M,w,54.3+4.8*x)}}}var{sin:Ix,exp:eM,floor:_h,abs:vh,min:Px,max:Zf,PI:Lx,pow:Dx}=Math,Hi=i=>i<=0?0:i>=1?1:i*i*(3-2*i);var uo=(i,t,e)=>new B(i,t,e);function Ux(){let i=2812,t=()=>(i=i*16807%2147483647)/2147483647,e=Float32Array.from({length:65536},t),n=(c,h)=>e[(c&255)+(h&255)*256];function r(c,h){let d=_h(c),p=_h(h),f=Hi(c-d),x=Hi(h-p);return(1-x)*((1-f)*n(d,p)+f*n(d+1,p))+x*((1-f)*n(d,p+1)+f*n(d+1,p+1))}function s(c,h){let d=0,p=.58;for(let f=0;f<7;f++){let x=1-vh(2*r(c,h)-1);d+=x*x*p,p*=.52;let g=c*1.79-h*1.01;h=c*1.01+h*1.79+23,c=g+11}return d}function o(c,h){let d=vh(c),p=Hi((d-195)/405),f=Hi((d-470)/1250),x=Hi((d-458)/370)+Hi((110-h)/430);return x?22+x*(11+82*s(c/321,h/250)+Hi((90-h)/919)*105*s(c/721,h/601)):22}let a=new Uint8Array(256*256*4);for(let c=0;c<65536;c++){let h=c%256,d=_h(c/256);a.set([n(h,d)*255,n(h+53,d+111)*255,255*(.46*r(h/16,d/16)+.26*r(h/8,d/8)+.14*r(h/4,d/4)+.09*r(h/2,d/2)+.05*r(h,d)),255*n(221-d,11+h)],c*4)}let l=new rn(a,256,256);return l.wrapS=l.wrapT=an,l.magFilter=Re,l.generateMipmaps=!0,l.minFilter=Oc,l.needsUpdate=!0,{rand:t,h:o,tex:l}}var $f=`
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
`,Kf=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,jf=`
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
`;function Qf(i){return $f+`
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
 `+Kf}var Nx=Qf(`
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
`),Jf=Qf(`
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
`);function Fx(i,t,e,n){let r=new ye({vertexShader:jf,fragmentShader:n,uniforms:e,vertexColors:!0}),s=new he(t,r);return i.add(s),s}function Bx(i,t,e){let n=new Ue(2560,3584,512,640).rotateX(-Lx/2),r=n.getAttribute("position"),s=new Uint8Array(r.count);for(let a=0;a<r.count;a++){let l=(p,f)=>p+Dx(Zf(0,vh(p)-f),2)*.048*Math.sign(p),c=l(r.getX(a),1040),h=l(r.getZ(a),1480),d=t(c,h);s[a]=Px(255,Zf(0,(20-d)*255/48)),r.setXYZ(a,c,d,h)}n.computeVertexNormals();let o=new rn(s,513,641,es);o.minFilter=o.magFilter=Re,o.needsUpdate=!0,e.coast.value=o,Fx(i,n,e,Nx)}function Ox(i,t,e){let n=[],r=[],s=[],o=new ge;function a(M,T,w,R,v,y,I,N=0,V=0,X=0,W=n){o.position.set(M,T,w),o.scale.set(R,v,y),o.rotation.set(N,V,X),o.updateMatrix(),W.push([o.matrix.clone(),new Rt(I)])}let l=12950645,c=8812133,h=2367773,d=13221804,p=15064009,f=7630441,x=9274487;function g(M,T,w,R,v){a(M,22.26,T,w+4,.51,R+5,x),a(M,22.26+v/2,T,w,v,R,d),a(M,22.26+v,T,w+.5,.45,R+.5,p);for(let I of[-1,1]){a(M,22.26+v+.22,T+I*R/2,w+.4,.7,.22,x),a(M+I*w/2,22.26+v+.22,T,.22,.7,R,x),a(M,22.26+v*.8,T+I*R/2,w-.1,1.2,.11,h),a(M+I*w/2,22.26+v*.6,T,.11,1.2,R-.1,h);for(let N=-w/2+1;N<=w/2;N+=4)a(M+N,22.26+v*.5,T+I*R/2,.27,v,.28,p)}for(let I=-w/2+2;I<w/2;I+=1.41)a(M+I,22.26+v+.25,T,.068,.18,R,x);for(let I=-R/2+5;I<R/2;I+=5.53)for(let N of[-1,1])a(M+w*.28*N,22.26+v+.62,T+I,1.89,.83,3.9,f),a(M+w*.28*N,22.26+v+1.02,T+I,1.54,.075,3.48,h);for(let I=-w/2+5;I<w/2-2;I+=7)a(M+I,22.26+2.9,T+R/2+.2,4.55,5.36,.4,c),a(M+I,22.26+5.6,T+R/2+.66,4.86,.19,1.81,p)}let m=[];function u(M,T,w,R,v,y,I,N){let V=uo(M,T,w),X=uo(R,v,y),W=X.clone().sub(V);o.position.copy(V).lerp(X,.5),o.scale.set(I,W.length(),I),o.quaternion.setFromUnitVectors(uo(0,1,0),W.clone().normalize()),o.updateMatrix(),m.push([o.matrix.clone(),new Rt(N)])}let S=new gn(1,1,1,10),E=[165,413,661,909,1157,1405,1653],b=6575173;for(let M of[0,138])for(let T=0;T<E.length;T++){let w=E[T],R=(y,I,N,V,X,W,H=.126,at=b)=>u(M+y,I+22,w+N,M+V,X+22,w+W,H,at),v=y=>y<29?6.9-y*.182:1.622-(y-29)*.042;for(let y of[-1,1])for(let I of[-1,1]){a(M+y*6.9,22.53,w+I*6.9,2,1.34,2,x);for(let N=0;N<16;N++){let V=N*3.5,X=V+3.5,W=v(V),H=v(X);R(W*y,V,W*I,H*y,X,H*I,.176),R(W*y,V,W*I,H*y,X,-H*I,.087),R(W*y,V,W*I,-H*y,X,H*I,.087),y>0&&R(W*y,V,W*I,-W*y,V,W*I,.105),I>0&&R(W*y,V,W*I,W*y,V,-W*I,.105)}}for(let y=0;y<4;y++)for(let I of[-1,1]){let N=30+y*9,V=[11,13,10,6][y],X=y===3?0:3.2;for(let W of[-1,1]){let H=v(N);R(0,N,H*W,I*V,N,.55*W,.145),R(0,N-3.7,(H+.2)*W,I*V,N,.55*W,.139);for(let at=0;at<6;at++)R(at*V*I/6,N,H*W*(1-at/7),I*V*(at+1)/6,N-3.7*(5-at)/6,H*W*(1-(at+1)/7),.073)}if(R(I*V,N,-.55,I*V,N,.55,.115),X>0){R(I*V,N,0,I*V,N-X,0,.18,1255461);for(let W=1;W<19;W++)R(I*V,N-W*.166,0,I*V,N-W*.166-.081,0,.31,6722441)}if(T<E.length-1){let W=H=>N-X-(X?8.1:5.3)*4*H*(1-H);for(let H of X?[-.21,.21]:[0])for(let at=0;at<24;at++){let $=at/24,pt=(at+1)/24;R(I*V+H,W($),$*248,I*V+H,W(pt),pt*248,.055,2696997)}}}}for(let M of[-232,337])for(let T=0;T<3;T++)g(M,219+130*T,180,85,15);a(0,22.108,149,861,.2,11,6773581);for(let M of[-288,-88,65,254]){a(M,22.11,821,7,.21,1301,5786946);for(let T=0;T<2;T++)a(M+3.13*(T?1:-1),22.24,820,.143,.02,1300,p)}for(let M of[-52,88])for(let T=218;T<450;T+=26){a(M,22.18,T,36,.32,25,9338986),a(M,24.84,T,12,5.4,6.4,6583671);for(let w of[-1,1]){for(let R=-12;R<=12;R++)a(M+R*.46,25,T+w*3.5,.14,4.32,1.34,f);for(let R=-1;R<=1;R++){let v=M+R*3.92;u(v,27,T+w*2,v,31,T+w*2,.32,4337960);for(let y=0;y<10;y++)u(v,28+.25*y,T+w*2,v,28.105+.25*y,T+w*2,.51,4863013);u(v,31,T+w*2,v,37,T+w*7,.104,h)}for(let R of[-1,1])a(M+R*7,29.4,T+w*7,.45,15,.45,x);a(M,36.94,T+w*7,15,.44,.42,f)}}for(let[M,T,w]of[[new xe,Jf,n],[S,Jf,m]]){let R=new ye({uniforms:e,vertexColors:!0,vertexShader:jf,fragmentShader:T}),v=new ln(M,R,w.length);w.forEach(([y,I],N)=>{v.setMatrixAt(N,y),v.setColorAt(N,I)}),i.add(v)}}function td(i){let t=new De,e=new ue(40,1,.48,26e3),{rand:n,h:r,tex:s}=Ux(),o=uo(.347,.177,-1).normalize(),a={tex:{value:s},coast:{value:null},sun:{value:o},clockS:{value:0},sunView:{value:new oe},solarDepth:{value:null}};Bx(t,r,a),Ox(t,n,a);let l=new Ge(2048,2048,{depthTexture:new ui(2048,2048)});l.depthTexture.minFilter=l.depthTexture.magFilter=Ze;let c=new pi(-860,860,415,-415,100,6200),h=uo(0,84,363);c.position.copy(h).addScaledVector(o,3300),c.lookAt(h),c.updateMatrixWorld(),a.sunView.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let d=i.getRenderTarget(),p=new Jr({side:Je});t.overrideMaterial=p;try{i.setRenderTarget(l),i.clear(),i.render(t,c)}finally{i.setRenderTarget(d),t.overrideMaterial=null,p.dispose()}a.solarDepth.value=l.depthTexture;let f=new ye({uniforms:a,side:He,depthWrite:!1,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:$f+"varying vec3 ray; void main(){gl_FragColor=vec4(sky(normalize(ray)),1.);"+Kf}),x=new he(new xe,f);x.frustumCulled=!1,x.renderOrder=2,t.add(x);function g(m,u,S,E={}){a.clockS.value=u;let b=E.orbit;if(e.aspect=S,e.fov=40+10*(1-Hi(S-.45)),b){let M=.75+b.yaw,T=83*b.zoom;e.position.set(T*Ix(M),59+(.23+b.pitch)*T,661+T*Math.cos(M)),e.lookAt(0,56,661)}else e.position.set(-56+33*m,54+30*m,830-352*m),e.lookAt(25-9*m,51-12*m,492-339*m);e.updateProjectionMatrix()}return g(0,0,1.78),{scene:t,camera:e,update:g,dispose(){l.dispose(),s.dispose(),a.coast.value.dispose()}}}var ls=(i=31)=>()=>(i=i*16807%2147483647)/2147483647;function Wi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new mn(n);return r.colorSpace=Pe,r.anisotropy=8,r}function Xi(i,t,e,n=0,r=0,s=0){let o=new he(t,e);return o.position.set(n,r,s),i.add(o),o}var ke=(i,t=.15,e=.32,n=null)=>new Zn({color:i,metalness:t,roughness:e,map:n}),Be=(i,t,e,n,r,s,o,a,l=.03)=>Xi(i,l?new Vi(r,s,o,2,l):new xe(r,s,o),a,t,e,n),jn=(i,t,e,n,r,s,o)=>Xi(i,new Ue(r,s).rotateX(-Math.PI/2),o,t,e,n);function Pl(i){let t=new De,e=new ue(32,1,.05,160);t.background=new Rt(264467);let n=512,r=256,s=new Uint16Array(n*r*4);for(let c=0;c<r;c++)for(let h=0;h<n;h++){let d=h/n,p=c/r,f=(M,T,w,R)=>Math.exp(-(((d-M)/w)**4+((p-T)/R)**4)),x=4*f(.33,.7,.132,.073)+2.8*f(.98,.67,.024,.22),g=6*f(.71,.74,.05,.25)+3*f(.15,.58,.06,.18),m=1.7*f(.56,.85,.12,.065),u=1-.85*(Math.abs(Math.sin(92*d))<.1||Math.abs(Math.sin(61*p))<.075),S=14*f(.22,.57,.003,.089)+7*f(.612,.52,.013,.1),E=.025+.047*f(.51,.28,.49,.16),b=[E+(x*.49+g+m)*u+S,E*.91+(x*.79+g*.59+m)*u+S*.96,E*.81+.023+(x+g*.27+m)*u+S*.89,1];for(let M=0;M<4;M++)s[(c*n+h)*4+M]=ir.toHalfFloat(b[M])}let o=new rn(s,n,r,$e,sn);o.mapping=zi,o.needsUpdate=!0;let a=new ki(i);t.environment=a.fromEquirectangular(o).texture,a.dispose(),o.dispose();let l=(c,h,d,p,f)=>{let x=new Tn(p,f);return x.position.set(c,h,d),t.add(x),x};return l(-2,3,-4,16762506,2.25),l(3,.7,1,7582463,1.3),{scene:t,camera:e,lamp:l}}function Ll(i){let t=Wi(256,256,n=>{let r=n.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,"#000"),r.addColorStop(.52,"#000d"),r.addColorStop(.76,"#0005"),r.addColorStop(1,"#0000"),n.fillStyle=r,n.fillRect(0,0,256,256)}),e=new Te({map:t,transparent:!0,depthWrite:!1});return(n,r,s,o,a=0)=>jn(i,n,a,r,s,o,e)}function ed(i){let{scene:t,camera:e,lamp:n}=Pl(i),r=Ll(t),s=ls(441),o=ke(15248733,.9,.24),a=ke(14985040,.9,.26),l=ke(1317666,.56,.39),c=ke(9018793,.88,.27),h=ke(1652528,.38,.37),d=n(.3,1,-2,15006463,.82);t.fog=new qn(397339,.026);let p=Wi(2048,2048,(M,T,w)=>{M.fillStyle="#0b2829",M.fillRect(0,0,T,w);for(let v=0;v<4800;v++){M.strokeStyle=["#396060","#204341","#3a5549","#a27642"][v%4],M.globalAlpha=.28+s()*.5;let y=Math.floor(s()*256)*8,I=Math.floor(s()*256)*8,N=16+Math.floor(s()*18)*4;M.lineWidth=1+s()*1.1,M.beginPath(),M.moveTo(y,I),M.lineTo(y+N,I),M.lineTo(y+N*1.5,I+N/2),M.lineTo(y+N*1.5,I+N),M.stroke(),M.fillStyle="#ad9259",M.fillRect(y-2,I-2,4,4)}M.globalAlpha=1,M.strokeStyle="#c9d6cc",M.lineWidth=2;for(let v=0;v<400;v++){let y=s()*T,I=s()*w;M.strokeRect(y,I,45,16),M.fillStyle="#b9c9ba",M.font="12px monospace",M.fillText("R"+v,y,I-3)}let R=M.createRadialGradient(1024,1024,120,1024,1024,1024);R.addColorStop(0,"#0000"),R.addColorStop(1,"#000d"),M.fillStyle=R,M.fillRect(0,0,T,w)});p.wrapS=p.wrapT=an,p.repeat.set(3,3),jn(t,0,-.004,0,78,78,ke(9808571,.21,.56,p)),r(.2,.2,15.8,15.8,.001);let f=[],x=[];function g(M,T,w,R,v,y,I,N=f){N.push([M,T,w,R,v,y,I])}function m(M,T){let w=new ln(new xe,ke(16777215,T,.34),M.length),R=new ge;M.forEach(([v,y,I,N,V,X,W],H)=>{R.position.set(v,y,I),R.scale.set(N,V,X),R.updateMatrix(),w.setMatrixAt(H,R.matrix),w.setColorAt(H,new Rt(W))}),t.add(w)}for(let M=-13;M<=13;M++)for(let T=-23;T<=23;T++){let w=M*1.03,R=T*.58;if(Math.abs(w)<5.54&&Math.abs(R)<5.36||s()<.36||(Math.abs(w)>10||Math.abs(R)>10)&&s()>.33)continue;if((M+T)%5===0||s()<.25){for(let y=-1;y<2;y++)for(let I=-1;I<=1;I++)g(w+y*.255,.053,R+I*.143,.175,.093,.086,I===0?3425089:9007952,x);continue}let v=s()<.33;g(w,.08,R,.82,v?.55:.24,.44,v?2241856:594454);for(let y of[-1,1])g(w+y*.35,.105,R,.125,v?.53:.21,.442,6912382,x)}Be(t,0,.195,0,10.42,.38,10.02,l,.13),Be(t,0,.4,0,10.3,.22,9.9,c,.11),Be(t,0,.54,0,9.66,.14,9.26,h,.06),jn(t,0,.614,0,9.56,9.12,ke(9743234,.44,.44,p));for(let M of[-1,1])for(let T of[-1,1]){let w=M*4.65,R=T*4.41;for(let[v,y,I,N]of[[.39,.65,.12,l],[.32,.732,.12,a],[.231,.817,.12,c],[.11,.882,.02,l]])Xi(t,new gn(v,v,I,24),N,w,y,R);Be(t,w,.905,R,.24,.026,.056,l,0).rotation.y=.61}for(let M of[-1,1]){for(let T=-21;T<=21;T++){let w=T*.184;for(let R=0;R<2;R++){let v=R?4.06*M:w,y=R?w:4.06*M;g(v,.633,y,R?.48:.06,.05,R?.06:.36,12159821,x),g(v,.69,y,R?.23:.106,.105,R?.106:.18,T%7===0?14928265:2633005)}}for(let T=-17;T<=17;T++)for(let w=0;w<3;w++){let R=(3.15+w*.172)*M;g(T*.182,.688,R,.122,.121,.094,13089173,x)}}let u=ke(1911347,.67,.25);Be(t,0,.728,0,7.58,.226,6.04,a,.09),Be(t,0,.83,0,7.39,.22,5.89,l,.075),Be(t,0,.941,0,7.1,.12,5.6,u,.05);for(let M of[-1,1])for(let T=-1;T<=1;T++){let w=M*2.59,R=T*1.665;Be(t,w,1.06,R,1.34,.13,1.58,o,.04),Be(t,w,1.134,R,1.297,.135,1.543,l,.044);for(let v=0;v<4;v++)for(let y=0;y<5;y++)g(w+(v-1.5)*.301,1.214,R+(y-2)*.28,.29,.029,.264,2505799);g(w-.49,1.235,R+.54,.054,.01,.054,13812902,x)}Be(t,0,1.065,0,3.506,.18,5.12,o,.03);let S=Wi(1024,1536,(M,T,w)=>{M.fillStyle="#16232d",M.fillRect(0,0,T,w);for(let R=0;R<2;R++){M.save(),R&&(M.translate(T,0),M.scale(-1,1));for(let v=0;v<4;v++)for(let y=0;y<8;y++){let I=v*116+11,N=y*191+8;M.fillStyle=["#34525c","#283d55","#7d6556","#426565"][(y+v)%4],M.fillRect(I,N,112,184);for(let V=0;V<7;V++)for(let X=0;X<15;X++)M.fillStyle=["#15202b","#385373","#4f8a85","#9c8969","#573c3f","#2a3d4e"][Math.floor(s()*6)],M.fillRect(I+3+V*15,N+4+X*12,14,10);M.fillStyle="#c89559",M.fillRect(I,N+121,109,3)}for(let v=0;v<17;v++)M.fillStyle=v%2?"#222a31":"#be945b",M.fillRect(480+v*2,12,1,1512);M.restore()}}),E=new Ks({map:S,metalness:.75,roughness:.21,iridescence:.63,clearcoat:.51,clearcoatRoughness:.16});Be(t,0,1.18,0,3.42,.098,5.055,E,.028);let b=Wi(1024,120,M=>{M.fillStyle="#101f24",M.fillRect(0,0,1024,120),M.fillStyle="#e7e2cb",M.font="600 58px monospace",M.fillText("04 / 017",24,82);for(let T=0;T<230;T++)M.fillRect(370+2.5*T,24,s()*2.7,70)});return jn(t,0,.668,4.51,3.05,.356,ke(16777215,.12,.48,b)),m(x,.74),m(f,.31),{scene:t,camera:e,update(M,T,w,{orbit:R,cover:v=!1,x:y=0,y:I=0}={}){let N=v?23.7+.55*Math.sin(T*.15):R?20*R.zoom:10.9+13.2*M,V=v?.43+y*.055+.048*Math.sin(.194*T):R?.56+R.yaw*1.45:1.31-.83*M,X=v?.716+.031*Math.sin(.23*T)+I*.04:R?.8+R.pitch*1.32:.365+.55*M,W=Math.cos(X)*N;e.position.set(W*Math.sin(V),1+N*Math.sin(X),W*Math.cos(V)),e.lookAt(0,.88,0),e.aspect=w,e.fov=34+Math.max(0,1.18-w)*28,e.clearViewOffset(),v&&w>1.1?e.setViewOffset(w*1e3,1e3,-w*226,0,w*1e3,1e3):R&&w>1.2&&e.setViewOffset(w*1e3,1e3,w*119,0,w*1e3,1e3),e.updateProjectionMatrix(),d.position.set(-2+4*Math.sin(.29*T),2,-3)}}}function nd(){let i=ls(854),t=new De,e=new ue(36,1,.1,120);t.background=new Rt(66578);let n={value:0},r={value:1},s=[],o=[],a=[],l=150,c=6;for(let g=0;g<154;g++){let m=s.length/3,u=g*.618%1*6.283,S=1.04*Math.sqrt(i()),E=S*Math.cos(u),b=S*Math.sin(u),M=g%6,T=i()*5,w=i(),R=i(),v=R<.68?0:R<.92?1:2;for(let y=0;y<=l;y++){let I=y/l,N=(I-.5)*94,V=I*9,X=Xe((I-.36)/.51),W=2.35*Math.sin(8.6*I+1.47)+E*Math.cos(V)-b*Math.sin(V)+X*((M-2.5)*4.15+E*3.2),H=3.1*Math.sin(I*9)+b*Math.cos(V)+E*Math.sin(V)+X*(Math.sin(M*3.22)*9+b*3.32);for(let at=0;at<c;at++){let $=at*2*Math.PI/c;if(s.push(N,W+.052*Math.cos($),H+.052*Math.sin($)),o.push(I,T,v,w),y<l){let pt=m+y*c+at,_t=m+y*c+(at+1)%c;a.push(pt,_t,pt+c,_t,_t+c,pt+c)}}}}let h=new fe;h.setAttribute("position",new qt(s,3)),h.setAttribute("ray",new qt(o,4)),h.setIndex(a),h.computeVertexNormals();let d=new ye({uniforms:{tick:n,fill:r},side:Je,vertexShader:`attribute vec4 ray;varying vec4 r;varying vec3 N,P;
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
 }`});t.add(new he(h,d));let p=[];for(let g=0;g<1950;g++)p.push((i()-.5)*71,(i()-.5)*46,(i()-.5)*36);let f=new fe;f.setAttribute("position",new qt(p,3));let x=new Fn(f,new Fi({size:.034,color:4686234,transparent:!0,opacity:.47,blending:cn,depthWrite:!1}));return t.add(x),{scene:t,camera:e,update(g,m,u,{orbit:S,reach:E}={}){n.value=m,r.value=S?1.36*E-.08:.045+1.25*Xe((g-.25)/.64);let b=S?.32+S.yaw:-.95+1.22*g,M=S?16*S.zoom:13.4+4.8*g,T=S?7:-16+32*g,w=2.35*Math.sin((T/94+.5)*8.6+1.47),R=3.1*Math.sin((T/94+.5)*9);e.position.set(T+Math.sin(b)*M,w+(S?3+S.pitch*15:4.1-4.35*g),R+Math.cos(b)*M),e.aspect=u,e.fov=36+Math.max(0,1-u)*18,e.lookAt(T,w,R),e.rotateZ(-.22+.35*g),e.updateProjectionMatrix(),x.position.x=Math.sin(.12*m)*3}}}function id(i){let{scene:t,camera:e}=Pl(i),n=Ll(t),r=ls(81);t.fog=new qn(528155,.031);let s=Wi(2048,2048,(u,S,E)=>{for(let b=0;b<8;b++)for(let M=0;M<8;M++){let T=b%2===M%2;u.save(),u.translate(b*256+128,M*256+128),u.rotate(T?Math.PI/2:0),u.translate(-128,-128),u.fillStyle=T?"#be995c":"#291913",u.fillRect(0,0,256,256),u.beginPath(),u.rect(0,0,256,256),u.clip();for(let w=0;w<500;w++){let R=r()*256;u.strokeStyle=r()<.45?"#120b04":"#fac98a",u.globalAlpha=.12*r(),u.lineWidth=r()*3,u.beginPath(),u.moveTo(0,R),u.bezierCurveTo(65,R+18*Math.sin(R/39),178,R+10,256,R-r()*13),u.stroke()}u.globalAlpha=.47,u.lineWidth=1,u.strokeStyle="#090602",u.strokeRect(0,0,256,256),u.restore()}}),o=ke(3020816,.08,.37),a=ke(14130772,.78,.27),l=ke(16769457,.04,.29),c=ke(1841184,.21,.3);jn(t,0,-.49,0,160,160,ke(527894,.03,.82)),n(0,0,18,18,-.48),Be(t,0,-.252,0,8.94,.47,8.94,o,.091);for(let u of[8.61,8.11,8.032])Be(t,0,-.034,0,u,.058,u,a,.015),Be(t,0,-.027,0,u-.037,.053,u-.037,o,.012);jn(t,0,.002,0,8,8,ke(16777215,.165,.375,s));let h=Wi(2048,2048,(u,S,E)=>{u.font="bold 40px Georgia",u.textAlign="center",u.fillStyle="#d9ac68";for(let b=0;b<8;b++){let M=1024+(b-3.5)*2048/8.9;u.fillText("ABCDEFGH"[b],M,2023),u.fillText(8-b+"",37,M+12)}});jn(t,0,.005,0,8.9,8.9,new Te({map:h,transparent:!0,depthWrite:!1}));let d=[[.02,.002],[.35,.002],[.374,.025],[.374,.062],[.351,.083],[.349,.104],[.371,.112],[.389,.136],[.385,.172],[.35,.2],[.341,.233],[.295,.279],[.271,.29],[.258,.34],[.273,.36],[.272,.388],[.223,.405]];function p(u,S,E,b){let M=new en;t.add(M),M.position.set(u,.008,S);let T=d.concat(b?[[.206,.445],[.169,.597],[.143,.82],[.132,1.008],[.153,1.15],[.216,1.198],[.259,1.211],[.277,1.243],[.255,1.268],[.18,1.28],[.2,1.303],[.198,1.329],[.165,1.345],[.165,1.387],[.246,1.547],[.25,1.601],[.222,1.617],[.146,1.633],[.068,1.67],[0,1.67]]:[[.198,.538],[.193,.767],[.205,.834],[.234,.872],[.254,.883],[.259,.928],[.298,.941],[.307,1.058],[.213,1.072],[.192,1.019],[0,1.02]]);if(Xi(M,new rr(T.map(([v,y])=>new St(v,y)),72),E),b)Be(M,0,1.783,0,.08,.273,.093,E,.014),Be(M,0,1.82,0,.218,.083,.082,E,.014);else for(let v=0;v<6;v++){let y=v*Math.PI/3,I=Be(M,.246*Math.sin(y),1.101,.246*Math.cos(y),.16,.14,.111,E,.011);I.rotation.y=y}Xi(M,new di(.356,.014,8,64),a,0,.095,0).rotation.x=Math.PI*.5;let w=n(u,S,1.04,1.04,.016),R=n(u+.157,S+.32,1.17,b?2.4:1.75,.011);return(v,y,I)=>{M.position.set(v,.008+I,y),w.position.set(v,.016,y),R.position.set(v+.157,.011,y+.32)}}p(3.5,-3.5,c,!0),p(2.5,-1.5,l,!0);let f=p(-.5,3.5,l,!1),x=new Te({color:16759630,transparent:!0,opacity:.16,depthWrite:!1,blending:cn}),g=jn(t,-.5,.015,0,.085,7,x),m=Xi(t,new $s(.37,.41,64).rotateX(-Math.PI/2),x,-.5,.018,-3.5);return{scene:t,camera:e,update(u,S,E,{orbit:b,move:M=0}={}){let T=b?M?1:0:Xe((u-.74)/.132),w=M===2?-2.5:-3.5;f(-.5,Mr(3.5,w,T),Math.sin(Math.PI*T)*.195),g.visible=m.visible=!!b&&!!M,g.position.z=M===2?.5:0,g.scale.z=M===2?6/7:1,m.position.z=w,x.opacity=.29+.085*Math.sin(S*2.4);let R=b?b.yaw:.75-.99*u,v=b?We(1.206+b.pitch*1.2,.66,1.55):.214+.72*Xe(u*.93),y=b?0:2.87-2.67*Xe(u*1.8),I=b?-.06:-2.73+2.78*Xe(u*1.7)-1.55*Xe((u-.66)/.39),N=b?18.3*b.zoom*Math.max(1,(E>.95?1.43:.96)/E):(6.91+7*Xe(u*1.5)-2.85*Xe((u-.67)/.45))*(1+.64*Math.max(0,1.31-E));c.emissive.setHex(b?2238265:0),e.near=b?.85:.05,e.aspect=E,e.fov=34,e.position.set(y+N*Math.cos(v)*Math.sin(R),.59+N*Math.sin(v),I+N*Math.cos(v)*Math.cos(R)),e.lookAt(y,.65,I),e.clearViewOffset(),b&&e.setViewOffset(E*1e3,1e3,E>.95?E*130:0,E>.95?42:144,E*1e3,1e3),e.updateProjectionMatrix()}}}function sd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<i.length;++h){let d=i[h],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let x=0;x<f.count;++x)d.push(f.getX(x)+h);h+=i[p].attributes.position.count}l.setIndex(d)}for(let h in s){let d=rd(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][p]);let x=rd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function rd(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Le(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let p=0,f=h.count;p<f;p++)for(let x=0;x<e;x++){let g=h.getComponent(p,x);a.setComponent(p+d,x,g)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function od(i){let t=new De,e=new ue(32,1,.008,40),{sin:n,cos:r,PI:s,exp:o,pow:a,max:l,min:c}=Math,h=s*2,d=(...C)=>new B(...C),p=41103,f=()=>((p=Math.imul(p,1664525)+1013904223|0)>>>0)/4294967296,x=(C,_,P)=>{let F=document.createElement("canvas");F.width=C,F.height=_,P?.(F.getContext("2d"),C,_);let U=new mn(F);return U.colorSpace=Pe,U.anisotropy=4,U},g=(C,_=.53,P=0,F={})=>new Zn({color:C,roughness:_,metalness:P,...F}),m=(C,_=1)=>new Te({color:new Rt(C).multiplyScalar(_)}),u=(C,_=0,P=0,F=0,U=0)=>{let D=new en;return C.add(D),D.position.set(_,P,F),D.rotation.y=U,D},S=(C,_,P,F,U,D)=>{let Y=new he(_,P);return C.add(Y),Y.position.set(F,U,D),Y},E=(C,_,P,F,U,D,Y,nt,Z=0)=>S(C,Z?new Vi(D,Y,nt,1,Z):new xe(D,Y,nt),_,P,F,U),b=(C,_,P,F,U,D,Y,nt=!1)=>{let Z=S(C,new Ue(D,Y),_,P,F,U);return nt&&(Z.rotation.x=-s/2),Z},M=(C,_,P,F,U,D,Y,nt=24,Z=D)=>S(C,new gn(D,Z,Y,nt),_,P,F,U),T=(C,_,P,F,U,D=12)=>{let Y=d(...F).sub(d(...P)),nt=Y.clone().multiplyScalar(.5).add(d(...P)),Z=M(C,_,...nt.toArray(),U,Y.length(),D);return Z.quaternion.setFromUnitVectors(d(0,1,0),Y.normalize()),Z},w=(C,_,P,F)=>S(C,new sr(new Yn(P.map(U=>d(...U))),46,F,7),_,0,0,0),R=g(1383973,.64,.12),v=g(2831674,.45,.34),y=g(857112,.59),I=g(10593955,.33,.72),N=g(14588742,.28,.74),V=g(592137,.82),X=g(14538686,.38),W=g(12476481,.31,.36),H=g(6648185,.27,.68),at=m(16764547,3.9),$=m(7405512,2.8),pt=(C,_,P=!1)=>{C.beginPath();for(let[F,U]of _)C.lineTo(F,U);P&&C.closePath(),C.stroke()},_t=(C,_,P,F,U)=>{C.fillStyle=U,C.beginPath(),C.arc(_,P,F,0,h),C.fill()},Ut=x(2048,768,(C,_,P)=>{let F=C.createLinearGradient(0,0,_*.22,P*.94);[[0,"#071932"],[.4,"#285983"],[.63,"#82a4bd"],[.76,"#ce9d84"],[1,"#132238"]].forEach(([Y,nt])=>F.addColorStop(Y,nt)),C.fillStyle=F,C.fillRect(0,0,_,P);for(let Y=0;Y<4;Y++){let nt=420+Y*77;for(let Z=0;Z<_;){let it=20+f()*73,xt=nt-f()*170-20*r(Z*.009);C.fillStyle=["#53677d","#344f66","#213a50","#182738"][Y],C.fillRect(Z,xt,it,P-xt),C.fillRect(Z+4,xt-5,it*.4,6);for(let Ct=0;Ct<5;Ct++)C.fillRect(Z+6+f()*(it-10),xt-f()*23,2,24);for(let Ct=Z+4;Ct<Z+it-4;Ct+=9)for(let bt=xt+12;bt<P;bt+=12)if(f()>.74){let Ft=f()>.22?"#ffbc70":"#a5d4ff";C.fillStyle=Ft,C.globalAlpha=.22+f()*.65,C.fillRect(Ct,bt,5,5),C.globalAlpha=.13,_t(C,Ct+2,bt+2,6,Ft),C.globalAlpha=1}Z+=it+f()*14}}let U=document.createElement("canvas");U.width=_,U.height=P;let D=U.getContext("2d");D.filter="blur(3px)",D.drawImage(C.canvas,0,0),C.drawImage(U,0,0)}),Tt=new Te({map:Ut,color:new Rt(1.4,1.7,2)});b(t,Tt,0,.33,-1.1,5.3,1.9),t.background=new Rt(1193815);let ie=x(2048,1024,(C,_,P)=>{C.fillStyle="#805436",C.fillRect(0,0,_,P);for(let U=0;U<1e4;U++){let D=f()*P,Y=f()*_*1.45-_*.65,nt=f()*_*.76;C.strokeStyle=f()>.45?"rgba(41,12,4,.14)":"rgba(235,178,115,.12)",C.lineWidth=.3+f()**5*2.8,C.beginPath();for(let Z=0;Z<13;Z++){let it=Y+Z*nt/12;C.lineTo(it,D+3*n(D*.043+it*.013)+4*n(D*.051+it*.005)+f())}C.stroke()}for(let U=1;U<6;U++)C.fillStyle="#30130370",C.fillRect(0,U*P/6,_,.9);function F(U,D,Y,nt,Z){C.save(),C.translate((U/1.9+.5)*_,(D/.95+.5)*P),C.scale(Y*_/1.9,nt*P/.95);let it=C.createRadialGradient(0,0,0,0,0,1);it.addColorStop(0,"rgba(6,4,5,"+Z+")"),it.addColorStop(1,"rgba(6,4,5,0)"),C.fillStyle=it,C.fillRect(-1,-1,2,2),C.restore()}F(-.6,-.14,.54,.47,.96),F(.14,-.23,.45,.3,.7),F(.25,.09,.39,.12,.65),F(.74,-.15,.25,.22,.63),F(-.31,-.06,.24,.17,.74),F(-.2,.19,.34,.26,.68)}),Dt=u(t),ee=g(16777215,.44,.06,{map:ie,bumpMap:ie,bumpScale:45e-5});E(Dt,R,0,-.044,0,1.9,.08,.95,.008),E(Dt,v,0,-.424,-.339,1.9,.737,.061),E(Dt,y,0,-.782,0,4,.08,4);for(let C=0;C<3;C++)E(Dt,C%2?v:R,0,-.145-.216*C,.117,1.72,.208,.494,.008);b(Dt,ee,0,0,0,1.9,.95,!0);let ot=x(2048,1024,(C,_,P)=>{C.fillStyle="#fff",C.fillRect(0,0,_,P);let F=_/1.9;function U(D,Y,nt,Z,it,xt,Ct){let bt=[];for(let Vt=0;Vt<28;Vt++){let zt=Vt*h/28,Gt=te=>Ct?te:Math.sign(te)*a(Math.abs(te),.108),Jt=nt*.5*Gt(r(zt)),Lt=Z*.5*Gt(n(zt));bt.push([D+Jt*r(it)+Lt*n(it),Y+Lt*r(it)-Jt*n(it)])}function Ft(Vt,zt,Gt,Jt,Lt){C.save(),C.shadowColor="rgba(0,0,0,"+Lt+")",C.shadowBlur=Jt*F,C.shadowOffsetX=_*1.5,C.beginPath();for(let[te,Qt]of bt)C.lineTo((D+Vt+(te-D)*Gt)*F-_,(Y+zt+(Qt-Y)*Gt)*F+P*.5);C.closePath(),C.fill(),C.restore()}Ft(0,.001,1.025,.015,.84),Ft(0,.002,1.09,.048,.38);for(let Vt=1;Vt<=5;Vt++){let zt=xt*Vt/5;if(Ft(.65*zt,1.24*zt,1,.003+.48*zt,.125),zt<.35){let Gt=.394/(.394-zt);Ft((D-.403)*(Gt-1),(Y-.066)*(Gt-1),Gt,.003+.19*zt,.127)}}}U(-.586,-.146,.236,.445,.163,.43),U(-.316,-.057,.203,.203,0,.029,!0),U(-.316,-.057,.138,.133,0,.209,!0),U(-.195,.225,.365,.255,-.154,.014),U(-.098,-.173,.078,.078,0,.11,!0),U(.248,.081,.346,.12,.066,.025),U(.513,.099,.068,.112,-.113,.032,!0),U(.096,-.262,.289,.163,-.07,.013),U(.096,-.299,.083,.023,-.07,.17),U(.732,-.189,.196,.196,0,.03,!0),U(.683,.18,.083,.086,0,.107,!0),U(-.812,.249,.15,.192,0,.116)});ot.colorSpace=zn,ee.onBeforeCompile=C=>{C.uniforms.shadowInk={value:ot},C.fragmentShader=`uniform sampler2D shadowInk;
`+C.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= 0.035+0.965*texture2D(shadowInk,vMapUv).r;
#include <opaque_fragment>`)};for(let C=-3;C<=3;C++)E(Dt,v,.064+C*.53,.56,-.78,.035,2,.073),E(Dt,H,.054+C*.53,.56,-.742,.005,2,.004);for(let C of[-.06,.76,1.24])E(Dt,R,0,C,-.784,4.8,.04,.067);for(let C=0;C<19;C++){let _=E(Dt,H,0,.66+C*.033,-.685,5,.002,.041);_.rotation.x=.66}E(Dt,v,0,-.033,-.664,4,.066,.238,.006);for(let C of[-1,1]){E(Dt,v,C*1.34,.2,0,.08,2,3);for(let _=0;_<6;_++){E(Dt,H,1.1*C,_*.21-.18,-.16,.42,.013,1);for(let P=0;P<10;P++)E(Dt,P%3?v:R,1.13*C,_*.21-.09,-.6+P*.084,.19,.16,.079)}}let dt=x(256,256,(C,_,P)=>{let F=C.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,"#000"),F.addColorStop(.63,"#000a"),F.addColorStop(1,"#0000"),C.fillStyle=F,C.fillRect(0,0,_,P)}),vt=(C,_,P,F,U,D,Y=.84)=>{let nt=new Te({transparent:!0,map:dt,depthWrite:!1,opacity:Y});return b(C,nt,_,P,F,U,D,!0)},wt=u(Dt,-.586,0,-.146,.163);vt(wt,0,5e-4,0,.48,.81);for(let C of[-.088,.088])for(let _ of[-.18,.18])M(wt,V,C,.01,_,.019,.019);E(wt,v,0,.255,0,.242,.48,.46,.008),E(wt,y,0,.255,.229,.236,.464,.012,.004);let Pt=x(512,768,(C,_,P)=>{C.fillStyle="#444952",C.fillRect(0,0,_,P);for(let F=0;F<_;F+=10)for(let U=0;U<87;U++){let D=U*9,Y=F+U%2*5;_t(C,Y,D+.8,4.3,"#808992"),_t(C,Y,D,4.2,"#000307")}}),Zt=g(13421772,.58,.3,{map:Pt,bumpMap:Pt,bumpScale:45e-5,emissiveMap:Pt,emissive:4350081});b(wt,Zt,0,.229,.2352,.199,.318);for(let C=0;C<3;C++){let _=.089+C*.141;E(wt,v,0,_,.236,.201,.004,.002);for(let P of[-1,1])T(wt,H,[P*.096,_,.237],[P*.096,_,.239],.0016,8)}let Ee=b(wt,Zt,.1211,.243,.023,.256,.38);Ee.rotation.y=s/2;for(let C=0;C<6;C++)E(wt,R,.122,.125+C*.04,.025,.005,.003,.26);for(let C of[-.11,.11]){E(wt,H,C,.26,.234,.011,.422,.012,.003);for(let _ of[.055,.455])T(wt,I,[C,_,.24],[C,_,.241],.003,8)}E(wt,R,0,.44,.237,.205,.059,.005,.002);let z=x(512,156,(C,_,P)=>{C.fillStyle="#d1cbb6",C.fillRect(0,0,_,P),C.fillStyle="#191f24",C.font="bold 27px monospace",C.fillText("MATERIALS    /    LAB",22,37),C.font="bold 76px monospace",C.fillText("04 / 017",14,123);for(let F=405;F<493;F+=5+f()*6)C.fillRect(F,20,2+f()*4,115)});b(wt,g(16777215,.52,.08,{map:z,emissive:3888998,emissiveMap:z}),-.027,.44,.2402,.131,.04);for(let C=0;C<2;C++)E(wt,V,.072,.439+C*.011,.241,.018,.007,.003);let ae=m(5897471,.8);T(wt,H,[.073,.416,.239],[.073,.416,.244],.007),T(wt,ae,[.073,.416,.244],[.073,.416,.245],.004);for(let C=0;C<8;C++)E(wt,v,-.085+C*.024,.046,.237,.021,.025,.003,.001),E(wt,C%4?ae:$,-.085+C*.024,.044,.239,.002,.004,.001);for(let C=0;C<3;C++)w(Dt,V,[[-.67+C*.04,.15,-.35],[-.63+C*.04,.09,-.396],[-.564+C*.03,.022,-.426],[-.49,.009,-.438+C*.021],[-.32,.008,-.408+C*.017],[-.19,.008,-.405+C*.017],[-.054,.008,-.409+C*.017],[-.005,.012,-.4+C*.017],[.017,.026,-.39+C*.017],[.033,.113,-.348+C*.014],[.041+C*.008,.192,-.282]],.004);let kt=[],Bt=[];for(let C=-1;C<=1;C++)for(let _=-1;_<=1;_++)for(let P=-1;P<=1;P++)kt.push([C,_,P,0]);for(let C of[-.5,.5])for(let _ of[-.5,.5])for(let P of[-.5,.5])kt.forEach(([F,U,D],Y)=>{Math.abs(F-C)===.5&&Math.abs(U-_)===.5&&Math.abs(D-P)===.5&&Bt.push([Y,kt.length])}),kt.push([C,_,P,1]);let At=u(Dt,-.316,0,-.057,-.46);vt(At,0,6e-4,0,.29,.29),M(At,R,0,.015,0,.101,.028,64),M(At,N,0,.018,0,.102,.002,64),M(At,v,0,.03,0,.097,.002,64);let le=u(At,0,.155,0);le.rotation.z=.13;let It=kt.map(([C,_,P,F])=>{let U=[C*.071,_*.071,P*.071];return S(le,new fi(F?.016:.011,24,16),F?W:X,...U),U});for(let[C,_]of Bt)T(le,H,It[C],It[_],.0015,8);for(let C of[-1,1])for(let _ of[-1,1])T(At,N,[C*.061,.03,_*.071],[C*.071+.009,.084+C*.009,_*.071],.0026);let Ot=u(Dt,-.195,0,.225,-.154),me=g(13352350,.82),_e=g(1454652,.81),L=x(2048,1430,(C,_,P)=>{C.fillStyle="#eadfbe",C.fillRect(0,0,_,P);for(let Z=0;Z<51e3;Z++)C.fillStyle=f()>.54?"#6a593817":"#fff9df5e",C.fillRect(f()*_,f()*P,1+f()*2,1);C.fillStyle="#80786665";for(let Z=30;Z<_;Z+=29)for(let it=46;it<P;it+=29)C.fillRect(Z,it,2.6,2.6);let F=C.createLinearGradient(780,0,1280,0);[[0,"#4d312000"],[.31,"#30120800"],[.47,"#40251650"],[.49,"#2a170788"],[.5,"#240d05e0"],[.55,"#4c2e1d55"],[.83,"#46280c00"],[1,"#46341100"]].forEach(([Z,it])=>F.addColorStop(Z,it)),C.fillStyle=F,C.fillRect(780,0,500,P);function U(Z,it,xt,Ct,bt=3,Ft="#193349d1"){C.strokeStyle=Ft;for(let Vt=0;Vt<2;Vt++){C.beginPath(),C.lineWidth=bt*(.35+f()*.55);for(let zt=0;zt<=16;zt++){let Gt=zt/16;C.lineTo(Z+(xt-Z)*Gt+f()*2+n(Gt*3)*f()*2,it+(Ct-it)*Gt+f()*2+n(Gt*3)*f()*2)}C.stroke()}}let D=(Z,it,xt,Ct=38,bt="#263b4f",Ft=-.032)=>{C.save(),C.translate(Z,it),C.rotate(Ft),C.fillStyle=bt,C.font="italic "+Ct+'px "Bradley Hand", "Snell Roundhand", "Times New Roman",serif';for(let Vt of xt)C.save(),C.rotate((f()-.5)*.053),C.fillText(Vt,0,3*f()),C.restore(),C.translate(C.measureText(Vt).width*(.94+f()*.08),0);C.restore()},Y=(Z,it,xt)=>{let Ct=Z+xt*.39,bt=it+xt*-.39,Ft=[[Z,it],[Z+xt,it],[Z+xt,it-xt],[Z,it-xt],[Z-xt*.61,it-xt*.39],[Ct,bt],[Ct,bt-xt],[Z-xt*.61,it-xt*1.39]],Vt=[Z+xt*.195,it-xt*.695];for(let zt=0;zt<8;zt++)U(...Ft[zt],...Ft[zt-zt%4+(zt+1)%4],3.4),zt<4&&U(...Ft[zt],...Ft[zt+4],3.5),U(...Vt,...Ft[zt],2,"#2e52667a");for(let[zt,[Gt,Jt]]of Ft.concat([Vt]).entries()){let Lt=zt===8?.089*xt:xt*.046;_t(C,Gt,Jt,Lt,zt===8?"#bf5d2a":"#b4b3a8"),C.strokeStyle="#172b40e8",C.lineWidth=2.4;for(let te=0;te<2;te++)C.beginPath(),C.ellipse(Gt+f()*2,Jt+f()*2,Lt+f()*2,Lt+f(),2,h*.08,h*1.08),C.stroke();for(let te=0;te<5;te++){let Qt=.95-te*.22;U(Gt+Lt*Qt,Jt+.3*Lt,Gt+.3*Lt,Jt+Lt*Qt,1.5)}}};D(88,138,"Crystal structures",57),U(89,152,530,138),D(732,127,"17 / IV",37),Y(409,852,418),U(389,927,857,927,2),U(405,912,405,943),U(829,911,829,943),D(595,979,"a",40),D(74,1080,"2 atoms per unit cell",43),D(85,1176,"8 nearest neighbours",43),D(91,1281,"Fe    /    \u03B1   phase",43,"#844822"),D(1137,138,"Lattice relaxation",62),U(1139,163,1692,143),D(1153,261,"E (a)   \u2192   minimum",48),U(1230,337,1230,820),U(1224,818,1918,804),D(1165,398,"E",48),D(1894,861,"a",48);let nt=Z=>708-542*(Z-.476)**2-5400*l(0,.48-Z)**4;for(let Z=0;Z<65;Z++){let it=Z/65;U(1255+it*630,nt(it),1255+(it+1/65)*630,nt(it+1/65),3),Z%6===0&&_t(C,1255+it*630,nt(it)+f()*21-9,7,"#b35129")}C.strokeStyle="#99391d",C.lineWidth=2.6,C.setLineDash([17,8]),pt(C,[[1556,700],[1557,847]]),C.setLineDash([]),D(1527,898,"a\u2080",43,"#982903"),Y(1300,1229,172),D(1540,1065,"r = \u221A3 a / 4",42),D(1542,1162,"\u03C1 = 2 m / a\xB3",42),D(1520,1291,"Try larger cells",43,"#8c3a1a"),C.strokeStyle="#99452e",C.lineWidth=3,C.beginPath(),C.ellipse(1692,1276,213,53,-.072,.03,6.48),C.stroke()});for(let C of[-1,1]){E(Ot,_e,C*.091,.002,0,.183,.004,.257,.002),E(Ot,me,C*.089,.008,0,.178,.009,.25,.001);for(let _=0;_<3;_++)E(Ot,me,C*.089,.005+_*.0027,0,.1784,.0014,.2506);vt(Ot,C*.091,28e-5,0,.31,.372)}E(Ot,_e,0,.006,0,.01,.009,.257,.003);let A=new Ue(.358,.251,140,1);A.rotateX(-s/2);for(let C=0;C<A.attributes.position.count;C++){let _=Math.abs(A.attributes.position.getX(C));A.attributes.position.setY(C,.0129+.018*(1-o(-_*127))*o(-_*39)-.0045*o(-_*560)+.0015*(_/.179)**10)}A.computeVertexNormals(),S(Ot,A,g(16777215,.8,0,{map:L,bumpMap:L,bumpScale:4e-5,side:Je}),0,0,0);let q=g(12144418);w(Ot,q,[[.102,.011,.122],[.101,.01,.136],[.096,.004,.144],[.088,.001,.157],[.084,.001,.172]],.00105);let Q=u(Ot,.124,.019,-.004,.315),ut=g(14125863,.45),k=g(3353898,.5,.2),tt=M(Q,ut,0,0,0,.00435,.153,6);tt.rotation.x=s/2,M(Q,me,0,0,.082,97e-5,.012,18,.00435).rotation.x=s/2,M(Q,k,0,0,.089,2e-4,.003,12,.001).rotation.x=s/2,M(Q,N,0,0,-.078,.00452,.012).rotation.x=s/2,M(Q,R,0,0,-.086,.0043,.005).rotation.x=s/2;for(let C=0;C<3;C++)M(Q,I,0,0,-.075-C*.002,.00466,8e-4).rotation.x=s/2;vt(Q,-.0034,-.0041,0,.018,.268,.79);let G=u(Dt,.096,0,-.274,-.07);vt(G,0,6e-4,0,.434,.27),E(G,v,0,.007,.012,.294,.012,.168,.006),E(G,H,0,.013,.011,.286,.002,.157,.001),E(G,H,0,.176,-.032,.084,.329,.019,.007),E(G,I,0,.167,-.025,.062,.282,.008,.003);let K=u(G,0,.331,0);K.rotation.x=-.055,E(K,R,0,0,0,.656,.38,.038,.011),E(K,y,0,0,.018,.651,.376,.007,.003),E(K,H,0,-.181,.021,.634,.006,.001,3e-4),E(K,$,.306,-.181,.022,.004,.0011,.001);let st=x(1920,1080,(C,_,P)=>{C.fillStyle="#081928",C.fillRect(0,0,_,P);let F=C.createRadialGradient(692,512,60,692,512,690);F.addColorStop(0,"#1d4958"),F.addColorStop(1,"#061120"),C.fillStyle=F,C.fillRect(0,0,_,P),C.fillStyle="#bbecfa4a";for(let U=42;U<1340;U+=42)for(let D=112;D<1040;D+=42)C.fillRect(U,D,2,2);C.fillStyle="#b3ecff39",C.fillRect(0,88,_,2),C.fillRect(1370,90,2,P),C.fillStyle="#dff8ff",C.font="bold 28px monospace",C.fillText("UNIT CELL    /    \u03B1-Fe",44,58),C.font="25px monospace",C.fillStyle="#7ea1b3",C.fillText("04   /   017",1161,58),C.fillStyle="#e1f9ff",C.fillText("LATTICE RELAXATION",1440,58),C.fillText("ENERGY",1440,167),C.fillText("DENSITY OF STATES",1440,607);for(let U=0;U<2;U++){let D=220+U*439;C.strokeStyle="#62959e5a",C.lineWidth=2;for(let nt=0;nt<11;nt++)pt(C,[[1440+nt*40,D],[1440+nt*40,D+294]]);for(let nt=0;nt<8;nt++)pt(C,[[1440,D+nt*42],[1840,D+nt*42]]);C.lineWidth=4,C.strokeStyle=U?"#e9a967":"#8acfdb";let Y=[];for(let nt=0;nt<220;nt++){let Z=nt/219,it=U?n(Z*17)*.11+n(Z*53)*.085+.17*o(-120*(Z-.66)**2)+.06*n(Z*192)+.24:o(-Z*6)*.83+.065*o(-Z*2)*n(Z*39)+.026;Y.push([1440+400*Z,D+268-it*255])}pt(C,Y)}C.fillStyle="#a2c2ca",C.fillText("SUPERCELL    2 \xD7 2 \xD7 2",41,1028),C.fillText("RUN  026",1690,1028),_t(C,1657,1019,9,"#65ffcc"),C.strokeStyle="#84cbd5",C.lineWidth=3,pt(C,[[97,912],[97,845]]),pt(C,[[147,943],[97,912],[45,936]]),C.fillStyle="#bce8fa",C.font="18px monospace",C.fillText("z",92,833),C.fillText("y",31,952),C.fillText("x",153,952)}),J=(C,_)=>new Te({map:C,color:new Rt(_,_,_)});b(K,J(st,1.45),0,0,.022,.633,.356);let j=x(768,768);j.generateMipmaps=!1,j.minFilter=Re;let ft=J(j,1.4);ft.transparent=!0,b(K,ft,-.092,0,.0222,.316,.316);let mt=j.image.getContext("2d"),lt=[["#d0eaf1","#529bb3","#133e58"],["#ffd5a4","#dc813b","#692723"]].map(([C,_,P])=>x(112,112,F=>{let U=F.createRadialGradient(40,30,1,58,60,61);U.addColorStop(0,"#fff"),U.addColorStop(.18,C),U.addColorStop(.57,_),U.addColorStop(.83,P),U.addColorStop(1,_),_t(F,56,56,54,U)}).image);function Et(C){mt.clearRect(0,0,768,768);let _=C*.245,P=-.34+.12*r(C*.36),F=r(_),U=n(_),D=r(P),Y=n(P),nt=kt.map(([Z,it,xt,Ct],bt)=>{let Ft=.057*r(C*3.5+Z*2.4+xt+it*.4);Z+=Ft,it+=.83*Ft;let Vt=F*Z+U*xt,zt=U*Z-F*xt,Gt=zt*D-it*Y,Jt=187/(1+Gt*.054);return[384+Jt*Vt,384-Jt*(it*D+zt*Y),Gt,Ct]});mt.lineWidth=3,mt.strokeStyle="#afdeeb93";for(let[Z,it]of Bt)pt(mt,[nt[Z],nt[it]]);nt.sort((Z,it)=>it[2]-Z[2]);for(let[Z,it,xt,Ct]of nt){let bt=(Ct?35:23)*(1-xt*.054);mt.drawImage(lt[Ct],Z-bt,it-bt,2*bt,2*bt)}j.needsUpdate=!0}let O=u(Dt,.248,0,.081,.066);vt(O,0,45e-5,.004,.49,.21),E(O,y,0,.009,0,.352,.015,.121,.005),E(O,H,0,.015,0,.35,.008,.118,.003);let rt=g(2634296,.49),ct=["111111111111111111","11111111111111211","21111111111111111","2111111111111211","211111111111311","111711111111"];for(let C=0;C<6;C++){let _=-.17;for(let P of ct[C]){let F=.0188*Number(P);if(_+F>.175)break;let U=E(O,C===0&&_<-.166?W:rt,_+F/2,.022,(C-2.5)*.0188,F-.0016,.009,.017,.0011);U.scale.y=.95,_+=F}}let gt=x(1440,480,C=>{C.fillStyle="#c5c4b5",C.font="23px monospace";let _=[""," 1234567890-="," QWERTYUIOP[]"," ASDFGHJKL;"," ZXCVBNM,./",""];for(let P=0;P<6;P++){let F=0,U=0;for(let D of ct[P])C.fillText(_[P][U]||"",F+14,P*80+36),F+=80*Number(D),U++}});b(O,new Te({map:gt,transparent:!0,opacity:.61}),-.001,.0264,0,.338,.113,!0);let ht=u(Dt,.513,0,.099,-.113);vt(ht,0,8e-4,0,.124,.19),E(ht,R,0,.012,0,.065,.023,.115,.011),S(ht,new fi(.04,28,18),v,0,.014,.005).scale.set(.86,.74,1.38),T(ht,y,[-.005,.038,-.015],[.005,.038,-.015],.009);let et=u(Dt,.732,0,-.189);vt(et,0,58e-5,0,.324,.26),M(et,v,0,.013,0,.094,.024,48,.102),M(et,N,0,.019,0,.097,.002,48);let Mt=[[0,.024,0],[.08,.281,.018],[-.063,.545,.137],[-.208,.541,.21]];for(let C=1;C<Mt.length;C++){for(let U of[-.006,.006])T(et,v,Mt[C-1].map((D,Y)=>D+(Y===2?U:0)),Mt[C].map((D,Y)=>D+(Y===2?U:0)),.0044);let[_,P,F]=Mt[C];T(et,H,[_,P,F-.018],[_,P,F+.018],.018,24),T(et,N,[_,P,F-.019],[_,P,F+.019],.008,20)}w(et,y,[[0,.012,-.069],[-.015,.165,-.025],[.062,.286,-.005],[-.07,.56,.124],[-.206,.536,.197]],.0023);let Nt=u(et,-.208,.542,.21);Nt.rotation.z=-.659,Nt.rotation.x=-.217,M(Nt,v,0,-.032,0,.031,.075,48),M(Nt,N,0,-.05,0,.0317,.005,48),M(Nt,v,0,-.103,0,.032,.115,48,.093),M(Nt,N,0,-.161,0,.093,.003,48),M(Nt,at,0,-.163,0,.088,.002,48);let ne=u(Dt,.683,0,.18,-.17);vt(ne,0,5e-4,0,.23,.21),M(ne,me,0,.002,0,.073,.003,36),M(ne,X,0,.056,0,.048,.103,48,.042),M(ne,g(2561295,.25),0,.1075,0,.043,.001,48),S(ne,new di(.029,.006,10,32),X,.049,.059,0);for(let C=0;C<3;C++){let _=u(Dt,-.812,.021+C*.038,.249,C*.17);E(_,[R,W,v][C],0,0,0,.151,.037,.206,.003),E(_,me,0,0,.001,.147,.031,.206,.001)}let jt=u(Dt);w(jt,y,[[.38,.011,.02],[.338,.013,-.056],[.301,.009,-.169],[.259,.01,-.333],[.176,.012,-.391],[.131,.07,-.364],[.147,.188,-.29]],.0025);let Ae=x(450,240,C=>{C.fillStyle="#d0bd89",C.fillRect(0,0,450,240),C.fillStyle="#48443e",C.font="bold 24px monospace",C.fillText("SOLID STATE PHYSICS",32,48),C.font="23px monospace",C.fillText("E X P   /   2027",32,90);for(let _=0;_<48;_++)C.fillRect(30+8*_,135,1+f()*5,75)});b(Dt,g(16777215,.7,0,{map:Ae}),.237,3e-4,.264,.112,.06,!0).rotation.z=.15;let Ht=u(Dt,-.098,0,-.173);vt(Ht,0,5e-4,0,.133,.14),M(Ht,v,0,.049,0,.039,.093,32),M(Ht,V,0,.096,0,.036,.003,32);for(let C=0;C<8;C++){let _=C*2.34,P=.027*r(_),F=.027*n(_);T(Ht,[N,v,X,H][C%4],[P*.34,.018,F*.34],[P*1.67,.146+f()*.065,F*1.67],.0038,8)}Dt.updateMatrixWorld(!0);let Kt=new Map,re=[];Dt.traverse(C=>{if(!C.isMesh||C.material.transparent||C.material.map)return;re.push(C);let _=C.geometry.index?C.geometry.toNonIndexed():C.geometry;_.applyMatrix4(C.matrixWorld),Kt.has(C.material)||Kt.set(C.material,[]),Kt.get(C.material).push(_)});for(let C of re)C.removeFromParent();for(let[C,_]of Kt)S(t,sd(_),C,0,0,0);let Se=new Qs(11259119,14589796,.52);t.add(Se);let Gn=new Tn(9884927,1.96);Gn.position.set(-.65,.62,-1),t.add(Gn);let Ti=new Kr(16760693,1.5,1.88,1.7);Ti.position.set(.403,.388,.066),t.add(Ti);let wi=new Kr(8443390,.18,.9,1.8);wi.position.set(.018,.19,-.12),t.add(wi);let ms=new Tn(12179700,.65);ms.position.set(1,1,.5),t.add(ms);let Yi=x(128,128,(C,_,P)=>{let F=C.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"#fff"),F.addColorStop(.36,"#fff5"),F.addColorStop(1,"#fff0"),C.fillStyle=F,C.fillRect(0,0,_,P)}),_r=new Ws(new Yr({map:Yi,transparent:!0,blending:cn,color:16750649,opacity:.27,depthWrite:!1}));_r.position.copy(Ti.position),_r.scale.setScalar(.42),t.add(_r);let Ei=new Float32Array(3*330);for(let C=0;C<Ei.length;C+=3)Ei[C]=f()*1.56-.78,Ei[C+1]=f()*.72,Ei[C+2]=f()*.89-.36;let yo=new fe;yo.setAttribute("position",new Le(Ei,3));let Mo=new Fn(yo,new Fi({size:.0017,map:Yi,transparent:!0,depthWrite:!1,color:16769445,opacity:.57,blending:cn}));t.add(Mo);let bo=new Yn([d(-.218,.48,.699),d(-.132,.49,.726),d(-.024,.494,.71),d(.09,.49,.691),d(.164,.491,.759),d(.195,.496,.972),d(.186,.5,1.197),d(.086,.474,1.336),d(-.071,.455,1.408)]),So=new Yn([d(-.461,.307,.053),d(-.415,.227,.063),d(-.349,.102,.107),d(-.252,.036,.164),d(-.191,.012,.18),d(-.138,.069,.09),d(-.097,.154,-.046),d(-.051,.21,-.151),d(-.048,.226,-.186)]);function Wl(C,_,P,F={}){let U=F.orbit,D=U?.91:l(-.08,c(1,C)),Y=bo.getPoint(l(0,D)),nt=So.getPoint(l(0,D));if(D<0&&(Y.lerp(bo.getPoint(.001),D*1e3),nt.lerp(So.getPoint(.001),D*1e3)),e.aspect=P,e.fov=32.7,U){let Z=new ar().setFromVector3(Y.sub(nt));Z.radius*=U.zoom,Z.theta+=U.yaw*.68,Z.phi=l(.48,c(1.627,Z.phi-U.pitch)),Y.setFromSpherical(Z).add(nt)}P<1.44&&(Y.sub(nt).multiplyScalar(c(1.79,a(1.44/P,.49))).add(nt),nt.x+=.085*l(0,c(1,(D-.55)*3))-.092*l(0,1-D*5)),e.position.copy(Y),e.lookAt(nt),e.updateProjectionMatrix(),Et(_),Mo.position.set(.072*n(_*.174),.041*n(_*.31),.027*r(_*.127)),ae.color.setRGB(.12,1.7,1.62).multiplyScalar(.82+.18*n(_*5.4)),wi.intensity=.186+.024*n(_*1.3)}return{scene:t,camera:e,update:Wl}}function ad(i){let t=2307409,e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,{sin:n,cos:r,exp:s,abs:o,PI:a,floor:l,max:c,min:h}=Math,d=new De,p=new ue(40,1,.8,14500),f=new ue,x=new Ge(480,272,{type:sn}),g=new rn(Uint8Array.from({length:256*256*4},()=>l(e()*256)),256,256);function m(k){return k.generateMipmaps=!0,k.minFilter=wn,k.magFilter=Re,k.wrapS=k.wrapT=an,k.needsUpdate=!0,k}let u=document.createElement("canvas");u.width=u.height=1024;let S=u.getContext("2d");S.fillStyle="#000",S.fillRect(0,0,1024,1024);for(let k=0;k<64;k++){let tt=null;for(let G=0;G<64;G++){if(e()<.57||!tt){let j=e();tt=j<.18?"#99deff":j<.26?"#62adc8":j<.66?"#ffa449":j<.91?"#ffdba1":"#ff7c2e"}let K=G*16,st=k*16,J=e();S.fillStyle=tt,S.globalAlpha=J<.64?.002+e()*.005:.053+.86*e()**2.5,S.fillRect(K+3,st+4,10,8),S.globalAlpha*=.6,S.fillRect(K+3,st+4,10,2),S.fillStyle="#000",S.globalAlpha=.48+e()*.5,e()<.28&&S.fillRect(K+2,st+3,12,1+e()*7),e()<.36&&S.fillRect(K+2,st+3,3+e()*4,10),S.fillRect(K+8,st+3,1,10)}}let E={time:{value:0},reach:{value:0},noiseTex:{value:m(g)},windows:{value:m(new mn(u))},waterView:{value:x.texture}},b=`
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
 `;function M(k,tt,G={}){return new ye({uniforms:E,vertexShader:k,fragmentShader:b+tt,...G})}function T(k){return d.add(k),k}let w=T(new he(new Ue(2,2),M(`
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
 }`,{depthWrite:!1})));w.frustumCulled=!1,w.renderOrder=8;let R=`
 varying vec3 world;
 varying vec4 projected;
 void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   projected=projectionMatrix*viewMatrix*vec4(world,1.);
   gl_Position=projected;
 }`;function v(k,tt){let G=T(new he(new Ue(16300,16300),M(R,tt)));return G.rotation.x=-a/2,G.position.set(0,k,-1200),G}let y=v(0,`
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
 }`);d.onBeforeRender=(k,tt,G,K)=>{if(G===f)return;f.position.copy(p.position),f.position.y*=-1;let st=p.getWorldDirection(new B);st.y*=-1,f.lookAt(st.add(f.position)),f.projectionMatrix.copy(p.projectionMatrix),y.visible=!1,k.setRenderTarget(x),k.render(d,f),k.setRenderTarget(K),y.visible=!0};let I=v(3.1,`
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
 }`);I.renderOrder=-2;let N=k=>165*n(k*.00184)+50*n(k*.0031),V=k=>185+23*r(k*.003),X=[],W=[],H=[],at=[],$=[],pt=new ge,_t=new Rt(1,1,1);function Ut(k,tt,G,K,st,J,j,ft,mt,lt){k.push([tt,G,K,st,J,j,ft,mt,lt])}let Tt=(k,tt,G,K,st,J,j=.049,ft=.062,mt=.076)=>Ut(W,k,tt,G,K,st,J,j,ft,mt);function ie(k,tt,G,K,st){at.push(...k,...tt),$.push(G,K,st,G,K,st)}function Dt(k,tt,G,K,st,J,j=2,ft=0){H.push([k,tt,G,K,st,J,j,ft])}function ee(k,tt,G,K,st){let J=e(),j=e(),ft=3.1,mt=e(),lt=K>90&&mt<.64,Et=lt?K*(.68+.18*e()):K;if(Ut(X,k,Et*.5+ft,tt,G,Et,st,J,j,mt),lt&&(G*=.76,st*=.75,Ut(X,k,Et+(K-Et)*.5+ft,tt,G,K-Et,st,J,j,mt)),K>66||o(tt)<1250&&o(k)<1200&&e()<.54){let O=1.6+h(12,K*.033);if(Tt(k,K+ft+O*.5,tt,G*.44,O,st*.46),K>90&&mt>.64&&Tt(k,K+ft-.69,tt,G+.22,.84,st+.24,.32,.41,.45),K>156&&e()<.72){let rt=K+ft+O,ct=10+e()*31;Tt(k,rt+ct*.5,tt,.94,ct,.94),Dt(k,rt+ct,tt,5,.055,.004,4,1)}if(K>38&&K<155)for(let rt=-1;rt<2;rt++)Tt(k+G*rt*.21,K+ft+1,tt+st*.34,G*.14,2,st*.12,.085,.095,.117)}}for(let k of[-1,1])for(let tt=-46;tt<24;tt++)for(let G=0;G<29;G++){let K=tt*88+44,st=N(K)+k*(V(K)+61+96*G),J=(Et,O,rt)=>s(-((st-Et)**2+(K-O)**2)/(rt*rt)),j=.89*J(-680,-803,445)+.45*J(450,-1690,420)+.54*J(685,120,363)+.51*J(-477,553,220)+.45*J(-1550,-1560,403),ft=o(st)<1530&&o(K)<1900;if(e()<.05+.05*h(1,G/15))continue;let mt=ft&&e()>.17?2:1,lt=ft&&e()>.32?2:1;for(let Et=0;Et<mt;Et++)for(let O=0;O<lt;O++){let rt=(Et-(mt-1)*.5)*37,ct=(O-(lt-1)*.5)*36,gt=N(K+ct)+k*(V(K+ct)+61+96*G+rt),ht=(54+e()*14)/mt,et=(49+e()*17)/lt;G<5&&[0,1056,-1232,-2288].some(Nt=>o(Nt-K)<=44)&&(et*=.75);let Mt=6+e()**2*24+l(j*(.08+e()**2.35)*278/3.3)*3.3;o(gt+502)<47&&o(K+745)<47||o(gt-346)<52&&o(K+391)<50||ee(gt,K+ct,ht,Mt,et)}}function ot(k,tt,G,K){let st=3.1;for(let[J,j]of[[.59,1],[.22,.78],[.085,.62],[.045,.48],[.033,.32],[.027,.25]]){let ft=G*J,mt=K*j;Ut(X,k,st+ft*.5,tt,mt,ft,mt,.34,.44,.98);for(let lt of[-1,1]){for(let Et of[-1,1])Tt(k+lt*mt*.49,st+ft*.5,tt+Et*mt*.49,1.1,ft*1.015,1.1,.37,.24,.15);for(let Et of[-.32,-.23,.23,.32])Tt(k+Et*mt,st+ft*.5,tt+lt*mt*.51,1.25,ft,1.1,.18,.12,.08),Tt(k+lt*mt*.51,st+ft*.5,tt+Et*mt,1.1,ft,1.25,.18,.12,.08)}st+=ft,Tt(k,st,tt,mt+1.3,1.4,mt+1.3,.94,.38,.12)}Tt(k,st+26,tt,1.76,52,1.76,1.33,.54,.22),Dt(k,st+52,tt,8,.04,.01,4.4,1)}ot(-502,-745,384,58),ot(346,-391,183,43);let dt=M(`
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
 }`);function vt(k,tt){let G=T(new ln(new xe,tt,k.length));return k.forEach(([K,st,J,j,ft,mt,lt,Et,O,rt=0],ct)=>{pt.rotation.z=rt,pt.position.set(K,st,J),pt.scale.set(j,ft,mt),pt.updateMatrix(),G.setMatrixAt(ct,pt.matrix),G.setColorAt(ct,_t.setRGB(lt,Et,O))}),G}vt(X,dt);let wt=[];function Pt(k,tt){let G=N(k),K=V(k),st=K*.635,J=91*tt,j=4.55+22*tt,ft=19*tt,mt=[.082,.116,.142],lt=6.9*tt;Tt(G,j-1.9,k,K*2+21,3.8,ft,.013,.021,.032),Tt(G,j+.18,k,K*2+21,.36,.64,.4,.39,.22);for(let O of[-1,1]){Tt(G,j+.06,k+O*ft*.39,K*2+21,.125,.24,.62,.45,.25);for(let rt=-16;rt<16;rt++)Tt(G+rt*12.5,j+.04,k+O*ft*.197,5,.14,.22,.66,.61,.5)}for(let O of[-1,1]){let Ae=function(Ht,Kt,re,Se,Gn){let Ti=Math.hypot(Nt,Mt);Tt(ne,3.11+Nt*.5+Se,k+Ht,Ti,Kt,re,...Gn),W.at(-1).push(jt)};var Et=Ae;let rt=G+O*st;Tt(rt,2,k,14*tt,4,ft+7),Tt(rt,5,k,11.5*tt,2.4,ft+5);for(let Ht of[-1,1]){let Kt=k+Ht*ft*.5;Tt(rt,j*.5+J*.5,Kt,lt,j+J,lt*.88,...mt),Tt(rt,j*.5+J*.5,Kt+Ht*lt*.46,lt*.31,j+J,.75,.24,.14,.07);for(let re of[-1,1])Tt(rt+re*lt*.44,j*.5+J*.5,Kt,lt*.2,j+J+3.4,5.8*tt,.16,.169,.181),Tt(rt+re*lt*.39,j+J*.5,Kt+Ht*lt*.44,.35,J,.14,.65,.32,.105);Tt(rt,j+J,Kt,lt*.85,3,lt*.74,.29,.258,.24),Dt(rt,j+J+3.78,Kt,7,.054,.01,3.2,1),Dt(rt,j+J+1.65,Kt,2,.71,.18,2)}for(let Ht of[-.08,.36,.7,.947])Tt(rt,j+J*Ht,k,lt*.75,4.7*tt,ft,...mt),Tt(rt,j+J*Ht-2.1*tt,k,lt*.82,.36*tt,ft,1.12,.46,.17);let ct=K+9,gt=k+O*ft*.5;Tt(G,j+.5,gt,2*ct,1.12,.42,.28,.22,.146),Tt(G,j-1.22,gt,2*ct,.33,.49,2.15,.69,.121);let ht=Ht=>{let Kt=o(Ht)/st;return j+tt*6.5+(J-6.5*tt)*(Kt<1?Kt*Kt:1-(Kt-1)*1.49)},et=72;for(let Ht=0;Ht<et;Ht++){let Kt=2*ct*(Ht/et-.5),re=Kt+2*ct/et,Se=ht(Kt),Gn=ht(re);ie([G+Kt,Se,gt],[G+re,Gn,gt],1,.54,.2),ie([G+Kt,Se-.88,gt],[G+re,Gn-.88,gt],.29,.21,.124),ie([G+Kt,j+.5,gt],[G+Kt,Se,gt],.11,.156,.19),ie([G+Kt,j-.08,gt],[G+re,j-3.8,gt],.175,.181,.15),Ht%2===0&&(Dt(G+Kt,Se,gt,3.5,1.75,.58,1.1),Tt(G+Kt,j+2.12,gt,.24,4.23,.24),Dt(G+Kt,j+4.27,gt,3,1.95,.85,1.25))}let Mt=320*tt,Nt=j-3.11,ne=G+O*(ct+Mt*.5),jt=-O*Math.atan(Nt/Mt);Ae(0,2.72,ft,-1.36,[.019,.025,.037]),Ae(0,.36,.64,.19,[.4,.39,.22]);for(let Ht of[-1,1])Ae(Ht*ft*.49,1.08,.4,.54,[.2,.15,.091]),Ae(Ht*ft*.49,.33,.53,-.93,[1.4,.58,.152]),Tt(G+O*(ct+2),j*.5,k+Ht*ft*.5,8,j+4,4.4,.14,.132,.09);for(let Ht=0;Ht<8;Ht++){let Kt=(Ht+.5)/8,re=G+O*(ct+Kt*Mt),Se=j-Kt*Nt;Tt(re,Se*.5,k,3.7,Se-3.6,ft*.49),Dt(re,Se+3.6,k+O*ft*.47,1.72,.77,.26,1.23),Tt(re,Se+1.7,k+O*ft*.47,.2,3.5,.2)}for(let Ht of[-1,1]){let Kt=Ht===1?[3,.03,.002]:[1.84,1.97,2.25];for(let re=0;re<22;re++){let Se=O*(2.3+(Ht+1)*1.6);wt.push([G,k+Se*tt,j+.81,ct,O*(Ht>0?12:15),e(),...Kt,Mt])}}}}Pt(0,1),Pt(-1232,.66),Pt(-2288,.57),Pt(1056,.52);for(let k of[-1,1])for(let tt=-147;tt<62;tt++){let G=tt*31,K=N(G)+k*V(G);if(Dt(K+k*4,8.24,G,3.75,1.79,.5,1.8),Tt(K+k*4,5.6,G,.24,5.2,.24),e()<.13&&[0,1056,-1232,-2288].every(st=>o(G-st)>49)){Tt(K-k*14,1,G,37,2.2,11),Tt(K-k*29,1,G,6,2,32);for(let st of[-1,1])Dt(K-k*29,2.5,G+st*15,1.34,.365,.061,1.4)}}function Zt(k){return M(`
 varying vec3 world,shade;
 void main(){
  ${k}
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,`
 varying vec3 world,shade;
 void main(){gl_FragColor=vec4(haze(shade,world),1.);}
 `)}let Ee=Zt(`
 world=(instanceMatrix*vec4(position,1.)).xyz;
 shade=instanceColor*max(.35,.69+dot(normal,vec3(.28,.47,.073)));
 `);vt(W,Ee);function z(k,tt){return new qt(k,tt)}let ae=new fe;ae.setAttribute("position",z(at,3)),ae.setAttribute("rgb",z($,3));let kt=Zt("world=position;shade=rgb;");kt.vertexShader=`attribute vec3 rgb;
`+kt.vertexShader,T(new Xs(ae,kt));let Bt=H.length+wt.length,At=new Float32Array(3*Bt),le=new Float32Array(Bt*3),It=new Float32Array(Bt*2);H.forEach(([k,tt,G,K,st,J,j,ft],mt)=>{At.set([k,tt,G],mt*3),le.set([K,st,J],mt*3),It.set([j,ft],mt*2)}),wt.forEach(([k,tt,G,K,st,J,j,ft,mt],lt)=>{let Et=lt+H.length;le.set([j,ft,mt],Et*3),It.set([1.01,0],Et*2)});let Ot=new ln(new xe,new Te,wt.length);Ot.frustumCulled=!1;for(let k=0;k<wt.length;k++)Ot.setColorAt(k,_t.setRGB(.076,.088,.092));T(Ot);let me=T(new en),_e=new xe;function L(k,tt,G,K,st){let J=new he(_e,new Te({color:new Rt(...st)}));J.position.y=k,J.scale.set(tt,G,K),me.add(J)}L(.89,7.4,1.91,27,[.036,.05,.077]),L(2,6.8,1.15,22,[.41,.43,.426]),L(3.08,6.51,1.05,19,[1.93,.79,.19]),L(3.83,6.81,.54,20.2,[.36,.42,.49]),L(4.64,4.3,1.45,6,[.22,.294,.335]),L(6.35,.43,3.56,.43,[.12,.13,.165]),L(8.15,.66,.76,.66,[3,.04,.018]);let A=new fe;A.setAttribute("position",z(At,3)),A.setAttribute("radiance",z(le,3)),A.setAttribute("kind",z(It,2));let q=M(`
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
 }`,{transparent:!0,blending:cn,depthWrite:!1}),Q=T(new Fn(A,q));Q.frustumCulled=!1;function ut(k,tt,G,K={}){let st=K.orbit,J=st?.66:c(-.085,h(1,k));E.time.value=tt,E.reach.value=st?(K.reach??.8)*1.26:.005+J*1.27,p.aspect=G;let j=89+420*J**2,ft=99+113*J+408*J**2,mt=296+497*J+770*J**2,lt=new B(-69-67*J,78+145*J,-385-128*J);if(p.fov=41+J*2+c(0,1-G)*26,p.position.set(j,ft,mt),st){let O=new ar().setFromVector3(p.position.clone().sub(lt));O.theta+=(st.yaw??0)*.96,O.phi=$c.clamp(O.phi-(st.pitch??0),.29,1.43),O.radius*=st.zoom??1,p.position.setFromSpherical(O).add(lt),lt.x+=G>1.14?210:0}p.lookAt(lt),p.updateProjectionMatrix(),p.updateMatrixWorld(),wt.forEach(([O,rt,ct,gt,ht,et,Mt,Nt,ne,jt],Ae)=>{let Ht=gt+jt,re=(((et+tt*ht/(2*Ht))%1+1)%1-.5)*2*Ht,Se=ct-c(0,o(re)-gt)/jt*(ct-3.92);A.attributes.position.setXYZ(H.length+Ae,O+re,Se,rt),pt.position.set(O+re-Math.sign(ht)*1.8,Se-.12,rt),pt.rotation.z=o(re)>gt?-Math.sign(re)*Math.atan((ct-3.92)/jt):0,pt.scale.set(3.36,1.22,1.38),pt.updateMatrix(),Ot.setMatrixAt(Ae,pt.matrix)}),Ot.instanceMatrix.needsUpdate=!0;let Et=1490-(1160+tt*5.7)%6800;me.position.set(N(Et)+48,0,Et),me.rotation.y=Math.atan2(N(Et+1)-N(Et-1),2),A.attributes.position.needsUpdate=!0}return{scene:d,camera:p,update:ut}}var zx="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",vn=i=>({value:i});function yh(i){let t=()=>new Ge(2,2,{type:sn,depthTexture:new ui(2,2,$n),samples:4}),e=t(),n=t(),r=Array.from({length:5},()=>new Ge(2,2,{type:sn,depthBuffer:!1})),s=new De,o=new pi(-1,1,1,-1,0,1),a=new he(new Ue(2,2));a.frustumCulled=!1,s.add(a);let l=(f,x)=>new ye({uniforms:f,vertexShader:zx,fragmentShader:`varying vec2 v;
`+x,depthTest:!1,depthWrite:!1}),c={pic:vn(e.texture),other:vn(n.texture),blend:vn(0)},h=`
 uniform sampler2D pic,other;uniform float blend;
 vec3 readLight(vec2 p){
  vec3 rgb=texture2D(pic,p).rgb;
  if(blend>0.)rgb=mix(rgb,texture2D(other,p).rgb,blend);
  if(any(isnan(rgb))||any(isinf(rgb)))return vec3(0.);
  return clamp(rgb,0.,36.);
 }`,d=l({...c,src:vn(null),d:vn(new St),first:vn(!1)},h+`
 uniform sampler2D src;uniform vec2 d;uniform bool first;
 vec3 sampleLight(vec2 p){
  if(!first)return texture2D(src,p).rgb;
  vec3 c=min(readLight(p),vec3(14.));
  float peak=max(c.r,max(c.g,c.b));
  return c*smoothstep(.18,1.28,peak);
 }
 void main(){
  vec2 t=vec2(d.x,-d.y);
  vec3 l=sampleLight(v)*.36;
  l+=(sampleLight(v-d)+sampleLight(v+d)+sampleLight(v-t)+sampleLight(v+t))*.16;
  gl_FragColor=vec4(l,1.);
 }`),p=l({...c,zMap:vn(e.depthTexture),focus:vn(new St),frustum:vn(new ce),amount:vn(1),glow:vn(r.map(f=>f.texture)),fade:vn(1),sea:vn(0)},h+`
 uniform sampler2D zMap,glow[5];uniform float fade,sea,amount;
 uniform vec4 frustum;uniform vec2 focus;
 float zAt(vec2 p){
  float d=texture2D(zMap,p).x;
  return frustum.x/max(1.e-10,(1.-d)+d*frustum.x/frustum.y);
 }
 // A pair of opposite samples cancels the apparent slope of a flat surface.
 // Depth gaps beyond the local search radius contribute no occlusion.
 float pairShadow(vec2 span,float radius,float z){
  vec2 d=z-vec2(zAt(v+span),zAt(v-span));
  vec2 dl=d*inversesqrt(d*d+radius*radius);
  vec2 w=1.-smoothstep(vec2(.4),vec2(1.),abs(d)/(radius*4.+z*.018));
  return clamp(dot(dl,w)-.087,0.,1.);
 }
 float ambient(){
  float z=zAt(v);
  // At great distance 24-bit depth steps approach a whole pixel.
  float fidelity=1.-smoothstep(650.,4600.,z/frustum.x);
  if(amount==0.||z>frustum.y*.98||fidelity<.002)return 1.;
  vec2 px=1./vec2(textureSize(zMap,0));
  float r=clamp(.023/px.y,11.,32.);
  float w=2.*z*px.y*frustum.w;
  vec2 dir=vec2(.822,.569);
  float sum=0.;
  for(int i=0;i<8;i++){
   float t=(float(i)+.3)/8.;
   float range=1.3+t*t*r;
   sum+=pairShadow(round(range*dir)*px,range*w,z);
   dir=mat2(.3624,.9320,-.9320,.3624)*dir;
  }
  return 1.-amount*fidelity*min(.48,sum*.091);
 }
 vec3 soft(sampler2D m){
  vec2 d=.52/vec2(textureSize(m,0)),t=vec2(-d.x,d.y);
  return .25*(texture2D(m,v-d).rgb+texture2D(m,v+d).rgb+texture2D(m,v-t).rgb+texture2D(m,v+t).rgb);
 }
 // A disc on the virtual sensor, sampled in linear light. Gate rays on
 // depth so a lamp behind the subject cannot bleed over a focused edge.
 float circle(float z){
  return min(.011,focus.y*max(0.,abs(1.-focus.x/z)-.073));
 }
 vec3 expose(float coc){
  vec3 color=readLight(v);
  vec2 size=vec2(textureSize(zMap,0));
  if(coc*size.y<.55)return color;
  vec2 d=vec2(.92,.392);
  vec2 extent=coc*vec2(size.y/size.x,1.);
  float weight=1.;
  vec3 sum=color;
  for(int j=0;j<22;j++){
   float r=sqrt((float(j)+.83)/22.);
   vec2 sampleUV=v+extent*d*r;
   float w=smoothstep(.05,.52,circle(zAt(sampleUV))/(coc*r));
   sum+=readLight(sampleUV)*w;
   weight+=w;
   d=mat2(-.73737,.67549,-.67549,-.73737)*d;
  }
  return mix(color,sum/weight,smoothstep(.55,1.68,coc*size.y));
 }
 void main(){
  float coc=focus.y>0.?circle(zAt(v)):0.;
  vec3 c=expose(coc);
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c*=mix(ambient(),1.,max(smoothstep(.002,.007,coc),smoothstep(.55,2.,lum)));
  vec3 halo=texture2D(glow[0],v).rgb*.045+texture2D(glow[1],v).rgb*.047+texture2D(glow[2],v).rgb*.052+soft(glow[3])*.059+soft(glow[4])*.075;
  c+=halo*vec3(1.04,.994,.964)*(.63+.24*sea);
  vec2 q=v-.5;
  c*=1.048/(1.+.85*dot(q,q));
  // A small neutral toe avoids heavy black silhouettes against bright skies.
  c=max(vec3(0.),c-.00065);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  float y=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
  gl_FragColor.rgb=mix(vec3(y),gl_FragColor.rgb,.977-.088*smoothstep(.64,1.,y));
  gl_FragColor.rgb+=vec3(.00065,.00118,.00217)*(1.-smoothstep(.02,.18,y));
  #include <colorspace_fragment>
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  gl_FragColor.rgb=(gl_FragColor.rgb+grain*.011)*fade;
 }`);return{size(f,x){e.setSize(f,x),n.setSize(f,x),r.forEach((g,m)=>g.setSize(Math.max(1,f>>m+1),Math.max(1,x>>m+1)))},draw(f,x,g=!1){let m=g?n:e;m.mark=x.userData.focus??x.userData.distance,m.stop=x.userData.stop||0,m.clip??=new ce,m.clip.set(x.near,x.far,1/x.projectionMatrix.elements[0],1/x.projectionMatrix.elements[5]),i.setRenderTarget(m),i.render(f,x)},finish(f,x,g){c.blend.value=f,a.material=d;let m=e;for(let S of r)d.uniforms.first.value=m===e,d.uniforms.src.value=m.texture,d.uniforms.d.value.set(.99/m.width,.99/m.height),i.setRenderTarget(S),i.render(s,o),m=S;let u=f>.5?n:e;a.material=p,p.uniforms.zMap.value=u.depthTexture,p.uniforms.frustum.value.copy(u.clip),p.uniforms.focus.value.set(u.mark||0,u.mark?u.stop*Math.abs(1-2*f):0),p.uniforms.amount.value=Math.abs(1-2*f)*.96,p.uniforms.fade.value=x,p.uniforms.sea.value=g,i.setRenderTarget(null),i.render(s,o)}}}async function ld(i){let t=new El({canvas:i,powerPreference:"high-performance",antialias:!1,alpha:!1});t.toneMapping=ka,t.toneMappingExposure=1.1;let e=yh(t),n=[qf,td,Yf,ed,nd,id,od,ad].map(h=>h(t)),r=1;function s(h=1){let d=i.clientWidth,p=i.clientHeight;r=d/p;let f=Math.min(1.85,devicePixelRatio,2200/d,Math.sqrt(245e4/(d*p)))*h,x=Math.max(2,Math.round(d*f)),g=Math.max(2,Math.round(p*f));(i.width!==x||i.height!==g)&&(t.setSize(x,g,!1),e.size(x,g))}function o(h,d,p,f,x=!1){let g=n[h];Gf(g,h,d,p,f,t),g.update(d,p,r,f),Wf(g.scene),e.draw(g.scene,g.camera,x)}function a(h,d={}){let p=We(Ve.findLastIndex(u=>u<=h),0,7),f=Ve[p+1],x=f-h,g=[1.12,.78,.9,.85,.81,.94,1.44,1.8][p];o(p,(h-Ve[p])/(f-Ve[p]),h,d);let m=0;return p<7&&x<g&&(m=Xe(1-x/g),o(p+1,-x/(Ve[p+2]-f),h,d,!0)),e.finish(m,p===7?Xe(x/g):1,.85),p}function l(h,d,p={}){h<0?o(3,.55,d,{...p,cover:!0}):o(h,[.53,.6,.63,.74,.62,.8,.77,.67][h],d,p),e.finish(0,1,.85)}function c(){e.size(128,72),t.setSize(128,72,!1);for(let h=0;h<n.length;h++)o(h,.46,Ve[h]+4,{},h%2===1);e.finish(.3,1,.85),s()}return{resize:s,view:l,film:a,warm:c,renderer:t}}var Wt=i=>document.getElementById(i),xr=i=>Array.from(document.querySelectorAll(i)),Ch=document.body,go=Ch.classList,fs=Wt("world"),hs=window.parent!==window&&new URLSearchParams(location.search).has("tour"),Ul=i=>{hs&&parent.postMessage("computational-abundance:"+i,location.origin)},cd=Wt("voyage").dataset,we=null,Mi=!0,fo=0,Rh=xr("[data-voice]"),kx={play:'<path d="M6 3.7v16.6L20 12Z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',prev:'<path d="M5 5v14m13-14v14L8 12Z"/>',next:'<path d="M19 5v14M6 5v14l10-7Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM15.5 8.7a5 5 0 0 1 0 6.6M18.5 5.6a9 9 0 0 1 0 12.8"/>',voice:'<rect x="9" y="2.5" width="6" height="12.4" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4m-3.5 0h7"/>',silent:'<path d="M9 4.4a3 3 0 0 1 6 1.1v5M9 10.5v1.4a3 3 0 0 0 4.8 2.4M5.5 11a6.5 6.5 0 0 0 10.3 5.3M18.5 11a6 6 0 0 1-.4 2.2M12 17.5v4m-3.5 0h7M3 3l18 18"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',window:'<path d="M9 4v5H4m11-5v5h5m-5 11v-5h5M4 15h5v5"/>',cc:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 10a2.4 2.4 0 1 0 0 4m7-4a2.4 2.4 0 1 0 0 4"/>',arrow:'<path d="M5 19 19 5M6 5h13v13"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',reset:'<path d="M4 11a8 8 0 1 1 1.4 6M4 5v6h6"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1" stroke-width="1.9"/>'},qi=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+kx[i]+"</svg>",wh=i=>Math.floor(i/60).toString().padStart(2,"0")+":"+Math.floor(i%60).toString().padStart(2,"0"),Mh=(i,t)=>{Wt(i).textContent!==t&&(Wt(i).textContent=t)},Ih=i=>We(Ve.findLastIndex(t=>i>=t),0,yr.length-1),Eh=Uh();Dh.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i,e.dataset.feature=t,Wt("modes").append(e)});var An,Ie="cover",be=0,Cn=!1,po=0,dd=!1,_i=!0,Nl=!0,Bl=-1,vi=!1,xo=!1,pd=0,bh=0,gr=-1,md=0,gd=0,xd=0,Sh=0,Th=0,bi=0,cs=0,Dl=0,Fl=1,hd=0,Ah=xr("[data-feature]"),Ph=xr("[data-sound]"),_d=xr("[data-screen]"),Ol=(i,t)=>i.setAttribute("aria-pressed",String(t)),mo={yaw:0,pitch:0,zoom:1},yi={...mo},vd=()=>performance.now()*.001;for(let i of xr("i[data-icon]"))i.innerHTML=qi(i.dataset.icon);function _o(){we?.mute(!_i);for(let i of Rh)i.innerHTML=qi(Mi?"voice":"silent")+(i.classList.contains("text")?Mi?"Voice on":"Voice off":""),Ol(i,Mi),i.setAttribute("aria-label","Narration");for(let i of Ph)i.innerHTML=qi(_i?"sound":"mute")+(i.classList.contains("text")?_i?"Sound on":"Sound off":""),Ol(i,_i),i.setAttribute("aria-label",_i?"Mute sound":"Unmute sound")}function yd(){Mi=!Mi,we?.narrate(Mi),_o()}function Md(){_i=!_i,_i&&we?.unlock(),_o()}for(let i of Rh)i.onclick=yd;function bd(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}function Sd(){for(let i of _d)i.hidden=!document.fullscreenEnabled,i.innerHTML=qi(document.fullscreenElement?"window":"full"),i.setAttribute("aria-label",document.fullscreenElement?"Exit full screen":"Full screen")}for(let i of Ph)i.onclick=Md;for(let i of _d)i.onclick=bd;document.addEventListener("fullscreenchange",Sd);_o();Sd();function ps(){pd=vd(),go.remove("quiet")}function zl(i,t){bi||!An||(bi=1,go.add("switch"),setTimeout(()=>{Ie=i,Ch.dataset.mode=Ie,kl(),ps(),_o(),t();let e=()=>{go.remove("switch"),bi=0};requestAnimationFrame(()=>requestAnimationFrame(e))},260))}function kl(){vi=!1,Wt("list").setAttribute("aria-expanded","false"),Wt("chapters").hidden=!0}function Si(i){Cn=i,ps(),i?(be>=144&&(be=0),we?.start(be,Mi)):we?.stop(),Wt("play").innerHTML=qi(i?"pause":"play"),Wt("play").setAttribute("aria-label",i?"Pause":"Play")}function Vl(i,t=!0){bi||!An||(t&&we?.unlock(),Ie==="lab"&&we?.stop(.23),zl("film",()=>{be=i,po=0,Bl=-1,Si(t)}))}function Gl(){if(bi)return;let i=be>=144-.01;if(Si(!1),hs){Ul("close");return}zl("cover",()=>{be=0,Wt("begin").querySelector("span").textContent=i?"Replay journey":"Begin journey"})}function Hl(i){be=We(i,0,144-.005),Cn&&we?.start(be,Mi),kl(),ps()}function Td(i){if(i>0&&Bl===yr.length-1){Gl();return}Hl(Ve[We(Ih(be)+i,0,yr.length-1)])}function wd(){Nl=!Nl,Ol(Wt("sub"),Nl)}function Vx(){let i=Ih(be);if(Bl!==i){Bl=i,Mh("chapter",yr[i]);for(let[e,n]of Array.from(Wt("chapters").children).entries())n.setAttribute("aria-current",String(e===i))}xo||(Wt("time").value=be),Mh("clock",wh(be)+" / "+wh(144));for(let[e,n]of Array.from(Wt("bars").children).entries()){let r=We((be-Ve[e])/(Ve[e+1]-Ve[e]))*100+"%";n.style.getPropertyValue("--v")!==r&&n.style.setProperty("--v",r)}let t=Nl&&!vi&&xs.find(e=>be>=e[0]&&be<e[1]);t?(Mh("caption",t[2]),Wt("caption").style.opacity=Xe(Math.min(be-t[0],t[1]-be)/.44)):Wt("caption").style.opacity=0,go.toggle("quiet",Cn&&!xo&&!vi&&vd()-pd>2.65&&!!document.hasFocus())}yr.forEach((i,t)=>{let e=document.createElement("button"),n=document.createElement("span");e.innerHTML=i+"<time>"+wh(Ve[t])+"</time>",e.onclick=()=>Hl(Ve[t]),Wt("chapters").append(e),n.style.flex=String(Ve[t+1]-Ve[t]),Wt("bars").append(n)});Wt("time").onpointerdown=i=>{xo=!0,dd=Cn,Si(!1),Wt("time").setPointerCapture(i.pointerId)};Wt("time").onlostpointercapture=()=>{xo&&(xo=!1,Si(dd))};Wt("time").oninput=()=>Hl(+Wt("time").value);Wt("begin").onclick=()=>Vl(0);Wt("play").onclick=()=>Si(!Cn);Wt("previous").onclick=()=>Td(-1);Wt("next").onclick=()=>Td(1);Wt("sub").onclick=wd;Wt("list").onclick=()=>{vi=!vi,Wt("chapters").hidden=!vi,Wt("list").setAttribute("aria-expanded",String(vi))};for(let i of xr("[data-return]"))i.onclick=Gl;function vo(i,t=!1){gr=i,Ch.dataset.scene=i,Object.assign(yi,{yaw:0,pitch:0,zoom:1}),t&&Object.assign(mo,yi),Ah.forEach((n,r)=>Ol(n,i===r));let e=Ah[i];Wt("modes").scrollLeft=e.offsetLeft-(Wt("modes").clientWidth-e.offsetWidth)/2,Eh.show(i)}function Ed(){if(bi||!An)return;let i=Ie==="film"?be:0;Cn=!1,md=i,fo=i+(i>=121.5?Jl:0),we?.start(fo,!1,!0),zl("lab",()=>{Wt("resume").innerHTML=qi("play")+(i>0?"Resume":"Begin journey"),vo(Ih(i),!0)})}Wt("explore").onclick=Wt("dive").onclick=Ed;Wt("resume").onclick=()=>Vl(md,!0);function Ad(i){!bi&&i!==gr&&zl("lab",()=>vo(i,!0))}Ah.forEach((i,t)=>i.onclick=()=>Ad(t));var ds=i=>{yi.zoom=We(yi.zoom*i,.62,1.65)};Wt("out").onclick=()=>ds(1.22);Wt("in").onclick=()=>ds(.81);Wt("reset").onclick=()=>vo(gr);fs.onwheel=i=>{Ie==="lab"&&(i.preventDefault(),ds(Math.exp(We(i.deltaY,-90,90)*.0028)))};var us=new Map,ud=()=>{let[i,t]=Array.from(us.values());return Math.hypot(i.x-t.x,i.y-t.y)};fs.onpointerdown=i=>{if(Ie==="film"){vi?kl():i.pointerType!=="touch"&&Si(!Cn),ps();return}Ie==="lab"&&(fs.setPointerCapture(i.pointerId),us.set(i.pointerId,{x:i.clientX,y:i.clientY}))};fs.onlostpointercapture=i=>us.delete(i.pointerId);fs.onpointermove=i=>{let t=us.get(i.pointerId);if(!t||Ie!=="lab")return;let e=us.size===2?ud():0;us.set(i.pointerId,{x:i.clientX,y:i.clientY}),e>0?ds(e/Math.max(1,ud())):(yi.yaw=We(yi.yaw-(i.clientX-t.x)*.005,-1,1),yi.pitch=We(yi.pitch+(i.clientY-t.y)*.004,-.38,.38))};window.addEventListener("pointermove",i=>{ps(),i.pointerType!=="touch"&&(gd=i.clientX/innerWidth-.5,xd=.5-i.clientY/innerHeight)});window.addEventListener("keydown",i=>{if(bi||i.metaKey||i.ctrlKey||i.altKey||!An)return;let t=i.key.toLowerCase();if(ps(),t==="escape"){vi?kl():(Ie!=="cover"||hs)&&Gl();return}if(t==="v"&&Ie!=="lab"){yd();return}if(t==="m"){Md();return}if(t==="f"){bd();return}i.target.tagName==="INPUT"&&t.startsWith("arrow")||t===" "&&i.target.tagName==="BUTTON"&&i.target.matches(":focus-visible")||(t===" "&&(i.preventDefault(),Ie==="cover"?Vl(0):Ie==="film"?Si(!Cn):Wt("resume").click()),Ie==="film"?(t==="c"&&wd(),(t==="arrowleft"||t==="arrowright")&&(i.preventDefault(),Hl(be+(t==="arrowleft"?-5:5))),t==="e"&&Ed()):Ie==="lab"&&((t==="arrowright"||t==="arrowleft")&&Ad((gr+(t==="arrowright"?1:7))%8),(t==="+"||t==="=")&&ds(.8),t==="-"&&ds(1.25),t==="r"&&vo(gr)))});window.addEventListener("resize",()=>{An?.resize(Fl),Ie==="lab"&&vo(gr,!0)});var fd=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(fd=Cn,Cn&&Si(!1),Ie==="lab"&&(fo=we?.time??fo,we?.stop())):(Ie==="film"&&fd&&Si(!0),Ie==="lab"&&we?.start(fo,!1,!0),po=0)});function Cd(i){let t=i*.001,e=po?Math.max(0,t-po):0;po=t;let n=Math.min(e,.09);if(bh+=n,e>0&&e<.2&&!bi&&(cs=e>.032?cs+1:Math.max(0,cs-1),Dl=e<.021?Dl+1:0,t-hd>4&&(cs>=16||Dl>=320))){let r=We(Fl+(cs>=16?-.1:.05),.6,1);r!==Fl&&(An.resize(r),Fl=r,hd=t),cs=Dl=0}if(Sh+=(gd-Sh)*(1-Math.exp(-n*3.3)),Th+=(xd-Th)*(1-Math.exp(-n*3.3)),Ie==="cover")An.view(-1,bh,{x:Sh,y:Th});else if(Ie==="film"){if(Cn){let r=we?.time,s=be+(we&&!we.running?0:e),o=r==null?0:r-s;be=We(Math.abs(o)>.12?r:s+o*.08,0,144)}An.film(be,{x:0,y:0}),Vx(),be>=144&&Cn&&Gl()}else{let r=1-Math.exp(-n*10.3);for(let s of["yaw","pitch","zoom"])mo[s]=Mr(mo[s],yi[s],r);An.view(gr,bh,{orbit:mo,move:Eh.move,reach:Eh.reach})}requestAnimationFrame(Cd)}async function Gx(){try{let i=Oh([cd.music,cd.narration]).catch(t=>(console.warn("Sound unavailable",t),null));if(await document.fonts.ready,An=await ld(fs),An.warm(),An.view(-1,0),we=await i,!we){if(hs)throw Error("Audio unavailable");_i=!1,Mi=!1;for(let t of[...Rh,...Ph])t.hidden=!0}if(_o(),hs){we.unlock();for(let t of xr("[data-return]"))t.innerHTML=qi("back")+"Back";we.running||await new Promise(t=>setTimeout(t,140)),we.running||(Wt("mast").querySelector("a").outerHTML='<button class="back" id="leave">'+qi("back")+"Back</button>",Wt("leave").onclick=()=>Ul("close"))}requestAnimationFrame(()=>{go.remove("loading"),requestAnimationFrame(Cd),Ul("ready"),hs&&we.running&&Vl(0)})}catch(i){Ul("error"),console.error(i),Wt("loading").innerHTML='<span>This experience needs WebGL 2.<br>Try a browser with graphics acceleration enabled.</span><a href="'+Zl+'">Read Computational Abundance</a>'}}Gx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
