# The six rooted Hoffman–Singleton addresses form an optimal ternary code

From [Shannon's named K6 one-factorization](https://github.com/eliottcassidy2000/math/blob/bd45fb0554e5b5198fb0489ed3719056fb16bef5/research/hoffman-singleton-optimal-bank-six-edge-one-factorization.md), fix the hub and two omitted branches. The six candidate missing matching edges are the **vertices** of K6. A retained branch is one of the five perfect matchings. In this model a **ternary branch read** returns the unordered pair containing the true address in that matching. It forgets which of the two vertices is the missing edge. This is a different query unit from [an individual physical site read](https://github.com/eliottcassidy2000/math/blob/045b9a424488a25527e22f375d4c43abb330f37e/research/heraclitus_hoffman_singleton_rooted_bank_one_lie_reads_20261215.md). It learns a promised optimal bank, not a safe bank for an unknown color word.

## Distance and sharp read prices

Two distinct addresses agree at their unique shared matching edge, so the six codewords have ternary length five and pairwise Hamming distance four. This is maximum cardinality at length five and distance four: any seven ternary words have at most 16 disagreeing unordered pairs per coordinate (the best split is 3,2,2), so total distance at most 80 instead of the needed 84. Equality at six words forces each coordinate split 2,2,2 and every pair of codewords to agree once. Thus any six-word optimum comes from a one-factorization, not just the Hoffman presentation.

With q distinct fixed reads, some pair agrees in a retained coordinate, and no pair agrees twice, so the punctured minimum distance is exactly q−1. Two fixed branch reads identify the address with no errors. Four are necessary and sufficient for one wrong ternary response, and five for one error plus one known erasure. Even adaptive ternary questions cannot beat four for one wrong response: a depth-three tree has at most 27 transcripts while each of six addresses needs 1+2·3=7 distinct transcripts to allow a lie on any of the three steps (pad shorter paths). For a fixed five-coordinate read, one error and one erasure is within distance budget by 2e+s<4.

## Two bad reports give a list of size at most two

Interpret a received five-symbol word as a **rainbow graph**: the report selects one edge from each perfect matching. Agreement with address v is exactly its degree in that five-edge graph. The reader within two errors therefore returns the vertices of degree at least three. There cannot be three such vertices, since the sum of degrees on three vertices is at most all five edges plus the three possible internal edges, namely eight. If there are two, they each have degree three, are adjacent, and every selected edge is incident with at least one of them. In particular every ambiguous report at distance two agrees with both addresses in their common coordinate and uses two of the four distinct reporting coordinates for each address.

There are exactly 15·binom(4,2)=90 ambiguous reports; this construction has no overlaps between candidate pairs. The six radius-two balls each contain 51 reports. Thus 126 reports have exactly one address within two errors, and 27 have none. The latter have maximum degree two, so all have distance three to the code. In the round-robin factorization they are exactly 15 rainbow C4 plus a separate edge, and 12 rainbow C5 plus an isolated vertex. Where a trusted follow-up can query a distinguishing coordinate, the two-candidate list is enough for a unique repair.

```js
const F=Array.from({length:5},(_,i)=>[[5,i],[(i+1)%5,(i+4)%5],[(i+2)%5,(i+3)%5]]);
let hist={},shape={};
for(let w=0;w<243;w++){
 let a=w,N=Array.from({length:6},()=>[]);
 for(let i=0;i<5;i++){
  const [x,y]=F[i][a%3]; a=Math.floor(a/3);N[x].push(y);N[y].push(x);
 }
 const d=N.map(z=>z.length), key=d.slice().sort((x,y)=>y-x).join("");
 hist[key]=(hist[key]??0)+1;
 if(Math.max(...d)===2){
  let seen=new Set(),cs=[];
  for(let j=0;j<6;j++)if(!seen.has(j)){
   let s=new Set([j]);for(const x of s)for(const y of N[x])s.add(y);
   for(const x of s)seen.add(x);
   cs.push((Array.from(s).every(x=>d[x]===2)?"C":"P")+s.size);
  }
  const t=cs.sort().join("+");shape[t]=(shape[t]??0)+1;
 }
}
console.log({hist,shape});
```

The structural comparison is to the [marked Ferrers sheet words](zeckendorf-golden-norm-marked-sheet-unimodular-probes.md): the coarser report is deliberately a pair, and the joint bank recovers its lost mark. None of the code bounds applies to unmarked physical pinning, prime carry, or a fourfold residue.
