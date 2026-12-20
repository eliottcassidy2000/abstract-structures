# Three exact reads certify the row-110 Gilbreath seed

For the first 262,144 half-gaps after 3, observe the pair containing each half-gap in the same-parity pairing
`{1,3},{5,7},…` or `{2,4},{6,8},…`.
Read only ranks **1, 2 and 104070** exactly (one extra bit each). For every prefix, consider **every** completion in positive half-gaps whose cumulative positions from 3 are odd prime powers (including primes). Exact primality of the alternatives, consecutiveness, the terminal value, and later observations are not assumed.

**Result:** the leading half-gap column is binary through depth 128; at depth 110 every cell is at most 2, and zero-based odd cells are binary. The depth-110 parity tape, hence the exact binary lane, is independent of the choices: absolute differences reduce to XOR modulo 2. Row 128 itself is binary. The final position is forced to 3,681,151. This keeps 262,141 individual half-gap magnitudes unresolved by their own observations, with a global prime-power restriction, unlike [the unrestricted pair-sum model](https://github.com/eliottcassidy2000/math/blob/56fb18fde0a701dc6d085b785e6b362d55e904e6/research/lagrange-gilbreath-row110-paired-sum-erasure-certificate.md). No implication about the infinite conjecture is asserted.

## Why all three supplemental reads are necessary in this model

Each failure below changes **only** the named half-gap in a true prefix and stops immediately, so reading other raw positions cannot fix it with zero lookahead.

1. At rank 1 replace 1 by 3, sending 3 to 9. The leading cap fails at depth 0.
2. At rank 2 replace 1 by 3, sending 5 to 11. The leading difference is `|1−3|=2`.
3. At rank 104070 replace 66 by 68, sending 1,357,201 to 1,357,337 instead of 1,357,333. Both endpoints are prime. The depth-110 rightmost value changes from 1 to 3, violating its odd-indexed lane cap. The 111-gap suffix before the replacement is:
```
13,2,6,6,6,7,3,2,7,5,13,3,5,4,3,5,13,2,1,5,4,15,8,3,4,5,1,2,9,4,12,5,4,8,1,6,8,12,3,10,3,3,5,25,6,3,17,9,6,4,9,2,10,5,1,5,9,3,1,2,18,4,12,3,11,6,6,3,7,2,6,6,9,4,6,2,4,3,5,3,7,3,24,9,14,6,1,3,11,4,2,1,3,14,13,14,1,3,6,9,2,9,1,8,6,19,17,10,5,4,66
```

This is sharp for these fixed bands with the prime-power position rule and every-prefix semantics, not a lower bound for exact sums, alternative quantizers, prime-only positions, or offline closure.

## Complete finite replay

The state consists of the current position and the right diagonal through depth 128. Appending a gap g translates the position by 2g and gives the new diagonal via b[0]=g and b[d]=|a[d−1]−b[d−1]|. Equal states have identical continuations; checking each newly generated cell before merging verifies every path and every prefix. There are six live states at most, 275,852 accepted transitions before merging, 66 transitions to proper prime powers, and 17 duplicate-state merges. The generator uses an exact sieve to *form the input packet*, while the verifier receives no raw row from it apart from the three exact reads. The candidate classification shares the sieve only as a membership oracle.

```js
const N=262144, D=128, B=9000000, exact=new Set([1,2,104070]);
const composite=new Uint8Array((B>>1)+1);
composite[0]=1;
for(let p=3;p*p<=B;p+=2) if(!composite[p>>1])
  for(let z=p*p;z<=B;z+=2*p) composite[z>>1]=1;
const pp=new Set();
for(let p=3;p*p<=B;p+=2) if(!composite[p>>1])
  for(let z=p*p;z<=B;z*=p) pp.add(z);
const permitted=p=>!composite[p>>1] || pp.has(p);

// Fixture generator, not part of the certificate's input.
const packet=[]; let last=3;
for(let p=5;p<=B&&packet.length<N;p+=2) if(!composite[p>>1]){
  const g=(p-last)/2, k=(g&1)?1:2, l=k+4*Math.floor((g-k)/4);
  packet.push(exact.has(packet.length+1)?[g,g]:[l,l+2]); last=p;
}
if(packet.length!==N) throw Error("short fixture");

// Verifier consumes only packet, the stated power predicate, and starting 3.
function check(packet){
  if(3+2*packet.reduce((z,b)=>z+b[1],0)>B) throw Error("sieve domain");
  let X=[{p:3,a:[]}],seen=0,peak=0,powers=0,merges=0;
  for(let j=0;j<packet.length;j++){
    const Y=new Map(),cap=Math.min(j,D),[l,h]=packet[j];
    for(let {p,a} of X) for(let g=l;g<=h;g+=2){
      const q=p+2*g;
      if(!permitted(q)) continue;
      const b=[g];
      for(let d=1;d<=cap;d++) b.push(Math.abs(a[d-1]-b[d-1]));
      if(j<=D&&b[j]>1) return [j+1,q,"wall",b[j]];
      if(j>=110&&b[110]>((j-110)%2?1:2)) return [j+1,q,"lane",b[110]];
      if(j>=128&&b[128]>1) return [j+1,q,"row128",b[128]];
      ++seen; if(composite[q>>1]) ++powers;
      const key=q+":"+b.join(",");
      if(Y.has(key)) ++merges; else Y.set(key,{p:q,a:b});
    }
    X=[...Y.values()]; if(!X.length) throw Error("empty");
    peak=Math.max(peak,X.length);
  }
  return {end:[...new Set(X.map(x=>x.p))],seen,peak,powers,merges};
}
const expected={end:[3681151],seen:275852,peak:6,powers:66,merges:17};
const got=check(packet);
if(JSON.stringify(got)!==JSON.stringify(expected)) throw Error(JSON.stringify(got));
for(const i of [1,2,104070]){
  const b=packet.slice(0,i), g=b[i-1][0], k=(g&1)?1:2;
  const l=k+4*Math.floor((g-k)/4); b[i-1]=[l,l+2];
  const fail=check(b);
  if(!Array.isArray(fail)||fail[0]!==i)throw Error(JSON.stringify(fail));
}
console.log(got);
```

## Three archive crosswalks

- [Perpendicular Mondrian doubling](https://github.com/eliottcassidy2000/math/blob/5dda6a525d947af355102022ae1505039b0d7bc0/research/mondrian-perpendicular-doubling-2000-balanced-levels.md): a uniform guard cheaply discards most potential collisions, leaving exceptional cases to exact checks; here three named ranks cannot be left to the prime-power guard alone.
- [Lonely Runner integral cubic frame](https://github.com/eliottcassidy2000/math/blob/52a1e50b24a4e0c84fe07b1c3b81b85197bc4e02/research/lonely-runner-integral-cubic-frame-kleene-replay.md): the economical repair marks only actual uncovered obligations under a common verifier, not every coordinate in an exceptional neighborhood.
- [Four-color invisible trades](https://github.com/eliottcassidy2000/math/blob/9376f1cfad825debf435fc1761bee5cf18483b37/05-knowledge/results/nemenyi_four_color_four_port_seam_minimum_trade_20261211.md): a true witness in a coarse observation fiber is stronger than a dimension count; the three lower bounds are actual compatible histories, each differing in just the one query it forces.
