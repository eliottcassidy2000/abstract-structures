# Any 21-board signed seven-wheel must be a set with trivial affine monomial symmetry

A signed seven-wheel is an equally weighted list in F₇³ for which every nonzero direction in {−1,0,1}³ has a uniform read. There are 13 projective signed directions. The [28-board construction](https://github.com/eliottcassidy2000/math/blob/cf9119630bd3bc3bf5cf8588090c4e855a92de3e/research/prouhet-signed-seven-wheel-28-board-witness.md) leaves only sizes 21 and 28 for the optimum, and excludes centrally symmetric size 21. We strengthen the latter: any size-21 solution has **no duplicate points and no nonidentity affine symmetry of the form x ↦ aDPx+b**, where a is a common nonzero scalar, D is diagonal with entries ±1, and P is a coordinate permutation. This is a restriction on the open 21-board case, not a proof of impossibility.

## Two short counting arguments

Each of the 13 directions has exactly three boards in each bin. Every difference of two distinct boards is annihilated by at least one signed direction: the eight subset sums of three coordinates cannot be distinct modulo seven. If a point is repeated twice or more, the other board occurrences all need a slot in one of its 13 bins, each with capacity at most one. There are 19 other occurrences if the point occurs twice, already too many; if it occurs three times all capacities are zero. Thus a solution is a set.

A nontrivial translation would give an orbit containing an entire affine line. One signed form annihilates the line direction, so a bin then has at least seven boards, a contradiction.

A noncentral affine involution with signed monomial linear part can be centered at a fixed point (take the midpoint of any two-point orbit). Its linear part has a signed eigenform at eigenvalue +1 and another at −1: use coordinate forms for diagonal actions, and sum/difference forms on a swapped pair. The anti-invariant form shows every fixed board is in a single bin, so there are at most three fixed boards. But all seven bins of the invariant form have odd size and are individually invariant; each must contain a fixed board. Contradiction. In the full scalar-monomial group an involution can always be written with common scalar ±1, because there is at least one unswapped coordinate and its eigenvalue is ±1. Central inversion is the case already excluded by the pinned preceding result.

## Exact order-three check

Translation to a fixed point is possible by averaging three orbit points. Up to signed monomial conjugacy and taking inverses, linear order three has just these three cases:

1. scalar multiplication by 2;
2. cyclic permutation P(x,y,z)=(y,z,x);
3. 2P.

Indeed the permutation part has order one or three. For a three-cycle, choose the common scalar so its cube is 1 by absorbing −1 into all coordinate signs. The three signs then have product +1, so a signed diagonal change removes them. Interchanging two coordinates reverses the cycle and combines with inversion to replace scalar 4 by 2.

A set invariant under one of these maps is a union of whole orbits. The exact replay exhausts all bin-feasible such choices and gives the following node counts, with no full selection:

| Map | Nodes | Largest partial selection reached |
|:--|--:|--:|
| 2I | 5,004 | 15 |
| P | 3,543 | 12 |
| 2P | 43,014 | 15 |

The largest size column describes the search traversal, not an optimal packing bound. Bin deficits decide the pivot: some still-available orbit covering the pivot bin must occur in every completion. Branch on the first such orbit, excluding earlier options in subsequent branches. Whenever the sum of still-available contributions is below a bin's deficit, no completion can exist.

The affine scalar-monomial group has order 7³·144 (six scalars times 48 signed permutations, divided by their intersection of size two). A nontrivial stabilizer would have an element of order 2, 3 or 7 by Cauchy's theorem. The order-7 case must be a translation because the linear group has order prime to seven. All cases are excluded.

## Replay

```js
const mod=x=>(x+14)%7;
const D=[];
for(let i=1;i<27;i++){
  const d=[i%3,Math.floor(i/3)%3,Math.floor(i/9)%3].map(t=>t===2?-1:t);
  if(d.find(Boolean)===1)D.push(d);
}
const B=[];
for(let x=0;x<7;x++)for(let y=0;y<7;y++)for(let z=0;z<7;z++)B.push([x,y,z]);
const key=([x,y,z])=>49*x+7*y+z;
const A=B.map(a=>D.map((d,i)=>7*i+mod(d.reduce((q,v,j)=>q+v*a[j],0))));
function run(F){
  const seen=new Set(), O=[];
  for(let i=0;i<343;i++)if(!seen.has(i)){
    let u=i, size=0; const M=new Map();
    do{
      seen.add(u);size++;
      for(const e of A[u])M.set(e,(M.get(e)??0)+1);
      u=key(F(B[u]));
    }while(u!==i);
    O.push({size,marks:[...M]});
  }
  const f=Array(91).fill(3), dead=new Int16Array(O.length);
  const hit=Array.from({length:91},()=>[]);
  O.forEach((o,j)=>o.marks.forEach(([a,b])=>hit[a].push([j,b])));
  let nodes=0,max=0;
  function visit(n){
    nodes++;max=Math.max(max,n);
    if(n===21)return true;
    let piv=null,best=Infinity;
    for(let i=0;i<91;i++)if(f[i]){
      const H=hit[i].filter(([j,w])=>!dead[j]&&w<=f[i]);
      if(H.reduce((s,[j,w])=>s+w,0)<f[i])return false;
      if(H.length/f[i]<best){best=H.length/f[i];piv=H;}
    }
    const banned=[];
    for(const [j] of piv){
      if(dead[j])continue;
      dead[j]++;
      const log=[];
      for(const [a,b] of O[j].marks){
        f[a]-=b;
        for(const [k,v] of hit[a])if(v>f[a]){dead[k]++;log.push(k);}
      }
      if(visit(n+O[j].size))return true;
      for(const k of log)dead[k]--;
      for(const [a,b] of O[j].marks)f[a]+=b;
      banned.push(j);
    }
    for(const j of banned)dead[j]--;
    return false;
  }
  return [visit(0),nodes,max];
}
const T=[
  run(([x,y,z])=>[2*x%7,2*y%7,2*z%7]),
  run(([x,y,z])=>[y,z,x]),
  run(([x,y,z])=>[2*y%7,2*z%7,2*x%7])
];
if(JSON.stringify(T)!==JSON.stringify([[false,5004,15],[false,3543,12],[false,43014,15]]))
  throw Error(JSON.stringify(T));
```

## Archive transfers

- [Fano packing notes](https://github.com/eliottcassidy2000/math/blob/7207e482906555e51f7315f95ef5b63c5349bb62/07-reflections/sphere-packing-eight-twentyfour.md): the seven-point Fano plane is a binary incidence structure. Its pair-to-line uniqueness is a good countercheck here: our thirteen signed lines live in the dual of F₇³, and a difference can repeat collisions. The proof uses the eight subset sums, not a Fano identification.
- [Tournament walk reciprocity](https://github.com/eliottcassidy2000/math/blob/df078aaa66a0218fcef8e93913af750f4f2b472e/01-canon/theorems/THM-924-walk-reciprocity.md): split into even and odd responses under a reflection. Here the even forms force seven fixed points and an odd form caps them at three. Both types of response must be retained.
- [The 56 oriented matching kernels](https://github.com/eliottcassidy2000/math/blob/65acc13d91814cdf4621d7bf7d8be54af5719048/05-knowledge/results/free_bits_seven_fiftysix_20261028/FIFTYSIX.md): retain the fixed line and address ports of an order-three action before taking the orbit quotient. Here cycle, scaled cycle and scalar have different orbit structures; checking only the rotation that constructed 28 would miss inequivalent actions.

The next search can work with simple 21-point sets and discard all affine monomial stabilizers. This supplies no estimate for prime-weighted boards or the Hardy–Littlewood triangle deficit.
