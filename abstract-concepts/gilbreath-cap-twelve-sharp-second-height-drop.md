# Raw gap cap 12: exact depth 28 for the second height drop

Use [Gauss's cap-10 marked wheel](https://github.com/eliottcassidy2000/math/commit/88af63f82aac375fdd4a22432fac36a68c92f2b8), [the exact cap-10 binary threshold](https://github.com/eliottcassidy2000/math/commit/e0040eb529a85e426af519ca8388a5c07355db0b) and the [maximum-height predicate](https://github.com/eliottcassidy2000/math/commit/0c970d77f5d4afa5a2bda0e004c170a2c0baeaa3). The next even cap has a new exact intermediate theorem.

**Result.** Any block of consecutive primes above 17 with raw gaps at most 12 has normalized heights at most 4 after three differences and at most 3 after 28 differences, wherever those rows are defined, under normalization $g=(p_{i+1}-p_i)/2-1$. The second drop cannot be moved before cut 28 by *any* admissibility sieve: a 29-label pattern has apex 4 at cut 27, misses a residue class at every prime, and would be realized by consecutive primes under Dickson plus the usual CRT forcing of skipped offsets. This is not an unconditional lower bound with actual consecutive primes, nor a binary-collapse theorem at cap 12.

**First drop.** The input is capped at 5. A depth-three apex of 5 needs four top gaps from $\{0,5\}$ by extreme-ancestor rigidity. Their raw sizes 2 and 12 both advance by 2 modulo 5, so the five prime labels would visit every class modulo 5. This is impossible above 5. Consequently all depth-three values are at most 4.

**Second drop.** Keep the current wheel residue plus the last three normalized raw gaps. Starting from each valid such state, append a gap in $\{0,1,\dots,5\}$ and require that the new residue is a unit. This supplies the next depth-three letter, calculated by taking three ordinary differences on the four remembered gaps. Retain just the arrows that emit 0 or 4, with 4 marked as bit 1. A path with $L$ arrows gives $L$ depth-three sites, supported by $L+3$ original gaps; its tip is at depth $L+2$. If a depth-$d$ apex is 4, its depth-three ancestor strip must follow one of these paths and have odd XOR on the position submasks of $L-1$. Thus an exact cap-drop time is one more than the largest depth with a surviving 4.

| Wheel | States | retained arrows | longest strip | longest Lucas-hot strip | first cut ≤3 |
|---:|---:|---:|---:|---:|---:|
| 210 | 764 | 554 | cyclic | not used | not used |
| 2310 | 5,537 | 3,552 | 32 | 30 | 33 |
| 30030 | 50,218 | 29,134 | 26 | 26 | 29 |
| 510510 | 654,184 | 351,042 | 25 | 25 | 28 |

One sharp set of offsets is
```
0,2,14,24,32,42,50,56,60,62,66,72,80,86,90,92,104,114,
122,132,144,146,150,156,164,174,182,192,200
```
Add 75287 to see valid labels on the 17-wheel. Separately count residue images through prime 29; for larger primes the 29 labels cannot fill the modulus. The integer apex at depth 27 is 4. There are 12 named longest 17-wheel paths; all are Lucas-hot and all 12 offset patterns pass every prime. Reversals and different starting classes are not quotient-identified in this count.

## Replay

```js
function ceiling(W,R,t,H){
const gcd=(a,b)=>b?gcd(b,a%b):a, unit=new Uint8Array(W);for(let r=1;r<W;r+=2)if(gcd(r,W)===1)unit[r]=1;
const B=R/2,N=B**t,b1=B**(t-1), A=[],U=new Map();const hvals=new Int8Array(N*B);
for(let i=0;i<hvals.length;i++){let z=i,a=[];for(let j=0;j<=t;j++,z=Math.floor(z/B))a.unshift(z%B);for(let j=t;j>0;j--)for(let k=0;k<j;k++)a[k]=Math.abs(a[k+1]-a[k]);hvals[i]=a[0];}
function prev(r,d,k){if(!k){U.set(r*N+d,A.length); A.push([r,d]);return;}let e=d;for(let a=0;a<B;a++){let p=(r-2*a-2+W)%W;if(!unit[p])continue;let step=B**(t-k);(function walk(p,j,c){if(!j){U.set(r*N+c,A.length);A.push([r,c]);return;}for(let a=0;a<B;a++){let u=(p-2*a-2+W)%W;if(unit[u])walk(u,j-1,c+a*B**(t-j));}})(p,k-1,e+a*step);}}
for(let r=1;r<W;r+=2)if(unit[r])prev(r,0,t);const E=A.map(()=>[]), ind=new Uint16Array(A.length);let ec=0;
A.forEach(([r,c],i)=>{for(let a=0;a<B;a++){const h=hvals[c*B+a];if(h!==0&&h!==H)continue;let q=(r+2*a+2)%W,j=U.get(q*N+(c%b1)*B+a);if(j!==undefined){E[i].push([j,h?1:0]);ind[j]++;ec++;}}});
const que=[];for(let i=0;i<A.length;i++)if(!ind[i])que.push(i);let L=0,F=new Uint16Array(A.length);for(let k=0;k<que.length;k++){let i=que[k];for(let [j,h] of E[i]){F[j]=Math.max(F[j],F[i]+1);L=Math.max(L,F[j]);if(!--ind[j])que.push(j);}}
if(que.length!==A.length)return {W,R,t,H,states:A.length,arrows:ec,cycle:true};let best=0;
for(let n=L;n>=1;n--){let f=new Uint8Array(A.length).fill(1);for(let s=0;s<n;s++){let g=new Uint8Array(A.length),z=(s&(n-1))===s;for(let i=0;i<A.length;i++)if(f[i])for(let [j,h] of E[i]){let p=f[i];if(z&&h)p=((p&1)<<1)|(p>>1);g[j]|=p;}f=g;}if(f.some(x=>x&2)){best=n;break;}}
return {W,R,t,H,states:A.length,arrows:ec,L,best,depth:t+best};}
for (const w of [210,2310,30030,510510]) console.log(ceiling(w,12,3,4));
const P=[0,2,14,24,32,42,50,56,60,62,66,72,80,86,90,92,104,114,
  122,132,144,146,150,156,164,174,182,192,200];
for (const p of [2,3,5,7,11,13,17,19,23,29])
  if (new Set(P.map(x=>x%p)).size===p) throw Error("admissibility");
let w=P.slice(1).map((x,i)=>(x-P[i])/2-1);
if(w.length!==28||Math.max(...w)!==5)throw Error("gap cap");
while(w.length>1) w=w.slice(1).map((v,i)=>Math.abs(v-w[i]));
if(w[0]!==4)throw Error("apex");
```

**Independent cap-10 check.** A synchronized pair scan, with the middle prime residue fixed, independently matches the published through-19 counts: 182,812 parity-qualified depth-46 tapes, none with apex 2; 323,812 at depth 45, 40 with apex 2, four named survivors after testing admissibility at all primes (two offsets plus reversals, as in the separate subsequent census). For cap 12 the unresolved next step is height 3 after the certified cut 28; the time-3 four-height machine cannot be used for that later frontier without carrying additional integer state.
