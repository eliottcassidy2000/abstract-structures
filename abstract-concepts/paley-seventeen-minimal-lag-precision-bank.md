# Order-17 Paley second moments: minimum named lag budgets

[Cauchy's sharp modulus and replay](https://github.com/eliottcassidy2000/math/blob/c240d4142e59af018d0106a2e6da8791c8f36346/research/cauchy-gilbreath-paley-second-moment-exact-precision-17-41.md) and [Shannon's corrected note](https://github.com/eliottcassidy2000/math/blob/c901feac744f3d6250a45f10cc93d5147842f7b6/research/shannon-paley-second-moment-first-extra-bit-and-17-sharp.md) agree that mod 8 fails for the full bank at p=17, while mod 16 works. In the same centered support model with exact size given free:

- **Four lags** at modulus 16 suffice and are necessary among fixed banks at that modulus. For instance 0,1,2,3. There are 93 optimal banks in the nonsquare convention.
- If each selected lag can report a full residue at its own modulus from 2,4,8,16, the exact optimal fixed bank costs **15 literal bits**. Read lag 5 modulo 8 and 6,7,8 modulo 16. There are 116 optimal banks when repeated lags are identified and options scored by log₂ modulus. This is not an unrestricted coding or adaptive lower bound.
- Given the full mod-8 bank already, **three** fixed extra high bits are necessary and sufficient (for instance lags 1,2,3). But **one adaptive extra bit** suffices in the worst case. The 466 size-and-row keys have 420 singleton and 46 doubleton fibers. On a doubleton choose a lag where the two lifts differ modulo 16. No extra bit is used on the singleton fibers.

## Exact replay
Symmetric supports are enumerated by the bit at zero and eight independent paired bits. A pair with the same known size contributes masks of lags separating it modulo 2, 8, and 16. A bank determines the support iff it hits every pair in an allowed precision. Mod 4 can be omitted because once mod-2 values agree, all corresponding squared symmetric count rows agree mod 4, as proved in the corrected note. The following enumerator checks the claimed bounds and sizes without external dependencies.

```js
const p=17, I=[...Array(p).keys()], Q=new Set(I.map(x=>x*x%p));
const R=Array.from({length:512},(_,m)=>{
  const a=I.filter(i=>m>>Math.min(i,p-i)&1);
  const f=I.map(t=>a.filter(x=>!Q.has((x+t)%p)).length);
  return [a.length,...I.slice(0,9).map(t=>I.reduce((s,x)=>s+f[x]*f[(x+t)%p],0))];
});
const groups=new Map(), pairs=new Map();
for(const r of R){
  const k=[r[0],...r.slice(1).map(x=>x%8)].join();
  groups.set(k,(groups.get(k)||0)+1);
}
for(let i=0;i<R.length;i++)for(let j=0;j<i;j++)if(R[i][0]===R[j][0]){
  let x=0,y=0,z=0;
  for(let k=0;k<9;k++){
    const d=R[i][1+k]-R[j][1+k], b=1<<k;
    if(d%2)x|=b;if(d%8)y|=b;if(d%16)z|=b;
  }
  pairs.set(x+512*y+512*512*z,[x,y,z]);
}
const P=[...pairs.values()], wt=x=>x.toString(2).replaceAll("0","").length;
function minima(valid){
  let best=10,list=[];
  for(let b=0;b<512;b++)if(valid(b)){
    const k=wt(b);
    if(k<best){best=k;list=[];}if(k===best)list.push(b);
  }
  return [best,list.length];
}
const full=minima(b=>P.every(([,,z])=>b&z));
const repair=minima(b=>P.every(([,y,z])=>y||(b&z)));
let best=16,n=0;
function walk(k,c,a,b,d){
  if(c>best)return;
  if(k===9){
    if(!P.every(([x,y,z])=>(a&x)|(b&y)|(d&z)))return;
    if(c<best){best=c;n=0;}n++;return;
  }
  const u=1<<k;
  walk(k+1,c,a,b,d);walk(k+1,c+1,a|u,b,d);
  walk(k+1,c+3,a,b|u,d);walk(k+1,c+4,a,b,d|u);
}
walk(0,0,0,0,0);
const f=[...groups.values()];
if(full.join()!=="4,93"||repair.join()!=="3,36"||best!==15||n!==116||
   f.filter(x=>x===1).length!==420||f.filter(x=>x===2).length!==46||f.length!==466)
   throw Error("replay");
if(!P.every(([,y,z])=>(y&(1<<5))||(z&(7<<6))))throw Error("mixed witness");
```

Archive lenses: [deep modular tournament census](https://github.com/eliottcassidy2000/math/blob/0f0d856e1272960fe83eb1fdc6cb478d060806e5/05-knowledge/results/deep_modular_s153.out) treats the residue register as an observer; here the registers are nested powers and aren't independent CRT channels. The [Hermite involution average](https://github.com/eliottcassidy2000/math/blob/c21c071839cef3e35f30e3465d50ece54f3fa691/01-canon/theorems/THM-468-involution-average-hermite.md) shows why squaring can retain pairing information but discard marks; this replay keeps the exact separation masks. The [Chan–Pak star inverse bank](https://github.com/eliottcassidy2000/math/blob/d4ed3e31d9bb3bbc420c7e0b50213cc65dcaf5c1/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/STAR_INVERSE_4096.md) audits complete coverage with finite witnesses; here the finite universe is the pair-difference masks, not odd counts. No inference about prime starts, rank, or uniform precision at other primes.
