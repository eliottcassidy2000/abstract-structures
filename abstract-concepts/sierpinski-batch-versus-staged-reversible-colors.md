# Reversible Selfridge colors: batching extra marks versus freezing every stage

Continue the [one-prime reversible seam](sierpinski-reversible-seams-thickening-and-independent-colors.md) and the [existing Selfridge width-36 clock](https://github.com/eliottcassidy2000/math/blob/main/research/sierpinski_78557_rule90_width36_clock_20261213.md). The old marked seed is kept as a fixed two-dimensional F₂ lane space with its order-three transport. In particular its symbols at residues 0, 3, 1 mod 36 are the three nonzero colors. An extra witness color records a named arithmetic event, not a new prime required for coverage.

**Concrete new arithmetic fixture.** Besides 47 (hit 12 mod 23), use 71 (hit 4 mod 35) and, optionally, 167 (hit 27 mod 83). These are the exact hit classes of 78557·2^n+1, verified by cycling powers modulo each prime. From coprimality with 36 and each other, each subset of new events occurs with each of the three old symbols. For 47 and 71 the joint wheel is **28,980** sites. These clocks are genuine independent named marks, not just artificial input bits.

## A single simultaneous extension

Suppose there are b independent new events and require their entire subset record to be recoverable while preserving the old colors and avoiding XOR cancellation to zero at any covered cell. Their static color vectors must be linearly independent modulo the old lane space W. Indeed if a nonempty combination is zero, the same old color with the two different subsets collides. If a nonempty combination is a nonzero element of W, that combination occurs on the corresponding old symbol and cancels it. Thus at least b extra dimensions are necessary, and choosing an independent complement attains the static bound.

For the reciprocal twisted Rule 90 evolution, transport G around the seam must have no fixed vector. To see this at even width, Dv=0 gives S²v=v, and after a circuit on either parity class S^N=G. The kernel consists of two independent choices in Fix(G).

For b≥2, the static bound is also enough dynamically: on the b-dimensional complement use multiplication by any field element α≠0,1 of F_(2^b). On W keep the original rule. The direct sum has no fixed vector and is invertible. For b=1 it is impossible in three total dimensions, because on a one-dimensional quotient any invertible map is the identity, so 1 is an eigenvalue upstairs. Four dimensions work with the new witness on one coordinate of an F₄ complement.

Thus, in a single batch, the minimum total widths are **4, 4, 5, 6, ...** for b=1,2,3,4,... . In particular adding 71 beside 47 costs *no* fifth bit when the two new marks may share one new reversible block.

## Freezing the stages before each genuinely new mark

A different experiment fixes a nested sequence of invariant lane spaces W=W₀⊂W₁⊂...⊂W_b, and requires the next mark to enter *outside the entire preceding workspace*, not just outside earlier color vectors. Each W_i/W_(i−1) is nonzero. No quotient in an invariant flag can have eigenvalue 1 if the whole seam map has none (use the block triangular characteristic polynomial). Consequently every step must add **at least two** dimensions. A new two-dimensional order-three block for each mark attains the bound, so the sharp total is **2+2b**. This is a separate assumption: if unused space in an earlier stage may later accept a new mark, the simultaneous bound applies instead.

For the arithmetic fixtures, the consecutive comparison is therefore 4 versus 6 bits for 47 and 71, and 5 versus 8 for 47, 71, and 167. It is the invariant flag, not the existence of a new prime, that causes the additional cost. Neither comparison excludes a smaller Sierpiński multiplier.

~~~js
const old=[[3,2,0],[5,4,1],[7,3,1],[13,12,11],[19,18,15],[37,36,27],[73,9,3]];
const next=[[47,23,12],[71,35,4],[167,83,27]];
for(const [p,d,r] of [...old,...next]){
 let a=1, i=0, found=[];
 do { if((78557*a+1)%p===0)found.push(i);a=2*a%p;i++; } while(a!==1);
 if(i!==d||found.join()!==String(r))throw Error('phase '+p);
}
function crt(list){
 let a=0,mod=1;
 for(const [d,r] of list){while(a%d!==r)a+=mod;mod*=d;}
 return a;
}
for(const [p,d,r] of next)if(p<100){
 for(const u of [0,3,1])for(let mask=0;mask<4;mask++){
  const j=crt([[36,u],[23,mask&1?12:0],[35,mask&2?4:0]]);
  if(j%36!==u||(j%23===12)!==!!(mask&1)||(j%35===4)!==!!(mask&2)||j>=28980)throw Error('CRT');
 }
}
~~~
