# Widening preserves the whole raw Collatz profile palette

**Result.** In the first rooted affine layout of the [30-wrap strip sieve](https://github.com/eliottcassidy2000/math/blob/a9ba8957ee08017ea4ec5b79aad9880b48dec6c1/research/collatz-petersen-third-strip-exclusion-through-32.md), widen every actual rival gap by D=4^k using the [extra first-hop halvings](https://github.com/eliottcassidy2000/math/blob/8a14374f9e22d87104e2c7bb9124d288d782ebd9/research/collatz-one-wrap-arbitrary-fault-order-recovery.md). On both signed rails this preserves **every normalized raw twenty-order reply**, not just the within-scale differences. At three wraps there are **43** profiles and **11** flip masks including zero; at 30 wraps there are **387** raw profiles, **374** modulo common reply complement, and **31** flip masks including zero. As usual the cap W is P<(W+1)M. This is the all-actual-progression first affine layout, not a claim about exceptional finitely small roots or other narrow literal witnesses.

More strongly, for either cap and any prescribed finite number of copies of each profile, sufficiently large **fixed** D admits infinitely many roots with all copies factored in one square of radius O(√M). The square constant depends on the cap and the layout; the wrap cap restricts **queried products**, not every product in the square. This strengthens the [widened first-strip construction](https://github.com/eliottcassidy2000/math/blob/efa22d19f93640bc6e9b4e6d467e492daaa4bfd7/research/collatz-widened-rooted-layout-shared-square-root-first-strips.md) in a different direction: it does not improve that construction's radius constant, but it preserves the full noisy-observation game. It changes the strip widths; it does not factor the unscaled 30-wrap bank.

## Why the palette is invariant

Let s be the sign, M the widened root, and write α_i=a_i/b_i. If the original offset in the chosen rail was d_i/b_i, the widened lower order is
```
m_i' = (a_i M + D d_i + (1-D)s(b_i-a_i)) / b_i,
upper order = m_i' + 12D.
```
This follows from m_i' = D(m_i−s)+s and the same formula for the root. At the j-th wrap of either order, with f=0 or 1 indicating the lower or upper order, the event has slope jα_i and offset
```
j{ D[d_i − s(b_i−a_i) + 12 b_i f] + s(b_i−a_i) } / b_i.
```
Sort by slope and then by offset. This is the physical order once M is sufficiently large at fixed D. Include the cap as a zero-offset event on slope W+1. At cap three, no two offset lines of equal slope cross at any positive D. At cap 30 the last positive crossing is 5/56, on each rail; in particular no crossing changes the order for D≥1. Incrementing a quotient toggles its port. The sweep groups exact ties and uses half-open intervals. As the ordered toggles are unchanged, the normalized raw words are unchanged, not merely their difference masks. Modding out by reply complement is optional since the known first normalization is removal of P mod 2.

## Factor a whole palette with one quadratic root

Each word occurs in a region that is either **wide in M** (different bounding slopes), or in one slope with positive width coefficient in D. The latter is a finite exact property checked below: no word is confined to intervals of constant width in D. A wide region gives any fixed number of different diagonal squares once M is large.

For a same-slope region write its allowed products as θ(M+C_h) for C_h in the corresponding normalized offset interval. All constants defining these intervals are affine in D. Let B=242, so Bθ is integral for all event slopes. Choose a common integer C above all such normalized intervals and of size O(D), satisfying M_0+C ≡ B mod (24B), where M_0 is the widened root residue. Use
```
M = B X² − C,    C_h = C − B h²,
P = θ(M+C_h) = (Bθ)(X−h)(X+h).
```
The widened root progression has period 371712D, and after division by B the square congruence is modulo 1536D. Its right side is 1 mod 24, hence has a square root at the 2-power and mod 3, and therefore globally by CRT. For each narrow word, the allowed range of h² has width proportional to D and lies between zero and O(D); therefore the number of possible h grows at least as a positive constant times √D. Select enough distinct h for each word before sending X to infinity in the common root progression. Different words use disjoint product regions. The coefficient Bθ is fixed; this makes the coordinates O(X)=O(√M). To see why a width *coefficient* rather than a width snapshot matters, a word confined to a constant-width interval would not have this guarantee.

Thus any finite bank, or a finite adaptive tree with enough fresh copies of each query, in the original raw-profile model has a corresponding physical realization after widening. This does not preserve exact product identities or any preassigned crop constant. The split between a raw order and a multi-site incidence superposition remains in force.

## Exact sweep and five-copy center examples

The following checks the crossing bound, profile identities, and existence of a widening interval for every word. It also certifies five centers per narrow-only word at specific D and C; the algebra above is the simultaneous factorization for those centers. Wide words use diagonal cells. Number arithmetic in this replay stays within exact integer range for all listed parameters.

```js
const T=[[1,1,0],[21,11,102],[26,11,153],[27,22,51],[126,121,51],[156,121,357],[216,121,969],[336,121,2193],[16,11,51],[36,11,255]];function census(W,s,D){
 const m=new Map(),den=242;
 const ev=[[0,0,0,0],[(W+1)*den,0,0,0]];
 for(let i=0;i<10;i++){const[a,b,d0]=T[i],d=s===1?d0:12*(a-b)-d0;
 for(let j=1;j<=W+1;j++)for(let f=0;f<2;f++){const t=j*a*den/b;if(t>(W+1)*den)continue;const B=j*s*(b-a)*den/b,A=j*(d-s*(b-a)+12*b*f)*den/b;ev.push([t,A,B,1<<(i+10*f)]);}}
 let max=0,peaks=[];
 for(const [t,a,b] of ev){if(!m.has(t))m.set(t,[]);for(const [c,d] of m.get(t)){if(a===c)continue;const R=(b-d)/(c-a);if(R>max){max=R;peaks=[t,[a,b],[c,d]];}}m.get(t).push([a,b]);}
 const q=new Map();for(const [t,a,b,bit] of ev){const Y=a*D+b;if(t===(W+1)*den&&Y>=0)continue;const k=t+","+Y;if(!q.has(k))q.set(k,[t,Y,0]);q.get(k)[2]^=bit;}
 const S=new Set(),raw=new Set(),span=new Map();let word=0; const eq=[...q.values()].sort((x,y)=>x[0]-y[0]||x[1]-y[1]);eq.push([(W+1)*den,0,0]);
 for(let i=0;i+1<eq.length;i++){const [t,o,mask]=eq[i],h=eq[i+1];word^=mask;raw.add(word);S.add((word^(word>>10))&1023);if(!span.has(word))span.set(word,[]);span.get(word).push([t,o,h[0],h[1]]);}
 return {S:[...S].sort((a,b)=>a-b),raw:[...raw].sort((a,b)=>a-b),max,peaks,span:[...span]};
}
const example={"3,1":{"D":16384,"C":197681,"min":11,"n":21},"3,-1":{"D":16384,"C":196883,"min":5,"n":21},"30,1":{"D":16777216,"C":201330833,"min":26,"n":221},"30,-1":{"D":16777216,"C":201330563,"min":5,"n":221}};
for(const W of [3,30]){
 const base=census(W,1,1);
 if(base.raw.length!==(W===3?43:387)||base.S.length!==(W===3?11:31))throw Error("profile census");
 if(W===30&&new Set(base.raw.map(w=>Math.min(w,1048575^w))).size!==374)throw Error("complement census");
 for(const s of [1,-1]){
  const {D,C}=example[[W,s]],a=census(W,s,D),b=census(W,s,D+1);
  const eq=(x,y)=>x.join()===y.join();
  if(!eq(a.raw,base.raw)||!eq(a.S,base.S))throw Error("palette changed");
  if(a.max!==(W===3?0:5/56))throw Error("offset crossing");
  const m0=D*(s===1?223017:148683)+(1-D)*s;
  if((m0+C-242)%5808)throw Error("square congruence");
  for(const [word,rr] of a.span){
   if(rr.some(([t,l,T,h])=>t!==T))continue;
   const bb=b.span.find(x=>x[0]===word)[1];
   if(!rr.some(([t,l,T,h],i)=>bb[i][3]-bb[i][1]>h-l))throw Error("permanently thin");
   let good=false;
   for(const [t,l,T,h] of rr){
    let i=Math.max(0,Math.floor(Math.sqrt(Math.max(0,(C-h/t)/242)))-2),n=0;
    while(t*(C-242*i*i)>=l){if(t*(C-242*i*i)<h)n++;i++;}
    if(n>=5)good=true;
   }
   if(!good)throw Error("too few distinct centers");
  }
 }
}
```
