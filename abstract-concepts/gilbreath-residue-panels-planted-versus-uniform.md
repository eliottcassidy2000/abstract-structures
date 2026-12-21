# Gilbreath coarse panels: a planted certificate is not a uniform decoder

[Euclid’s seven panels](https://github.com/eliottcassidy2000/math/blob/7f72c7f75942c4daeaec77a77ff9ba319d38cca2/research/euclid-gilbreath-seven-panels-direct-indexed-mod-three-certificate.md) use raw width-four half-gap bands, their parity, and 76 trusted shared cone-start residues modulo 3. [Lagrange’s follow-up](https://github.com/eliottcassidy2000/math/blob/fb432b983cb2ffa3d7d1d844d651a5845578d08f/research/lagrange-gilbreath-seven-panels-one-extra-residue.md) separates the **actual** transcript from every tape whose folded apex exceeds 1, with exact extra-read budgets 1,3,5,8 at distances 1 through 4. Replace the planted transcript by *any* compatible tape, leaving all the other trusted data unchanged.

**Uniform result.** Exactly 17 extra indexed mod-3 reads are necessary and sufficient, in a fixed shared bank, to decide whether the apex is at most 1 for all compatible tapes. There are 24 optimum banks. No no-reread bank can do this uniformly with even one erased extra report, even if the observer reads every available residue. These are finite wheel-compatible tapes, not assertions about competing consecutive-prime sequences or Gilbreath’s leading edge.

## Proof
Parity is fixed at every cell of the absolute-difference triangle by Pascal XOR, so each panel has at most one possible good apex value. For every same-panel good/bad pair, form the set of sites where the residue reports differ. The two nonzero residues form a binary alphabet: mark the report’s deviation from the actual residue by one bit, then the disagreement set is the XOR of their deviation sets. This converts uniform decision into a hitting problem; it is not equivalent to comparing only against the actual tape.

The first five panels have no bad tape. In the last two, there are 268 bad and 3639 good tapes each after imposing only the original trusted data. Exhaustive exact replay gives thirteen singleton disagreements. Suppressing the prefix 1,550,000, they are:

    1707, 1733, 1757, 1791, 1793, 1853, 1859, 1871, 1911, 1917, 1959, 1961, 1967

Every bank must include all thirteen. Discard the disagreements already hit by these sites; the remaining inclusion-minimal disagreements are the four disjoint sets:

    {1763,1773}, {1883,1887}, {1889,1899}, {1919,1929,1943}.

Exactly one from each gives 13+4=17 and 2·2·2·3=24. A singleton witnesses failure even with every site read if the one different site is erased.

Concrete witness in the 1,552,079 panel: the following good tape has apex 0. Replace adjacent entries (1,32) at positions 33 and 34 (one-based) by (3,30) to obtain apex 2:

    6 14 10 27 14 6 33 7 2 6 9 1 26 13 8 4 8 1 2 12 6 1 8 7 5 1
    12 3 12 3 5 9 1 32 1 6 8 4 3 5 6 1 3 5 7 6 3 3 15 5 13 21

The two-gap total is unchanged; the sole changed site is the intermediate residue labeled 1,551,793. Its cumulative position changes by +4, with no other cumulative position changed. This identifies where another source of evidence must act. One next test is whether a small-prime compositeness observation at that intermediate site removes all singleton obstructions, as opposed to simply reading the same residue twice.

## Archive transfers, not numerical coincidences
The atlas’s *exact, stable, efficient* distinction applies after changing the quantifier from an actual transcript to all transcripts; the next question is what extra source removes the uniform singleton disagreements. Three older mechanisms give ways to approach it:
- [Zeckendorf–Ferrers ternary loss](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/05-knowledge/results/zeckendorf_ferrers_ternary_double_carry_20261208/README.md): inverse fibres are computed only after fixing the observed landing. Here the one-mark fibre around the actual landing says nothing about opposite-apex pairs elsewhere.
- [Square-stretched Mondrian Pell gap](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/research/mondrian-square-axis-scales-sharp-768-pell-gap.md): test candidate obstructions directly against successive small moduli. A further prime wheel here should be evaluated against full opposite-apex pairs, not just by how many tapes remain.
- [MC3/frieze tournament tetrahedron](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/research/littlewood-mc3-frieze-tournament-tetrahedron-return-fiber.md): a checkerboard update hides from both margins; here the adjacent transfer (+2,−2) hides from both end positions. An interior mark, not another endpoint, distinguishes it. No group-theoretic or infinite number-theoretic transfer is claimed.

## Replay
```js
const specs=[[10,8933],[10,8951],[30,1446829],[30,1446889],[30,1446901],[30,1552079],[30,1552121]];
const N=1552121,com=new Uint8Array(N+1);
for(let i=2;i*i<=N;i++)if(!com[i])for(let j=i*i;j<=N;j+=i)com[j]=1;
const P=[];for(let i=3;i<=N;i+=2)if(!com[i])P.push(i);
const starts=new Set(specs.flatMap(([d,p])=>{
 const e=P.indexOf(p);return P.slice(e-d-22,e-d);
}));
const apex=w=>{let a=w.slice();for(let j=a.length-1;j>0;j--)for(let i=0;i<j;i++)a[i]=Math.abs(a[i]-a[i+1]);return a[0];};

const windows=[];
for(const [d,p] of specs){
 const e=P.indexOf(p),S=P.slice(e-d-22,e+1);
 const b=S.slice(1).map((p,i)=>{const x=(p-S[i])/2,y=1+4*Math.floor((x-1)/4);return y+((x&1)!==(y&1));});
 const good=[],bad=[],tape=[];
 function go(i,r,m){
  if(i===b.length){(apex(tape)<=1?good:bad).push(m);return;}
  const p=S[i+1];for(const x of [b[i],b[i]+2]){
   const q=(r+2*x)%3;if(!q||(starts.has(p)&&q!==p%3))continue;
   tape[i]=x;go(i+1,q,q===p%3?m:m|(1n<<BigInt(P.indexOf(p)-P.indexOf(S[0]))));
  }
 }
 go(0,S[0]%3,0n);windows.push({p,S,good,bad});
}
if(windows.map(w=>w.bad.length).join()!=="0,0,0,0,0,268,268")throw Error("bad totals");
const A=[...new Set(windows.slice(-2).flatMap(w=>w.S.slice(1).filter(x=>!starts.has(x))))].sort((a,b)=>a-b);
const global=windows.slice(-2).map(({S,good,bad})=>{
 const M=S.slice(1).map(x=>{const i=A.indexOf(x);return i<0?0n:1n<<BigInt(i);});
 const toGlobal=m=>M.reduce((z,b,i)=>m&(1n<<BigInt(i+1))?z|b:z,0n);
 return [good.map(toGlobal),bad.map(toGlobal)];
});
const bits=A.map((_,i)=>1n<<BigInt(i));
const read=m=>A.filter((_,i)=>m&bits[i]).map(x=>x-1550000);
let all=0n;
for(const [good,bad] of global){
 const set=new Set(good);
 for(const b of bad)for(const x of bits)if(set.has(b^x))all|=x;
}
const edges=[];
for(const [good,bad] of global)for(const g of good)for(const b of bad){
 const m=g^b;if(!m)throw Error("zero disagreement");
 if(m&all||edges.some(e=>(m&e)===e))continue;
 for(let i=edges.length-1;i>=0;i--)if((m&edges[i])===m)edges.splice(i,1);
 edges.push(m);
}
if(String(read(all))!=="1707,1733,1757,1791,1793,1853,1859,1871,1911,1917,1959,1961,1967"
 ||edges.map(e=>String(read(e))).sort().join(";")!=="1763,1773;1883,1887;1889,1899;1919,1929,1943")
 throw Error("unexpected antichain");
console.log(read(all),edges.map(read));

```
