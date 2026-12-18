# Period-four Gilbreath walls are exact higher-step Fibonacci codes

In the [alternating Zeckendorf slice](https://github.com/eliottcassidy2000/abstract-structures/blob/0128aeafa24d5032c9ba5d064a26a56f0763f5ae/abstract-concepts/gilbreath-alternating-parity-wall-zeckendorf-bijection.md), the two extremes 0 and 3 cannot be adjacent. The *same coloring* extends to every nonconstant dyadic period-four parity tape at cap three.

Let a have length n≥6, entries in {0,1,2,3}, and a parity p of period dividing four. Give 0 and 3 color zero, and 1 and 2 color one. Equivalently x_i=(a_i>>1) XOR p_i. For nonconstant p define k:
- k=2 for an alternating parity;
- k=3 for a cyclic rotation of 0011;
- k=4 when the parity period contains exactly one or exactly three ones.

**The wall is safe iff its first four wall entries are safe and x has no run of k zeros.** The safe counts therefore obey the respective Fibonacci, tribonacci, and tetranacci recurrences after the initial prefix. The four shallow tests weight only the first four bits. Once a prefix is fixed, append using only the trailing zero-run state, with the usual k-step Fibonacci transfer. A constant parity tape has exactly one safe row, all 0 or all 1 according to parity.

## Proof

After four folds parity is zero. An all-even row is safe only if identically zero, since any first nonzero slides unchanged to the wall. Thus after passing the four shallow tests we need D^4a=0, a condition on every consecutive five-cell window.

The period-four transfer has this exact forbidden list for the extremal coloring, independent of which phase starts a window:
- for k=4: 10000 and 00001;
- for k=3: 000uv and uv000, where uv is 01,10 or 11.

The alternating theorem gives k=2 directly, so no five-site scan is needed there. The table above checks four rotations of each representative and each five-bit word. For k=4 a run of four zeros cannot border a one; it forces the entire word zero. For k=3 a run of at least four zeros bordering a one gives a forbidden window. A maximal run of exactly three in a word of length at least six has at least two positions on one side, with the closest one marked 1, also forbidden. Thus either the entire word is zero or there is no run of k zeros. All-zero x gives a row of 0s and 3s, whose first 3 reaches the wall within the initial four folds, so the shallow test rules it out. The n≥6 proviso is real: at length five the k=3 local test permits 10001 itself. The equivalence makes no claim that actual prime rows have period four.

## Exact local replay
```js
function D(a,k){while(k--)a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));return a;}
for(const [p,k] of [["0011",3],["0001",4],["0111",4]])for(let j=0;j<4;j++)
for(let m=0;m<32;m++){
 const x=Array.from({length:5},(_,i)=>m>>i&1),w=x.join("");
 const a=x.map((v,i)=>{const parity=Number(p[(j+i)%4]);return parity+2*(v^parity);});
 const bad=k===4?["10000","00001"].includes(w):/^(000(01|10|11)|(01|10|11)000)$/.test(w);
 if((D(a,4)[0]!==0)!==bad)throw Error("four-step table");
}
```
The full triangular process and the finite rule were also checked against 113,792 nonconstant period-four rows of lengths 6 through 12.
