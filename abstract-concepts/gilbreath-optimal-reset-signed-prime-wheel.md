# Optimal even-phase reset packets and a five-prime clock

Start with [Fermat's realizable midpoint reset](https://github.com/eliottcassidy2000/math/blob/783d3bf55d4f2e32a23e9fee1967b82b3d0c6542/research/fermat_gilbreath_optimal_realizable_reset_packets_20261213.md), the [integer mark on a four-vertex chart](https://github.com/eliottcassidy2000/abstract-structures/blob/ac0a2cdfb616e31c7989ec2b631e2ab70a6e9c7f/abstract-concepts/gilbreath-marked-k4-contact-reset.md), and the [odd multiplication wedge](https://github.com/eliottcassidy2000/math/blob/1e1a2a7f50e16ea3ead380b056ce9931c76841e9/05-knowledge/results/eighth_wedge_xor_octonion_schoenfeld_20261206/replay.js). The parity bit fixes which midpoint clock to try; the comparison signs remain free, and the small odd wheel can reject the geometry.

For known *even* starting parity and 2^d possible starting heights, the unique shortest vertical driver is (2^d−1,2^(d−1),…,2). Its **signed-dyadic horizontal family** consists of d top half-gaps with A_0=2^d−1 and A_i−A_(i−1)=±2^(d−i) for i=1,…,d−1. Every sign word gives the same full first difference row and therefore the same driver. All values lie between 1 and 2^(d+1)−3, inside the starting cap 2^(d+1)−2. This family is a subclass of the horizontal lifts; another first difference row might give the same vertical driver.

## The monotone even-parity packet fails modulo 3, but signs can repair it

For every d≥3 the trailing three half-gaps of the descending word are (7,3,1), with raw residues (2,0,2) modulo 3. Their four translated endpoints visit all three classes, so the monotone word is impossible on consecutive primes above 3.

In a signed word, a prime residue q in {1,2} before the current gap and its half-gap residue a modulo 3 form four legal states: (1,0),(1,2),(2,0),(2,1). The next prime residue is q+2a. The next half-gap residue is either of the other two mod-3 residues because the signed power of two is nonzero. Among legal transitions a zero-gap state must lead to a nonzero-gap state, and a nonzero-gap state has one successor of each kind. This is the Fibonacci two-class recurrence. At d≥2 a signed word can only have one permissible starting phase (there is at least one nonzero gap). With F_1=F_2=1, the number of signed words passing mod 3 is 2F_d for even d and F_(d+1) for odd d. The four vertices carry both phase and a residue mark; this transition graph is not an unmarked tournament or a mere XOR test.

## Five primes exclude 57 of 60 lengths

For every d≥46, the signed-dyadic even-start family can pass the wheel {3,5,7,11,13} **exactly when d mod 60 is 0, 1 or 59**. This is a finite-state theorem about an infinite set of lengths, not an extrapolation from short tapes. In particular the other lengths cannot occur on consecutive primes above 13 in this family. Passing these five primes does not imply full admissibility or occurrence.

Use W=15015 (their product), and store current A modulo W, current prime-site offset S modulo W, and each prime's set of as-yet-unhit residues. Start with offsets 0 and 2A_0. Append one of the two signed steps, advance S by twice the new gap, and delete the new residue from each set. An empty set rejects the transition. This records exactly whether a common starting residue exists for the five primes (CRT). Each power of two modulo W depends only on its exponent mod 60. With j gaps already appended the next exponent is d−j. Therefore initial state and transition phase depend only on d mod 60. The certificate below checks the complete set of reachable states, including the phase. In the 57 excluded classes the set dies by length 46. In residues 0,1,59 the set repeats at lengths 25→85, 26→86 and 24→84 respectively, nonempty; hence a legal signed prefix exists at every required length.

```js
const P=[3,5,7,11,13], W=15015, mod=(a,m)=>(a%m+m)%m;
const pow=Array.from({length:60},(_,i)=>Number((1n<<BigInt(i))%15015n));
const pass=[];
for(let r=0;r<60;r++){
  let a=mod(pow[r]-1,W), s=2*a%W;
  let F=[[a,s,...P.map(p=>((1<<p)-1)&~1&~(1<<(s%p)))]];
  let seen=new Map(),j=1;
  for(;F.length;j++){
    const key=(j%60)+":"+F.map(x=>x.join(",")).sort().join(";");
    if(seen.has(key)){
      pass.push([r,seen.get(key),j]); break;
    }
    seen.set(key,j);
    const h=pow[mod(r-j,60)], N=new Map();
    for(const [x,y,...z] of F) for(const sign of [-1,1]){
      let v=mod(x+sign*h,W), t=(y+2*v)%W;
      let z1=z.map((q,i)=>q&~(1<<(t%P[i])));
      if(z1.every(Boolean)){let row=[v,t,...z1];N.set(row.join(","),row);}
    }
    F=[...N.values()];
    if(j>100)throw Error("termination");
  }
  if(!F.length && j>46)throw Error("dead-class cutoff");
}
if(JSON.stringify(pass)!=="[[0,25,85],[1,26,86],[59,24,84]]")throw Error(pass);
```

A direct consecutive-prime sieve below 8 million gives actual nonmonotone even-phase examples at d=3 and d=4: 317,331,337,347 have half-gaps (7,3,5); 288773,288803,288817,288823,288833 have (15,7,3,5). Counts in this signed family for d=2,3,4 are 12,627, 940, 34, and none for d=5,…,9 in that range (start above 3). These verify local drivers, not recurring wall resets. Moving from a true local reset to the infinite Gilbreath wall still needs a transfer at the appropriate height, location and time.
