# Literal Rule 90 projective signature tables and sharp pair-read tariffs

Extends the [Fano parity fixture](https://github.com/eliottcassidy2000/math/commit/591190bcf138243197d80a2b3b478a8665b9ef03) and its zero-sum component reduction. This models independent unknown input bits and exact parity outputs. It does not certify integer magnitudes or prime adjacency.

## Full signature table from a single start

For d≥2 set s=2^d−1 and use s input positions j=0,...,s−1. All d observations start at 0; their depths are t_i=s−2^i for i=0,...,d−1. By Lucas, the coefficient of input j in observation i is one exactly when j_i=0. The column at j is therefore the d-bit complement of j. The columns run through every nonzero F_2^d vector once, in descending numerical order. The omitted zero signature would be at j=s. These d observations have rank d, so unrestricted linear queries need d and individual input reads need s.

## Arbitrary pair XORs cost ceil(2s/3)

The target forms are determined by a pair-query graph exactly when the XOR of signature vectors inside each connected component is zero, because the unseen differences are constant on each component. Zero-sum components have size at least three: no zero columns or repeated columns. Thus at least s−floor(s/3) pair edges are needed. Achieving this uses the classical spread mechanism, here with a literal Rule 90 table.

If d is even view F_2^d as a vector space over F_4. Its F_4-lines partition all nonzero vectors into triples whose XOR is zero. If d is odd split V=U⊕W with dim U=3 and dim W=d−3 even. The nonzero vectors in U can be split into a three-point line and its four-point zero-sum complement. Partition W\{0} by F_4-lines. For each line with three nonzero points w1,w2,w3, and all x∈U, take the disjoint triples
  (x,w1), (Lx,w2), ((I+L)x,w3),
where L is multiplication by a nontrivial element of F_8 under an identification U≅F_8. Both L and I+L are invertible, giving a disjoint cover of all three fibers. Thus exactly one four-block is used in odd dimension; all other blocks are triples. A tree per block attains the bound. The all-zero transcript lower bound also covers adaptive worst-case pair reads.

## Adjacent pairs cost s−2^(d−2)

In the literal descending column order, adjacent-only graphs have interval components. A cut between components is valid exactly where the prefix XOR is zero: component XORs are differences of consecutive prefix XORs. The whole column XOR is zero, so a descending prefix is zero iff the complementary ascending prefix is zero. For positive j the XOR of 1 through j is j,1,j+1,0 at j≡0,1,2,3 mod4, respectively. Positive zero prefix lengths are therefore 3,7,...,s, exactly 2^(d−2) of them. Cut at all corresponding internal boundaries, and only there. At dimension 4 this requires 11 adjacent-pair bits instead of 10 arbitrary pairs; at dimension 6 it is 47 versus 42. This is a geometric locality penalty, not a deficiency of the rank calculation.

With one announced erasure (and no wrong answers) the exact arbitrary-pair cost is s. A singleton difference changes the requested outputs, so every vertex must have degree ≥2. An s-cycle attains the bound: deleting one edge leaves it connected, and the total signature XOR vanishes. This requires distinct pair reads and uses no anchor. Adjacent-only graphs cannot tolerate an erasure because the first input has only one incident legal edge.

Exact passes at dimensions 2 through 12:
```js
for(let d=2;d<=12;d++){
 const K=(d%2)?3:0,S=(1<<d)-1,groups=[];
 const a=x=>{let y=0;for(let i=0;i<d-K;i+=2){let z=(x>>i)&3;y|=[0,2,3,1][z]<<i;}return y;};
 const mul=x=>((x<<1)&7)^((x&4)?3:0);
 if(K)groups.push([1,2,3],[4,5,6,7]);
 for(let q=1;q<1<<(d-K);q++){
   const t=a(q),v=q^t;if(q>Math.min(t,v))continue;
   for(let x=0;x<1<<K;x++){let t0=K?mul(x):0;groups.push([(q<<K)|x,(t<<K)|t0,(v<<K)|(x^t0)]);}
 }
 const set=new Set;
 for(let g of groups){if(g.reduce((a,b)=>a^b,0))throw Error("sum");for(let x of g){if(set.has(x))throw Error("duplicate");set.add(x);}}
 if(set.size!==S||groups.length!==Math.floor(S/3))throw Error("spread");
 let y=0, z=0;
 for(let j=0;j<S;j++){
  let v=0;for(let k=0;k<d;k++){const depth=S^(1<<k);if((j&depth)===j)v|=1<<k;}
  if(v!==(S^j))throw Error("Pascal");y^=v;if(!y)z++;
 }
 if(z!==1<<(d-2))throw Error("path");
}
```

## Historical connections
- [October partial-spread port compression](https://github.com/eliottcassidy2000/math/blob/561e458813b2dec430037f8ae56371de1d6cae58/05-knowledge/results/session87_four_vertices_enumeration_20261028/BLOCK_COMPRESSION.md): disjoint subspace images certify a one-active-block decoder. Here the same spread mechanism certifies disjoint zero-sum read components, and a single four-block repairs odd rank.
- [December fourth-power lift 21→63](https://github.com/eliottcassidy2000/math/blob/e656f840591cc64ccc1bb15200e1a17258516a7a/05-knowledge/results/zsigmondy_quartic_tetrahedral_63_20261201/README.md): actual CRT phase addresses survive a lift even when the Jacobi observer loses a sign. For the separate six-dimensional read table, 63 physical signatures partition into 21 named zero-sum lines, not 21 congruence classes of the tournament lift.
- [July plateau decorrelation](https://github.com/eliottcassidy2000/math/blob/022ad9c714b529f3215f53e3b0e8aa4823bc03ca/07-reflections/the-wall-was-a-decorrelation-both-sides-have-zero-mean-kps-S127.md): centering is the first cancellation, not yet a quantitative bound. Here total XOR zero gives global feasibility, but only locally zero prefixes permit free breaks of the adjacent read bank.
