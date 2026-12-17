# Two wrong readings on the Pascal tetrahedron: 14 fixed or 10 adaptive

Use the [marked tetrahedral read model](https://github.com/eliottcassidy2000/math/blob/5768862c3be4521083aad242def9eba94e7d53d9/research/gilbreath-pascal-tetrahedral-component-exact-read-budgets.md): the component is known and the hidden shape is an edge of K₄. Include each of the four distinct triple coefficient probes, and one coefficient and one output representative for each edge-equality probe. This gives **16 distinct physical addresses**, no rereads. Complement answers if needed to make equal logical probes have the same convention. Allow at most two adversarial wrong bits across the entire transcript.

The exact fixed budget is **14**, with **12 labelled optimal banks**. The exact worst-case adaptive budget is **10**. These are mixed-bank results with exactly the inventory stated, not a bound with unlimited replicated addresses.

## Fixed proof

To correct two wrong answers, code distance must be at least five. In the full inventory adjacent hidden edges give distance six: two triple probes and their four equality representatives. Opposite hidden edges give eight: all four triple probes and four equality representatives.

If two omitted probes include a triple, some adjacent edges are separated by both omitted probes. For two triples choose the two edges through a third vertex and the two named vertices; for a triple naming vertex v and an equality for edge e, choose an edge adjacent to e with opposite incidence at v. This leaves distance four. Two omitted equality representatives on the same edge or on adjacent edges also reduce some adjacent distance to four. The only allowable double omissions are one equality representative from each of two opposite edges. They reduce adjacent distance by at most one and opposite distance by at most two, and three omissions are impossible. The three opposite pairs and two physical choices on each edge give 12 banks.

## Adaptive proof by exact finite decision replay

For a transcript keep three disjoint candidate masks a,b,c, meaning the candidate has used zero, one or two discrepancies. A yes/no read partitions each mask into matches and mismatches; mismatches move to the next mask, except those from c are dropped. Addresses of the two types of equality copy are interchangeable for future questions, so track remaining multiplicity 0,1,2 for each and a flag for each distinct triple. This compression preserves the no-reread rule on physical addresses. The exact decision test tries every available probe and accepts iff both answer branches can finish within the remaining budget.

At depth q the disjoint transcript packing bound is |a|(1+q+q(q−1)/2)+|b|(1+q)+|c|≤2^q. This pruning remains valid in adaptive trees: pad each leaf with a formal binary continuation, and for a fixed candidate every allowed set of error positions produces a distinct full transcript. The replay is:
~~~js
const E=[3,5,6,9,10,12];
const masks=[1,2,4,8,16,32,...[7,11,13,14].map(t=>
  E.reduce((s,e,i)=>s|((t&e)===e?1<<i:0),0))];
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const mem=new Map();
function can(a,b,c,R,q){
  if(pop(a|b|c)<=1)return true;
  if(q<=0||pop(a)*(1+q+q*(q-1)/2)+pop(b)*(1+q)+pop(c)>2**q)return false;
  const key=a+64*b+4096*c+262144*R+17179869184*q;
  if(mem.has(key))return mem.get(key);
  for(let i=0;i<10;i++){
    const w=i<6?1<<(2*i):1<<(i+6);
    const avail=i<6?((R>>(2*i))&3):(R&w);
    if(!avail)continue;
    const m=masks[i], l=63^m;
    if(can(a&m,(b&m)|(a&l),(c&m)|(b&l),R-w,q-1)
       &&can(a&l,(b&l)|(a&m),(c&l)|(b&m),R-w,q-1)){
      mem.set(key,true);return true;
    }
  }
  mem.set(key,false);return false;
}
const full=2730+15*4096;
if(can(63,0,0,full,9)||!can(63,0,0,full,10))throw Error("budget");
~~~
Every yes/no mask is determined by the stipulated physical probes, and the minimizing choices in the accepted recursion give the strategy. Three wrong bits are impossible to correct even adaptively in this inventory: take two adjacent edges and on their six separating addresses assign three answers to agree with each edge; on all other addresses the edges agree. This full-bank assignment remains plausible under either hypothesis along any adaptive path.

Archive links: [the plateau endpoint overlap law](https://github.com/eliottcassidy2000/abstract-structures/blob/4c0ae6303f23f42a281e4d012a5dc20c7c03a57c/research/gilbreath-pascal-plateau-endpoint-exact-extremizer-census.md) uses marked intersections; here opposite pairs control omissions. [Forced low-bit dilation](https://github.com/eliottcassidy2000/abstract-structures/blob/2de70ea645645e9bb4128a1b53346cd69148b511/research/gilbreath-pascal-dilation-forces-tensor-at-strict-breakpoints.md) changes the physical inventory without changing the hidden shape. [The finite wall cumulant budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cc00c07fc1e56d20cd1c3a4a84d1f90e08645400/research/artin-wall-finite-cumulants-sharp-profile-budget.md) is an exact-read problem with unknown multiplicity rather than adversarial bit errors. This tetrahedron calculation neither identifies an unknown component nor asserts a prime realization.
