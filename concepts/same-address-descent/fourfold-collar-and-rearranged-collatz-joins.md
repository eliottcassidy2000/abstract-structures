# A sharp fourfold collar for genuine odd Collatz joins

The [gap-diamond lift](https://github.com/eliottcassidy2000/math/blob/2225dbedc904690bc6f539c7f1544feedb011e9d/research/collatz-gap-diamond-integral-lifts-and-affine-join-obstruction.md) does not by itself give an affine join. Two simple facts give a sharp separation in the palette of small halving exponents.

## Strip with no branching, and the exact fresh-join threshold

For an odd target z, a positive odd predecessor with label a is x_a=(2^a z-1)/3, whenever integral. Then T(x_a)=z with v2(3x_a+1)=a exactly. If two different labels a<b work, they have the same parity since 2^a z≡2^b z≡1 mod 3. In the shifted address,

    x_b + 1/3 = 2^(b-a)(x_a + 1/3).

Hence x_b >= 4x_a+1. Equality holds for labels differing by two. For example every positive odd z≡2 mod 3 admits a=1,3, with the ratio tending to four as z grows. This gives an exact dyadic seam: two fresh parents must be separated by at least two ordinary dyadic band indices (for any positive base cutoff). The restriction of the odd map to [M,4M] has in-degree at most one even if its edges are allowed to leave the interval. If two paths that stay in this strip meet, backtracking to their shorter length identifies the entire common suffix: one starting site lies on the other path. There is no fresh join inside the strip. This is independent of any period restriction.

An analogous palette statement holds without a height restriction: if the allowed exponents contain at most one of each parity, every target has at most one allowed predecessor. In particular no two distinct words over {1,2} of the same length can end at the same target. This also separates the in-band mechanical-word filter, a search over forward words, from a genuine gluing operation.

## First rearranged join over {1,2,3}

For a word w of length n and total H, write T_w(x)=(3^n x+C_w)/2^H with the full affine constant. For words with the same multiset, H agrees and possible common targets are equivalent to equality of C_w modulo 3^n. Indeed each word's image lies in the class 2^H z≡C_w mod 3^n, and recursive inverse integrality follows by reducing the backwards numerator modulo successive powers of 3. For large positive odd z in its class the entire backwards path is positive odd.

Among words over {1,2,3}, the only repeated (multiplicity vector, affine residue) class through depth four occurs at depth four: 2313 and 3321. Both have H=9; constants are 223 and 547, a difference of 324. The common target is congruent to 74 mod 81, and its smallest positive odd value is 155. The explicit fresh join is

    977 → 733 → 275 → 413 → 155  [2,3,1,3]
    973 → 365 → 137 → 103 → 155  [3,3,2,1].

Notice 413=4·103+1: the very first palette-three rearrangement attains the sharp fourfold separation at its incoming seam. Since no distinct exponents in this palette differ by 6, no individual adjacent swap admits an affine join at any depth. Several forbidden swaps can therefore combine into one realizable join; the admissible-swap graph does not recover the endpoint fibers. 

Exact census:
```js
for(let n=1;n<=4;n++){
  const seen=new Map(), hits=[];
  const walk=(w,H,C,N)=>{
    if(w.length===n){
      const key=N.join(",")+"/"+C%3**n;
      if(seen.has(key))hits.push([seen.get(key),w,C]);
      else seen.set(key,w);
      return;
    }
    for(let a=1;a<=3;a++){N[a-1]++;walk(w+a,H+a,3*C+2**H,N);N[a-1]--;}
  };
  walk("",0,0,[0,0,0]);
  if(JSON.stringify(hits)!==(n===4?'[["2313","3321",547]]':'[]'))
    throw Error("unexpected census");
}
```

## Atlas connections

The [marked tournament cube](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/archive-notes.md) distinguishes a local edit graph from the fibers after forgetting an observer. Here the two graphs differ already on a four-position multiset. The [coherence pentagon](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/archive-notes.md) is a useful reminder to compose the full marked transformations: intermediate adjacent swaps need not lift just because the final congruence closes. And the [Pascal two-color cut obstruction](https://github.com/eliottcassidy2000/math/blob/69a32f332c5fa79a474171037948cb05b1748899/research/gilbreath-pascal-two-color-cut-certificate.md) separates alternate local repair from a global disjoint pairing: the corresponding concrete distinction here is between a gap lift and the actual incoming-site capacity of a height strip. The three-way connection is an observation about what each test retains, not a transfer of a proof of Collatz or Gilbreath.
