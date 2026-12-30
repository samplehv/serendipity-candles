{
const $=i=>document.getElementById(i),root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const NOISE=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.03+7.)*.3+n(p*4.1+3.)*.15;}`;

// The flame: a small teardrop that grows into the logo. S is the logo's distance field.
const FLAME=`precision highp float;uniform vec2 r;uniform float t,g,lean,out_;uniform sampler2D S;${NOISE}
float tex(vec2 q){return (.5-texture2D(S,q).r)*255./600.;}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=vec2((u.x-.5)*.6667,u.y);
float up=clamp((p.y-.12)/.76,0.,1.),live=smoothstep(.0,.5,g);
float w=(fb(vec2(p.x*5.,p.y*3.2-t*1.5))-.5);
p.x+=w*.075*up*up+sin(t*2.3+p.y*7.)*.006*up+lean*.10*up*up;p.y+=(n(vec2(p.x*9.,t*1.7))-.5)*.034*up;
float grow=mix(.42,1.,smoothstep(.1,.75,g));vec2 q=vec2(p.x/.6667/mix(.8,1.,grow)+.5,(p.y-.126)/grow+.126);
float logo=tex(clamp(q,0.,1.))*grow;if(q.y>1.)logo=.2;
float hgt=mix(.05,.40,smoothstep(.02,.45,g));float y=clamp((p.y-.12)/hgt,0.,1.);
float rad=.085*smoothstep(0.,.3,g)*sqrt(y+.03)*(1.-y)*2.1;float drop=length(vec2(p.x+.01,p.y-.12-y*hgt))-rad;
float m=smoothstep(.34,.82,g);float d=mix(drop,logo,m);
d+=(1.-g)*.03*w+(1.-m*.75)*0.004;
float lick=smoothstep(.55,1.,up)*(fb(vec2(p.x*16.,p.y*7.-t*2.6))-.42)*.030;d+=lick*m;
float a=smoothstep(.007,-.009,d);float core=smoothstep(.0,-.034,d+(fb(vec2(p.x*12.,p.y*5.-t*2.2))-.5)*.03);
vec3 c=mix(vec3(1.,.66,.22),vec3(1.,.82,.42),smoothstep(.004,-.012,d));c=mix(c,vec3(1.,.965,.82),core*(1.-up*.45));
c=mix(c,vec3(1.,.62,.18),smoothstep(.55,1.,up)*.55);
c=mix(c,vec3(.30,.45,1.),smoothstep(.13,.0,up)*.55*(1.-core*.6));
float gl=exp(-max(d,0.)*30.)*.30+exp(-max(d,0.)*9.)*.20;gl*=smoothstep(1.,.35,length((u-vec2(.5,.5))*vec2(2.05,2.02)));
vec3 col=c*a+vec3(1.,.58,.20)*gl*(1.-a);float al=a+gl*(1.-a)*.55;
float sp=0.;for(int i=0;i<9;i++){float k=float(i),s=fract(t*(.16+.05*h(vec2(k,1.)))+h(vec2(k,3.)));vec2 o=vec2((h(vec2(k,5.))-.5)*.34*(.3+s)+sin(t*1.3+k)*.02,.14+s*.84);sp+=smoothstep(.0052,.0,length((vec2((u.x-.5)*.6667,u.y)-o)))*(1.-s)*smoothstep(0.,.1,s);}
sp*=live;col+=vec3(1.,.78,.4)*sp;al+=sp;
float fl=exp(-length(vec2((u.x-.5)*.6667,u.y-.13))*22.)*smoothstep(0.,.06,g)*smoothstep(.42,.12,g);fl*=smoothstep(0.,.12,u.y);col+=vec3(1.,.86,.6)*fl*1.4;al+=fl;
float k=out_*smoothstep(0.,.03,g);gl_FragColor=vec4(col*k,clamp(al,0.,1.)*k);}`;

// The wax: rendered in 3D, then cut into a sheet, threads that stretch and tips that ride down on the end of each thread.
// Units are screen heights. m holds the centre and half width of each thread at even steps below the lip.
const WAX=/*DATA*/{"dv":[0.09,0.03],"d":[{"x":-1.135,"R":0.013,"t":[0.185,0.0562,-1.135,0.015],"m":[[-1.1354,0.0146],[-1.135,0.0125],[-1.1358,0.0125],[-1.1371,0.0121],[-1.1379,0.0121],[-1.1383,0.0117],[-1.1387,0.0121],[-1.1383,0.0125],[-1.1383,0.0125],[-1.1379,0.0129],[-1.1371,0.0129],[-1.1362,0.0129],[-1.1354,0.0129],[-1.1342,0.0125],[-1.1333,0.0117],[-1.1325,0.0117]],"c":[-1.25,-1.0735]},{"x":-0.985,"R":0.04,"t":[0.1308,0.13,-0.985,0.0442],"m":[[-0.9871,0.0429],[-0.9871,0.0396],[-0.9871,0.0387],[-0.9867,0.0392],[-0.9858,0.0392],[-0.985,0.04],[-0.9838,0.0413],[-0.9833,0.0417],[-0.9825,0.0417],[-0.9817,0.0417],[-0.9817,0.0408],[-0.9812,0.0396],[-0.9821,0.0387],[-0.9821,0.0379],[-0.9829,0.0379],[-0.9842,0.0383]],"c":[-1.0735,-0.882]},{"x":-0.8,"R":0.019,"t":[0.1667,0.0766,-0.8,0.0208],"m":[[-0.7988,0.0204],[-0.7979,0.0187],[-0.7975,0.0183],[-0.7963,0.0187],[-0.7967,0.0192],[-0.7963,0.0196],[-0.7971,0.0196],[-0.7979,0.0196],[-0.7992,0.0192],[-0.7996,0.0187],[-0.8008,0.0183],[-0.8017,0.0175],[-0.8025,0.0175],[-0.8029,0.0179],[-0.8033,0.0183],[-0.8037,0.0187]],"c":[-0.882,-0.759]},{"x":-0.725,"R":0.012,"t":[0.1842,0.0528,-0.725,0.0125],"m":[[-0.7246,0.0129],[-0.7246,0.0112],[-0.725,0.0117],[-0.7262,0.0121],[-0.7271,0.0121],[-0.7279,0.0121],[-0.7283,0.0117],[-0.7288,0.0112],[-0.7288,0.0112],[-0.7283,0.0108],[-0.7279,0.0104],[-0.7271,0.0104],[-0.7262,0.0112],[-0.7254,0.0112],[-0.7242,0.0117],[-0.7233,0.0117]],"c":[-0.759,-0.651]},{"x":-0.555,"R":0.034,"t":[0.1267,0.1276,-0.555,0.0333],"m":[[-0.5563,0.0379],[-0.5575,0.0342],[-0.5575,0.0342],[-0.5575,0.035],[-0.5567,0.0342],[-0.5558,0.0342],[-0.5546,0.0329],[-0.5537,0.0321],[-0.5529,0.0321],[-0.5525,0.0325],[-0.5521,0.0329],[-0.5513,0.0338],[-0.5513,0.0346],[-0.5517,0.035],[-0.5521,0.0354],[-0.5529,0.0354]],"c":[-0.651,-0.468]},{"x":-0.4,"R":0.015,"t":[0.1808,0.063,-0.4,0.0167],"m":[[-0.3992,0.0192],[-0.3988,0.0146],[-0.3979,0.0146],[-0.3971,0.0146],[-0.3967,0.0142],[-0.3962,0.0138],[-0.3967,0.0133],[-0.3971,0.0138],[-0.3979,0.0138],[-0.3992,0.0142],[-0.3996,0.0146],[-0.4008,0.015],[-0.4017,0.015],[-0.4025,0.015],[-0.4033,0.015],[-0.4038,0.0146]],"c":[-0.468,-0.318]},{"x":-0.225,"R":0.026,"t":[0.1533,0.1004,-0.225,0.0283],"m":[[-0.2246,0.0312],[-0.2242,0.0258],[-0.2246,0.0254],[-0.225,0.025],[-0.2263,0.0246],[-0.2271,0.0246],[-0.2275,0.025],[-0.2279,0.0254],[-0.2288,0.0262],[-0.2283,0.0267],[-0.2283,0.0267],[-0.2279,0.0271],[-0.2271,0.0262],[-0.2263,0.0262],[-0.2254,0.0254],[-0.2242,0.025]],"c":[-0.318,-0.1435]},{"x":-0.075,"R":0.013,"t":[0.1867,0.0562,-0.075,0.015],"m":[[-0.0767,0.0142],[-0.0775,0.0125],[-0.0779,0.0121],[-0.0779,0.0121],[-0.0779,0.0121],[-0.0771,0.0121],[-0.0758,0.0125],[-0.0754,0.0129],[-0.0742,0.0133],[-0.0733,0.0133],[-0.0725,0.0125],[-0.0717,0.0125],[-0.0717,0.0125],[-0.0717,0.0117],[-0.0717,0.0117],[-0.0725,0.0117]],"c":[-0.1435,-0.0215]},{"x":0.055,"R":0.036,"t":[0.1275,0.13,0.055,0.0392],"m":[[0.055,0.0392],[0.0558,0.0358],[0.0567,0.035],[0.0579,0.0354],[0.0579,0.0362],[0.0588,0.0371],[0.0583,0.0375],[0.0583,0.0375],[0.0579,0.0371],[0.0571,0.0362],[0.0558,0.035],[0.055,0.0342],[0.0542,0.0342],[0.0533,0.0342],[0.0521,0.0346],[0.0521,0.0354]],"c":[-0.0215,0.164]},{"x":0.255,"R":0.018,"t":[0.1717,0.0732,0.255,0.0192],"m":[[0.2567,0.02],[0.2567,0.0175],[0.2567,0.0175],[0.2558,0.0175],[0.255,0.0183],[0.2542,0.0183],[0.2533,0.0183],[0.2521,0.0179],[0.2517,0.0175],[0.2517,0.0167],[0.2517,0.0167],[0.2517,0.0167],[0.2525,0.0167],[0.2529,0.0171],[0.2537,0.0179],[0.2546,0.0179]],"c":[0.164,0.33]},{"x":0.43,"R":0.043,"t":[0.1317,0.13,0.43,0.0433],"m":[[0.4283,0.0467],[0.4275,0.0433],[0.4271,0.0437],[0.4267,0.0442],[0.4267,0.0442],[0.4275,0.0433],[0.4283,0.0425],[0.4292,0.0417],[0.43,0.0408],[0.4308,0.0408],[0.4321,0.0413],[0.4329,0.0421],[0.4333,0.0433],[0.4333,0.0442],[0.4333,0.045],[0.4333,0.045]],"c":[0.33,0.4975]},{"x":0.535,"R":0.013,"t":[0.185,0.0562,0.535,0.0142],"m":[[0.5342,0.0142],[0.535,0.0125],[0.5358,0.0125],[0.5367,0.0125],[0.5375,0.0125],[0.5379,0.0121],[0.5383,0.0117],[0.5383,0.0117],[0.5383,0.0117],[0.5379,0.0121],[0.5367,0.0125],[0.5362,0.0129],[0.5354,0.0129],[0.5342,0.0133],[0.5329,0.0129],[0.5325,0.0125]],"c":[0.4975,0.617]},{"x":0.71,"R":0.024,"t":[0.1558,0.0936,0.71,0.0258],"m":[[0.7125,0.0267],[0.7125,0.0242],[0.7125,0.0242],[0.7121,0.0238],[0.7112,0.0229],[0.71,0.0225],[0.7092,0.0225],[0.7083,0.0233],[0.7075,0.0242],[0.7071,0.0246],[0.7067,0.025],[0.7067,0.025],[0.7067,0.025],[0.7075,0.0242],[0.7079,0.0238],[0.7087,0.0229]],"c":[0.617,0.755]},{"x":0.79,"R":0.014,"t":[0.1817,0.0596,0.7892,0.0167],"m":[[0.7883,0.0158],[0.7879,0.0138],[0.7871,0.0138],[0.7862,0.0138],[0.7862,0.0129],[0.7867,0.0133],[0.7871,0.0138],[0.7879,0.0138],[0.7887,0.0146],[0.79,0.0142],[0.7908,0.0142],[0.7917,0.0142],[0.7925,0.0133],[0.7929,0.0129],[0.7933,0.0125],[0.7933,0.0125]],"c":[0.755,0.861]},{"x":0.955,"R":0.037,"t":[0.13,0.13,0.955,0.04],"m":[[0.9542,0.0408],[0.9542,0.0367],[0.955,0.0358],[0.9562,0.0362],[0.9567,0.0367],[0.9575,0.0375],[0.9583,0.0383],[0.9583,0.0383],[0.9583,0.0383],[0.9579,0.0379],[0.9575,0.0367],[0.9567,0.0358],[0.9558,0.035],[0.955,0.035],[0.9542,0.035],[0.9533,0.0358]],"c":[0.861,1.038]},{"x":1.1,"R":0.016,"t":[0.18,0.0664,1.1,0.0167],"m":[[1.1017,0.0183],[1.1021,0.0154],[1.1025,0.0158],[1.1025,0.0158],[1.1021,0.0163],[1.1012,0.0163],[1.1004,0.0163],[1.0992,0.0158],[1.0983,0.0158],[1.0975,0.015],[1.0967,0.015],[1.0967,0.015],[1.0962,0.0146],[1.0967,0.015],[1.0971,0.0154],[1.0975,0.0158]],"c":[1.038,1.1445]},{"x":1.2,"R":0.027,"t":[0.1475,0.1038,1.1996,0.0271],"m":[[1.1987,0.0304],[1.1987,0.0271],[1.1979,0.0271],[1.1967,0.0275],[1.1963,0.0279],[1.1967,0.0275],[1.1967,0.0267],[1.1971,0.0262],[1.1979,0.0254],[1.1987,0.0254],[1.1996,0.0254],[1.2008,0.0258],[1.2017,0.0267],[1.2025,0.0275],[1.2029,0.0279],[1.2033,0.0283]],"c":[1.1445,1.25]}]}/*END*/;
const FOOT=n=>n?.74:1;
const wax=(()=>{const cv=$('wax'),c=cv.getContext('2d'),im={},names=['wax-sheet','wax-tips','sheet-shadow','tips-shadow'];let left=4;
 names.forEach(n=>{const i=im[n]=new Image();i.onload=()=>left--;i.src=`img/${n}.webp`});
 const W=2.5,U=.15,TIP=.18,rnd=k=>{const v=Math.sin(k*127.1+3.7)*43758.5453;return v-Math.floor(v)};
 const at=(d,v)=>{const f=clamp((v-WAX.dv[0])/WAX.dv[1],0,14.999),i=f|0,k=f-i;return[d.m[i][0]*(1-k)+d.m[i+1][0]*k,d.m[i][1]*(1-k)+d.m[i+1][1]*k]};
 return{cv,ready:()=>left<=0,draw(vw,vh,s,T,lip,warmX,lit,flood,foot=1){
  const q=cv.width/vw,narrow=vw<760,z=vh*q*Math.max(narrow?.80:1,vw/vh/2.38),ox=cv.width/2,oy=lip*vh*q,X=x=>ox+x*z,day=Math.max(lit,ease(.25,.9,T));
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,cv.width,cv.height);
  const half=ox/z,ds=[];WAX.d.forEach((d,i)=>{if(d.c[1]<-half||d.c[0]>half)return;
   const e=rnd(i+1),f=rnd(i+40),mid=ease(.42,.72,Math.abs(d.x)/Math.min(half,1.2)),go=clamp(T-f*.35,0,1);
   const L=.118+.10*e*e+d.R*1.2+Math.pow(go,1.25)*(.20+.62*e)*(.32+.68*mid)+Math.max(T-.95,0)*(.35+.5*e)+.006*Math.sin(s*.5+i*2.1);
   ds.push([d,L])});
  for(const pass of[1,0]){const S=im[names[pass*2]],P=im[names[pass*2+1]],k=S.naturalWidth/W,k2=P.naturalWidth/W,dx=pass?.010*z:0,dy=pass?.020*z:0,cut=.082,lo=pass?.045:.012;
   c.drawImage(S,0,0,S.naturalWidth,(U+cut)*k,X(-1.25)+dx,oy-U*z+dy,W*z,Math.round(oy+cut*z+dy)-(oy-U*z+dy));
   for(const[d,L]of ds){const[a,b]=d.c,[ty,th,tx,tw]=d.t,j=Math.max(L-th,cut-.02),src=.455,len=Math.max(j+th*.42-cut,.004),st=Math.max(1,len/src),x0=X(a)+dx,w=(b-a)*z,y0=Math.round(oy+cut*z+dy);
    c.drawImage(S,(a+1.25)*k,(U+cut)*k,(b-a)*k,len/st*k,x0,y0-(pass?0:.5),w,len*z+(pass?0:.5));
    const[cx,hw]=at(d,cut+(j-cut)/st),g=Math.min(hw/tw,1.3),gx=X(cx)+(a-tx)*g*z+dx;
    c.drawImage(P,(a+1.25)*k2,ty*k2,(b-a)*k2,(th+lo)*k2,gx,oy+j*z+dy,w*g,(th+lo)*z)}}
  c.globalCompositeOperation='source-atop';
  if(T<1){const r=c.createRadialGradient(0,0,0,0,0,1);c.save();c.translate(warmX*cv.width+.012*z,oy-.043*z);c.scale(.150*z*FOOT(narrow)*foot,.050*z*FOOT(narrow)*(.5+.5*foot));r.addColorStop(0,'rgba(96,44,70,.62)');r.addColorStop(.62,'rgba(96,44,70,.42)');r.addColorStop(1,'rgba(96,44,70,0)');c.fillStyle=r;c.fillRect(-1,-1,2,2);c.restore()}
  if(lit>.01&&T<1){const x=warmX*cv.width,y=oy-.05*z,r=c.createRadialGradient(x,y,0,x,y,.62*z);r.addColorStop(0,`rgba(255,176,84,${.34*lit})`);r.addColorStop(.4,`rgba(255,176,84,${.12*lit})`);r.addColorStop(1,'rgba(255,176,84,0)');c.fillStyle=r;c.fillRect(0,0,cv.width,cv.height)}
  if(day<.995){c.fillStyle=`rgba(8,24,33,${.86*(1-day)})`;c.fillRect(0,0,cv.width,cv.height)}
  c.globalCompositeOperation='source-over';
  if(flood){const y=oy+.012*z,r=c.createLinearGradient(0,y-.07*z,0,y);r.addColorStop(0,'#fcfcfd');r.addColorStop(1,'rgba(252,252,253,0)');c.fillStyle=r;c.fillRect(0,y-.07*z,cv.width,.07*z);c.fillStyle='#fcfcfd';c.fillRect(0,0,cv.width,Math.max(0,y-.07*z+1))}
 }}})();

const setup=(cv,fs,names)=>{const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return null;
 const p=gl.createProgram();for(const[ty,src]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));return null}gl.attachShader(p,s)}
 gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const u={};names.forEach(n=>u[n]=gl.getUniformLocation(p,n));return{gl,u,cv}};
const F=setup($('flame'),FLAME,['r','t','g','lean','out_','S']);
const stage=$('stage'),hero=$('hero'),front=$('front'),candle=$('candle'),sw=$('sw'),pour=$('pour');
let vw=1,vh=1,ready=!F,g=0,LIP=.835,I=0,fx=0,fy=0,wy=0,on=true,lit=0,lean=0,aim=0,sc=-1,last=0,born=0,forced=null;
// Four candles share one flame. s: picture height, b: bottom edge, x/y: wick tip inside the picture, foot: width on the wax. All in heights of the candle frame.
const SET=[{y:.81,foot:1,h:105},{s:1.10,b:-.012,x:.51,h:62,y:.5622,foot:1.55},{s:.86,b:.004,h:100,x:.5096,y:.9489,foot:1.2},{s:.94,b:-.002,h:100,x:.5103,y:.7764,foot:1.5}];
SET.forEach((c,k)=>c.tip=k?c.b+c.s*(c.y-.012):.81);
const HOLD=6.5,box0=$('cans'),tabs=$('htabs'),copy=$('copy');let cur=0,to=0,next=0,u=1,held=0,paused=false,foot=1,lift=0,fh=1;
HEROES.forEach((h,k)=>{const c=SET[k];if(k){const d=document.createElement('div');d.className='hc';d.innerHTML=`<img class="cold" src="img/hero-${h.id}-cold.webp" alt="" width="960" height="960"><img class="warm" src="img/hero-${h.id}-lit.webp" alt="" width="960" height="960">`;d.querySelectorAll('img').forEach(i=>i.style.cssText=`height:calc(var(--fh)*${c.s});bottom:calc(var(--fh)*${c.b});left:calc(var(--fh)*${(.74-c.s*c.x).toFixed(4)})`);box0.append(d)}
 const b=document.createElement('button');b.type='button';b.innerHTML='<i></i><span></span>';b.lastChild.textContent=h.tab;b.addEventListener('click',()=>{next=k;held=0});tabs.append(b)});
const cans=[...box0.children],bars=[...tabs.children];
const words=k=>{const h=HEROES[k],t=copy.querySelectorAll('h1 span');t[0].textContent=h.title[0];t[1].textContent=h.title[1];$('heroline').textContent=h.text;$('herolink').textContent=h.cta;$('herolink').href=h.href};
const pose=()=>{const down=ease(0,.42,u),rise=ease(.34,.92,u);cans.forEach((d,k)=>{const a=k===cur&&k===to?0:k===cur?down:k===to?1-rise:1;d.style.visibility=a<1?'visible':'hidden';d.style.setProperty('--sink',(a*SET[k].h).toFixed(2)+'%')});
 const e=ease(.12,.94,u),A=SET[cur],B=SET[to];foot=A.foot+(B.foot-A.foot)*ease(.3,.7,u);lift=((A.tip+(B.tip-A.tip)*e)-SET[0].tip+(cur===to?0:Math.sin(Math.PI*Math.min(1,u/.96))*.10))*fh;
 stage.style.setProperty('--fy',(fy0-lift)+'px')};
const mark=()=>{bars.forEach((b,k)=>{b.setAttribute('aria-pressed',k===to);b.firstChild.style.setProperty('--p',k===to?1:0)});stage.dataset.hero=to};
const turn=(dt,rm)=>{if(u<1){u=rm?1:Math.min(1,u+dt/2.3);if(u>.36&&copy.classList.contains('sw')){words(to);copy.classList.remove('sw')}if(u>=1)cur=to;pose();return}
 if(next!==cur){to=next;u=0;held=0;copy.classList.add('sw');mark();return}
 const run=!paused&&!rm&&on&&I>5&&sc<.04&&!document.hidden;if(run){held+=dt;if(held>HOLD){next=(cur+1)%SET.length;held=0}}
 bars[cur].firstChild.style.setProperty('--p',rm||paused?1:Math.min(1,held/HOLD))};
let fy0=0;
const shown=()=>stage.clientWidth>0;
let was='';
const size=()=>{if(!shown())return;const now=[stage.clientWidth,stage.clientHeight,candle.offsetHeight,devicePixelRatio].join();if(now===was)return;was=now;vw=stage.clientWidth;vh=stage.clientHeight;const q=Math.min(devicePixelRatio||1,1.5);
 wax.cv.width=Math.round(vw*q);wax.cv.height=Math.round(vh*q);if(F){const z=Math.min((devicePixelRatio||1)*1.5,2.5);F.cv.width=Math.round(F.cv.offsetWidth*z);F.cv.height=Math.round(F.cv.offsetHeight*z)}
 const c=candle.getBoundingClientRect(),h=hero.getBoundingClientRect();fx=c.left-h.left+c.width*.516;fy=c.top-h.top+c.height*(1-.748-.29);fh=c.height;fy0=c.top-h.top+c.height*.02;box0.style.setProperty('--fh',fh+'px');stage.style.setProperty('--fx',(c.left-h.left+c.width*.516)+'px');pose()};
if(F){const im=new Image();im.onload=()=>{const{gl,u}=F;gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.uniform1i(u.S,0);ready=true};im.src='img/flame.png'}
const draw=(now,dt)=>{const s=now/1000,rm=still.matches;if(forced===null)turn(dt,rm);
 if(ready&&wax.ready()&&!born)born=s;
 // The opening, in seconds: dark, spark at 0.5, logo flame by 2.6, a swell at 3, then the light opens and the flame settles on the wick by 5.
 if(forced===null){if(rm)I=9;else if(ready&&born)I+=dt*(sc>.03?4:1)}
 if(ready&&born)g=on?(rm?1:I<5?(I<1.2?.17*ease(.5,1.2,I):.17+.83*ease(1.1,2.7,I)):Math.min(1,g+dt/2.1)):Math.max(0,g-dt/.45);
 const go=ease(3.1,4.9,I),open=ease(2.9,4.9,I);
 if(!rm){const k=(1.15+.30*ease(1.2,2.7,I)+.35*ease(2.6,3.3,I))*(1-go)+go,dx=(vw/2-fx)*(1-go),dy=(vh*.5-fy)*(1-go)-Math.sin(go*Math.PI)*vh*.11;
  if(F)F.cv.style.transform=`translate3d(calc(-50% + ${dx}px),${dy-lift*go}px,0) scale(${k})`;
  const x=fx+dx,y=fy+dy,r=Math.hypot(vw,vh)*(.02+1.9*open*open);
  $('veil').style.display=I>=4.9?'none':'';if(I<4.9)$('veil').style.background=`radial-gradient(circle at ${x}px ${y}px,rgba(6,16,22,${1-ease(2.9,3.7,I)}) 0,rgba(6,16,22,${1-ease(3.1,4.3,I)}) ${r*.35}px,rgba(6,16,22,${1-ease(4.1,4.9,I)}) ${r}px)`;
  $('glow').style.opacity=I>5?0:ease(.6,2.8,I)*(1-ease(3.6,4.9,I));$('glow').style.transform=`translate3d(${x}px,${y}px,0) scale(${.35+.45*ease(1.2,2.7,I)+.5*ease(2.6,3.6,I)})`}
 if(rm&&F)F.cv.style.transform=`translate3d(-50%,${-lift}px,0)`;
 const flick=rm?1:1-.045*(Math.sin(s*7.3)*.5+Math.sin(s*12.7+1)*.3+Math.sin(s*3.1)*.4);
 lit=ready?ease(.12,.9,g)*ease(2.9,4.6,I)*flick:1;stage.style.setProperty('--lit',lit.toFixed(3));stage.style.setProperty('--day',Math.max(lit,ease(.25,.9,sc)).toFixed(3));
 if(I>3.7)document.body.classList.add('go');
 const box=pour.getBoundingClientRect(),want=forced??(rm?0:clamp(-box.top/vh*1.64,0,2.3));sc=sc<0||forced!==null||rm?want:sc+(want-sc)*Math.min(1,dt*9);
 const up=clamp(sc,0,1.12);hero.style.transform=front.style.transform=`translate3d(0,${-up*100}%,0)`;$('line').style.transform=`translate3d(0,${(1-clamp(sc,0,1))*88}%,0)`;
 lean+=(aim-lean)*Math.min(1,dt*3);
 if(F&&ready&&sc<1){const{gl,u,cv}=F;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u.r,cv.width,cv.height);gl.uniform1f(u.t,rm?2:s);gl.uniform1f(u.g,g);gl.uniform1f(u.lean,lean);gl.uniform1f(u.out_,on?1:ease(0,.6,g));gl.drawArrays(gl.TRIANGLES,0,3)}
 // the section after the pour rises over the stage, showing only where the wax has already covered it
 const nx=$('after'),lipY=LIP-up+1.75*ease(1.12,2.15,sc);if(!rm&&box.bottom>0){const z=vh*Math.max(vw<760?.80:1,vw/vh/2.38),top=nx.getBoundingClientRect().top;if(sc>2.13){if(nx.style.clipPath)nx.style.clipPath=''}else nx.style.clipPath=`inset(0 0 calc(100% - ${Math.max(0,lipY*vh-.066*z-top).toFixed(1)}px) 0)`}else if(nx.style.clipPath)nx.style.clipPath='';
 if(wax.ready()&&box.bottom>0)wax.draw(vw,vh,rm?0:s,sc,lipY,vw<760?.5:.71,lit,sc>.98,foot)};
mark();
document.body.classList.add('intro');window.heroSize=()=>{was='';size();sc=-1};window.heroSkip=()=>{I=9;document.body.classList.add('go')};size();addEventListener('resize',size);
stage.addEventListener('pointermove',e=>{const c=candle.getBoundingClientRect(),d=(e.clientX-c.left-c.width/2)/vh;aim=-Math.sign(d)*clamp(.42-Math.abs(d),0,.42)*2.4});stage.addEventListener('pointerleave',()=>aim=0);
$('hpause').addEventListener('click',()=>{paused=!paused;$('hpause').textContent=paused?'Play':'Pause'});
{let x=null;hero.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>60&&u>=1){next=(cur+(d<0?1:SET.length-1))%SET.length;held=0}})}
sw.addEventListener('click',()=>{on=!on;sw.textContent=on?'Blow it out':'Light the candle'});
// phones: full speed while something moves, half speed while the candle only flickers, nothing once the hero is out of sight
let skip=false,seenY=-1;
const loop=n=>{requestAnimationFrame(loop);const gone=pour.getBoundingClientRect().bottom<-80;if(!shown()||gone&&born&&I>5){last=n;return}
 const idle=vw<900&&I>5&&u>=1&&scrollY===seenY&&Math.abs(sc-clamp(-pour.getBoundingClientRect().top/vh*1.64,0,2.3))<.002;seenY=scrollY;if(idle&&(skip=!skip))return;
 const dt=Math.min(.05,(n-last)/1000||.016);last=n;draw(n,dt)};
if(location.hash==='#still'){window.shot=(t,G,s,i=9,a=0,b=a,v=1)=>{was='';born=.0001;cur=a;to=b;u=v;words(v>.36?b:a);mark();I=i;g=G;forced=s;size();draw(t*1000,0);}}else requestAnimationFrame(loop);
}
