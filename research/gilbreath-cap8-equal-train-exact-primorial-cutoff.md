# The exact compulsory primorial for equal cap-eight trains

The [equal-step train result](https://github.com/eliottcassidy2000/math/blob/192ed87b83706f5b7aaa59805e5e092aacbb09d2/research/gilbreath-cap8-fold39-arithmetic-trains-exact-nine.md) used the 41 marked vertices to prove compulsory primes up to k+40 (above its fixed cutoff). Keeping the ordered half-gaps instead gives the **exact set** for each of the six words: for k≥372, the primes dividing every admissible common step D are precisely the primes p≤k+94. Above that cutoff, further constraints on D can still be strong.

More precisely take p odd, h=p−k−1≥0, and p>5h. Among nonzero residues of D, the exact permitted set is
```
( D * 2^−1 )^−1 mod p ∈ {±1, …, ±floor(h/94)}.
```
Here D is the step in full coordinates, so D*2^−1 is the half-coordinate step. There are precisely 2 floor(h/94) permitted nonzero residues. The same statement holds for reversed words.

## Short-arc lifting

Every word has half-span 94, at least one gap 1, and no gap greater than 4. If p does not divide D, dilate the half-offset set by the reciprocal m of the half-step. The k translates cover the circle exactly when the greatest gap between the dilated offsets is ≤k. Avoiding coverage is therefore equivalent to fitting into a circular arc of integer length at most h (take the complementary arc to a gap at least k+1).

Lift all dilated offset representatives into one actual interval of length h. The adjacent original gap 1 identifies a signed representative m_0 of m with |m_0|≤h. Across any original half-gap g≤4, the lifted difference is congruent to g m_0. The lifted difference has absolute value ≤h; the latter product has absolute value ≤4h; since p>5h the difference between the two cannot be a nonzero multiple of p. Thus every lifted adjacent difference is literally g m_0. Summing gives total endpoint displacement 94 |m_0|≤h. Conversely if this bound holds, the integer image of the original ordered offsets fits into the needed short arc. Because p>5h the listed signed reciprocals are distinct.

If p≤k and p does not divide D, any single mark already fills the circle in k translates. This also handles p=2 directly in full coordinates, where the word offsets are all even. At k<p≤k+94 we have h≤93. For k≥372, p=k+1+h>5h, so the allowed nonzero bank is empty. For p>k+94, choosing the half-step equal to 1 modulo p works: the maximum cyclic gap is at least p−94>k. Therefore no larger prime is individually compulsory. Nor can the other primes collectively force it: impose zero step residues at all other primes ≤41k via CRT and the permitted nonzero step at the selected prime (if needed); any prime >41k cannot be covered by 41k positions. A selected prime >41k can be avoided by taking a step divisible exactly by the primes ≤41k. This also shows the gcd of all valid steps is exactly the squarefree primorial through k+94: for each compulsory p require D≡p mod p² along with the other sufficient zero conditions.

This is a necessary spacing result for actual prime trains above the testing primes, and an exact compulsory-factor statement for admissibility. It does not assert that the primorial itself works or that any whole train occurs at actual primes.

## Three archive checks
* [Dihedral reflection](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/dihedral_not_s90bt.out): both orientations survive with the same absolute reciprocal; a reflection changes the sign without creating a third type.
* [Pythagorean graph controls](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/04-computation/graph_pythagorean_20261018_arithmetic_probe.py): lift to integer coordinates before doing the exact bounded check. Here the bound p>5h is what makes that lift simultaneous, rather than a collection of unrelated residues.
* [The golden frieze cut necklace](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md): keep the location of the cut on a circle. Here the complementary cut at the large gap is exactly the data that allows lifting the entire word to one interval.

## Finite cross-check
```js
const words=["1212313212331333234231243242313321234321","1212313212331333234233432423133212342121","1233132123313332342312432423133212342121"];
const primes=[];for(let p=2;p<=900;p++)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
let checked=0;
for(const g of words){
 const a=[0];for(const c of g)a.push(a.at(-1)+Number(c));
 if(a.at(-1)!==94||!g.includes("1")||Math.max(...Array.from(g,Number))!==4)throw Error("wrong signature");
 for(const p of primes.filter(p=>p>372)){
  for(let m=1;m<p;m++){
   const b=a.map(x=>x*m%p).sort((x,y)=>x-y);
   let gap=p+b[0]-b.at(-1);
   for(let j=1;j<b.length;j++)gap=Math.max(gap,b[j]-b[j-1]);
   const h=p-gap;
   if(5*h<p && h!==94*Math.min(m,p-m))throw Error([p,m,h]);
   for(const k of [372,420,500,600,720]){
    const H=p-k-1;if(H<0||5*H>=p)continue;
    if((gap>k)!==(94*Math.min(m,p-m)<=H))throw Error([p,k,m,gap]);
    checked++;
   }
  }
 }
}
console.log(checked);
```
The script checks 190590 prime/reciprocal/train-length cases, in addition to the proof.
