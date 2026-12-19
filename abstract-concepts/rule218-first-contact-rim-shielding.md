# Rule 218: marked rim shielding at first contact with Rule 90

Rule 218 differs from Rule 90 only on the neighborhood 111. [Hadamard's opposite-parity contact proof](https://github.com/eliottcassidy2000/math/blob/0958ed43dcb8373b8a8347f6c8fe849f9be16b94/research/hadamard-rule90-210-first-parity-contact.md) identifies the first adjacency. [Euler's two-seed result](https://github.com/eliottcassidy2000/math/blob/e8b01350ad0cbb2967a9e8ba472d0d2b1d6f1e48/research/rule218-first-three-contact-two-seed-exact.md) gives the first triple time. For *arbitrary finite seeds* with minimum opposite-parity distance δ=2d+1≥3, the first possible separating output is row **d+2**. At that row the separation locations are determined exactly by just two additional site bits per closest pair. Those bits can shield both sites or expose a contact earlier than the two-seed clock.

For each closest pair a,b=a+δ, put t=d+1. The two candidate output sites and their difference bits at row t+1 are:

    site a+d:   (t mod 2) XOR x_(a−2)
    site a+d+1: (t mod 2) XOR x_(b+2).

Take their union over pairs, keeping only 1 labels. There are no other differences at that output row. A seed of one parity gives identical Rule 90 and Rule 218 at every step.

## Cone proof and edge coefficients

At a triple in a Rule 90 row at time t, choose one original source that contributes to each of its three bits. Sources for the flanks have parity opposite to the center source. If both flank sources are to the left of the center source, compare the right flank's interval to the center interval: their source distance is at most 2t−1. The mirror bound holds if both flank sources are to the right. If the flank sources straddle the center source, their distance is at least 2δ but at most 2t+2. Both arguments rule out triples when t≤d; the input row also has no triple since δ≥3.

At t=d+1 the straddling case remains impossible when δ≥5. When δ=3 and t=2, equality could force the flank sources at i−3 and i+3, with the center source at i. That center coefficient is zero at time two. The only other same-parity center sources in its cone, i±2, violate the minimum gap to a flank source. Hence this exceptional straddling geometry cannot give a triple either.

In the same-side case 2t−1=δ, so the compared source pair is a closest pair and must be at the two extreme ends of its cone intervals. If the two flank sources are to the left, the center site is a+t−1=a+d; if to the right it is a+d+1. At center i=a+d the right endpoint and left endpoint of the closest seed pair give the two forced ones at i and i+1. No other named bit can affect them: the interior between a and b has no occupied sites, and a−1 and b+1 would violate the minimum δ. The coefficient at i−1 from a is the first interior Pascal coefficient, binom(t,1) mod 2. Its only other possible source is a−2 at kernel weight one. This gives the first formula; reflection gives the other.

If d is even, a neighboring occupied site outside a closest pair **shields** its candidate triple. If d is odd it **opens** it. For example {−2,0,5,7} has no separation at the first possible row 4, and first separates at row 5. Conversely {−2,0,7} separates at 5, while {0,7} waits until 6. The gap itself cannot read the gate.

## Two-seed locations on the later tick

For two occupied sites 0,2d+1, even d gives first separating row d+2, at d,d+1. For odd d, the first row is d+3. Its locations are d,d+1, with the extra d−1,d+2 precisely when d≡1 mod4. At the preceding Rule 90 row t=d+2, a triple centered in the left seed's parity needs k,k+d,k+d+1 all to be submasks of t, with k in {0,1}. The k=1 case always holds; k=0 requires d≡1 mod4. Reflection gives the other centers. The d=0 adjacent-seed case also gives the stated two locations by one direct update.

An OR-based Rule 30 source has different gates. This is an exact comparison for the elementary-rule controls, not a claim about its single-impulse center or the integer Gilbreath wall.

## Replay

```js
function step(a,R){
 let b=new Uint8Array(a.length);
 for(let i=1;i<a.length-1;i++)b[i]=(R>>(4*a[i-1]+2*a[i]+a[i+1]))&1;
 return b;
}
function minOdd(a){
 let d=Infinity;for(const i of a)for(const j of a)if(((i-j)&1)&&Math.abs(i-j)<d)d=Math.abs(i-j);
 return d;
}
let tests=0,two=0;
for(let d=0;d<=45;d++){
 const a=new Uint8Array(250),C=50;a[C]=1;a[C+2*d+1]=1;
 let x=a,y=a,n=0,m;
 do{x=step(x,90);y=step(y,218);n++;m=[...x.keys()].filter(i=>x[i]!==y[i]).map(i=>i-C);}while(!m.length&&n<d+5);
 const exp=d%4===1?[d-1,d,d+1,d+2]:[d,d+1];
 if(n!==d+2+(d&1)||m.join()!==exp.join())throw Error([d,n,m,exp]);
 two++;
}
for(let z=1;z<1<<15;z++){
 const xs=[];for(let i=0;i<15;i++)if((z>>i)&1)xs.push(i);
 let dd=minOdd(xs);if(dd<3||!Number.isFinite(dd))continue;
 const d=(dd-1)>>1,t=d+1,C=20,seen=new Set(xs),expected=new Set();
 let x=new Uint8Array(60);for(const i of xs)x[C+i]=1;let y=x;
 for(let n=1;n<=t+1;n++){
  x=step(x,90);y=step(y,218);
  if(n<t+1&&!x.every((b,i)=>b===y[i]))throw Error(["early",xs,n]);
 }
 for(const a of xs)if(seen.has(a+dd)){
  if((t&1)^+seen.has(a-2))expected.add(a+d);
  if((t&1)^+seen.has(a+dd+2))expected.add(a+d+1);
 }
 const hits=[...x.keys()].filter(i=>x[i]!==y[i]).map(i=>i-C);
 if(hits.join()!==[...expected].sort((a,b)=>a-b).join())throw Error([xs,dd,hits,[...expected]]);
 tests++;
}
console.log({tests,two});
```
