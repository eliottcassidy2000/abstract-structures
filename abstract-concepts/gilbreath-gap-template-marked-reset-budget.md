# Literal prime-gap comparison: a reset edge has a size

For the template (2,6,10), [Weil's phase potential](https://github.com/eliottcassidy2000/math/blob/b72074ad650f95e1a3da8580c6b67b1bb5365246/research/weil-gilbreath-literal-gap-mismatch-phase-clock.md) gives at least max(0,ceil((2N−14)/15)) mismatches in N consecutive prime gaps above 13. The phase-clock optimum 2/15 occurs on the wheel 30030 by alternating tight blocks of seven and eight gaps. This card restores the residue at each reset and asks how large the mismatch must be. It concerns integer gaps, not their half-gap bits.

## Exact marked reset thresholds

In zero-slack blocks of phase 1, six matches advance by 36 before the mismatched gap. Call the possible starting wheel residues A. At phase 2, seven matches advance by 46; call the starts B. Their sizes are 24 and 18. For a prescribed next start y and old start x, the mismatch is the least positive representative of y−x minus the advance, modulo 30030. If that representative equals the template's intended gap (6 on A, 2 on B), add 30030. This is the exact reset cost in the wheel model.

- A → B has minimum 12. B → A has minimum **116**; for example B=19531, advance 46, then gap 116 reaches A=19693.
- The least cap on individual mismatched gaps that permits a directed cycle of zero-slack A/B blocks is **2742**. At cap 2741 the graph is a DAG, with 72 arcs and longest directed path 29 edges. At 2742 there is an alternating cycle of 30 vertices, starting at residue 1213. A wheel path can realize all its edges as actual positive jumps between wheel units, without asserting primality or adjacency.

The 30 mismatched gaps in this witness, in cycle order starting at 1213, are:
```
1272 536 222 2426 12 746 432 536 222 2216 222 746 1272 2216 222 746 2742 746 12 116 12 746 2742 536 222 956 2742 536 222 2426
```

## Consequences for genuine consecutive primes

Let E be the number of mismatches and J the number of actual gaps at least 116 in the N-gap comparison. In addition to the original bound, **N ≤ 7E+7+J**. Indeed a tight block from phase 2 is the only possible block of length eight. If its reset is small, the next phase-1 block cannot be tight. Give state 'phase 1 after this small length-eight reset' potential 1 and all other states potential 0. Every correction block has length at most 7 plus the potential increment plus its indicator of a reset of size at least 116. The terminal run together with its current potential costs at most 7. Telescope. In particular near the wheel-optimal rate, long gaps make up at least 1/15 of all gaps up to a vanishing term.

If the mismatched gaps are all at most 2741, every string of consecutive tight correction blocks contains at most 31 blocks: there may be one tight phase-0 block at the start, and the alternating part has at most 30 vertices by the DAG. If F is the number of non-tight blocks, E≤32F+31. Each nontight block loses at least 3 units in Weil's doubled potential. Thus
```
2N ≤ 15E+14−3 max(0,ceil((E−31)/32)).
```
This bound is a necessary statement on actual gaps under the stated cap. It does not say such caps hold for unbounded prime intervals. The endpoint graph is exact on wheel units only.

## Archive tests

- [Erdős 600 score packing](https://github.com/eliottcassidy2000/math/blob/dde58a1e31fc83420687835b767890dcdb56f9ed/research/erdos600_star_alphabet_low_multiplicity_moment_packing_20261214.md): a single aggregate cannot choose the physical register. Here the tight-block score alone cannot choose a feasible wheel start.
- [Pell–Mondrian cutoff statistics](https://github.com/eliottcassidy2000/math/blob/dde58a1e31fc83420687835b767890dcdb56f9ed/research/mondrian-pell-frontier-log-statistics-and-uniform-cutoff-law.md): a single transition value can differ from the full circuit threshold. Here the least backward edge is 116 but sustaining the circuit costs 2742.
- [Beatty division in Chung–Graham numeration](https://github.com/eliottcassidy2000/math/blob/dde58a1e31fc83420687835b767890dcdb56f9ed/05-knowledge/results/session125_origin32_numeration_20261031/numeration/BEATTY_BRIDGE.md): quotient and remainder are legal jointly, not independent labels. Here matching length and reset residue must also be kept jointly.

## Replay (no primality promises)

```js
const M=30030,G=[2,6,10],p=[2,3,5,7,11,13];
const unit=x=>p.every(l=>x%l);
function starts(j,n){
 let S=[0]; for(let i=0;i<n;i++)S.push(S.at(-1)+G[(j+i)%3]);
 const A=[];for(let x=1;x<M;x++)if(S.every(y=>unit(x+y)))A.push(x);
 return [A,S.at(-1)];
}
const [A,a]=starts(1,6),[B,b]=starts(2,7),W=A.concat(B),E=[];
for(let i=0;i<W.length;i++)for(let j=0;j<W.length;j++){
 if((i<A.length)===(j<A.length))continue;
 const advance=i<A.length?a:b, intended=i<A.length?6:2;
 let g=(W[j]-W[i]-advance+M)%M||M;
 if(g===intended)g+=M;
 E.push([i,j,g]);
}
function scan(cap){
 const H=W.map(()=>0),I=W.map(()=>0),Z=W.map(()=>[]);
 for(let [i,j,g] of E)if(g<=cap){Z[i].push(j);I[j]++;}
 const Q=I.flatMap((v,i)=>v?[]:[i]);
 for(let i=0;i<Q.length;i++)for(let j of Z[Q[i]]){
  H[j]=Math.max(H[j],H[Q[i]]+1);if(--I[j]===0)Q.push(j);
 }
 return [Q.length,Math.max(...H)];
}
if(A.length!==24||B.length!==18||Math.min(...E.filter(e=>e[0]>=24).map(e=>e[2]))!==116||
   scan(2741).join()!=="42,29"||scan(2742)[0]===42)throw Error("certificate");
```
