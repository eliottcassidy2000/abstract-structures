# The three length-76 landing-4 tapes use a 35-phase tree

This joins the [three terminal tapes and seven-prime bank](https://github.com/eliottcassidy2000/math/blob/8dda9c4459a18777ad9e6c487c7ba9c1602c8660/research/collatz-length76-three-terminal-tapes-sharp-seven-prime-bank.md) with the [digit join-tree compiler](https://github.com/eliottcassidy2000/math/blob/7241d43aad40a0f5bd478b2cb872adf07ddfec71/research/collatz-pell-shared-clock-join-tree-and-triangle.md). It does not extend the length-76 cutoff.

The arithmetic base classes for each of the three tapes have common modulus M=273110684721396979304890368, eight classes, four in each of e≡13 and e≡16 mod 24. These values come from the `getJoint(v_classes(t)[3])` function in the bank replay. In the published ordered bank (13,29,43,59,71,79,83), the signed projective Pell returns have periods (7,14,21,15,35,40,7) and lcm 840. Since gcd(M,840)=24, a class e=r mod M projects *exactly* onto e=r mod 24 on that lcm. Therefore for modular feasibility on this bank the 24 tape/base combinations reduce without loss to six: three tapes, two values s=13,16, and e=s+24z with z mod 35.

The reduced read scopes are (7,7,7,5,35,5,7). Prime 71 is the only bridge between digits 5 and 7. A star centered there is a join tree: intersect the mod-5 masks on their digit, similarly intersect the mod-7 masks, then query the surviving edges of the prime-71 relation. This bank does not need a cyclic prime-power check. But a tree still needs joint intersection, not pair-only satisfiability. For example on tape 1 and exact base representative r=187954958858466555890916373, writing e=r+Mz, the three mod-7 masks for 13,29,43 are {2,4}, {0,1,3,4,5,6}, {1,2,3,5,6}. Every pair meets but the triple does not, on a *single shared digit*. This is an actual clock veto, not the abstract 6/10/15 fixture.

**Sharp conditional budgets inside this seven-prime bank.** On s=13, the unique smallest set rejecting all three tapes is {13,43,59,71,79,83}, of size six. On s=16 it is {13,29,83}, of size three. One must already know the branch to use the corresponding smaller bank; the unconditioned bank still needs all seven among these allowed reads. This does not claim an optimum over other read primes or a physical branch-bit acquisition cost.

## Replay of the six projected tables and sharp budgets

For each tape t take the eight M-classes from the pinned linked bank script and check that `[...new Set(getJoint(v_classes(t)[3]).map(([r,m])=>{if(m!==273110684721396979304890368n)throw Error("base M");return Number(r%24n);} ))].sort((a,b)=>a-b).join()==="13,16"`. The following code replays the projected tables without the big base representatives.

```js
const S=[13,29,43,59,71,79,83],K=92064214136n,P=14755320499n,J=3n**20n;
const F=16n*3n**49n*P,ca=8501144209826360031248913n;
const co=[-3937147389860170132770048n,-3372850475841959023130964n,-3661761948734891500127316n];
const M=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const T=S.map(p=>{
 let x=1,y=1,V=[],sq=[];
 for(let i=0;i<p;i++)sq[i*i%p]=1;
 do{V.push(y*y%p);[x,y]=[(5*x+12*y)%p,(2*x+5*y)%p];}
 while(!((x===1&&y===1)||(x===p-1&&y===p-1)));
 return {p,V,sq};
});
if(T.map(x=>x.V.length).join()!=="7,14,21,15,35,40,7")throw Error("periods");
function go(s){
 const A=co.map(b=>T.map(({p,V,sq})=>{
  const a=M(F*8n*J*ca,p),f=M(F*(ca*K+16n*b*P),p);
  return Array.from({length:35},(_,z)=>sq[(a*V[(s+24*z)%V.length]+f)%p]??0);
 }));
 const reject=w=>A.every(B=>!B[0].some((_,j)=>B.every((row,i)=>!(w>>i&1)||row[j])));
 const ids=w=>S.filter((_,i)=>w>>i&1);
 const h=Array.from({length:127},(_,i)=>i+1).filter(reject).map(ids)
   .sort((a,b)=>a.length-b.length);
 return h.filter(a=>a.length===h[0].length);
}
if(JSON.stringify([go(13),go(16)])!=="[[[13,43,59,71,79,83]],[[13,29,83]]]")
 throw Error("optimum");
```

### Archive routes and next test

- [Shared fences and two-edge separators](https://github.com/eliottcassidy2000/math/blob/cddc556154d02dbddef359978ca5d0957a8e6799/05-knowledge/results/chart_clique_norm_20261103/FENCES_AND_PORTS.md): changing the retained boundary changes the class where gluing is sound.
- [Zeckendorf fold routes](https://github.com/eliottcassidy2000/math/blob/cddc556154d02dbddef359978ca5d0957a8e6799/05-knowledge/results/modular_fourier_zeckendorf_routes_20261003.md): recover a marked residue class before projecting out a carry, rather than independently choosing witnesses.
- [Fano three-port metagraph](https://github.com/eliottcassidy2000/math/blob/cddc556154d02dbddef359978ca5d0957a8e6799/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/FANO_METAGRAPH.md): three masks may act on the same small coordinate set. Counting local overlaps is not the same as a common assignment.

For length 77, first count the distinct base signatures mod gcd(M,lcm(periods)), not just the tapes or the full Pell classes. A failure that needs a genuine cycle would retain different digits on its three separators, unlike the single-digit veto here.
