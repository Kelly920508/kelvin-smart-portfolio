(()=>{

const c=document.getElementById('c'),gl=c.getContext('webgl',{antialias:true,preserveDrawingBuffer:true});
if(!gl)c.replaceWith(Object.assign(new Image(),{src:'./assets/carrot.png',alt:'Kelvin Smart carrot'}));
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();
gl.attachShader(pr,sh(35633,`attribute vec3 p,n,k;uniform mat3 R,L;uniform vec3 O;varying vec3 N,K;
void main(){vec3 w=R*(L*p+O);N=R*(L*n);K=k;float d=5.5-w.z;gl_Position=vec4(w.x*2.9,(w.y-.05)*2.9,(d-5.5)*d*.3,d);}`));
gl.attachShader(pr,sh(35632,`precision mediump float;varying vec3 N,K;
void main(){vec3 n=normalize(N),l=normalize(vec3(-.55,.6,.7));float d=dot(n,l);
float s=.62+.28*smoothstep(-.15,.25,d)+.14*smoothstep(.6,.95,d);
float g=pow(max(dot(n,normalize(l+vec3(0,0,1))),0.),45.);
float rim=pow(1.-abs(n.z),3.);
gl_FragColor=vec4(K*s+g*.55+rim*.18*vec3(1.,.75,.4),1.);}`));
gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
function mesh(U,V,f){const d=[],ix=[];for(let i=0;i<=U;i++)for(let j=0;j<=V;j++)d.push(...f(i/U,j/V));
for(let i=0;i<U;i++)for(let j=0;j<V;j++){const a=i*(V+1)+j,b=a+V+1;ix.push(a,b,a+1,b,b+1,a+1)}
const v=gl.createBuffer();gl.bindBuffer(34962,v);gl.bufferData(34962,new Float32Array(d),35044);
const e=gl.createBuffer();gl.bindBuffer(34963,e);gl.bufferData(34963,new Uint16Array(ix),35044);return{v,e,n:ix.length}}
// ridges: [height 0..1, angle, half width]
const G=[[.24,.3,.8],[.38,2.6,.9],[.50,4.6,.75],[.62,1.4,.7],[.73,3.6,.7],[.83,5.7,.6]];
function groove(t,a){let q=0;for(const[h,m,w]of G){let x=Math.atan2(Math.sin(a-m),Math.cos(a-m))/w;
if(Math.abs(x)<1){const y=(t-h-.012*x*x)/.016;q=Math.max(q,Math.exp(-y*y)*(1-x*x))}}return q}
function radius(t){return t<.24?.76*Math.sqrt(Math.max(0,1-((.24-t)/.24)**2)):.76*Math.max(0,Math.cos((t-.24)/.76*Math.PI/2))**.88+.05*Math.sin(Math.PI*(t-.24)/.76)*(t<1)}
function pos(t,a){const r=radius(t)*(1-.09*groove(t,a));return[r*Math.cos(a),.72-2*t,r*Math.sin(a)]}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const body=mesh(160,96,(u,v)=>{const a=v*2*Math.PI,t=u,p=pos(t,a),
 A=sub(pos(Math.min(1,t+.003),a),pos(Math.max(0,t-.003),a)),B=sub(pos(t,a+.02),pos(t,a-.02));
 let n=[B[1]*A[2]-B[2]*A[1],B[2]*A[0]-B[0]*A[2],B[0]*A[1]-B[1]*A[0]];
 if(t<.004)n=[0,1,0];if(t>.996)n=[0,-1,0];
 if(n[0]*Math.cos(a)+n[2]*Math.sin(a)<0&&t>.004&&t<.996)n=n.map(x=>-x);
 const q=groove(t,a);return[...p,...n,1-.2*q,.56-.25*q,.08-.04*q]});
// one thick leaf, growing upward from the origin
const leaf=mesh(30,24,(u,v)=>{const a=v*2*Math.PI,t=u*Math.PI,w=Math.sin(t),y=(1-Math.cos(t))/2;
 const rx=.17,ry=.34,rz=.08;return[rx*w*Math.cos(a),y*2*ry,rz*w*Math.sin(a),w*Math.cos(a)/rx,-Math.cos(t)/ry,w*Math.sin(a)/rz,.96,.97,.95]});
const loc=['p','n','k'].map(x=>gl.getAttribLocation(pr,x)),uR=gl.getUniformLocation(pr,'R'),uL=gl.getUniformLocation(pr,'L'),uO=gl.getUniformLocation(pr,'O');
const mul=(A,B)=>{const C=[];for(let c=0;c<3;c++)for(let r=0;r<3;r++)C[c*3+r]=A[r]*B[c*3]+A[3+r]*B[c*3+1]+A[6+r]*B[c*3+2];return C};
const ry=a=>[Math.cos(a),0,-Math.sin(a),0,1,0,Math.sin(a),0,Math.cos(a)],rx=a=>[1,0,0,0,Math.cos(a),Math.sin(a),0,-Math.sin(a),Math.cos(a)],rz=a=>[Math.cos(a),Math.sin(a),0,-Math.sin(a),Math.cos(a),0,0,0,1];
function draw(m,L,O){gl.bindBuffer(34962,m.v);loc.forEach((l,i)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,5126,false,36,i*12)});
gl.bindBuffer(34963,m.e);gl.uniformMatrix3fv(uL,false,L);gl.uniform3fv(uO,O);gl.drawElements(4,m.n,5123,0)}
const words=['Web','Ads','Content','Teaching','Writing'].map(w=>{const s=document.createElement('span');s.className='t';s.textContent=w;document.getElementById('stage').appendChild(s);return s});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let yaw=.5,speed=0,drag=null,moved=0,last=0;
c.onpointerdown=e=>{drag=e.clientX;moved=0;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(drag!==null){const d=e.clientX-drag;yaw+=d*.012;moved+=Math.abs(d);drag=e.clientX}};
c.onpointerup=()=>{if(moved<6)speed=12;drag=null};c.onpointercancel=()=>drag=null;
function frame(ms){if(!c.isConnected)return;const t=ms/1000,dt=Math.min(.05,t-last);last=t;
 if(drag===null)yaw+=dt*((still?0:0.75)+speed);speed*=Math.pow(.15,dt);if(!still&&t<1.2)yaw+=dt*6;
 const s=Math.round(c.clientWidth*Math.min(2,devicePixelRatio));if(c.width!==s||c.height!==s){c.width=c.height=s}
 gl.viewport(0,0,s,s);gl.clearColor(0,0,0,0);gl.clear(16640);
 const bob=still?0:Math.sin(t*2)*.05;
 gl.uniformMatrix3fv(uR,false,mul(rx(.2),mul(rz(-.14),ry(yaw))));
 draw(body,ry(0),[0,bob,0]);
 for(let i=0;i<5;i++){const tilt=(i?.62:0)+(still?0:Math.sin(t*2.6+i)*.07),dir=i*Math.PI/2;
  draw(leaf,mul(ry(dir),rz(tilt)),[0,.66+bob,0])}
 words.forEach((w,i)=>{const a=i*2*Math.PI/5-Math.PI/2+(still?0:t*.25);w.style.left=50+43*Math.cos(a)+'%';w.style.top=50+43*Math.sin(a)+'%'});
 requestAnimationFrame(frame)}
if(gl)requestAnimationFrame(frame);

})();
