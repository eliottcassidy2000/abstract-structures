# A complete small-divisor fence census for 26 mixed Gilbreath quadruples

Use [Lagrange's fixed 26 marks-admissible mixed quadruples through a trillion of start separation](https://github.com/eliottcassidy2000/math/blob/9ddc17122e072151a2fbef45c556f7ea06118116/research/gilbreath-mixed-four-block-eight-prime-test-bank.md), and the same shared guard model as [the nearest-quadruple fence](https://github.com/eliottcassidy2000/abstract-structures/blob/114d6091bb3804622725b77390d62db60b9203b8/concepts/local-update-global-read/gilbreath-first-mixed-quad-shared-fence-131.md). Keep all four blocks' prime marks fixed throughout. For each prime through the cap a single residue of the absolute starting value must both avoid all the marks and cover its chosen set of composite holes.

**Complete scoped table.** The least common guard caps 131,139,149,151,167,179 occur respectively 2,8,6,4,2,4 times. Only the reflected nearest pair closes as early as 131. The entire table falls into 13 reflection pairs. In ten cases the full fence needs a larger cap than every separate triple of blocks' holes.

For each configuration also find the smallest number of holes that already cannot be guarded at the prime just before the least cap. This is not the number of blocks in a failing family. The nearest AAcc and its reflection each have **one** minimum obstruction of **ten holes**. For AAcc these are (zero-based block, internal offset):
```
(0,162) (0,190) (1,162) (1,288) (2,94)
(2,126) (3,54) (3,126) (3,252) (3,282)
```
Every set of nine holes is compatible at cap 127; those ten cannot close together. This sharpens the earlier statement that every triple of *blocks* can close. It is a finite local obstruction with the marks fixed, not a statement about actual consecutive primes.

```
types  start spread  full cap  max triple cap  min bad holes  number of min cores
AAcc  387720840876  131  127  10  1
CCaa  387720840878  131  127  10  1
CAcc  508249997498  139  139  1  1
CBcc  508249997498  139  139  4  1
CCac  508249997498  139  139  1  1
CCbc  508249997498  139  139  4  1
CbcC  835705891020  149  149  4  1
cCBc  835705891020  149  149  4  1
BACB  873408586050  167  167  3  1
bcab  873408586050  167  167  3  1
Cacc  894423755468  149  137  10  2
Cbcc  894423755468  151  149  9  1
CCAc  894423755468  149  137  10  2
CCBc  894423755468  151  149  9  1
aCCc  901800387360  139  137  8  1
bCCc  901800387360  139  131  4  1
CccA  901800387362  139  137  8  1
CccB  901800387362  139  131  4  1
AAcC  941392904578  179  179  1  1
ABcC  941392904578  179  179  1  1
cCaa  941392904580  179  179  1  1
cCba  941392904580  179  179  1  1
aABc  943295661180  149  149  6  1
bABc  943295661180  151  151  3  1
CbaA  943295661182  149  149  6  1
CbaB  943295661182  151  151  3  1
```

**Replay.** Reuse the pinned public input program through `result` in Lagrange's note, exposing its six tape arrays X (or copy the arrays verbatim). The rows in result.good have the shape [spread,types,starts,...]. The certificate branches on an uncovered hole with the fewest remaining primes and assigns one permissible residue to one unused prime. A selected residue covers all its holes simultaneously. Where it returns yes, unused primes can take any allowed residue and CRT joins the choices. Where it returns no, every possible residue that could protect the selected hole was tried. No assumptions about actual prime occurrences are used.

```js
function certify(X, good) {
 const P=Array.from({length:178},(_,i)=>i+2).filter(p=>{
   for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;
 });
 const want=[[131,127,10,1],[179,179,1,1],[179,179,1,1],[167,167,3,1],[131,127,10,1],[139,139,1,1],[139,139,4,1],[139,139,1,1],[139,139,4,1],[149,149,4,1],[149,137,10,2],[151,149,9,1],[149,137,10,2],[151,149,9,1],[139,137,8,1],[139,131,4,1],[149,149,6,1],[151,151,3,1],[139,137,8,1],[149,149,6,1],[167,167,3,1],[139,131,4,1],[151,151,3,1],[149,149,4,1],[179,179,1,1],[179,179,1,1]];
 for(const [k,[spread,ty,h]] of good.entries()){
   const A=ty.flatMap((t,i)=>X[t].map(x=>x+h[i]));
   const W=ty.flatMap((t,i)=>Array.from({length:X[t].at(-1)-1},(_,j)=>j+1)
                .filter(x=>!X[t].includes(x)).map(x=>[i,x+h[i]]));
   const R=P.map(p=>{const b=new Set(A.map(x=>(p-x%p)%p));return Array.from({length:p},(_,r)=>r).filter(r=>!b.has(r));});
   const U=W.filter(([,x])=>P.every((p,i)=>R[i].length!==1||(x+R[i][0])%p));
   const n=U.length,F=(1<<n)-1;
   const S=R.map((rs,i)=>[...new Set(rs.map(r=>U.reduce((m,[,x],j)=>m|((x+r)%P[i]===0?1<<j:0),0)))]);
   function solver(cap){
     const B=U.map((_,j)=>S.flatMap((a,i)=>P[i]<=cap?a.filter(s=>s>>j&1).map(s=>[s,1n<<BigInt(i)]):[])), memo=new Map;
     function ok(H,V=0n){
       if(!H)return true;
       const key=(V<<18n)|BigInt(H);if(memo.has(key))return memo.get(key);
       let best=null;
       for(let j=0;j<n;j++)if(H>>j&1){const b=B[j].filter(([,p])=>!(V&p));if(!b.length){memo.set(key,false);return false;}if(!best||b.length<best.length)best=b;}
       const z=best.some(([m,p])=>ok(H&~m,V|p));memo.set(key,z);return z;
     }
     return ok;
   }
   const [c,t,b,z]=want[k];
   const triple=[7,11,13,14].map(s=>U.reduce((m,[i],j)=>m|((s>>i&1)?1<<j:0),0));
   if(solver(c-1)(F)||!solver(c)(F)||!triple.every(H=>solver(t)(H))||triple.every(H=>solver(t-1)(H)))throw Error("cap "+k);
   const failed=solver(c-1);let m=0;
   for(let j=1;j<=b;j++){
     for(let s=(1<<j)-1;s<=F;){
       if(!failed(s)){if(j<b)throw Error("core size "+k);m++;}
       const low=s&-s,next=s+low;s=next|Math.floor(((s^next)>>>2)/low);
     }
   }
   if(m!==z)throw Error("core count "+k);
 }
}
```

**Three source transfers.** The [March tournament polynomial web](https://github.com/eliottcassidy2000/math/blob/5ec7f6316a8876d0cddfe757ed84cd68eed76cc7/05-knowledge/results/tutte_polynomial_bridge_s121.out) suggests keeping the entire generating object rather than evaluating its total: here one can multiply the sums of legal guard masks in the idempotent algebra with monomial product e_S·e_T=e_(S∪T). The coefficient of e_all counts closing phases. The [September tournament doubling census](https://github.com/eliottcassidy2000/math/blob/4059a53de12df18d8aa3fe47ecc8fd0aa2730725/04-computation/experiments/gilbreath_fermat_tower_20260926_tournaments.out) distinguishes genuine symmetry from numerical agreement; here reflection gives an actual phase bijection r ↦ −r−L at each prime (L is the full footprint). The [November Farey/Collatz carry clocks](https://github.com/eliottcassidy2000/math/blob/044adff3dd309a68a7b2a81eefa6a83505bceb3b/05-knowledge/results/chanpak_collatz_carry_clock_20261128/README.md) show two equal endpoint readings can hide different named paths; here equal caps do not determine the number or location of the minimum conflicting holes.
