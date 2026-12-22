# Rule 30 deficit-three survival at depths eleven and twelve via family B

**Finite exact survival certificates, not a shortest-width or all-depth theorem.** Extends [the depth-ten witness](https://github.com/eliottcassidy2000/math/blob/ce22698930226775cc639e9b033daa4480e4eb14/research/lagrange-rule30-deficit-three-depth-ten-literal-witness.md), and complements [the completed four-family all-depth wrong-extension exclusion](https://github.com/eliottcassidy2000/math/blob/c8179c233961d51e6d7051ac19b0d7613dbfe96c/research/cauchy-rule30-deficit-three-last-selector-class-suffix-pump.md).

At depth 11, a width-73 word has 4,194,301=4^11−3 accepted physical guesses. At depth 12, a width-88 word has 16,777,213=4^12−3.

```
k=11:
0000000000000111001010001111111000000001001100110101110100001011001111011
k=12:
0000000000000000000000000010011110101100110010000011100110111111100101100110011100010011
```

Both are the normal family B, rejecting exactly the three little-endian terminal addresses j·4^(k−1), j=1,2,3. The rejected final state is 3·4^(k−1). Leading zeros are physical input symbols. The two-color beam search was used only for discovery; the replay below explicitly enumerates all 20,971,520 physical guesses and verifies the words on 4994 and 9038 distinct initialized states, respectively.

## Family B is protected under arbitrarily long leading zeros, at every depth

The first k−1 zero guesses initialize to zero states and emit all-zero prefixes. The only last guesses that initialize nonzero are 1,2,3, all of which end at 3 since G_0 maps 1→2→3,2→3 and fixes 3. Conversely if a physical guess has first nonzero digit at layer i<k, the initialized state has its first nonzero digit at i: all earlier guesses and emitted bits were zero and G_0 never sends a nonzero state to zero. Thus top-only state 3 has precisely those three physical preimages. During a raw zero scan, the first nonzero layer of any state is invariant (earlier zero layers emit zero; its nonzero state remains nonzero). Consequently no ordinary initial state can collide with the marked one under any number of leading zeros. The zero state itself stays zero. This justifies long protected padding before the actual separation phase, not a guarantee that the remaining states can be reset.

## Exact replay, packed prefix and physical mass

The recursive initializer stores each emitted prefix P as a little-endian bitword. The terminal mass test caches the pass/fail value for each initialized state; every physical guess is still counted individually. This is a separate verification of the beam candidates, not an estimate of their prehistory count.

```js
let W=[[11,"0000000000000111001010001111111000000001001100110101110100001011001111011"],[12,"0000000000000000000000000010011110101100110010000011100110111111100101100110011100010011"]];
const G=(y,s)=>((y^+(s!==0))<<1)|(s>>1);
for(let [k,w] of W){
 let N=4**k,M=new Uint8Array(N),marked=[],queries=0,accept=0,U=[];
 function act(s){for(let ch of w){let b=+ch,t=0;for(let j=0;j<k;j++){let a=G(b,s>>(2*j)&3);t|=a<<(2*j);b=a>>1}s=t}return s}
 function rec(j,P,s,g){
  if(j===k){if(!M[s]){M[s]=act(s)===0?1:2;queries++;U.push(s)}
   if(M[s]===1)accept++;else marked.push(g);return}
  for(let a=0;a<4;a++){let x=a,L=a;for(let i=0;i<2*j;i++){x=G(P>>i&1,x);L|=(x>>1)<<(i+2)}
   rec(j+1,L,s|(x<<(2*j)),g|(a<<(2*j)))}
 }
 rec(0,0,0,0);marked.sort((a,b)=>a-b);
 if(accept!==N-3||String(marked)!==String([1,2,3].map(x=>x*N/4))||act(3*N/4)!==3*N/4||queries!==(k===11?4994:9038)||w.length!==(k===11?73:88))throw Error("literal replay");
}
```

The beam ranked distinct two-color states primarily by remaining ordinary-state count, retaining only collision-free continuations. Repeating the search with widths up to 10,000 gives the examples above. No negative beam conclusion is used. Both words also resist every contiguous deletion and every deletion of a pair of nonadjacent bits **while preserving this same B selector**, tested by caching suffix transitions against each retained prefix support. This is only local deletion rigidity, not shortest-word optimality.

## Three archived transfers

- [July S124 duty quantization and Hamming-1 spectrum](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/duty-quantization-and-the-measured-hamming1-flip-spectrum-macmini-S124.md): exact one-edit isolation is distinct from global optimality. Here one/two deletion tests do not claim shortest width.
- [June S611 carry-fiber conservativity](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-n14-carry-fiber-conservativity-s611.md): quotient state and actual physical address must remain separate. The replay groups only initialized states while counting all physical guesses and retaining the three rejected addresses.
- [June S600 iterated-log scale currencies](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/iterated-log-scale-currency-s600.md): the resource is the surviving support rather than raw count. The beam uses the shrinking ordinary support and protected initial padding, with exact replay separately determining multiplicity.

All-depth wrong-extension exclusion is now a necessary classification; these two new depths extend realization only. Producing a single recursive accepting-word compiler, or solving the central-column Rule 30 prizes, remains open.
