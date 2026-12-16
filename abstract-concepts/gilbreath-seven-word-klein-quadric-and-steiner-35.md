# Thirty-five half-guard words as the lines of a Steiner system

The [half-guard multiplicity result](https://github.com/eliottcassidy2000/abstract-structures/blob/59c5194742d877ba94219040de295de77d45260c/abstract-concepts/gilbreath-half-guard-extremal-orders-exact-multiplicities.md) counts 35 seven-letter schedules with four failures and three passes. The historically unrelated [Steiner-system archive](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/05-knowledge/results/steiner_deep_s208.out#L22-L27) has 35 blocks in any STS(15). For the projective STS(15) there is a real dictionary, using the known [eight-point model of the Klein quadric](https://cage.ugent.be/geometry/Files/449/Klein.pdf). It carries the 35 exact synthetic costs onto the 35 lines of PG(3,2). The ten cheapest schedules then miss **exactly one point-star and one plane**, and the exceptional point is **not** on the exceptional plane.

## The dictionary

Adjoin a marked eighth address to the seven schedule positions. A schedule gives its three pass addresses plus the mark, hence a four-subset. In the even-weight subspace of F2^8 modulo the all-ones vector, complementary four-subsets agree. The quadratic form q([v])=wt(v)/2 mod 2 has polarization equal to intersection parity. Its radical before quotienting is exactly the all-ones line, and it is split after quotienting: the affine linear functions on F2^3 give the three-dimensional singular subspace modulo constants. Thus these classes are precisely the 35 nonzero singular points of Q⁺(5,2). On Λ²F2⁴ the split Pfaffian q has as its nonzero zeros precisely the decomposable two-vectors, or the 35 projective lines. The marked address selects one representative of each complementary pair, so the schedule-to-quadric step is canonical; the identification with a particular projective model still needs an isometry.

The 30 labeled Fano planes on the seven addresses correspond to the 30 generators of the Klein quadric (15 stars and 15 plane-line families). One way to see this is to use any Fano plane to label the seven addresses by the nonzero elements of F2³ and the added address by zero. Its seven triples give the seven nonzero vectors of the singular three-space from affine linear functions. Distinct Fano line sets give distinct generators, and PG(3,2) has 15 points and 15 planes. The even and odd relabelings of a chosen Fano plane give the two families, because the induced S8 action on the standard eight-point model interchanges the families under an odd permutation. The computed intersection spectrum in each family is the same, so the result does not depend on naming which family is which.

## What the half-guard costs see

The archived [five-state recurrence](https://github.com/eliottcassidy2000/math/blob/77eb2a25e4373b239c24290c3c6231e1f005e476/research/gilbreath-half-guard-optimal-cost-spectrum-by-counts.md) assigns excesses 0,2,3,4 with multiplicities 10,14,8,3. On the seven pass triples forming Fano lines in Singer order (label time slots in scan order by powers of z in F2[z]/(z³+z+1)), the excess multiset is four 2s and three 3s. Thus that natural cyclic Fano generator contains neither extreme.

Across all 15 generators of either family, the counts meeting the cheapest ten lines in 0,1,2,3,4 lines are respectively 1,4,6,2,2. The two empty generators are disjoint as Klein point sets. Opposite-family generators intersect in three Klein points exactly when the projective point lies on the projective plane, so the two empty objects form a nonincident point-plane pair. The replay proves these finite cost statistics and checks the parity split on every labeling.

This is an exact geometric encoding of seven-letter synthetic schedules, not an STS(15)-wide claim or a constraint on consecutive-prime wall failures.

```js
const T={A:[["B",0],["C",2]],B:[["B",0],["D",3]],C:[["A",0],["A",0]],D:[["E",0],["A",-1]],E:[["B",0],["E",1]]};
const A=[1,2,4,3,6,7,5], line=[], h={};
for(let m=0;m<128;m++)if(m.toString(2).replace(/0/g,"").length===3){
 let x=0,s="A",M=0;
 for(let i=0;i<7;i++){const P=(m>>i)&1;if(P)x^=A[i];const [t,k]=T[s][1-P];s=t;M+=k;}
 h[m]=M-4;if(!x)line.push(m);
}
const systems=new Map;
function rec(p,r){if(r.length){for(const j of r)rec([...p,j],r.filter(x=>x!==j));return;}
 const L=line.map(m=>p.reduce((a,j,i)=>a|((m>>i&1)<<j),0)).sort((x,y)=>x-y);
 const key=L.join();let parity=0;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)parity^=Number(p[i]>p[j]);
 if(systems.has(key)&&systems.get(key).parity!==parity)throw Error('parity');
 systems.set(key,{L,parity});
}rec([],Array.from({length:7},(_,i)=>i));
function histogram(L){return [0,2,3,4].map(v=>L.filter(m=>h[m]===v).length);}
const pencil=histogram(line), dist=[];
for(let p=0;p<2;p++){
 const d={};for(const {L,parity} of systems.values())if(parity===p){const k=histogram(L).join();d[k]=(d[k]??0)+1;}dist.push(d);
}
const mins=[];for(let i=0;i<2;i++){
 const d={};for(const {L,parity} of systems.values())if(parity===i){const k=histogram(L)[0];d[k]=(d[k]??0)+1;}mins.push(d);
}

if(JSON.stringify(pencil)!=="[0,4,3,0]")throw Error(pencil);
if(systems.size!==30||mins.some(d=>JSON.stringify(d)!=='{"0":1,"1":4,"2":6,"3":2,"4":2}'))throw Error(mins);
const empty=[...systems.values()].filter(({L})=>histogram(L)[0]===0);
if(empty.length!==2||empty[0].L.some(m=>empty[1].L.includes(m)))throw Error(empty);

```
