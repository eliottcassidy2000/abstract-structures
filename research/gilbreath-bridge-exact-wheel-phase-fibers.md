# Exact wheel phase fibers of the shortest Gilbreath bridges

The [physical subdivision census](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/research/gilbreath-all-separations-minimizer-count-and-bridge-subdivision.md) determines which extra sites can be inserted. It does not count how often the unresolved site survives the small-prime test once the two marked windows are fixed. The distinction is the same as the one in the [two-level collar atlas](gilbreath-actual-prime-plateau-sparse-inverse-weight-spectrum.md): keep the named site underlying a coarse output.

For s≥12, put q=2^s. Retain the shortest collapsed bridged tapes, not the tapes whose two windows meet. If s=0 mod 12 there are two length-five bridges, in the following order:
```
A: [1,5,q+3,2,4,5,1,5,3,q+2,4]
B: [1,6,q+2,2,4,5,1,6,2,q+2,4]
```
If s=2 mod 12 there is one length-two bridge:
```
C: [1,5,3,q+2,4,2,1,5,q+3,2,4]
```
The listed tape entries are half-gaps, and entry 5 (from 0) is the bridge. An allowed phase is a class of starting prime candidates modulo 15015=3·5·7·11·13 for which every *marked* site avoids all five primes. Classify each phase by the exact set of bridge-interior offsets that also avoid all five primes. Exclude starts at or below 13 when interpreting divisibility as compositeness.

| s modulo 60 | A: no survivors | B: no survivors | B: exactly offset 2 |
|---:|---:|---:|---:|
|0|8|9|3|
|12|6|3|1|
|24|6|6|2|
|36|6|10|2|
|48|4|10|2|

Thus on bridge A every admissible phase forces every interior site composite. On B, offsets 1, 3, and 4 are always composite, and offset 2 remains unresolved in **exactly 1/4 or 1/6** of the admissible phases. For C there are respectively 12, 60, 36, 24, 36 admissible phases at s=2,14,26,38,50 mod 60, and its only interior site is composite in all of them. All counts are stable by the exact orders of doubling at the five primes: 2,4,3,10,12. The corresponding 17-check is harmless because there are at most 16 sites, but 17 can still remove some individual phases if added to the wheel.

## Exact phase count
For a prime p use the omitted residue r=−start/2 mod p. Omitted classes avoiding marked residues are independent by CRT. An interior site survives every test exactly when its offset is different from all five omitted classes. Count jointly over the survivor mask (not by multiplying marginal chances). The following uses the cited classification of shortest tapes and verifies all the phase counts independently of its subdivision counting code.
```js
const ps=[3,5,7,11,13];
function hist(s,T){
 const pows=p=>{let v=1;for(let i=0;i<s;i++)v=2*v%p;return v;};
 // T[k]=[coefficient of q,constant].
 const Z=[[0,0]];
 for(const [a,b]of T)Z.push([Z.at(-1)[0]+a,Z.at(-1)[1]+b]);
 const g=T[5][1], A=Z[5];let h=new Map([[(1<<(g-1))-1,1]]);
 for(const p of ps){
  const pow=pows(p),res=([a,b])=>(a*pow+b)%p;
  const marked=new Set(Z.map(res)),next=new Map;
  for(let r=0;r<p;r++)if(!marked.has(r)){
   let miss=0;
   for(let j=1;j<g;j++)if(res([A[0],A[1]+j])===r)miss|=1<<(j-1);
   for(const [mask,n]of h){
    const k=mask&~miss;next.set(k,(next.get(k)??0)+n);
   }
  }
  h=next;
 }
 return [...h].sort((a,b)=>a[0]-b[0]).flat();
}
const make=T=>T.map(z=>typeof z==="number"?[0,z]:[1,+z]);
const A=make([1,5,"3",2,4,5,1,5,3,"2",4]);
const B=make([1,6,"2",2,4,5,1,6,2,"2",4]);
const C=make([1,5,3,"2",4,2,1,5,"3",2,4]);
const a=[8,6,6,6,4],b=[9,3,6,10,10],c=[3,1,2,2,2],d=[12,60,36,24,36];
for(let j=0;j<5;j++){
 if(hist(12*j,A).join()!==[0,a[j]].join()||
    hist(12*j,B).join()!==[0,b[j],2,c[j]].join()||
    hist(12*j+2,C).join()!==[0,d[j]].join())throw Error(j);
}
```

## What this resolves, and what it does not
This supplies wheel certificates of *no intervening primes inside the bridge* for the phases with zero survivors. It neither proves the marked sites prime nor certifies all unmarked gaps inside the two windows. For any fixed full admissible tape, those other unmarked odd offsets can be forced composite by distinct primes exceeding the full span: impose one congruence for each omitted offset. This does not harm admissibility of the marked forms on the resulting progression, but claiming all marked forms simultaneously prime would require another theorem. It still gives no leading-column proof.

## Archive lenses
- [Knights and overlapping Pascal boards](https://github.com/eliottcassidy2000/math/blob/4aae3828dd828b30e397e149210be68c5b35006b/05-knowledge/results/nim39_fraction_dynamics_20261210/KNIGHT-RANK-SEVEN.md) distinguish positions inside the overlap with the same rank; the survivor mask here similarly distinguishes phases with the same marked tape.
- [Pell scales and odd-zeta capacity](https://github.com/eliottcassidy2000/math/blob/4aae3828dd828b30e397e149210be68c5b35006b/05-knowledge/results/pell_zeta_scale_20261011.md) keep a positive envelope distinct from the actual marked readout; surviving the wheel is not a prime value.
- [Walsh directed-cycle formula](https://github.com/eliottcassidy2000/math/blob/4aae3828dd828b30e397e149210be68c5b35006b/01-canon/theorems/THM-081-walsh-cycle-formula.md) keeps the exact monomial support when averaging. The OR/AND mask recurrence here likewise retains the support of rejected offsets, not just the number rejected separately by each prime.
