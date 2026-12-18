# Exact crossings for arbitrary binary drives on a Gilbreath strip

Start with the [every-prefix Pascal minimizer for a constant drive](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/05-knowledge/results/nemenyi_gilbreath_pascal_prefix_minimum_constant_drive_exact_20261212.md). The new step is that at stride a power of two the entire drive can be arbitrary, and at all other widths one can price exactly what the padding by that stride forgets. The same affine phase logic appears in [the doubled cube contact routing decoder](./split-witt-doubling-named-contact-routing-cycle-space.md).

Take a one-sided strip of width F=m+1, with leftmost M≥2, all other initial sites binary, and external binary boundary w(t) on the right. As in the cited source, let r(t) be the immediate right neighbor before update t, and D=I+forward shift. The other sites stay binary, so the adjacent-absolute-difference update there is XOR. Consequently D^m r=w, and the first m readings of r can be chosen arbitrarily by choosing the initial m binary sites: the change of coordinates is triangular with diagonal 1, because reading t<m uses the initial site at offset t exactly once and no site farther right. This includes m=0 as a direct read of w. The leftmost first becomes binary in the update containing the (M−1)th one of r.

## The independent-stride exact law

If m is a positive power of two, D^m=I+shift^m. For each residue j=0,…,m−1 define c_j(0)=0 and c_j(k+1)=c_j(k) XOR w(j+km). Every trace on that residue is c_j or its complement, chosen independently by the initial bits. For a finite horizon H write A_j for the number of ones of that cumulative word at those read times t<H, and L_j for the number of its slots. Then
```
minimum number of pulses in the first H reads
    = sum_j min(A_j, L_j−A_j).
```
The exact worst first-entry time is the first H at which this minimum reaches M−1 (infinite if it never does). The minimizing initial bits are obtained by choosing the minority after observing the prefix on each residue. They need not be the same for every horizon. The proof works for arbitrary finite or infinite boundary words; only the first H updates are at issue. At width 5 and M=17 the worst times are 32 for the constant-one drive and 47 for repeating 110. At M=6 two rotations of the same period, 001 and 100, give 16 and 15 respectively. Thus one cannot infer the crossing from the density, unordered residues, or even the period up to phase alone.

If w is P-periodic, let g=gcd(P,m), L=P/g. In a residue stream the drive repeats after L steps. If those L entries of w XOR to 1, its cumulative word is complemented after L steps and contributes asymptotic pulse density 1/2. Otherwise it repeats after L and contributes its minority fraction. Averaging over the m residues gives the worst long-run density. Over nonzero P-periodic drives its sharp minimum is 1/P for L≥2: a nonzero active coset of residues mod g contributes at least (1/g)(1/L), and use w(t)=a(t) XOR a(t+m) with a the indicator of one residue mod P to attain this. For L=1 the sharp minimum is 1/(2P), attained by putting a drive one on just one residue mod P. This is over P-periodic drives, not drives whose least period must equal P.

## All widths: the exact cost of the lost phase constraints

For general m≥1 let q be the least power of two at least m and set w*=D^(q−m)w. The q-residue rule now applies to D^q r=w*, with putative starting bits x_j=r(j), 0≤j<q. Not every phase vector is legal. Require exactly the following q−m affine constraints:
```
(D^m r)(t)=w(t) for 0≤t<q−m.
```
Each side requires only the first q phase bits and the boundary. These constraints are independent (after the first m bits they solve sequentially for a new highest bit). The residual e=D^m r+w has D^(q−m)e=0, and the displayed constraints put its first q−m terms at zero. Its monic forward recurrence therefore makes it identically zero. Thus there are no further constraints.

Let x* pick the independently cheaper phase in each q-residue stream (either in a tie). The exact minimum is the unconstrained minority sum plus
```
min over legal x of sum over j with x_j != x*_j of |L_j−2A_j|.
```
This is a weighted syndrome correction, not an extra approximation. It is zero exactly when the cheapest phase constraints can be satisfied using the tied coordinates alone. The replay checks the dyadic formula against 38,608 literal strip-prefix minima and the general formula against 7,936 more; dropping the phase constraints gives a strictly wrong pulse minimum on 2,134 of the latter. This calculation does not derive a usable drive or boundary from actual consecutive primes and does not prove the prime-wall conjecture.

## Replay

```js
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
function g(m,W,N){
 const carry=new Uint8Array(m),a=new Uint16Array(m),b=new Uint16Array(m);
 for(let t=0;t<N;t++){
  const j=t%m;
  a[j]+=carry[j];b[j]+=1;
  carry[j]^=W[t%W.length];
 }
 return [...a].reduce((s,l,j)=>s+Math.min(l,b[j]-l),0);
}
function direct(m,W,N){
 let a=Array(N+1).fill(Infinity);
 for(let z=0;z<2**m;z++){
  const I=Array.from({length:m},(_,j)=>z>>j&1);let w=0;a[0]=0;
  for(let t=0;t<N;t++){
   w+=I[0];for(let k=0;k+1<m;k++)I[k]^=I[k+1];I[m-1]^=W[t%W.length];
   a[t+1]=Math.min(a[t+1],w);
  }
 }
 return a;
}
let checks=0;
for(const m of [1,2,4,8])for(let s=1;s<=7;s++)for(let n=0;n<2**s;n++){
 const W=Array.from({length:s},(_,j)=>n>>j&1), N=37;
 for(const [q,x] of direct(m,W,N).entries()){if(g(m,W,q)!==x)throw Error('prefix');checks++;}
}
function D(W,k){for(let i=0;i<k;i++)W=W.map((v,j)=>v^W[(j+1)%W.length]);return W}
function weighted(m,W,N){
 const q=2**Math.ceil(Math.log2(m)), w=D(W,q-m);
 const offsets=new Uint8Array(q), a=new Uint16Array(q), b=new Uint16Array(q);
 for(let t=0;t<N;t++){const j=t%q;a[j]+=offsets[j];b[j]++;offsets[j]^=w[t%w.length]}
 let best=Infinity;
 for(let x=0;x<1<<q;x++){
  let ok=true;
  for(let t=0;t<q-m;t++){
   let y=0;for(let j=0;j<=m;j++)if((j&m)===j)y^=(x>>(j+t)&1);
   if(y!==W[t%W.length]){ok=false;break}
  }
  if(ok)best=Math.min(best,[...a].reduce((s,l,j)=>s+((x>>j&1)?b[j]-l:l),0));
 }
 return best;
}
let weightedChecks=0,strict=0;
for(const m of [3,5,6,7])for(let s=1;s<=5;s++)for(let n=0;n<2**s;n++){
 const W=Array.from({length:s},(_,j)=>n>>j&1),N=31,q=2**Math.ceil(Math.log2(m));
 for(const [t,x] of direct(m,W,N).entries()){
  if(weighted(m,W,t)!==x)throw Error('weighted');
  strict+=Number(g(q,D(W,q-m),t)<x);weightedChecks++;
 }
}
const worst=(W,p)=>Array.from({length:200},(_,i)=>i).find(i=>g(4,W,i)>=p);
if(worst([1],16)!==32||worst([1,1,0],16)!==47||worst([0,0,1],5)!==16||
   worst([1,0,0],5)!==15||checks!==38608||weightedChecks!==7936)throw Error('census');
console.log({checks,weightedChecks,strict});
```
