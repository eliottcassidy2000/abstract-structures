# Indexed digits restore one-lie tolerance to the Gilbreath peak certificate

**Finite exact, fixed bank and centered at the actual tape.** On the two-anchor cutoff-2909 fixture, distinguish the actual readout from any tape with a wrong value at rank 968185, or, for the full objective, from any other tape of the forced 25-rank block. Each unindexed site gives a membership bit. An extra indexed observation is one ordinary binary digit of the value at a named rank; bit 0 is the units bit. All reads are distinct and one may lie. Correction here means disjoint radius-one report sets for the actual tape and each rival, not pairwise decoding among every two rival tapes.

## One rank: exactly ten reads if limited to one indexed digit

The [site-only proof](https://github.com/eliottcassidy2000/abstract-structures/blob/45a5e6d3bd3ad7e8d641f472c0ed7a7df78cfdb3/abstract-concepts/gilbreath-mixed-rank-pin-three-and-nine.md) gives twelve two-site rivals and a unique nine-site bank that hits all wrong-rank tapes twice. On a two-site rival a bank with only one indexed digit must include both discrepant sites and the digit must disagree as well. Taking the union of the twelve pairs forces all nine sites. The unique digit separating all twelve is bit 2 at rank 968185. This digit is 0 on 14957633 and 1 on every rival at that rank (14957573, 14957581, 14957653). Thus it hits *all* wrong-rank tapes, not only the twelve tight ones. With the nine sites this raises distance from two to three. The ten-read bank is unique with at most one indexed digit. This does not minimize total reads with multiple indexed digits permitted.

## Whole block: exactly nine indexed digits when site reads are unrestricted

A different tape is an increasing list of the same length. Its unindexed site distance from the actual tape is even: it adds as many composites as it drops primes. Distance two means exactly one replacement, and distance at least four already tolerates a lie if all 35 site bits are read. So the required extra digit bank is precisely a cover of the **29** valid one-replacement tapes.

The following nine replacements have disjoint sets of changed ranks. No single indexed digit can distinguish two rows of this table, so at least nine digits are needed, even with all sites.

| Omitted prime | Inserted composite | Changed ranks |
|---:|---:|:---|
|14957573|14957561|968184|
|14957633|14957581|968185|
|14957653|14957741|968186–968189|
|14957771|14957759|968190|
|14957809|14957801|968191|
|14957821|14957837|968192|
|14957849|14957837|968193|
|14957947|14958007|968197|
|14958103|14958131|968206–968208|

One covering digit bank, written as (rank, zero-based bit), is (968184,3), (968185,2), (968189,2), (968190,2), (968191,3), (968192,4), (968193,2), (968197,2), (968208,2). The replay checks every one-replacement tape and counts **2,880** minimum physical digit banks. This minimizes indexed digits, not the combined count. The combined 44-read bank obtained by reading all sites is only an upper bound.

## Three transfers and a negative comparison

- The [weighted Pascal silence decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/a037e87193e61e1b330781362c700c4a2deaeceb/abstract-concepts/gilbreath-pascal-weighted-silence-linear-recursion.md) distinguishes missing positions from flips via distance. Here it is distance to a *rival language* rather than distance to a linear space.
- The [weighted tournament subsequence deck](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/05-knowledge/results/tournament_word_weighted_subsequence_exact_motif_threshold_20261211.md) keeps ordered positions, as does this mod-4 subsequence. A single replacement can move multiple ranks, so the ordered mismatch support can be longer than the membership discrepancy.
- [Littlewood's reusable divisor screens](https://github.com/eliottcassidy2000/math/blob/8858078b461c9f290bbd0bd1271ed04163b94e96/research/littlewood-gilbreath-rank-free-cap67-25-global-actions.md) save nine checks in the cap-67 benchmark. In this smaller block the ten composites are pairwise coprime, so no divisor can exclude two of them within the block; the same saving is unavailable. The indexed digit instead couples many wrong orderings.
- The [full-block one-erasure audit](https://github.com/eliottcassidy2000/math/blob/a1f9c4b2dee535a7ae62a3db43c510e180a821e1/research/weil-gilbreath-full-anchor-nine-unindexed-checks-one-erasure.md#full-block-erasure-audit-a-two-clause-residual-certificate) uses these same two-site replacements to force site reads; here they force digit coverage. The infinite conjecture is not decided.

## Replay

The rank word uses (x >> 1) & 1, since every candidate is odd. After storing the distinction mask of each digit, recurse on an uncovered rival, trying every mask that covers it. Physical digits with identical masks are interchangeable; a minimum bank never needs two of them. Multiplying their multiplicities within each optimum mask bank gives the physical count.

```js
console.log((()=>{
const seq=[14957561,14957573,14957581,14957633,14957653,14957681,14957699,14957729,14957737,14957741,14957759,14957771,14957801,14957809,14957821,14957827,14957837,14957849,14957863,14957893,14957897,14957947,14958007,14958017,14958019,14958029,14958037,14958043,14958049,14958059,14958061,14958103,14958107,14958127,14958131];
const word=[0,0,0,0,0,0,1,0,0,0,1,0,0,1,0,1,0,0,1,0,1,0,1,1,1];

const truth=[14957519,14957573,14957633,14957653,14957681,14957729,14957737,14957771,14957809,14957821,14957849,14957863,14957893,14957897,14957947,14958017,14958019,14958029,14958037,14958043,14958049,14958059,14958061,14958103,14958107,14958127,14958133], C=[14957561,14957581,14957699,14957741,14957759,14957801,14957827,14957837,14958007,14958131],r0=968183;
const good=truth.slice(1,-1), reps=[];
for(const p of good)for(const c of C){
const vals=good.filter(v=>v!==p).concat(c).sort((a,b)=>a-b);
if(vals.every((x,i)=>((x>>1)&1)===word[i]))reps.push({p,c,vals});
}
const bank=new Map, all=(1<<reps.length)-1;
for(let i=0;i<good.length;i++)for(let d=2;d<24;d++){
 let m=0;for(let j=0;j<reps.length;j++)if(((reps[j].vals[i]^good[i])>>d)&1)m|=1<<j;
 if(m){if(!bank.has(m))bank.set(m,[]);bank.get(m).push([r0+i+1,d]);}
}
const solve=(need)=>{
let opt=99,ans=[],seen=new Set;
const lists=[...bank].map(([m,d],i)=>({m,d,i}));
function go(c,s){
 const key=[...s].sort((a,b)=>a-b).join(",");if(seen.has(key)||s.length>opt)return;seen.add(key);
 if(c===need){if(s.length<opt){opt=s.length;ans=[];}ans.push(s);return;}
 let u=need&~c,A;
 for(;u;u&=u-1){let b=u&-u,t=lists.filter(a=>a.m&b);if(!A||A.length>t.length)A=t;}
 if(s.length>=opt)return;
 for(const a of A)go(c|(a.m&need),[...s,a.i]);
}
go(0,[]);return {opt,partitions:ans.length,banks:ans.slice(0,12).map(s=>s.map(i=>lists[i].d)),physical:ans.reduce((n,s)=>n+s.reduce((a,i)=>a*lists[i].d.length,1),0)};
}
let one=0;for(let j=0;j<reps.length;j++)if(reps[j].vals[1]!==good[1])one|=1<<j;
const f=solve(all),o=solve(one);
if(reps.length!==29||f.opt!==9||f.physical!==2880||o.opt!==1||o.physical!==1||
 JSON.stringify(o.banks[0])!=="[[[968185,2]]]")throw Error("certificate mismatch");
return {fullDigits:f.opt,optimalFullBanks:f.physical,rankDigits:o.banks};
})());
```
