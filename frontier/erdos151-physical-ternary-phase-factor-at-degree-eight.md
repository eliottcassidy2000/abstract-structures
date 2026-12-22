# The first nonbinary phase factor is physically realizable at degree eight

This extends [the binary-factor 2-core rule](https://github.com/eliottcassidy2000/math/commit/ebb1fc315c03fecd3efe3e8937ef6b2f7d207541) and [Gauss's two-variable projections](https://github.com/eliottcassidy2000/math/commit/27e1711a65e5cad9cddff0a90bb725ee1a0182de). A three-page rail projected to exactly three named independent component phases is either free, a signed equality on two phases, or a signed ternary NAE relation. The latter occurs even as the exact legal frozen-spoke relation of a physical K4-free host of degree eight, not just after choosing a proper-color subbank.

## Physical example

Use adjacent centers U,V with shared exterior sites A,B,C. Make the exterior link of U the directed cycle A->p->q->B->r->s->A together with the directed path q->C->r. Its base colors at A,B,C are (1,0,0). Make the exterior link of V the directed cycle A->P->B->Q->A plus isolated C, with base colors at A,B,C equal to (1,1,0). The private sites p,q,r,s,P,Q are distinct; the two links share only A,B,C. The exterior graphs are bipartite within each link. Their union is triangle-free, since a triangle meeting both private sets would require an edge between the private sets, and the common sites are independent. Freeze each exterior edge to its directed head's base color in its own link. This makes every gauged spoke comparison monotone along the arc. The first link is strongly connected; the second has one nontrivial SCC and the isolated site. The complete legal spoke states are therefore the three named component phases x,y,z, and the two rail words are
```
 (1 xor x, x, x), (1 xor y, 1 xor y, z).
```
Exactly 000 and 111 give both a 00 and an 11 column; they are forbidden, and all six other assignments extend across the rail. The host has 11 vertices, 25 edges, and maximum degree eight. It is K4-free: one-center K4s would require triangles in the corresponding link, and two-center K4s would require adjacent shared sites. Thus the first genuinely ternary phase relation cannot be excluded by the degree or K4-free constraints alone. There is no claim that arbitrary networks of these factors admit physical simultaneous realization.

## Complete 3-variable transfer replay

For the local phase model enumerate the five set partitions per endpoint, all 64 base bit patterns, all three-element selections of distinct phases, and all assignments of remaining phases. Count the projected 8-bit allowed masks. This gives 6,880 free, 240 pair-XOR, and 1,200 signed NAE projections. No mixed two-clause relation appears.
```js
const ps=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[0,1,2]], counts={};
for(const L of ps)for(const R of ps){
  const at=[...L,...R.map(i=>i+1+Math.max(...L))], v=1+Math.max(...at);
  for(let a=0;a<v;a++)for(let b=a+1;b<v;b++)for(let c=b+1;c<v;c++)
  for(let base=0;base<64;base++){
    let mask=0;
    for(let x=0;x<1<<v;x++){
      let seen=0;
      for(let i=0;i<3;i++){
        const u=(x>>at[i]^base>>i)&1,w=(x>>at[i+3]^base>>(i+3))&1;
        if(u===w)seen|=1<<u;
      }
      if(seen!==3)mask|=1<<((x>>a&1)+2*(x>>b&1)+4*(x>>c&1));
    }
    counts[mask]=(counts[mask]||0)+1;
  }
}
console.log(counts);
```

Fresh archive comparisons: [Lucas three-bit seam transport](https://github.com/eliottcassidy2000/math/commit/4bdb72ed2ed88f217ce12fd00cf10bc589bf680e) keeps a genuine three-coordinate boundary; [ternary-pencil fault budgets](https://github.com/eliottcassidy2000/math/commit/3928095efacc4b00372b6d8d77d006280d88237d) distinguish named witnesses over the same carrier; [two-lie terminal-count budget](https://github.com/eliottcassidy2000/math/commit/e82969c8cfed57cf78fb8dd4bdf6bdc6c9ce10de) distinguishes terminal information from adaptive access. The new observation is about the phase factor grammar, not a resolution of #151.
