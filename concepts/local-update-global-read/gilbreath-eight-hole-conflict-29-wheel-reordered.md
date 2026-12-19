# Reordering the fixed eight-hole wheel below (4.21\times10^{15})

An independent prefix-mask search reproduced [Nemenyi's fixed-order minimum](https://github.com/eliottcassidy2000/math/blob/b09b7f8d35fc2476aabbdb1d95a17c5cd3f17c86/research/nemenyi-gilbreath-eight-hole-conflict-compact-31-wheel.md). Now retain the same labeled low-prime classes through 29 and at 97 but let the noninitial blocks swap physical positions, as in [the earlier 41-wheel reordering](https://github.com/eliottcassidy2000/math/blob/c9fa6f3a293aa8b76ce1b0875913c5a5affb251e/research/gilbreath-eight-hole-conflict-least-reordered-lift-through-41.md). The new minimum in this specific model is **4,202,972,789,487,598**. The labeled starts in old indexing are `0, 1386595123851306, 3809627100939660, 4202972789487598, 1377368627587078`; physical order is 1,5,2,3,4 (A,C,c,A,C). The starts are separated by more than 300, and the eight holes keep their original tapes and offsets.

After adjoining the eight holes, all primes except 97 still miss at least one class. At 97 there are the same eight marked misses with one named hole per miss. Verification uses 235 distinct marks, eight distinct holes, and all primes through 243; further primes cannot fill a wheel. This is an admissibility result, not a prime occurrence or a global minimum.

For the prefix-mask state and three archive connections see [the fixed-order replay](https://github.com/eliottcassidy2000/abstract-structures/blob/fe2d64ad2a783e1c6b5ed20686340fcb4c549ea9/concepts/local-update-global-read/gilbreath-eight-hole-conflict-29-wheel-compact.md). In the reordered search, descending through a fixed *label* order is just enumeration. Track the maximum start separately from the last label. With (D=627560243310), any better solution has all lift indices at most 6697, since each representative is nonnegative. The replay exhausts that finite box, keeping the true maximum (including the remainder in a tie). For a fixed prefix, the first passing last lift minimizes that prefix's maximum.

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,214,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,210,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]];

const T=[0,5,0,2,2], base=[0,2346030053736,2626695451380,4018959046228,5793662827078], s=[0,56,22,8,64], J=[[4,12],[2,282],[2,94],[1,162],[5,200],[4,168],[2,126],[3,162]];
const P=Array.from({length:242},(_,i)=>i+2).filter(p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;});

const run=(cut,N)=>{
const qs=P.filter(p=>p<=cut),D0=qs.reduce((a,p)=>a*BigInt(p),1n),D=D0*97n;
const r=base.map((x,i)=>{let v=BigInt(x)%D0;while(Number(v%97n)!==s[i])v+=D0;return v;});
const test=P.filter(p=>p!==97&&!qs.includes(p)), S=T.map((t,i)=>[...X[t],...J.filter(([j])=>j===i+1).map(([,x])=>x)]);
const masks=test.map(p=>S.map(L=>Array.from({length:p},(_,j)=>L.reduce((a,x)=>a&~(1n<<BigInt((x+j)%p)),(1n<<BigInt(p))-1n))));
const ds=test.map(p=>Number(D%BigInt(p))),rs=r.map(x=>test.map(p=>Number(x%BigInt(p))));
const bins=Array.from({length:5},(_,i)=>Array.from({length:N},(_,k)=>masks.map((m,j)=>m[i][(rs[i][j]+k*ds[j])%test[j]])));
const both=(a,b)=>{const c=[];for(let j=0;j<test.length;j++){const q=a[j]&b[j];if(!q)return null;c.push(q);}return c;};
const init=bins[0][0],opts=bins.map((B,i)=>i===0?[]:B.flatMap((v,k)=>{const w=both(init,v);return w?[[k,w]]:[]}));
const a=[0];let b=N,best=null,nodes=[0,0,0,0,0];
 function dfs(i,miss){nodes[i]++;for(const [k,w] of opts[i]){
 if(k>b)break;if(a.some((h,j)=>k===h && r[i]-r[j]<300n && r[j]-r[i]<300n))continue;
 const c=both(miss,w);if(!c)continue;a.push(k);
 if(i===4){const cmax=Math.max(...a);const ix=a.reduce((t,h,j)=>h>a[t]||h===a[t]&&r[j]>r[t]?j:t,0);if(!best||cmax<b||cmax===b&&r[ix]<r[best.reduce((t,h,j)=>h>best[t]||h===best[t]&&r[j]>r[t]?j:t,0)]){b=cmax;best=a.slice();}a.pop();break;}dfs(i+1,c);a.pop();
 }}
 dfs(1,init);return {cut,N,D:String(D),r:r.map(String),opts:opts.map(x=>x.length),nodes,best,z:best?.map((k,i)=>String(r[i]+D*BigInt(k)))};
};
const result=run(29,6698);
if(String(result.z)!=="0,1386595123851306,3809627100939660,4202972789487598,1377368627587078") throw Error(JSON.stringify(result));
```
