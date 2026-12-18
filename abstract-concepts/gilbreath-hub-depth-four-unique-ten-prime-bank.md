# Four cap-291 hub returns need a unique ten-prime bank

Start with the [mandatory-offset clock](../concepts/fixed-fiber-ledger/gilbreath-hub-mandatory-offset-clock.md) and its [five-block word generator](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md). The [three-return unique bank](https://github.com/eliottcassidy2000/math/blob/827c587d5cfbb32fcce40c2c24ad8adea0583a95/research/gilbreath-hub-depth3-unique-minimal-seven-prime-bank.md) uses private rejecting witnesses. At four returns this also gives uniqueness, with a different bank:
```
151   0,12,24,49
157   0,0,24,39
167   0,6,0,49
137   0,0,24,13
173   0,0,24,85
149   0,0,24,48
179   0,0,26,50
191   39,0,29,84
223   3,0,24,55
229   9,0,24,49
```

The first column is the prime; the four ordered physical word indices in the second column pass every other individually permissive prime. There are **95** individually permissive primes between 17 and 721 inclusive. Every larger prime is automatic, since there are only 721 distinct endpoint positions. The base five primes are already imposed in the hub graph. The ten listed primes leave **83,506** ordered physical quadruples, exactly the same as the full bank. Each private rejection forces that prime into any sufficient bank, so the minimum bank is unique.

**Exact algorithm.** For a prime, each starting residue defines a product of four physical word lists at transported phases separated by 60060. Discard empty products and take their union, not the product of the four projected marginals. Prime 151 supplies a single product with 15,116,544 members, allowing the full search to start there. To test another prime, intersect the four phase bitsets of a candidate. When at least one start survives every prime, the combined starts exist by CRT for each finite bank; no actual consecutive-prime windows follow.

```js
function depthFour(O) {
 let ps=[];for(let p=2;p<=721;p++)if(!ps.some(q=>p%q===0))ps.push(p);
 const B=ps.filter(p=>p>=17).flatMap(p=>{
  const R=Array.from({length:p},()=>[]);
  for(const [i,w] of O.entries()){
   const b=new Uint8Array(p);for(const o of w)b[(p-o%p)%p]=1;for(let r=0;r<p;r++)if(!b[r])R[r].push(i);
  }
  const H=R.map((_,r)=>Array.from({length:4},(_,j)=>R[(r+60060*j)%p])).filter(a=>a.every(x=>x.length));
  if(!H.length)return [];
  return [{p,H,upper:H.reduce((s,a)=>s+a.reduce((u,v)=>u*v.length,1),0)}];
 }).sort((a,b)=>a.upper-b.upper||a.p-b.p);
 const seed=B[0],D=108,U=new Uint32Array(seed.upper);let n=0;
 if(seed.H.length!==1)throw Error("seed");
 for(const a of seed.H[0][0])for(const b of seed.H[0][1])for(const c of seed.H[0][2])for(const d of seed.H[0][3])U[n++]=((a*D+b)*D+c)*D+d;
 const ledger=[[seed.p,n]];
 const coords=i=>[Math.floor(i/D**3),Math.floor(i/D**2)%D,Math.floor(i/D)%D,i%D];
 for(const {p,H} of B.slice(1)){
  const b=Array.from({length:4},()=>Array(D).fill(0n));
  for(let i=0;i<H.length;i++)for(let k=0;k<4;k++)for(const j of H[i][k])b[k][j]|=1n<<BigInt(i);
  let t=0;
  if(H.length<=32){
   const [b0,b1,b2,b3]=b.map(x=>x.map(Number));
   for(let j=0;j<n;j++){const x=U[j];const v=x%D,y=(x/D)|0,c=y%D,q=(y/D)|0,a=(q/D)|0;if(b3[v]&b2[c]&b1[q%D]&b0[a])U[t++]=x;}
  }else{
   const [b0,b1,b2,b3]=b;
   for(let j=0;j<n;j++){const x=U[j];const v=x%D,y=(x/D)|0,c=y%D,q=(y/D)|0,a=(q/D)|0;if(b3[v]&b2[c]&b1[q%D]&b0[a])U[t++]=x;}
  }
  if(t!==n)ledger.push([p,t]);n=t;if(!n)break;
 }
 return {bank:B.map(({p})=>p),ledger,n,first:n?coords(U[0]):null,last:n?coords(U[n-1]):null};
}
let O=[[]];for(const B of blocks)O=O.flatMap(A=>B.map(Q=>[...A,...Q]));
O=O.map(w=>[...new Set(w)]);
const r=depthFour(O);
if(r.n!==83506||r.bank.length!==95||
 JSON.stringify(r.ledger)!=="[[151,15116544],[157,5101056],[167,746496],[137,479232],[173,354816],[149,127872],[179,108672],[191,106032],[223,85200],[229,83506]]")
 throw Error("four-return joint sieve");
const W=[[151,[0,12,24,49]],[157,[0,0,24,39]],[167,[0,6,0,49]],[137,[0,0,24,13]],[173,[0,0,24,85]],[149,[0,0,24,48]],[179,[0,0,26,50]],[191,[39,0,29,84]],[223,[3,0,24,55]],[229,[9,0,24,49]]];
for(const [prime,v] of W){
  const T=v.flatMap((i,j)=>O[i].map(x=>x+60060*j));
  const fail=r.bank.filter(p=>new Set(T.map(x=>x%p)).size===p);
  if(fail.length!==1||fail[0]!==prime)throw Error("private witness");
}
```

The adjacent [fixed-phase obstruction rank](./gilbreath-hub-marked-large-prime-obstruction-rank.md) is a different invariant: it fixes each start residue first, while this bank lets each prime choose a start after the physical word is selected. Neither model resolves Gilbreath's leading entry.
