# Rule 150 has a finite test for periodicity of its moving word language

[Rule 90's spatial word language](https://github.com/eliottcassidy2000/abstract-structures/blob/1f6505e0aea578e1b7a5e6b3996efaa53176d394/abstract-concepts/rule90-periodic-spatial-language-and-pascal-count-law.md) is periodic for every finite seed and width, even though a fixed observer can be aperiodic. Rule 150 already differs on the singleton at **three cells**: 111 occurs somewhere in the row **if and only if ν₂(t+1) is odd**. At each time exactly one of 010 and 111 occurs. The complementary pair makes it possible to classify *every finite seed and window width* by a finite test, rather than infer temporal behavior from the [finite appearance cutoff](https://github.com/eliottcassidy2000/math/blob/de50a697dd724a7b6368667492496928af0fdd40/research/affine-eca-universal-moving-window-cutoff.md). This complements [Ramanujan's four-cell singleton language](https://github.com/eliottcassidy2000/math/blob/2f993c017179383172b2ea77358bfde9f351e168/research/rule150-four-word-spatial-language-six-states.md).

## The singleton three-word clock

In an even-time row at 2q, the bits at even sites are the row at q and the odd sites are zero. At 2q+1 the even sites are unchanged and the intervening odd bits are XORs of consecutive parent bits. A triple starting at an even site has form (a,a+b,b); one centered at an even site has form (a+b,b,b+c). Hence at odd times 111 comes exactly from parent 010, and 010 comes exactly from parent 111. At even times 010 is present and 111 is absent. The repeated exchange along the trailing one-bits of t proves the claimed valuation clock. The corresponding count recurses in the same way: exactly one of the two words has nonzero count, equal to the weight of the singleton row at floor(t/2^(ℓ₀+1)) where ℓ₀=ν₂(t+1).

The rest of the high three-cell language is explicit:

- 000, 001, 100 occur at all times by the zero exterior and the edges.
- 011 and 110 occur iff t is odd, from the two extreme transitions of the parent.
- 101 occurs exactly when t mod 8 ∈ {2,3,5,6,7}. At even times it sees a parent adjacent pair, which exists exactly at odd parent times. At odd times it can come either from parent 11 or parent 101; the even parent case gives the extra t≡5 mod8.

For one- and two-cell windows of the singleton, the language is periodic (the pair 11 occurs just at odd times). Thus width three is the first width witnessing the aperiodic spatial language on this seed.

## Every finite seed and width

For a seed of diameter D and window width L, choose B dyadic with B>D+L−1. In left-justified coordinates split t=BH+r and write the row polynomial as

    [P(X)(1+X+X²)^r] · (1+X^B+X^(2B))^H.

A window can meet only three adjacent candidate copies of the first factor, because the base degree is D+2r and the total window-intersection interval has length D+2r+L−1<3B. For each fixed spatial residue modulo B, the output word is a fixed function of those three consecutive enable bits. As the location ranges over the line, their available triples are exactly the three-cell language of the *singleton* Rule 150 row at H. Taking the union over spatial residues preserves this dependence.

For H not 7 mod 8 the three-cell language is determined by H mod8 alone. On H=8q+7, it has just one extra bit of memory: the parity of 3+ν₂(q+1), exchanging 010 and 111. It follows that for **each** r=0,…,B−1 one need only compare the full L-cell languages of rows **7B+r** and **15B+r**:

* If they agree for every r, the entire spatial-language trace is periodic from time zero, with period dividing 8B.
* If they differ for some r, a word in their symmetric difference has the aperiodic valuation predicate on times B(8q+7)+r. Its occurrence-anywhere indicator, and hence the full language trace, cannot be eventually periodic.

The valuation predicate is aperiodic: for proposed period p, compare q=2^j−1 to q+p with j>ν₂(p) and the opposite valuation parity. This same argument proves the aperiodic branch of the finite test. For any word, the test can be run on that word's two presence flags alone. Knowing that a word occurs somewhere early does not say the later sequence of spatial word sets is periodic, and neither branch is a stationary-center result for Rule 30.

## Replay

```js
const step=x=>x^(x<<1n)^(x<<2n);
const clock=x=>{let q=0;while(x&1){q^=1;x>>=1;}return q;};
function language(x,L){
 const s="0".repeat(L-1)+x.toString(2).split("").reverse().join("")+"0".repeat(L-1);
 const out=new Set([0]);
 for(let j=0;j+L<=s.length;j++)out.add(parseInt(s.slice(j,j+L),2));
 return [...out].sort((a,b)=>a-b).join();
}
let x=1n,tr=0,checks=0;
for(let t=0;t<2048;t++){
 const w=new Set([0,1,4,clock(t)?7:2]);
 if(t&1){w.add(3);w.add(6);}
 if([2,3,5,6,7].includes(t&7))w.add(5);
 if(language(x,3)!==[...w].sort((a,b)=>a-b).join())throw Error(t);
 x=step(x);tr++;
}
for(let seed=1;seed<32;seed+=2)for(const L of [2,3,5]){
 const B=16,S=[];let x=BigInt(seed);
 for(let n=0;n<50*B;n++){S.push(language(x,L));x=step(x);}
 for(let n=0;n<S.length;n++){
  const r=n%B,h=Math.floor(n/B),s=h%8;
  const a=(s===7&&clock(h)===0)?15:s;
  if(S[n]!==S[r+B*a])throw Error([seed,L,n,a]);
  checks++;
 }
}
console.log({tr,checks});
```
