# Irregular progression-free appends beat the depth-118 short-window frontier

The [step-size frontier](https://github.com/eliottcassidy2000/math/blob/463c483aee9eda43a2d326a24d29ae4df96f4ee6/research/weil-gilbreath-depth118-append-density-span-frontier.md) constrains new marks to an arithmetic progression. Drop only that constraint, not the [exact missing-residue register](https://github.com/eliottcassidy2000/math/blob/a65db81606d27a7db93c9db559bc5d60587ef3bd/research/gilbreath-launch-minimal-missing-residue-register.md). In the first 144 positions to the right of the old tape:
- Four marks fit by **+26**, instead of +32 for progressions. The best placement anywhere in this window ends at **+116** and has translate density **1275750/50265787**.
- Six marks fit by **+32**, instead of +456 for progressions. The best placement in the window ends at **+132** and has density **1200/187891**.

A placement must be admissible at its listed offset from the old right edge. The density is over translations of that placement's *shape*, holding the old tape fixed. These are different objectives. Neither condition makes the marks primes or guarantees legal inverse launches.

## Exact finite frontier

Of 144 possible positions, 24 pass the singleton-prime tests. Every four- or six-subset of those 24 is admissible at the actual offset, including the multi-residue prime tests. This was tested exhaustively (10,626 four-subsets and 134,596 six-subsets). No position outside that 24 can occur in an admissible group. Listed densities are exact rather than statistical estimates.

### Four fixed marks
| End | Offsets | Translate density |
|---:|---|---:|
| 26 | 6, 14, 20, 26 | 874800/143064163 |
| 30 | 6, 20, 26, 30 | 36450/3866599 |
| 54 | 14, 26, 36, 54 | 291600/27066193 |
| 56 | 14, 20, 26, 56 | 48600/3866599 |
| 60 | 6, 30, 36, 60 | 54675/3866599 |
| 74 | 14, 26, 56, 74 | 72900/3866599 |
| 92 | 14, 32, 74, 92 | 81000/3866599 |
| 96 | 6, 30, 90, 96 | 20995200/1001449141 |
| 102 | 30, 60, 72, 102 | 91125/3866599 |
| 116 | 14, 56, 74, 116 | 1275750/50265787 |

### Six fixed marks
| End | Offsets | Translate density |
|---:|---|---:|
| 32 | 6, 14, 20, 26, 30, 32 | 2400/4423979 |
| 36 | 6, 14, 20, 26, 30, 36 | 720/631997 |
| 54 | 6, 14, 20, 26, 36, 54 | 12960/6951967 |
| 56 | 6, 14, 26, 36, 54, 56 | 64800/25911877 |
| 72 | 6, 20, 30, 32, 60, 72 | 12960/4423979 |
| 86 | 6, 20, 32, 60, 72, 86 | 7000/1895991 |
| 90 | 6, 20, 30, 56, 86, 90 | 207360/48663769 |
| 102 | 6, 30, 60, 72, 90, 102 | 2880/631997 |
| 110 | 6, 20, 30, 86, 96, 110 | 39200/8215961 |
| 116 | 14, 26, 56, 74, 104, 116 | 7200/1315237 |
| 132 | 30, 60, 72, 90, 102, 132 | 1200/187891 |

## Sharp unbounded density and its minimum span

If the missing set at p is M_p and a shape is B, its forbidden shifts mod p form the set of x for which M_p is contained in x+B. CRT multiplies the surviving fractions. At a singleton prime the number of forbidden translations is exactly |B mod p|. Thus density is at most the single-append density `30656102400/200560490130`. Equality forces all offsets to coincide mod every singleton prime, hence all differences divisible by `P=200560490130`. Shape width is then at least (h−1)P. For h=4 and h=6 the equally spaced shape of step P hits equality, because direct evaluation at each active multi-residue prime gives no forbidden shift. Offset +6 passes all singleton tests, so the least possible right endpoint among shapes attaining the density ceiling is exactly `6+(h−1)P`. This global width result and the short-window advantage of irregular shapes are not contradictory.

## Replay

```js
const R=664613997892457936451903530140172290n;
const bank=[[2,[1]],[3,[2]],[5,[3]],[7,[2]],[11,[4]],[13,[12]],[17,[4]],[19,[10]],[23,[10]],[29,[22]],[31,[22]],[37,[1,9]],[41,[5,6,38]],[43,[2,7,13,27,38]],[47,[14,30,40,41]]];
const singleton=bank.filter(([p,m])=>m.length===1);
const P=singleton.reduce((s,[p])=>s*BigInt(p),1n);
const sites=Array.from({length:144},(_,i)=>i+1).filter(j=>singleton.every(([p,[m]])=>(Number(R%BigInt(p))+j)%p!==m));
if(sites.length!==24 || sites[0]!==6)throw Error("singleton bank");
function forbidden(p,m,B){
 let f=0;
 for(let x=0;x<p;x++)if(m.every(r=>B.some(b=>(x+b)%p===r)))f++;
 return f;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(const h of [4,6]){
 const A=bank.filter(([p,m])=>m.length<=h);
 const d=A.reduce((b,[p])=>b*BigInt(p),1n);
 for(const [p,m] of A)if(m.length>1 && forbidden(p,m,Array.from({length:h},(_,i)=>Number(P*BigInt(i)%BigInt(p)))))throw Error("ceiling");
 let total=0,passed=0,best=0n,profile=[];
 for(let i=h-1;i<sites.length;i++){
   let local=0n,shape=null;
   function take(B,j){
     if(B.length<h-1){for(;j<=i-(h-1-B.length);j++)take([...B,sites[j]],j+1);return;}
     B=[...B,sites[i]];total++;
     if(A.some(([p,m])=>m.every(r=>B.some(b=>(Number(R%BigInt(p))+b)%p===r))))return;
     passed++;
     const n=A.reduce((n,[p,m])=>n*BigInt(p-forbidden(p,m,B)),1n);
     if(n>local){local=n;shape=B}
   }
   take([],0);
   if(local>best){best=local;const c=gcd(best,d);profile.push([sites[i],shape,`${best/c}/${d/c}`]);}
 }
 if(total!==(h===4?10626:134596)||passed!==total)throw Error("set count");
 console.log(h,profile);
}
```

## Three archive comparisons

- [June's Sidon additive-relation ladder](https://github.com/eliottcassidy2000/math/blob/f59a7549b08467551bab01b099de3c546d04d1f9/07-reflections/sidon-the-additive-relation-ladder-and-erdos-64-s710.md) sorts collisions by arity. Here single-prime collisions can *improve* translate density, but covering a whole missing set vetoes the phase; pair counts do not encode that higher-arity event.
- [September's fence density audit](https://github.com/eliottcassidy2000/math/blob/f59a7549b08467551bab01b099de3c546d04d1f9/05-knowledge/results/procgen_fencelim_20260926_fence_density.md) separates a restricted family’s bound from the global optimization. Restricting to equally spaced appends here misses demonstrably better short-window placements.
- [The singleton-cut matching budget](https://github.com/eliottcassidy2000/math/blob/f59a7549b08467551bab01b099de3c546d04d1f9/research/cubic-singleton-cut-one-lie-matching-deficiency.md) depends on the exact promise. The analogous exact promise here is the bound on the number of new marks: a larger missing set may be forgotten only while that bound applies.

Next test: apply the legal signed inverse-launch grammar to the 24-site bank before attempting any prime realization.
