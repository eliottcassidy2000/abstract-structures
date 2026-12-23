# The order-six Chang residual is unrealizable

A six-symbol code of length seven in which any distinct words agree in exactly one coordinate has at most **26 words**. This closes the possible eight-hole Chang-graph exception in [Gauss's residual theorem](https://github.com/eliottcassidy2000/math/commit/2855b7e4c601e8161fd56459f0de3c376314d6ba). This is an upper bound; no 26-word construction is asserted.

## Edge decomposition forced by a physical code

For p symbols and p+1 coordinates let d_js=p−n_js be the deficit for symbol s at coordinate j, where n_js counts known words. No count exceeds p, since words sharing one coordinate need distinct values in every other coordinate. With k=p²−N missing words the standard counting identity is sum_js C(d_js,2)=C(k,2): expand both sides using sum_j,s C(n_js,2)=C(N,2), which counts each pair of present words once.

At p=6, k=8, if no deficit is one, the identity forces seven groups of four nonzero deficits, all two. Use Gauss's Gram G=2I+A. In the complement H of A, the four symbols within each coordinate form a K4, and for distinct coordinates a pair is an edge of H exactly when it occurs together in a present word. This follows from the cross-coordinate residual Gram entry 1 minus the number of present words containing the pair. The four symbols of a coordinate should not be mistaken for a set of actual word entries: they contribute a separate designated K4.

The positive-deficit symbols chosen by each present word form a clique in H. It has size at most four: the corresponding residual probes are orthogonal of squared norm 2 and have dot product 2 with the common sum vector of squared norm 8; Bessel's inequality gives 2s≤8. Each of the 28 deficit-two symbols occurs in 4 present words, so the 28 words average four such symbols and all attain four. Thus the 7 coordinate cliques and 28 present-word cliques partition the 210 edges of H into 35 edge-disjoint K4s. All cross-coordinate edges are covered exactly once because no two present words agree in two coordinates.

That decomposition is impossible in all four graph types with parameters (28,12,6,4). The exact-cover branch counts are below. In the three Chang graphs unit propagation alone suffices; in the triangular graph 52 nodes suffice. Represent the variants by the usual [Chang switching sets](https://aeb.win.tue.nl/drg/graphs/Chang.html) in T(8), with the empty switching set for T(8).

| Switching set | K4s in the complement | Exact-cover nodes | Decompositions |
|---|---:|---:|---:|
| 4 disjoint edges | 73 | 2 | 0 |
| 8-cycle | 65 | 8 | 0 |
| triangle + pentagon | 65 | 18 | 0 |
| empty | 105 | 52 | 0 |

## The other hole patterns

If a 28-word code has a singleton deficit, the [singleton peeling lemma](https://github.com/eliottcassidy2000/math/commit/7574394e8e3cedbce2e2a94034b691b38fc511c1) extends it to 29 words, then all the way to 36. A complete code is an affine plane of order six, known not to exist by the projective-plane Bruck–Ryser obstruction. Alternatively the standard full completion consequence for k≤p+1 is exactly the cited lemma. Thus 28 words are impossible with or without a singleton. At 27 words, k=9; if no singleton exists, at each coordinate the minimum number of deficit-pairs is 6, attained by 3+2+2+2. This would give at least 42 deficit-pairs instead of C(9,2)=36. A singleton therefore extends to the impossible 28-word case. A larger code cannot exist because it would have a 27-word subcode.

## Exact-cover replay

```js
const E=[]; for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)E.push([i,j]);
const edge=(i,j)=>E.findIndex(e=>e.includes(i)&&e.includes(j));
const cycle=v=>v.map((x,i)=>edge(x,v[(i+1)%v.length]));
const switches=[[0,2,4,6].map(i=>edge(i,i+1)),cycle([0,1,2,3,4,5,6,7]),
                [...cycle([0,1,2]),...cycle([3,4,5,6,7])],[]];
for(let t=0;t<4;t++){
 const C=new Set(switches[t]);
 const non=(i,j)=>!(Number(E[i].some(x=>E[j].includes(x))) ^ Number(C.has(i)!==C.has(j)));
 const ix=Array.from({length:28},()=>[]), rows=[];
 for(let i=0;i<28;i++)for(let j=i+1;j<28;j++)if(non(i,j)){ix[i][j]=rows.length;rows.push([]);}
 let q=0,nodes=0,solutions=0;
 for(let a=0;a<28;a++)for(let b=a+1;b<28;b++)if(non(a,b))
 for(let c=b+1;c<28;c++)if(non(a,c)&&non(b,c))
 for(let d=c+1;d<28;d++)if(non(a,d)&&non(b,d)&&non(c,d)){
   const I=[ix[a][b],ix[a][c],ix[a][d],ix[b][c],ix[b][d],ix[c][d]];
   const mask=I.reduce((s,i)=>s|(1n<<BigInt(i)),0n);
   q++; for(const i of I)rows[i].push(mask);
 }
 function visit(left){
   nodes++; if(!left){solutions++;return;}
   let branch=[];
   for(let i=0;i<rows.length;i++)if((left>>BigInt(i))&1n){
     const here=rows[i].filter(mask=>(mask&left)===mask);
     if(!here.length)return;
     if(!branch.length||here.length<branch.length)branch=here;
   }
   for(const mask of branch)visit(left^mask);
 }
 visit((1n<<BigInt(rows.length))-1n);
 if(rows.length!==210||q!==[73,65,65,105][t]||nodes!==[2,8,18,52][t]||solutions)throw Error(t);
}
```

Three archive bridges: the [Clebsch cut-space model](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143) motivates reconstructing the whole switching cut; the [Petersen J(5,2) complement](https://github.com/eliottcassidy2000/math/commit/a7e12909dcd970f0080bc68d85ed3a9392148472) is the smaller disjoint-pair board; the [seven-versus-eight pair-parity trades](https://github.com/eliottcassidy2000/math/commit/0f306e1bbeb6df47afd7809a8ed96ef79a88bbf7) explain why the pair-coverage register retains more than a Gram spectrum. The obstruction here uses exact integer pair coverage, not only its parity.
