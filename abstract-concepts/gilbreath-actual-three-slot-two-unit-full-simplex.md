# All six points of a two-unit overlap simplex occur on consecutive primes

Extends the [one-unit full prime simplex](https://github.com/eliottcassidy2000/math/blob/45953a903d93000fd346304cdfe2baa6b5bdb01f/research/erdos-gilbreath-actual-three-gap-full-simplex-and-interval-budget.md) and addresses the actual multi-unit question in [Euclid's interval-bank note](https://github.com/eliottcassidy2000/math/blob/aea67cf7d13284a3a11a2ca4bebfd8b266e3dc80/research/euclid-gilbreath-multiunit-simplex-interval-cut-fault-budgets.md). In all six cases the half-gap tape is h_i=b_i+3w_(i mod 3), where b=(1,2,1,6,2,1) and w is a weak composition of 2 into 3 slots. All rolling three-half-gap sums are (10,15,15,15), and ordered prime residues modulo 6 are (5,1,5,1,1,5,1).

| w | first prime | last prime | half-gap apex |
|---|---:|---:|---:|
| 002 | 40847 | 40897 | 0 |
| 200 | 207953 | 208003 | 2 |
| 101 | 399719 | 399769 | 0 |
| 011 | 478811 | 478861 | 1 |
| 110 | 530693 | 530743 | 3 |
| 020 | 908861 | 908911 | 0 |

Subtract consecutive rolling-sum equations to derive period three, and then use the residue step three and the positivity floors (each slot has a baseline representative in {1,2}). Thus the full candidate set before prime verification is exactly these six compositions. Traverse every integer in each indicated interval to verify prime adjacency by trial division. This model does not promise a common parity triangle: three is odd, and equal residues modulo six are not equal half-gap residues modulo two.

Each contiguous-span query is constant or one coordinate w_i (possibly complemented and translated), because the only proper cyclic intervals have lengths one and two. Every one-coordinate read admits differing apexes in some answer fiber; any two determine w. Thus two fixed or adaptive reads are sharp without faults. Three distinct read types suffice for one known erasure and are necessary since two can leave only one. One silent lie is impossible with just one copy of each type, since 200 and 110 differ in exactly two coordinate answers and have different actual apexes. This does not rule out redundant physically distinct spans.

Exact check:
```js
const pf=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const D=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
for(const [p,w,k] of [[40847,[0,0,2],0],[207953,[2,0,0],2],[399719,[1,0,1],0],[478811,[0,1,1],1],[530693,[1,1,0],3],[908861,[0,2,0],0]]){
 const ps=Array.from({length:51},(_,i)=>p+i).filter(pf);
 const h=ps.slice(1).map((n,i)=>(n-ps[i])/2);
 if(String(h)!==String([1,2,1,6,2,1].map((b,i)=>b+3*w[i%3])))throw Error(p);
 if(String(ps.map(x=>x%6))!="5,1,5,1,1,5,1")throw Error("phase");
 if(String(h.slice(2).map((x,i)=>x+h[i]+h[i+1]))!="10,15,15,15")throw Error("sums");
 let a=h;while(a.length>1)a=D(a);
 if(a[0]!==k)throw Error("apex");
}
```

Three independent archive analogies: [the DvdK zero-charge disjunct](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/dvdk1-elementary-reductions-and-the-bypass-verdict-kps-S128c147.md) suggests checking explicit occupancy channels, including pure double-occupancies, before fitting a global model; [transitive corner versus global FKN](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/fkn-at-the-transitive-corner.md) motivates falsifying a one-coordinate shortcut on physical witnesses; [quadratic versus cubic orbit views in the seven-sector sieve](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/inclusion-exclusion-over-the-apex-primes-divisors.md) motivates keeping the parity register distinct from the period-three physical shelf.
