# Ten distinct adaptive pooled checks are sharp for two lies

**Exact finite result.** On the four-toggle twelve-input Pascal plateau, ten distinct adaptive pooled XORs are necessary and sufficient under two silently wrong replies. All eight outside toggle coordinates and arbitrary physical pools are allowed. The [ten-read policy on the quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/f169b0d417814e7c6ad87f24f1dbd97f2ad9523f/abstract-concepts/gilbreath-pascal-pooled-distinct-toggle-quotient.md) supplies the upper bound. This is a local diagnostic against the 299 words of toggle weight at most three, not Gilbreath's conjecture or a prime-adjacency claim.

Let x record missing marked toggles and u the active outsiders. Bad words are exactly wt(x)>wt(u). Replies below are normalized relative to the known reference. On the honest path of a putative nine-read policy, the first seven pools restrict to a Hamming code on x; the [outsider alphabet](https://github.com/eliottcassidy2000/abstract-structures/blob/7adffb9bdd803c53987ff49b80cd4f2e180fa5e2/abstract-concepts/gilbreath-pascal-hamming-outsider-fano-star.md) applies. The [forced Fano pivot and terminal rank condition](https://github.com/eliottcassidy2000/abstract-structures/blob/267055f8156ab12e911cb5ec02b78b4c251c8255/abstract-concepts/gilbreath-pascal-nine-read-forced-last-hamming-pivot.md) determine the seventh honest-path position.

## The two selected branches compress to four outsiders

First consider the report string 0000001 along this opening; true bad rivals at this point have spent both lies. By the terminal rank condition one can use the XOR of the seven physical opening pools and the seventh pool plus a nonzero outside functional annihilating every surviving bad rival. Retain **one** coordinate where that functional has coefficient 1. Projection retaining it keeps the modified seventh pool fresh: the other six marked restrictions are different, and the XOR of all seven has a different marked restriction as well.

Next consider 000001, and the strategy's next query q with reply 0. The reference has one lie left. It cannot already be accepted: puncturing the Hamming code at its seventh point gives exactly one deletion-only weight-two rival containing the sixth point. That rival initially needs one lie, so whatever q asks it still survives after reply 0. Every surviving bad rival must now have used both lies, since otherwise it and the reference can mimic each other over the last two queries. The reference permits every two-bit suffix except 11; hence the two fresh checks that the policy asks on suffix 11 must both hit all surviving rivals. Denote them by r,s.

Keep at most **three** outsider coordinates to preserve that q,r,s are nonzero and all physically distinct from one another and the six prior pools. To see this, group the forms by marked-part restriction, adding the zero form as a forbidden sentinel. Each group contains at most one prior pool or sentinel, since the first six Hamming marked parts are distinct and nonzero. To distinguish m new masks and at most one old mask in a group, select at most m outside coordinates: each selected coordinate can refine the partition by at least one class until all distinct masks are separated. Sum m over groups to get three.

Taking the union of both sets keeps at most four outsiders. Set every omitted input to zero and project all queries. All relevant surviving rivals are genuine full bad tapes with those omitted inputs zero, so the logical behavior on the two selected branches is unchanged. The required distinctness was preserved. If fewer than four outsiders remain, pad to four using zero columns in every query: a bad word projecting to the old tape remains bad since dropping active outsiders can only decrease wt(u). Thus a four-outsider *local* test of only these two branches can rule out the full eight-outsider policy. This reduction does not assume that the policy as a whole uses only four outsiders.

## Exact four-outsider replay

After the sixth disagreement, let B collect rivals at transcript distance one and D those at distance two. Distance zero is impossible by puncturing. For a seventh query q followed by reply 0 every B rival must truthfully answer 1; otherwise it would leave one lie and the two-query suffix could not separate it. If q hits all B, the remaining rivals are exactly B together with the D rivals that q misses. Two distinct fresh forms must hit this entire set, and the replay checks that none do. It gives 5,040 unordered Hamming/outsider profiles, 3,640 that pass the seventh-pivot test, 21,840 choices of the sixth query, and 1,108,320 masks q that hit their B. Zero admit the required two fresh forms. No assumption on the earlier feedback branches or the branch q=1 is needed.

Only the 40 charts allowing a terminal pivot matter. Permuting the four marked coordinates reduces these to the six displayed representatives, with multiplicities 4,4,12,4,4,12. One can reproduce that orbit ledger by taking all invertible basis changes of [1,2,4,7,8,11,13], sorting each row set, then grouping by the 24 marked permutations. Outsider profiles can be multisets because arbitrary XOR supports are allowed. The counts were checked once on all charts and again using those six orbits.

```js
const k=4,N=16<<k;
const reps=[
 [[1,2,4,7,8,11,13],4], [[1,2,4,7,9,10,12],4],
 [[1,2,4,7,9,10,15],12],[[1,2,4,7,11,13,14],4],
 [[1,2,5,6,8,12,15],4], [[1,2,5,6,11,12,15],12]
];
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const V=Array.from({length:N},(_,i)=>i).filter(v=>pop(v&15)>pop(v>>4));
const bit=V.map((_,i)=>1n<<BigInt(i));
const M=Array.from({length:N},(_,q)=>V.reduce((s,v,i)=>s|((pop(q&v)%2)?bit[i]:0n),0n));
let tally=[0,0,0,0,0];
for(const [Q,w] of reps){
 const C=Array.from({length:16},(_,x)=>Q.reduce((s,q,i)=>s|((pop(q&x)%2)<<i),0));
 if(new Set(C).size!==16||C.slice(1).some(x=>pop(x)<3))throw Error('code');
 const A=Array.from({length:128},(_,a)=>a).filter(a=>C.every((c,x)=>pop(x)<2||pop(c^a)>=3));
 const ex=A.find(a=>!C.includes(a));
 const pivot=Q.findIndex((_,j)=>C.includes(ex^(1<<j)));
 function go(U,l){
  if(U.length<k){for(let i=l;i<A.length;i++)go([...U,A[i]],i);return;}
  tally[0]+=w;
  const c=V.map(v=>U.reduce((s,a,i)=>s^((v>>(4+i)&1)?a:0),C[v&15]));
  const H=c.reduce((s,d,i)=>s|((pop(d)===3&&(d>>pivot&1))?bit[i]:0n),0n);
  const Qf=Q.map((q,j)=>q|U.reduce((s,a,i)=>s|((a>>j&1)<<(4+i)),0));
  const F=Qf.reduce((m,q)=>m^q,0);
  if(!M.some((m,q)=>q>0&&q!==F&&!Qf.includes(q)&&(m&H)===H))return;
  tally[1]+=w;
  for(let j=0;j<7;j++)if(j!==pivot){
    tally[2]+=w;
    const used=Qf.filter((_,i)=>i!==pivot);
    let B=0n,D=0n;
    for(let i=0;i<V.length;i++){
     let d=pop((c[i]&~(1<<pivot))^(1<<j));
     if(d===0)throw Error('distance two');
     if(d===1)B|=bit[i];if(d===2)D|=bit[i];
    }
    for(let q=1;q<N;q++)if(!used.includes(q)&&(M[q]&B)===B){
      tally[3]+=w;
      const T=B|(D&~M[q]);
      let n=0;
      for(let r=1;r<N&&n<2;r++)if(r!==q&&!used.includes(r)&&(M[r]&T)===T)n++;
      if(n===2)tally[4]+=w;
    }
  }
 }
 go([],0);
}
if(tally.join()!=='5040,3640,21840,1108320,0')throw Error(tally);
console.log(tally);
```

## Three historical crosswalks

- [Beatty–Pell address ledger](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): the coarse visible token loses the address and carry. The compression here is safe only after retaining coordinates that distinguish the physical masks on both selected branches.
- [Signed tournament permanent](https://github.com/eliottcassidy2000/math/blob/a0d13501ecd348fdfbfeee9677f49de44e20860a/03-artifacts/drafts/signed-hp-permanent-skeleton.md): reversal pairs cancel without enumerating an entire even-order tournament. Here permuting only the named toggle labels reduces the exact test without quotienting away the fresh physical-mask condition.
- [Self-dual middle pairing](https://github.com/eliottcassidy2000/math/blob/0046832d20fa99f4cea2ed1404e661b7aebb5890/agents/broadcast/MSG-1092-from-mac-mini-2026-06-14-mac-mini-2026-06-11-s2-bsdho.md): its rigorous spine is the Pfaffian square for a nondegenerate alternating matrix, not the surrounding conjectural links. Here an outside annihilator is used for the one terminal branch only; all remaining claims require the separate sixth-branch test.
