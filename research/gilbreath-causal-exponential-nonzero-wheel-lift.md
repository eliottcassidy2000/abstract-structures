# A causal exponential-gap lift of nonzero Gilbreath rows

The [periodic marked lift](https://github.com/eliottcassidy2000/math/blob/46ff76a58d4609c2a577a7c5e0252f4648262011/research/gilbreath-wheel-marked-periodic-lift-all-fixed-depths.md) uses a universal address pattern to retain an entire wheel and make all cells through fixed depth R nonzero. If the correction can adapt to the given tape, a causal lift costs only exponential growth in R, with no dependence on tape length.

Let P_i be any strictly increasing odd integer tape with gaps at most G, and suppose its raw signed second differences are nonzero where defined. Fix an odd wheel Q and R≥2. Write A=2^R−3 and K=1+2Q(A−1). Output P'_i=K P_i+2Q c_i, choosing c_i in {0,…,A−1} in order from left to right. The resulting tape has the same point residues mod Q and the same raw second-difference signs; every cell in rows 1 through R is nonzero. Its maximum gap is at most K G+2Q(A−1), or O(Q(G+1)2^R). In an unmarked tape with possible raw second-difference zeros, use A=2^R−1, and include row 2 among the tests below; the nonzero signs are still preserved.

**Endpoint exclusion.** Once earlier outputs are fixed, a new row-r cell ending at position i is an r-fold composition of maps x↦|x−a|, for constants given by the left neighbors in the successive rows. Its zero set has at most 2^(r−1) real values: the last map has a unique preimage of zero and each preceding map has at most two preimages of any value. Thus the new cells at depths 3 through R rule out at most 2^R−4 candidate vertices. Choosing the smallest surviving address never runs out. No previous cell changes, so the construction also runs on a one-sided infinite tape. The endpoint argument counts forbidden *values*, not all possible patterns of internal signs.

The scale K is odd and 1 mod Q. The perturbation of a gap is at most 2Q(A−1); the perturbation of a raw signed second difference is at most 4Q(A−1). Original positive gaps and nonzero second differences have magnitude at least 2, so neither positivity nor the marked signs can be reversed. With bounded input gaps, the rule on successive gaps is a finite-state transducer: it needs just the last R input gaps and the preceding correction addresses, with the common position translation discarded. Unlike the earlier periodic lift, this bound does not use one predetermined correction for all inputs.

This preserves all distinguishable four-site signatures in the signed second differences. For a fixed Q the gap bound stays uniform in the tape length. Individual finite templates can choose Q containing the small odd primes as before, but exact realization on consecutive primes is still conditional on Dickson, and no prime-2 leading-wall claim follows.

A finite replay across all length-eight inputs with gaps in {2,4,6} and no raw tie, at Q=3,15,105 and R from 2 through 7, gives 3456 successful instances. Core implementation:
```js
function lift(P,Q,R){
 const A=2**R-3, K=1+2*Q*(A-1), out=[];
 function end(x,r){let w=out.slice(-r).concat(x);
  while(w.length>1)w=w.slice(1).map((v,i)=>Math.abs(v-w[i]));
  return w[0];
 }
 for(const p of P){let j=0;
  for(;j<A;j++){const x=K*p+2*Q*j;
   if(Array.from({length:Math.max(0,Math.min(R,out.length)-2)},(_,k)=>k+3).every(r=>end(x,r)!==0)){
    out.push(x);break;
   }
  }
  if(j===A)throw Error("exhausted");
 }
 return {out,A,K};
}
```
Archive transfers: [Lonely Runner’s marked Frobenius slice](https://github.com/eliottcassidy2000/math/blob/820d0c98934f26f947b0cded2beda52d7385ea97/research/lonely-runner-kleene-frobenius-slice-repair.md) suggests binding a correction to the evidence it actually needs, [the Collatz carry interface](https://github.com/eliottcassidy2000/math/blob/820d0c98934f26f947b0cded2beda52d7385ea97/05-knowledge/results/collatz_carry_interfaces_20261004.md) suggests a bounded exact state instead of storing absolute position, and [the clean-wheel signed square shell](https://github.com/eliottcassidy2000/math/blob/820d0c98934f26f947b0cded2beda52d7385ea97/research/gilbreath-clean-wheel-signed-square-label-shell.md) shows why a signed local mark must remain distinct from bare endpoint survival.
