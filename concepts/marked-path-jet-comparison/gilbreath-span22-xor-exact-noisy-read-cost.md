# Exact noisy-read cost of the span-22 Gilbreath XOR checkerboard

The [span-22 checkerboard](https://github.com/eliottcassidy2000/abstract-structures/blob/948870c4bee2be3ae58046c0a98786f67cbb78dc/concepts/marked-path-jet-comparison/gilbreath-span22-checkerboard-prime-lifts.md) is the four-address packet (x,y) in F₂². Its two prefix options differ at one physical point (offset 2 versus 6); its two suffix options differ at one physical point (26 versus 30). Thus their two membership pairs report x and y, up to complementation. Fourth-row cells 5 and 6, each read modulo 4, report x⊕y and its complement. These are six distinct physical Boolean slots, two of each of the three nonconstant linear report types. This note restricts to those report types; it makes no claim about extra full-valued secant queries.

Motivation: [Weil's five-way honest cost](https://github.com/eliottcassidy2000/math/blob/c72044e180fe6e574a7b87fb50a4c31e3a7cba3a/research/weil-gilbreath-five-way-optimal-clean-cost-with-lies.md), [Euler's Fano fixed-bank law](https://github.com/eliottcassidy2000/math/blob/27f64b82e88b10d7f7e1b8f4c5d2cf1ae61472c5/research/euler-five-way-fano-exact-all-fault-budgets.md), and [Shannon's arithmetic realization of a five-way XOR probe](https://github.com/eliottcassidy2000/math/blob/aa9bb465cf6d3cc246aa0cd4c1328152f41bfb24/research/shannon-gilbreath-five-way-secants-exact-fault-frontier.md). Our three Boolean cuts are literal, and exhaust the balanced partitions of four addresses.

## Repeated queries: feedback cannot save any reads

With up to t wrong Boolean answers, the exact worst-case cost is **3t+2**, even with feedback. On any honest transcript, the exact best stopping cost is **ceil(3(t+1)/2)**, for every address, so the mean is the same for every prior. One fixed cyclic report order can achieve both bounds, with early stopping when a unique address is viable. Faults are per report, not permanent corruptions of a named cell.

For an ordered fixed bank with multiplicities a,b,c, all pairwise distances are among a+b, a+c, b+c, and all three occur. If distance d is required, summing gives 2(a+b+c)≥3d; cycling the three types attains ceil(3d/2). In particular d=2t+1 gives 3t+2. On an honest transcript each query distinguishes the true address from exactly two of the three alternatives. Each alternative must disagree at least t+1 times, proving the honest lower bound. The initial ceil(3(t+1)/2) reports of the cyclic bank have minimum distance ≥t+1, so all honest transcripts stop there.

For the adaptive lower bound measure each address's remaining allowance for wrong answers, starting at t. For the first t+1 queries, the adversary always answers against one fixed address. A nonconstant report splits four addresses 2:2, so each response spends one unit against the fixed target and one against another address. No one can be eliminated earlier. At step t+1, precisely one of these happens:

1. Two addresses are eliminated together. All t+1 extra discrepancies went to the same alternative. The two survivors still have total allowance 2t. At least 2t+1 more queries are needed: on a separating query the adversary spends one unit against a survivor with nonnegative allowance, and on a nonseparating query both can be kept unchanged.
2. Exactly the target is eliminated. The three surviving allowances sum to 2t−1. For three viable addresses every query partitions them 2:1; reply with the majority to spend exactly one unit until the next elimination. The following two-address phase then requires one more than its total remaining allowance. Thus the three-address phase costs its starting total plus two, namely 2t+1.

In either case the total lower bound is 3t+2. The case t=0 is included in the simultaneous-elimination case.

## Distinct physical slots only

One wrong answer needs exactly five reads, with or without feedback. There are six optimal fixed banks: omit either of the two slots of any one of the three types. In particular, reading just one of the two mod-4 cells suffices if both membership pairs are read. Without either mod-4 cell, one lie cannot be corrected: a pair differing in only one coordinate differs in only two read slots, and the adversary can make both addresses viable by splitting those answers. Even with all six slots, two lies cannot be corrected without rereading, since any pair differs in only four slots and the adversary can split those answers evenly along any adaptive transcript. Wheel and conditional prime-adjacency limitations are unchanged.

## Archive transfers

- [Paley cycle-rank generating-function audit](https://github.com/eliottcassidy2000/math/blob/91d872b68f618a60088e8c726f17ba234bd98310/00-navigation/SESSION-LOG.md): a finite fit can be misleading, so the recursion checked through t=17 was kept as evidence until the fixed-target lower bound replaced it.
- [Target-graph trisection valuation proposal](https://github.com/eliottcassidy2000/math/blob/aae2757a32fa7111b8e3405eb982bb53f9314306/01-canon/theorems/THM-3564-target-graph-trisection-degree-resonance-irreducibility.md): an explicitly unproved archive reservation. Its distinction between a degree count and a directional valuation suggests tracking discrepancy against one named corner rather than only the aggregate.
- [Syracuse ordinal-window alphabet](https://github.com/eliottcassidy2000/math/blob/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7/05-knowledge/results/syracuse_window_alphabet_general_m_20261005.md): a threshold cell can carry the decision that disappears under a coarse read. The two mod-4 cells here are explicit complementary representatives of the same Boolean cut.

## Independent finite minimax replay

```js
const N=(function(){

const bin=(n,k)=>{let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x;};
const masks=[[0,0,1,1],[0,1,0,1],[0,1,1,0]];
function solve(t){
 let M=new Map(),sum=Array.from({length:3*t+3},(_,n)=>Array.from({length:t+2},(_,s)=>Array.from({length:Math.min(n,s)+1},(_,k)=>bin(n,k)).reduce((a,b)=>a+b,0)));
 function win(a,n){
 let L=a.filter(x=>x<=t);if(L.length<=1)return true;if(!n)return false;
 let W=L.reduce((b,x)=>b+sum[n][t-x],0);if(W>2**n)return false;
 let k=a.join()+":"+n;if(M.has(k))return M.get(k);
 for(let m of masks){
  let A=a.map((x,i)=>Math.min(t+1,x+m[i])).sort((a,b)=>a-b),B=a.map((x,i)=>Math.min(t+1,x+1-m[i])).sort((a,b)=>a-b);
  if(win(A,n-1)&&win(B,n-1)){M.set(k,true);return true;}
 }M.set(k,false);return false;
 }
 let n=0;while(!win([0,0,0,0],n))n++;return n;
}
return Array.from({length:18},(_,t)=>solve(t));
})();
if(N.some((n,t)=>n!==3*t+2))throw Error("recursion disagrees");
console.log(N);
```
