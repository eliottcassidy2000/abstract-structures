# A span-34 first crossing, and a comparison-blind pair on actual prime windows

Use half-gaps and the row operator D(a)_i=|a_{i+1}-a_i|. A width-seven cone is called delayed here if its left edge first exceeds 1 at depth six (rows start at depth zero; ignore the initial half-gap). Work with odd prime starts >7, ordinary gaps at most 14, and at most two ordinary gaps exceeding 8, as in the [bounded-gap cooling bank](https://github.com/eliottcassidy2000/abstract-structures/blob/8adfd61b83dc54e264cd5baee07f0570217391ce/abstract-concepts/gilbreath-two-long-gaps-and-unbounded-separated-gap-cutoffs.md). A delayed crossing at a translated start is **not** a crossing at prime 2.

## Minimum span and actual realization

The minimum physical span of a delayed cone in this class is **34**, attained by exactly one half-gap word, (2,3,1,3,2,1,5). Its positive-depth left edge is (1,1,1,0,0,2). The offsets in half units are H=(0,2,5,6,9,11,12,17), so start 13240519 gives
`13240519,13240523,13240529,13240531,13240537,13240541,13240543,13240553`.
Trial division certifies the marks. The odd unmarked offsets in half units are U=(1,3,4,7,8,10,13,14,15,16), with respective witnesses (3,5,3,3,5,3,3,103,7,3). Even interlopers are automatic. The proof of the lower bound needs only the 3,5,7 wheel, not a prime search.

Here is a separate translation result. To force **all** interlopers composite while keeping the marked tuple admissible, three distinct odd guard primes suffice and are necessary among fixed CRT guard congruences (one residue per prime). Cover U by half-offset residue 1 mod 3, 1 mod 7 and 3 mod 11. Each misses H. The wheel on 3,5,7 fixes the start to 19 mod 210; adding the mod-11 condition gives x=1699 mod 2310. Every mark avoids 2,3,5,7,11 in this progression. All remaining primes exceed the eight marks, so the eight linear forms are admissible. Two guards cannot cover ten offsets: 3 covers at most six, 5 or 7 at most three, and any other odd prime at most two. The latter bounds come from checking the residues of U not hit by H (p>=17 can cover at most one). Thus infinitely many prime realizations on this progression follow **conditionally** from the prime-tuple conjecture, as formulated by [Turnage-Butterbaugh](https://www.impan.pl/shop/publication/transaction/download/product/83188#page=1), not from the guard proof. The actual start above uses a different guard progression, x=2959 mod 21630, which also has admissible marked forms. The gap word and the first bad cell are unchanged under translation whenever all required marks are prime.

## All comparisons and all parities still miss the crossing

The two words (3,4,3,2,1,2,4) and (3,4,3,2,1,2,6) have identical cell parities, and identical signed adjacent comparisons including ties, at **every** row of the full cone. In fact their rightmost entries differ by exactly 2 in every row and all other entries agree. Their last entries, hot versus cool, are 3 and 1. Both are actual consecutive-prime words, with verified starts 1973 and 5281643 for the cool word, and 1189607 and 7146677 for the hot word. Thus both outcomes survive actual translation, not just wheel translation. This complements the [equal-inventory prime twin](https://github.com/eliottcassidy2000/math/blob/549a411cb44013ae5e2e6a015c90c7c3ada54d05/research/gilbreath-seven-gap-first-crossing-prime-twin-audit.md): the present pair does not preserve inventory or span, but no comparison of adjacent cells at any row distinguishes it. One additional threshold read, whether the rightmost entry at depth five exceeds 1, distinguishes this pair. It is not claimed sufficient on all cones.

## Replay (plain JavaScript)

```js
const H=w=>w.reduce((a,z)=>(a.push(a.at(-1)+z),a),[0]);
const D=w=>w.slice(1).map((v,i)=>Math.abs(v-w[i]));
function edge(w){const out=[];while(w.length>1){w=D(w);out.push(w[0]);}return out;}
function prime(n){if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true;}
function actual(x,w){
  const a=new Set(H(w));for(let j=0;j<=Math.max(...a);j++)
    if(prime(x+2*j)!==a.has(j))return false;
  return true;
}
const short=[2,3,1,3,2,1,5], cool=[3,4,3,2,1,2,4], hot=[3,4,3,2,1,2,6];
const unit=x=>x%3&&x%5&&x%7, wins=new Set();
function search(x,w,span,long){
  if(w.length===7){
    const t=edge(w);
    if(t.slice(0,5).every(v=>v<=1)&&t[5]>1)wins.add(w.join(','));
    return;
  }
  for(let h=1;h<=7;h++)
    if(span+h<=17&&long+ +(h>4)<=2&&unit(x+2*h))
      search(x+2*h,[...w,h],span+h,long+ +(h>4));
}
for(let r=0;r<105;r++)if(unit(r))search(r,[],0,0);
if(wins.size!==1||!wins.has(short.join(',')))throw Error('minimum');
for(const [x,w] of [[13240519,short],[1973,cool],[5281643,cool],[1189607,hot],[7146677,hot]])
  if(!actual(x,w))throw Error('prime window '+x);
for(let a=cool,b=hot;a.length;a=D(a),b=D(b)){
  if(a.some((v,i)=>(v&1)!==(b[i]&1)))throw Error('parity');
  if(a.slice(1).some((v,i)=>Math.sign(v-a[i])!==Math.sign(b[i+1]-b[i])))throw Error('comparison');
}
```

Archive cross-checks: the [blocker-word hypergraph](https://github.com/eliottcassidy2000/math/blob/85a30e68a5fa7f5f91990ac1d2e05de1492ff5bf/01-canon/theorems/THM-2305-canonical-blocker-word-handoff-hypergraph.md) motivates insisting on a common start for all marks; the [toothpick gradient](https://github.com/eliottcassidy2000/math/blob/85d1d3c9d759dd8044c7e1584ff7252b8d88a094/research/tournament-two-arc-selector-toothpick-contact-code.md) gives a contrasting observer that keeps exact differences and integrates them up to translation; the [isothermal pressure chart](https://github.com/eliottcassidy2000/math/blob/5e4f707b819e82cb270ed143934d8f1a1f33c2e1/research/heraclitus_nemenyi_pressure_chart_pentagon_and_sharp_three_site_design_20261216.md) suggests a separate calibrated read transverse to a measurement blind spot. These are structural comparisons, not transfers of the corresponding theorems.
