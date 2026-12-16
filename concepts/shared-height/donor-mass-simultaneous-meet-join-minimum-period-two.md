# Smallest period-two donor chart whose mass cap breaks both lattice operations

For every integer base B≥3, the minimum number of vertices in a simple strongly connected period-two affine donor chart with a single arc-label mass cap breaking both meet and join in one marked orbit is **B+4**. At this order the minimum number of directed arcs is **3B+4**. Both minima are attained at label span B.

This sharpens the [two-operation construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e14e216b9af128b65089e8586b8a00c622161324/sources/bombieri-lang-donor-mass-caps-neither-lattice-operation.md). The independent [meet-only minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ffaef4512eaa032a75b203ea1522c66f79b7a22/sources/bombieri-lang-donor-arc-mass-first-meet-failure-period-two.md) gives the same vertex floor. The construction below attains it for both failures at once and also attains the arc floor. Unlike the [two-height comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/f1657dee5bb7d753f45584ccab74fa14233a1b99/concepts/shared-height/carry-poset-opposite-mass-truncations.md), there is only one mass function.

## Lower bounds

Within a marked fractional orbit, changing integer carry h_v changes total mass by w_v h_v, with w_v = B·outdegree(v)−indegree(v). If two accepted lifts have rejected meet, each must have a negative-weight vertex on its exclusive change support relative to the meet. These supports are disjoint even if carry heights exceed one. Thus at least two distinct vertices have negative weights. Each has indegree at least B+1.

If the negative vertices are on opposite shores, order is at least 2B+2>B+4. Otherwise the other shore has at least B+1 vertices. At order ≤B+4, if the negatives are alone on their shore, the other shore has B+1 or B+2 vertices. Each negative has exactly one outgoing arc because 2B>B+2. Those two arcs cannot meet the positive indegree requirement of the other shore. This proves the order floor and forces a split 3 by (B+1) at equality. Now 2(B+1) arcs enter the two negative vertices, at least one enters the third left vertex, and at least B+1 enter the right shore. This gives 3B+4, with no double counting.

## Sharp simultaneous witness

Left vertices are p,a,b; right vertices r₀,…,r_B. Every right vertex points to a and b. Add a→r₀, b→r₁, r₁→p, and p→r_i for 2≤i≤B. The graph is strong and has a two-cycle, hence period two. Take fractional parts 1/(B²−1) on the left and B/(B²−1) on the right, so each left digit is zero and each right digit is one. The binary carry implication along any arc is exactly that a right carry requires the adjacent left carry.

The baseline mass is 2B+3. The weights of p,a,b,r₀ are B²−B−1, −1, −1, 2B−1, respectively. The right bit r₀ requires a and b, but not p. Let the cap be B²+B+1. The lifts {p,a} and {p,b} have exactly this mass, but their meet {p} exceeds it by one. For join failure use {p,a} and {r₀,a,b}; the second has mass 4B, at most the cap for B≥3. Their union exceeds the cap by 2B−2. In particular at B=3 this is a seven-vertex, thirteen-arc example at cap 13, with rejected meet 14 and rejected join 17.

This is an exact affine-chart construction, not a claim about the original Lean coefficient gate or absolute descent.

```js

for(let B=3;B<=20;B++){
 const p=0,a=1,b=2,r=i=>i+3,V=B+4,A=[];
 for(let i=0;i<=B;i++)A.push([r(i),a],[r(i),b]);
 A.push([a,r(0)],[b,r(1)],[r(1),p]);for(let i=2;i<=B;i++)A.push([p,r(i)]);
 const check=v=>{if(!v)throw Error("base "+B);};
 check(A.length===3*B+4&&A.every(([u,v])=>(u<3)!==(v<3)));
 for(let x=0;x<V;x++){const G=new Set([x]);for(let i=0;i<V;i++)for(const [u,v]of A)if(G.has(u))G.add(v);check(G.size===V);}
 const f=x=>x<3?1:B,den=B*B-1;
 function mass(...H){
  let z=0;for(const [u,v]of A){
   const k=(B*f(u)-f(v))/den+B*Number(H.includes(u))-Number(H.includes(v));
   check(Number.isInteger(k)&&k>=0&&k<=B);z+=k;
  }return z;
 }
 const cap=B*B+B+1;
 check(mass(p,a)===cap&&mass(p,b)===cap&&mass(p)===cap+1);
 check(mass(r(0),a,b)<=cap&&mass(p,a,b,r(0))>cap);
}

```
