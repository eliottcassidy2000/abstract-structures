/* Exact rank replay for size 11. The Fourier instance and rank search are adapted from Littlewood, math/cbb5be740a1aa7a81b14044d5c7277d7f4f5cccb. Run with Node.js. */
const text=console.log;const store=()=>{};

const instance = ()=>{
const v=i=>[1,3,9,27].map(j=>Math.floor(i/j)%3), V=Array.from({length:81},(_,i)=>v(i));
const G=V.map((x,i)=>V.map((y,j)=>{const [a,b,c,d]=x.map((t,k)=>t-y[k]);return i!==j && (a*b+c*c+d*d)%3===0;}));const enc=r=>r.reduce((x,b,i)=>x+((b+6)%3)*3**i,0),a=(x,y)=>enc(V[x].map((z,i)=>z+V[y][i])),neg=x=>enc(V[x].map(z=>-z)), dot=(x,y)=>V[x].reduce((s,z,i)=>s+z*V[y][i],0)%3, mark=s=>[1,2,3][s], mul=(a,b)=> (a&1?b:0)^ (a&2?[0,2,3,1][b]:0);
const U=G[0].flatMap((b,i)=>b?[i]:[]).filter(i=>i<neg(i)), W=V.flatMap((_,i)=>i&&i<neg(i)&&!G[0][i]?[i]:[]);
const pool=[];for(let b=1;b<81;b++){if(b>neg(b))continue;const inds=U.filter(u=>dot(u,b)).slice(1);
let rows=[]; for(const w of W){let row=0;function add(s,c){let idx=inds.indexOf(Math.min(s,neg(s)));if(idx<0)return;if(s>neg(s))c=mul(c,mark(dot(s,b)));row^=c<<(2*idx);}
for(const s of U.flatMap(u=>[u,neg(u)])){const t=a(w,neg(s));if(!G[0][t])continue;add(s,1);add(t,mark(dot(s,b)));}rows.push(row);}pool.push({b,d:inds.length,rows});}
function rank(rows,d,idx){const P=new Uint32Array(d);let r=0;for(const j of idx){let v=rows[j];while(v){const k=(31-Math.clz32(v))>>1,c=(v>>(2*k))&3,p=P[k];if(!p){P[k]=v;r++;break;}const c1=(p>>(2*k))&3;if(c===c1){v^=p;continue;}const z=mul(c,[0,1,3,2][c1]);let h=0;for(let i=0;i<=k;i++)h|=mul((p>>(2*i))&3,z)<<(2*i);v^=h;}}return r;}
const profile=idx=>pool.map(({d,b,rows})=>[b,d,rank(rows,d,idx)]);return {W,pool,profile,rank};
};
const search = (W,pool,K)=>{
const mul=(a,b)=>(a&1?b:0)^(a&2?[0,2,3,1][b]:0), inv=[0,1,3,2];
pool=pool.slice().sort((a,b)=>b.d-a.d);const p=pool.map(({d})=>new Uint32Array(d)), r=new Uint8Array(pool.length), mark=Array.from({length:K},()=>new Int8Array(pool.length)), chosen=[];
const sols=[];let nodes=0;function walk(start,level){nodes++;if(level===K){sols.push(chosen.slice());return null;}for(let j=start;j<=W.length-(K-level);j++){
let m=0,ok=true;for(;m<pool.length;m++){const {d,rows}=pool[m];const z=mark[level];z[m]=-1;if(r[m]>=d)continue;let v=rows[j];while(v){const k=(31-Math.clz32(v))>>1,c=(v>>(2*k))&3,a=p[m][k];if(!a){if(c!==1){let h=0;for(let i=0;i<=k;i++)h|=mul((v>>(2*i))&3,inv[c])<<(2*i);v=h;}p[m][k]=v;r[m]++;z[m]=k;break;}if(c===1){v^=a;continue;}let h=0;for(let i=0;i<=k;i++)h|=mul((a>>(2*i))&3,c)<<(2*i);v^=h;}if(r[m]+K-level-1<d){ok=false;m++;break;}}
if(ok){chosen.push(j);const out=walk(j+1,level+1);if(out)return out;chosen.pop();}
for(let i=0;i<m;i++){const k=mark[level][i];if(k>=0){p[i][k]=0;r[i]--;}}}return null;}
const sol=walk(0,0);return {K,sols,nodes};};

const {W,pool}=instance(),z=search(W,pool,10);
const bank=new Set(z.sols.map(s=>s.join(","))), candidates=new Set, good=[];
for(const s of z.sols)for(let i=0;i<W.length;i++)if(!s.includes(i)){const b=s.concat(i).sort((a,b)=>a-b),k=b.join(",");if(candidates.has(k))continue;candidates.add(k);
 if(b.every((_,j)=>bank.has(b.filter((_,k)=>k!==j).join(","))))good.push(b.map(i=>W[i]));}
text({banks:z.sols.length,nodes:z.nodes,extensions:candidates.size,robust:good.length,first:good.slice(0,3)});
store("binParity11Exact",{banks:z.sols.length,nodes:z.nodes,extensions:candidates.size,robust:good.length,first:good[0]??null});

if(z.sols.length!==10188||candidates.size!==179040||good.length)throw Error('census');
