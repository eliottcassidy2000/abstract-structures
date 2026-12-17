# Every optimal cyclic Lucas window bank resolves into disjoint clean tilings

Continue the [Lucas window repair](https://github.com/eliottcassidy2000/math/blob/6c248ae50930df171249674aee05c3d1fdbdb859/research/gilbreath-polynomial-apex-lucas-window-tilings-and-faults.md). This is the same support-only model, with the signed apex jet reduced to its odd-coefficient sites and the wrap period known. The previous construction gave one optimal cyclic bank. Here are *all* optimal banks, their exact number, and their classification under rotation.

Let N=2^m, I be the set of 1-bits in d<N, J its complement in 0,...,m−1. S is the set of subset sums of 2^i for i in I. A bank B is a subset of Z/N, without repeated starts. Requiring r reports at every site gives the lower bound |B|≥rN/|S|; equality holds exactly when 1_S*1_B is the constant r. The proof below also works for nonminimal dyadic carrier size.

## The low-bit tree and its counts

At a node representing a residue modulo 2^j, the sum of bank indicators in that residue is the node's mass. Exactly the nodes at levels j in J must split their mass equally between the two children. No further condition is needed (besides 0/1 leaf masses). Indeed the Fourier transform of S vanishes at precisely the characters whose exact orders are 2^(i+1) for i in I, by its product ∏(1+z^(2^i)). For j in J, vanishing of the bank transform at all characters of exact order 2^(j+1) is exactly sibling equality. To see this, group by class modulo 2^(j+1); the difference of the two half-vectors is a polynomial of degree less than 2^j vanishing at all roots of z^(2^j)+1, hence zero. The mass at the root is r·2^|J|.

Normalize a node's mass by 2 to the power of the number of missing bits still below it (that is, the number of j' in J with j'≥j). The result is an integer by induction from the leaves. At a missing bit both children have the same normalized mass as the parent; at a set bit the parent's normalized mass is split arbitrarily between children. Starting with r colors, copy the color set to both children at a missing bit, and partition it by their masses at a set bit. At every occupied leaf there is then exactly one color. Each color forms a clean tiling, so **every** optimal r-cover resolves into r disjoint clean tilings. No assumption that the layers are translates of one particular tile complement is needed.

Write C_j(h) for the number of subtrees with normalized mass h at level j. Then C_m(h)=1 for h=0 or 1 and zero otherwise, C_j(h)=C_(j+1)(h)^2 at missing bits, and C_j(h)=Σ_(a=0)^h C_(j+1)(a)C_(j+1)(h−a) at set bits. Thus C_0(r) is the exact count. For r=1 it is 2 to the power Σ_(i∈I) 2^(number of j∈J with j<i). For any specified bank the number of ordered resolutions is the product of binomial coefficients at the set-bit nodes, choosing which colors go left.

For rotation classes use Burnside. A translation of valuation h fixes exactly the banks periodic mod 2^h. Project S to the h-bit circle and the coverage scales by 2^(number of i∈I with i≥h). If this factor divides r, that translation fixes C_0(r divided by the factor) evaluated on the h-bit tree with the lower h bits of d; otherwise it fixes none. There are 2^(m−h−1) translations of valuation h for h<m; the identity contributes the original count. At depth 5 on 8 sites the counts for r=0,1,2,3,4 are **1,8,18,8,1**, with **1,1,3,1,1** rotation classes. In particular every six-window single-fault optimum is a rotation of the one already displayed. On a line, by contrast, translation symmetry is absent and the clean optimal bank remains unique under the source's hypotheses.

Archive draws: the [modular multiplication wedge](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md) likewise separates dyadic valuation levels, though its rank computation is not a tiling test. The [Catalan seam/tournament cubes](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md) distinguish labeled cube actions from true physical rotations; here Burnside uses physical cyclic shifts. The [polygonal versus simplex scaffolding](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md) suggested separating width from branching; here the width is d+1 but branching is forced by the missing bits, not by a polygon number.

## Small exact replay

```js
function counter(d,m){
 const memo=new Map();
 function C(j,h){
  if(j===m)return +(h===0||h===1);
  const k=j+":"+h;if(memo.has(k))return memo.get(k);
  let v=0;
  if(d>>j&1)for(let a=0;a<=h;a++)v+=C(j+1,a)*C(j+1,h-a);
  else v=C(j+1,h)**2;
  memo.set(k,v);return v;
 }
 return h=>C(0,h);
}
function check(d,m){
 const N=2**m,S=Array.from({length:N},(_,i)=>i).filter(i=>(i&d)===i);
 const count=Array(S.length+1).fill(0),orb=[...count],rot=(b,h)=>((b<<h)|(b>>(N-h)))&((1<<N)-1);
 for(let b=0;b<1<<N;b++){
  const v=Array.from({length:N},(_,i)=>S.reduce((s,j)=>s+(b>>((i-j+N)%N)&1),0));
  if(!v.every(x=>x===v[0]))continue;
  count[v[0]]++;
  if(Array.from({length:N},(_,i)=>rot(b,i)).every(x=>x>=b))orb[v[0]]++;
 }
 const C=counter(d,m),pred=count.map((_,r)=>{
  let s=C(r);
  for(let h=0;h<m;h++){
   const u=2**(d>>h).toString(2).replaceAll("0","").length;
   if(r%u===0)s+=(N>>(h+1))*counter(d,h)(r/u);
  }
  return s/N;
 });
 if(count.some((x,r)=>x!==C(r))||orb.some((x,r)=>x!==pred[r]))throw Error([d,m]);
 return [count,orb];
}
if(JSON.stringify(check(5,3))!=="[[1,8,18,8,1],[1,1,3,1,1]]")throw Error("depth five");
for(let d=8;d<16;d++)check(d,4);
```

This classifies the support-only observation layer, not the full signed-jet optimum or the prime-2 wall of Gilbreath.
