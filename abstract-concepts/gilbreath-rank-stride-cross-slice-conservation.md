# Gilbreath parity conservation on a sparse rank clock

Extend the [partial dyadic bank](https://github.com/eliottcassidy2000/abstract-structures/blob/0f8fc2dbd4927f3b426bc83c9c771f6a5f0d9fe3/abstract-concepts/gilbreath-partial-bank-conservation-dimensions.md) and [raw penultimate balance](https://github.com/eliottcassidy2000/abstract-structures/blob/6ff5b7273cf8ca371b7c66641543e9cc620a8a31/abstract-concepts/gilbreath-opposite-endpoint-sliding-balance.md) from consecutive starts to starts in one rank class modulo m. Read k terminal signs, including the apex, and let B be the smallest power of two at least k. The dyadic number n of gaps is a multiple of B. Count dimensions over R of visible tests whose sums stay bounded on every tape and every interval of starts. For one apex slice, the test is zero on the other slice.

**Both slices combined:** the dimension is 2^max(0,k−m)−1 for every positive integer m.

**One slice at a time:** both dimensions vanish if m does not divide B. Otherwise set L=B/m, d=floor((k−1)/m), and g_j=gcd(L,j), with g_0=L. The opposite-slice dimension is the average over j of 2^min(g_j,d), minus 1. The agreeing-slice dimension is 2^d times the fraction of j with g_j>d, minus 1.

## Proof

Use the source's lane signs modulo a simultaneous sign change, with maps R (rotation) and S=R F_0 (rotation after flipping coordinate zero). Every sequence of edges is realizable; initial lane signs can be set independently, and the entering tape sign selects the wrapped sign. Adjoin time phase modulo m. The resulting graph is strongly connected: follow the same prescribed time length to the desired phase, and over at least B steps independent flips enable any final lane state. A uniformly bounded additive test is exactly a potential difference: repeat any directed cycle to force sum zero there, and then use return paths to show path-independence.

**Both slices.** Let h be the potential in phase zero. The plain rotations propagate h uniquely through the m−1 silent phases. A flip during a silent phase forces h invariant under flipping the corresponding final coordinate, a block of m−1 consecutive coordinates. For m>B this kills all nonconstant potentials. At marked phase the two edge differences are h(P)−h(R^m P) and h(P)−h(R^m F_0 P). The allowed Fourier supports form the rotation-invariant ideal (1+x)^(B−k+1) in the cyclic length-B ring. On any invisible orbit of R^m, the first difference being visible forces constant coefficients around the orbit. Subtracting the two differences then forces these coefficients zero if the orbit hits the marked flip coordinate. If it does not, the support must still avoid the other m−1 consecutive coordinates at every point of the orbit, by the silent phases. Together those m coordinates hit all residues modulo gcd(B,m), so no nonempty support survives. Therefore h itself has only visible supports. Rotate the surviving block of B−m+1 coordinates to positions 0 through B−m. Its polynomials of degree at most B−m divisible by (1+x)^(B−k+1) form a binary space of dimension max(0,k−m). Each support gives one real character; constants contribute nothing. Conversely each surviving visible character gives a valid bounded two-slice test by the two edge differences above.

**One slice.** Propagate using the always-silent step: R for the opposite slice, S for the agreeing slice. The marked-phase potential must additionally be invariant under R^m or S^m respectively. The silent phases forbid an orbit from meeting any of m−1 consecutive positions. If m does not divide B, these positions meet every residue modulo gcd(B,m), so the orbit supports are empty. Otherwise the only surviving supports lie in the one residue class not forbidden. Since m is dyadic, substituting y=x^m reduces the vanishing order from t=B−k+1 to ceil(t/m) at y=1. The shortened ideal has dimension d and length L. The m-step signed rotation reduces to an ordinary shift with exactly one coordinate flip on this class. The fixed supports for shift j repeat a length-g_j block, giving 2^min(g_j,d) supports. In the signed case the block weight gives the sign (for identity use the unsigned trace): when g_j>d every repeated block is itself even, so trace is 2^d; when g_j≤d the block is unrestricted and signs cancel in pairs. Averaging the traces and removing constants gives the formulas.

## Controls and prime data

A direct potential-incidence calculation modulo 1009 agreed in 240 controls over k=1 through 8 and m=1 through 10 (both separate slices and the joint test). For five reads, every third start keeps **three** joint laws but **zero** laws on either slice alone. Taking every second start retains two opposite-slice laws and no agreeing-slice law. This calculation checks the formulas but is not used as the proof.

For all odd primes below 30,000,000, at gap count 1,024 and opposite endpoints, the raw second-read sums on rank residues 0,1,2 modulo 3 are (1052,−901,−150) respectively, versus 1 when the three are pooled. There are (309720,309499,309622) windows in the three slices. Thus the full-start bound of one is already badly false after rank sampling on real primes. The joint theorem gives different tests that do survive. Every surviving test is a potential increment, so even with a decreasing weight its sum on a tail is bounded by the potential oscillation times the first weight, by summation by parts. This exact parity boundary information is not a Gaussian gain derivative or a proof of the integer prime-2 wall.

## Historical tests

- [Distinct-summand graph](https://github.com/eliottcassidy2000/math/blob/892678d380afefece009d99b39445e2add9cb201/07-reflections/summand-graph-fermat-zeckendorf.md): compare the legal predecessor pair at 4 with parity-pruned pairs; allowing a repeated summand silently adds a route.
- [Circle fibres and signed endpoints](https://github.com/eliottcassidy2000/math/blob/c78181ca490e259489abda4e90c042acb3029a99/01-canon/theorems/THM-2402-orbit-disintegration-equality-and-signed-endpoint-pairing.md): test equality by pushing forward signed edge masses, not by separately checking each sheet for zero.
- [Three-direction incidence repair](https://github.com/eliottcassidy2000/math/blob/88652c5f30f74019e82651ed928fe3d9b05ef4df/05-knowledge/results/continuing11_20260908_no3_three_directions.md): retain the original cell at a triple before charging a third constraint; compare against the unsupported extension of a two-direction flow dual.

## Independent modular replay

```js
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const calc=(B,k,m,sg)=>{
 const N=1<<(B-1), P=1009, ix=(j,x)=>j*N+x, R=x=>((x<<1)|(x>>(B-1)))&((1<<B)-1),norm=x=>(x&N)?x^((N<<1)-1):x;
 const H=N*m, uf=Array.from({length:H},(_,i)=>i), F=x=>uf[x]===x?x:uf[x]=F(uf[x]);
 const labelMasks=Array.from({length:k-1},(_,i)=>{let t=B-k+1+i,b=0;for(let j=0;j<B;j++)if((j&t)===j)b|=1<<j;return b});
 const eq=[];
 for(let j=0;j<m;j++)for(let x=0;x<N;x++)for(let e=0;e<2;e++){
  const a=ix(j,x),b=ix((j+1)%m,norm(R(x^e)));
  if(j===0&&e===sg)eq.push([a,b,labelMasks.reduce((v,b,i)=>v|((pc(x&b)&1)<<i),0)]);
  else uf[F(a)]=F(b);
 }
 const vars=new Map;for(let i=0;i<H;i++)if(!vars.has(F(i)))vars.set(F(i),vars.size);
 const I=vars.size, W=I+(1<<(k-1)), piv=new Map;
 for(const [a,b,l] of eq){
  const row=new Int32Array(W);row[vars.get(F(a))]++;row[vars.get(F(b))]--;row[I+l]--;
  for(let i=0;i<W;i++){
   const y=(row[i]+P)%P;
   if(!y)continue;
   if(!piv.has(i)){piv.set(i,row);break;}
   const other=piv.get(i), ov=(other[i]+P)%P;
   for(let j=i;j<W;j++)row[j]=((ov*row[j]-y*other[j])%P+P)%P;
  }
 }
 return W-piv.size-1;
};
const joint=(B,k,m,sg)=>{
 const N=1<<(B-1), P=1009, ix=(j,x)=>j*N+x, R=x=>((x<<1)|(x>>(B-1)))&((1<<B)-1),norm=x=>(x&N)?x^((N<<1)-1):x;
 const H=N*m, uf=Array.from({length:H},(_,i)=>i), F=x=>uf[x]===x?x:uf[x]=F(uf[x]);
 const labelMasks=Array.from({length:k-1},(_,i)=>{let t=B-k+1+i,b=0;for(let j=0;j<B;j++)if((j&t)===j)b|=1<<j;return b});
 const eq=[];
 for(let j=0;j<m;j++)for(let x=0;x<N;x++)for(let e=0;e<2;e++){
  const a=ix(j,x),b=ix((j+1)%m,norm(R(x^e)));
  if(j===0)eq.push([a,b,e*(1<<(k-1))+labelMasks.reduce((v,b,i)=>v|((pc(x&b)&1)<<i),0)]);
  else uf[F(a)]=F(b);
 }
 const vars=new Map;for(let i=0;i<H;i++)if(!vars.has(F(i)))vars.set(F(i),vars.size);
 const I=vars.size, W=I+(1<<k), piv=new Map;
 for(const [a,b,l] of eq){
  const row=new Int32Array(W);row[vars.get(F(a))]++;row[vars.get(F(b))]--;row[I+l]--;
  for(let i=0;i<W;i++){
   const y=(row[i]+P)%P;
   if(!y)continue;
   if(!piv.has(i)){piv.set(i,row);break;}
   const other=piv.get(i), ov=(other[i]+P)%P;
   for(let j=i;j<W;j++)row[j]=((ov*row[j]-y*other[j])%P+P)%P;
  }
 }
 return W-piv.size-1;
};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const expect=(B,k,m,sg)=>{if(B%m)return 0;const L=B/m,d=Math.floor((k-1)/m);let v=0;for(let j=0;j<L;j++){const g=gcd(L,j);v+=sg?2**Math.min(g,d):(g>d?2**d:0);}return v/L-1;};
for(let k=1;k<=8;k++){
  const B=2**Math.ceil(Math.log2(k));
  for(let m=1;m<=10;m++){
    for(let e=0;e<2;e++) if(calc(B,k,m,e)!==expect(B,k,m,e)) throw Error("slice");
    if(joint(B,k,m,0)!==2**Math.max(0,k-m)-1) throw Error("joint");
  }
}
```
