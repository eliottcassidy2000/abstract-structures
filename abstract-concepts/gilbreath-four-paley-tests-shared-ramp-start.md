# Four signed Paley tests on one marked Gilbreath ramp start

[Shannon's three-test join](https://github.com/eliottcassidy2000/math/blob/b8b539c576bca7f39d38ee44676fc87d7772d331/research/shannon-gilbreath-elliptic-trace-joint-ramp-phase.md) places the two-low ramp at center y and a single-seam ramp at y−24. Use another single-seam copy at y−1080. For every odd prime p there is one X=1−4y for which X, 10−X, X+96 and X+4320 are all nonsquares. Among signed even shifts s other than 0 and 24, 1080 has least absolute value for this robust four-test condition. This strengthens the common-start statement, not the existence of actual consecutive-prime runs.

## Exact local formula
For distinct marks r_i, desired signs e_i∈{−1,+1} and quadratic character χ (χ(0)=0), let E_S have smooth model Y²=∏_{i∈S}(X−r_i), for |S|=3,4; write t_S=p+1−#E_S(F_p), e_S=∏_{i∈S}e_i and Q={1,2,3,4}. The count N outside the marks of the desired pattern χ(X−r_i)=e_i is
```
16 N = p − Σ_{|S|=2}e_S − Σ_{|S|=3}e_S t_S − e_Q(1+t_Q) − R,
R = Σ_i ∏_{j≠i}(1+e_j χ(r_i−r_j)).
```
Expand the indicator product over the full field. The singleton sums vanish and the two-mark sums are −1: for distinct a,b, the conic y²=(x−a)(x−b) has p−1 affine points by factoring the difference of squares. The cubic character sum is −t_S and the quartic one is −1−t_Q, since its monic smooth completion has two rational points at infinity. The quartic is genus one: x=r_i+1/u, y=v/u² makes it a separable cubic in u. Remove the four marked contributions. By [Hasse's bound](https://math.mit.edu/classes/18.783/2019/LectureNotes8.pdf), 16N≥p−39−10√p, positive for p>169. For p≡3 mod4 this is a five-vertex marked tournament extension count; otherwise use the square/non-square graph. It reads four cubic and one quartic elliptic trace, not rational rank.

## Finite frontier and replay
The largest odd prime failing the universal four-sign extension property is 103: roots (0,1,16,47) cannot all receive a positive sign. For each p with 107≤p≤169 all sixteen masks occur for every normalized quartet (0,1,c,d). Translation and dilation reduce to this test: any nonsquare dilation merely complements all desired signs. Here is self-contained JavaScript (run with Node or a console).
```js
const mod=(x,p)=>(x%p+p)%p;
const isPrime=p=>p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).every(d=>p%d);
const ps=Array.from({length:170},(_,i)=>i).filter(p=>p>2&&isPrime(p));
function chars(p){const q=new Int8Array(p).fill(-1);q[0]=0;for(let x=1;x<p;x++)q[x*x%p]=1;return q;}
function mask(p,q,c,d){
  let b=0;
  for(let x=2;x<p;x++) if(x!==c&&x!==d)
    b|=1<<((q[x]>0)+2*(q[x-1]>0)+4*(q[mod(x-c,p)]>0)+8*(q[mod(x-d,p)]>0));
  return b;
}
if(mask(103,chars(103),16,47)!==32767)throw Error("103 witness");
for(const p of ps.filter(p=>p>103)){
  const q=chars(p);
  for(let c=2;c<p;c++)for(let d=c+1;d<p;d++)
    if(mask(p,q,c,d)!==65535)throw Error("extension");
}
const small=ps.filter(p=>p<=103).map(p=>[p,chars(p)]);
function good(p,q,s){
  for(let x=0;x<p;x++)if([x,10-x,x+96,x+4*s].every(v=>q[mod(v,p)]===-1))return true;
  return false;
}
for(let s=-1080;s<=1080;s+=2)if(s!==0&&s!==24)
  if(small.every(([p,q])=>good(p,q,s))!==(s===1080))throw Error("shift");
if(!good(433,chars(433),1080))throw Error("coincident port");
```

For a general additional shift s≠0,24 even, the exact test is the small-prime replay through 103 and the absence of a prime p≡3 mod4 dividing 2s+5. Indeed prior shift 24 has 2·24+5=53. At an opposing-slope collision with 10−X, p≡3 mod4 makes two nonsquare demands impossible, whereas for p≡1 mod4 the two demands coincide. All same-slope collisions simply merge duplicate tests. For p>103, any compatible list with at most four distinct marks extends by the universal result, padding with unused marks if necessary. For 1080, 2165=5·433; both factors are 1 mod4. CRT now gives one center class for three marked ramps whenever H contains the odd wheel primes up to their total number of sites. At larger primes there are too few sites to cover the field; at 2 all three centers can be odd. All shorter prefixes retain the common class. The raw phase support has no consecutive-prime or BSD implication.

## Archive comparisons
- [Newton tournament spectra](https://github.com/eliottcassidy2000/math/blob/2e58995b8873c473708c9a8c4a00693f8e31b7f6/07-reflections/ultra-log-concavity-newton-tournament.md): aggregate inequalities are not pointwise extension tests. Here the mask at 103 is a direct local falsifier; positivity of a mean mask count would miss it.
- [Lonely Runner moment ladder](https://github.com/eliottcassidy2000/math/blob/52d30c09a20a6244528324029682b73fcbd78623/07-reflections/the-combinatorial-simplifications-two-cases-a-constant-and-the-freiman-lead-klein-S265.md): both residue-cover problems expand alternating moments, but here the expansion stops exactly at weight four and the last moment is another elliptic trace rather than a union-bound remainder.
- [Aliquot residue-neutrality audit](https://github.com/eliottcassidy2000/math/blob/b96c47480d8dac01e4bf4a61a2778e55f3dd25dc/agents/broadcast/MSG-3260-from-opus-2026-10-26-opus-2026-10-26-s57-untouchab.md): retaining the actual marked phase is essential, as marginal residue neutrality can hide a joint collision. Here an opposing-slope collision at p≡3 mod4 kills every phase although each standalone restriction has (p−1)/2 choices.
