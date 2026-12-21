# One mod-13 rectangle obstructs the cap-six crown

[Euclid’s additive ceiling](https://github.com/eliottcassidy2000/math/blob/4982af903a9fd85ff0730580378ead53e30dd660/research/euclid-gilbreath-cap-six-crown-additive-guard-ceiling.md) says the four guards through 23 cannot cover all 45 skipped sites when every phase is row-plus-column. **Already one equation, modulo 13 on rows 2 and 3 and columns 1 and 2, forbids full coverage.** Use one-based names; let r_ij be the root residue mod 13 at a corner.

Requiring all five holes at each of these corners to be covered without hitting a retained site gives, by the local finite enumeration below,

| Corner | Possible r_ij |
|---|---|
| (2,1) | 4 |
| (2,2) | 2,4 |
| (3,1) | 1 |
| (3,2) | 2,3 |

Additivity demands r_21+r_32 = r_22+r_31. The left side lies in {6,7}, the right in {3,5}. Their difference is exactly one of 1,2,3,4 mod 13. Thus even the four-corner projection is infeasible, allowing every other phase to be arbitrary. This is the unique obstruction among the 36 individual (rectangle, guard prime) identities: the full corner domains have sizes (2,3,4,1,2,3,1,13,26), and the complete Cartesian product has 48,672 tables. Each of the other 35 individual identities has a witness in that product. This is a four-cycle certificate for the arithmetic tensor, not a claim that every inconsistent phase system has such a local certificate.

The single equation alone gives exactly **44/45**, not 43/45; the full additive problem is stronger. For rows 2 and 3, columns 1 and 2, take phase vectors in prime order 13,17,19,23 as (4,9,7,6), (4,5,2,16), (1,9,9,6), (1,5,2,13), respectively. These satisfy the test and miss just offset +76 at (3,2). Fill the remaining five corners with any fully covering vectors. In fact any of +10,+36,+46,+76 can be the sole hole at (3,2) under this one equation (use mod-13 phase 1 there; the other three phases vary). [Euclid’s full-additive optimum](https://github.com/eliottcassidy2000/math/blob/d0c9e26f023a625033d96d9d810d8e4fafac8fed/research/euclid-gilbreath-cap-six-crown-one-corner-defect.md) is stricter: it leaves exactly +10 and +36 at that corner. The four-cycle detects impossibility, not both forced omissions.

Three archive crosschecks:
- [Blue/black tiling topology](https://github.com/eliottcassidy2000/math/blob/f18540d9dcb8acc00acab972a6d5f351294beeeb/05-knowledge/results/tiling_graph_topology.out) keeps the named flip-pair adjacency, not just aggregate counts. Here the named rectangle is similarly decisive.
- [August entry-reduction clocks](https://github.com/eliottcassidy2000/math/blob/491ee67d6c4dc51048d89fec2e2ede4540d79f7c/05-knowledge/results/amm12592_S_referee_frag_apriori.json) keep explicit residual margins. Here the nonzero mod-13 differences are the exact residual, rather than a loss inferred from totals.
- [November framed tournament corridors](https://github.com/eliottcassidy2000/math/blob/d42100a2587af945e0e223c40d783d11067f93ce/05-knowledge/results/session275_exact_selection_20261111/landscape/PROOF.md) only retain physical transitions. Likewise the single-identity witnesses use actual admissible phase vectors, not just intersections of scalar capacity bounds.

This is finite guard coverage with the wheel fixed, not an unconditional realization by consecutive primes and not a proof of Gilbreath.

## Exact replay

```js
const A=[[0,6,10,22,28],[0,6,10,18,28],[0,6,18,22,28]];
const B=[[28,36,46,52,60,66,78],[28,40,42,52,60,66,78],[28,40,46,52,60,66,78]];
const T=A.flatMap(a=>B.map(b=>[...new Set([...a,...b])]));
const H=T.map(t=>Array.from({length:40},(_,i)=>2*i)
  .filter(o=>!t.includes(o)&&[3,5,7,11].every(p=>(271+o)%p)));
const P=[13,17,19,23], pop=x=>x.toString(2).replaceAll("0","").length;
const mask=(k,p,r)=>H[k].reduce((s,o,j)=>(r+o)%p?s:s|(1n<<BigInt(5*k+j)),0n);
const safe=(k,p,r)=>T[k].every(o=>(o+r)%p);
const R=P.map(p=>Array.from({length:p},(_,i)=>i)); 
const D=T.map((_,k)=>{let out=[]; const go=(j,u,s)=>{if(j===4){if(pop(s)===5)out.push(u);return}for(const r of R[j])if(safe(k,P[j],r))go(j+1,[...u,r],s|mask(k,P[j],r));};go(0,[],0n);return out;});
const rect=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)rect.push([3*i+a,3*i+b,3*j+a,3*j+b]);
const fails=new Map(); let run=0;
function walk(v=[]){if(v.length<9){for(const x of D[v.length])walk([...v,x]);return;}run++;let bits=0n;
rect.forEach(([a,b,c,d],i)=>P.forEach((p,j)=>{if((v[a][j]-v[b][j]-v[c][j]+v[d][j])%p)bits|=1n<<BigInt(4*i+j);}));
if(!fails.has(bits))fails.set(bits,v);}
walk();
function find(B){let w=fails.keys();return !Array.from(w).some(x=>!(B&x))}
const hit=[]; for(let i=0;i<36;i++)if(find(1n<<BigInt(i)))hit.push([i]);
if(!hit.length)for(let i=0;i<36;i++)for(let j=i+1;j<36;j++)if(find((1n<<BigInt(i))|(1n<<BigInt(j))))hit.push([i,j]);
const proj=D.map(a=>[...new Set(a.map(b=>b[0]))]); 
const feasible=rect.map((_,i)=>[...fails].filter(([b])=>!(b&(15n<<BigInt(4*i)))).length);
text({run,masks:fails.size,hit:hit.map(x=>x.map(k=>[rect[k>>2],P[k%4]])),proj,feasible});
```
