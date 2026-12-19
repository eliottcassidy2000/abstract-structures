# Four erased rows at rank four: eleven integer rows are necessary and sufficient

This extends the [universal integer construction for three erasures](https://github.com/eliottcassidy2000/math/blob/e970da063e9273d5f6dfb6de923682d92f409691/research/littlewood-universal-integer-row-bank-three-erasures.md) in rank four. Synthesize eleven rows from any basis of a free rank-four Z-lattice, using the four bits (least significant first) of these integers as coefficients:

    1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12

After any four rows are erased, the seven survivors contain a 4×4 minor of determinant ±1. Hence they generate the entire integral lattice, and the same bank works at every prime simultaneously. The replay gives at least fifteen unimodular choices in every surviving seven-set. This is ordinary integral row synthesis, not Frobenius compatibility or a general-rank four-erasure result.

## Lower bound, including arbitrary integer rows

Reduce a hypothetical bank modulo 2. Its image code has dimension four and minimum weight at least five: a smaller nonzero support could all be erased. If a binary linear code has dimension r≥2 and minimum weight w, puncture the support of a minimum word c. The projected rank is r−1 because only 0 and c can be supported there. Every nonzero projected word has two lifts differing by c; the smaller weight inside the punctured support is at most floor(w/2), so the minimum new weight is at least ceil(w/2). Iterating gives length at least 5+3+2+1=11.

## All optimal punctures of the four-bit nonzero cube

Within the fifteen nonzero cube rows, an eleven-row bank passes the binary test iff the four omitted rows contain x,y,x XOR y. The full binary code gives weight eight for every nonzero input, so a four-row deletion fails iff all four deleted rows lie in some affine slice of the form a·v=1. Inconsistency of those four equations is exactly an odd zero-sum dependency among the deleted labels, so it must be a triple. There are 35 unordered triples and 12 choices for the fourth row, with no double count since two distinct triples cannot fit in a four-set.

The same 420 banks pass the stronger universal unit-minor test. The minimum number of unimodular choices after four erasures is 15 for 350 banks and 16 for the other 70. This finite classification is for punctures of this cube only; none is claimed for arbitrary integer banks.

~~~js
const N=1<<15;
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
const det=A=>A.length===0?1:A[0].reduce((z,x,i)=>z+(-1)**i*x*det(A.slice(1).map(v=>v.filter((_,j)=>i!==j))),0);
const labels=m=>Array.from({length:15},(_,i)=>i+1).filter(i=>m>>(i-1)&1);
const vector=a=>Array.from({length:4},(_,i)=>a>>i&1);
const U=new Uint8Array(N), H={};
for(let b=1;b<N;b++)if(pop(b)===4)U[b]=+(Math.abs(det(labels(b).map(vector)))===1);
for(let b=1;b<N;b++)if(pop(b)===7)
 for(let c=b;c;c=(c-1)&b)if(U[c])U[b]++;
for(let b=1;b<N;b++)if(pop(b)===11){
 const a=labels((N-1)^b);
 if(!a.some((x,i)=>a.some((y,j)=>j>i&&a.includes(x^y))))continue;
 let low=Infinity;
 for(let c=b;c;c=(c-1)&b)if(pop(c)===7)low=Math.min(low,U[c]);
 H[low]=(H[low]??0)+1;
}
if(JSON.stringify(H)!=='{"15":350,"16":70}')throw Error(JSON.stringify(H));
~~~

Archive transfers: May's [odd-cycle co-conflict graph](https://github.com/eliottcassidy2000/math/blob/816c035b7e0a53f8e20eb2af1da7c0484ae10e6d/07-reflections/ulc-turan-unconditional-proof.md) replaces coefficient counts by a forbidden configuration test; here it is a deleted XOR triangle. August's [primitive runner-ray quotient](https://github.com/eliottcassidy2000/math/blob/f45810c395155f41c019fecdb88231f49f56c025/05-knowledge/results/lrc14_disconnected_affine_ray_quotient_audit_20260812.out) distinguishes quotient data from physical census; here the distinct 420 physical masks matter even if the binary optimum only depends on symmetry. October's [Collatz source-address clocks](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md) separate binary and arithmetic behavior; the mod-2 lower bound likewise does not replace the explicit unimodular lift.
