# Bit reversal compiles the whole signed dyadic loop register at once

The [fixed-partner short-loop theorem](https://github.com/eliottcassidy2000/math/commit/7ffa21afbd5a04fa562d8a490b3a49d3901de1ef) has a finite two-positive-loop conjecture, and the [common-width dyadic positive compiler](https://github.com/eliottcassidy2000/math/commit/913ace4f65c500ab87cc45862c6cf4173c5e8239) has quadratic width in the number of dyadic bits. Here two **signed** short loops suffice for the entire dyadic component, with an explicit formula and width O(log N); there is no inference from signed to positive or to exact count realization.

## Integer identity and modular return

Let Q(2p) be the weighted inversion statistic on the zero-ended binary word for 2p, and u(p)=Q(2p)−p. Let R_k(p) reverse all k positions of p, including unused initial zeros. For any nonnegative a and 0≤p<2^k, the exact identity is
   u(a·2^(k+1)+p) − u(p) = u(a) − a R_k(p).
Indeed u stays fixed on appending zeros, hence u(a·2^(k+1))=u(a). In Q, adding the high block has the same contribution as with an all-zero k-slot low block, except each low position j changed to one removes every inversion with a newly added high one. Since the high block begins at position k+1 in p, all these weighted pairs are at distance at least two. The removed weight is
   Σ_(i,j) a_i p_j 2^(k+1+i−j−2) = a R_k(p),
and the subtraction of p in the definition of u cancels in the contrast.

Take N=2^k M with M odd and k≥1, and choose a=M. The two prefixes for p and 2N+p have the same p-coordinate modulo N. They can be encoded at the same width O(log N), and the *same* short return suffix takes both to zero modulo N, without changing the difference in u since every appended word changes u by a function of the input p alone. Thus the resulting loop increment differences are exactly the coset
   u(M) + M·(Z/2^k) mod N.
The contrast at p=0 removes the fixed coset jump, giving the full dyadic subgroup by a four-loop mixed difference. At N=2^k, u(M)=u(1)=0, so **two loops** suffice in the signed sense; each loop width can be taken 2k+3 by using width k+3 for the prefix and k final zeros. Both loops may be applied from the same named state; this does not mean subtracting a physically appended tournament word.

On mixed moduli positive representatives for the separately controlled odd register still need the original compiler or new work. Nor does this contradict the [fixed-partner height gaps](https://github.com/eliottcassidy2000/abstract-structures/blob/bda054b500d00423f8fc021f9cb29fae992ed3dc/frontier/fixed-partner-chan-pak-height-gaps-and-gilbreath-correction.md), which concern the narrower 0/10 extension language; the arbitrary framing words here need not belong to that language.

Exact replay (10230 marked pairs; ordinary binary words, no approximation):
```js
function u(p){
 let P=0n,Q=0n,t=0n;
 for(const e0 of p.toString(2)+"0"){const e=BigInt(e0);if(!e)Q+=P+t;P=2n*P+t;t=e;}
 return Q-P;
}
function run(p,u,w){let Q=p+u,t=0n;for(const e0 of w){const e=BigInt(e0);if(!e)Q+=p+t;p=2n*p+t;t=e;}return [p,Q-p];}
let cases=0;
for(let k=1;k<=10;k++)for(const M of [1n,3n,9n,15n,37n]){
 const m=1n<<BigInt(k),N=M*m, high=2n*N, W=N.toString(2).length+2;
 const word=p=>(2n*p).toString(2).padStart(W,"0");
 for(let p=0n;p<m;p++){
  const rev=BigInt("0b"+p.toString(2).padStart(k,"0").split("").reverse().join(""));
  const len=N.toString(2).length+1, rem=(N-(p*(1n<<BigInt(len)))%N)%N, R=(2n*rem).toString(2).padStart(len,"0");
  const A=run(0n,0n,word(p)+R),B=run(0n,0n,word(high+p)+R);
  if(A[0]%N||B[0]%N||(B[1]-A[1]-u(M)+M*rev)%N)throw Error([k,M,p].join());
  if(u(high+p)-u(p)!==u(M)-M*rev)throw Error("integer");
  cases++;
 }
}
if(cases!==10230)throw Error(cases);
```

## A Gilbreath companion: use the cap parity when pricing suffix debt

In the [upper cold interval inversion](https://github.com/eliottcassidy2000/abstract-structures/blob/6d4bbb2bbc7587ae56b76bdaff193720e65a859f/frontier/gilbreath-upper-cold-interval-suffix-debt.md), replace the target 0 or 1 by any threshold T. On a parity lane that can hit the target, let U be the largest number ≤T of the output parity. All the same interval formulas hold with U in place of q, starting from the upper endpoint U and lowest point of its lane (0 or 1). In particular consecutive reverse folds keep the full interval if and only if the maximal right-diagonal suffix debt is at most U+1; otherwise its first violation gives the exact upper cold component. If neither parity is observed and T≥1, the two bounds are T and T+1, so D≤T is the exact full-interval test on [0,S+T]. This refines the [correlated two-endpoint theorem](https://github.com/eliottcassidy2000/math/commit/aa993a3e00ba28850c2f2c7fc97c387765d5ff2d) when the endpoint parity lane is already available, but does not force magnitudes from unrestricted prime spans.

## Archive checks

- [March Vitali atom anatomy](https://github.com/eliottcassidy2000/math/blob/c475abfaa74519339dcbbdd099c14741dfdd7b9f/04-computation/vitali_atom_anatomy.py) keeps a labelled observer fixed while testing a change in another register. The corresponding equality here is the marked p congruence before the common return.
- [November Gaussian recontact](https://github.com/eliottcassidy2000/math/blob/e079b61a0dbe776cecf9270ee8b1e1177d937e82/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/GAUSSIAN_POLARIZATION_AND_RECONTACT.md) separates an actual count from a signed recontact observable. The return-loop contrast here is likewise not the count of a single positive extension.
- [December determinant exponent bit reversal](https://github.com/eliottcassidy2000/math/blob/20a510185bd3a59e3ba59aa81f91b7fba90bb51d/05-knowledge/results/positive_trace_exponent_binary_bit_reversal_defect_20261210.md) has the same weighted high/low pair kernel. Here the separated high block makes its contribution exactly linear in the reversed low address, without a remainder.
