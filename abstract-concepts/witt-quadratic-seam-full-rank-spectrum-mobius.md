# Full-rank quadratic seam spectrum by subspace inversion

[Cauchy's kernel calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b5eead65deb926c1141fdc68638a591fb3c823c/research/cauchy-project11-quadratic-seam-higher-rank-support.md) uses a common dual frame to combine three quadratic seam patches. The common-frame count reduces to Gaussian binomials. At clock nine we get the **complete** support-weight sequence, indexed by independent output rank 1 through 14:

```
120  189  228  255  318  381  456  483  510  573  657  711  738  765
```

No greater rank is possible: each seam has four quadratic coefficients and one constant, and the three constants sum to zero. The rank-four and lower results match the previous census. This is a seam-only model at degree ten, not a bound on whole repairs.

## Local cost, global spanning count

Let H_i be the span of the punctured image of seam i. Its constant c_i belongs to H_i: a linear functional vanishing on that punctured seam cannot have a nonzero value at the origin, since a quadratic scalar on at least six bits cannot be supported at one point. For fixed H_i and fixed c_i in it, the ordered local cost and number of minimizers depend only on h_i=dim H_i and e_i=1[c_i≠0]. Indeed all such pairs are conjugate by output GL; cost counts nonzero labels and is unchanged by conjugation.

Space H_i is fully accounted for in an output of dimension h_i, regardless of the desired combined rank k. Use the prior Fourier/kernel computation in dimensions at most five (four coefficient bits and one constant), keeping only full **local** span. For c_i use 0 or the first coordinate vector. At clock nine the negative quadratic blocks have coefficient dimensions 1,3 and active normalized biases −1/2,−1/8; the seam has 256 points before puncturing. Exact local (cost,count) table:
```
h    c=0           c≠0
0    (0,1)         —
1    (120,7)       (63,1)
2    (192,126)     (147,14)
3    (228,1176)    (201,504)
4    (255,20160)   (228,9408)
5    —             (255,322560)
```

Now fix an ordered constant triple summing to zero, and write r for its span dimension. In a fixed d-dimensional ambient subspace D containing that span, the number of compatible choices H_i⊂D is the product of Gaussian binomials [d−e_i choose h_i−e_i]_2. There are [k−r choose d−r]_2 choices of D in the full output space. Möbius inversion gives the number whose sum is the **entire** output space:
```
Σ_(d=r)^k [k−r choose d−r]_2
          (−1)^(k−d) 2^binom(k−d,2)
          ∏_i [d−e_i choose h_i−e_i]_2.
```
The lattice coefficient follows by expanding ∏_(j=0)^(u−1)(1−2^j z) at z=1. Sum over the three types of constant triple: all zero (one choice), one zero (3(2^k−1) choices, with representative e=(0,1,1) by permutation symmetry), and three distinct nonzero ((2^k−1)(2^k−2) choices). Multiply by local minimizer counts; minimize the sum of local costs over compatible triples, adding ties. The same inversion works coefficientwise for a full weight enumerator rather than just a minimum; no named high-rank kernels need be stored.

Archive bridges:
- [Burnside in the Alcuin–marble family](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/04-computation/triangular_fibonacci_heron_boat_kps.py) suggests choosing an orbit representative before counting, here for constants and the output frame.
- [Gaussian support for cup-zero subspaces](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/05-knowledge/results/fermat_cup_subcover_gaussian_support_20261210.md) uses exact subspace containment counts, rather than an independence assumption on coordinates.
- [Noncommuting transport seam dictionary](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/05-knowledge/results/kaczynski_transport_seam_subgroup_dictionary_20261211.md) uses subgroup Möbius inversion to turn a containing-object report into an exact-support report. Here that removes the synchronized output frame from the enumeration.

<details><summary>Exact arithmetic replay</summary>

```js
console.log((()=>{
const pop=x=>x?1+pop(x&(x-1)):0,t=x=>2n**BigInt(x);
function subs(h){
 let out=[];
 for(let p=0;p<1<<h;p++){
  let P=Array.from({length:h},(_,j)=>j).filter(j=>p>>j&1);
  let F=P.flatMap((i,a)=>Array.from({length:h},(_,j)=>j).filter(j=>j>i&&!(p>>j&1)).map(j=>[a,j]));
  for(let z=0;z<1<<F.length;z++){
   let R=P.map(i=>1<<i);
   F.forEach(([a,j],k)=>{if(z>>k&1)R[a]^=1<<j;});
   let S=[0]; R.forEach(v=>S=S.concat(S.map(s=>s^v)));
   out.push([new Set(S),h-P.length]);
  }
 }return out;
}
function gb(n,d){
 if(d<0||d>n)return 0n;let a=1n,b=1n;
 for(let j=0;j<d;j++){a*=t(n)-t(j);b*=t(d)-t(j);}
 return a/b;
}
function put(R,c,w){if(!w)return;if(!R.length||c<R[0]){R[0]=c;R[1]=w;}else if(c===R[0])R[1]+=w;}
const Q=256,B=[[1,-1,2],[3,-1,8]],max=5,loc=[];
for(let h=0;h<=max;h++){
 const q=1<<h,S=subs(h),ans=[[],[]];
 function walk(i,b,w){
  if(i===B.length){
   for(let e=0;e<=1&&e<q;e++){
    let s=0,ok=true;for(let l=0;l<q;l++){const v=e&&(l&1)?-b[l]:b[l];if(l&&v===Q){ok=false;break;}s+=v;}
    if(ok)put(ans[e],Q-s/q-e,w);
   }return;
  }
  const [d,z,f]=B[i];
  for(const [H,u] of S){
   if(u>d)continue;
   let w1=w;for(let j=0;j<u;j++)w1*=t(d)-t(j);
   walk(i+1,b.map((v,l)=>H.has(l)?v:v*z/f),w1);
  }
 }
 walk(0,Array(q).fill(Q),1n);loc.push(ans);
}
let spec=[];
for(let k=1;k<=14;k++){
 let ans=[];
 for(const [E,rc,cc] of [[[0,0,0],0,1n],[[0,1,1],1,3n*(t(k)-1n)],[[1,1,1],2,(t(k)-1n)*(t(k)-2n)]]){
  if(!cc)continue;
  for(let i=E[0];i<=Math.min(max,k);i++)for(let j=E[1];j<=Math.min(max,k);j++)for(let l=E[2];l<=Math.min(max,k);l++){
   if(i+j+l-(E[0]+E[1]+E[2])+rc<k)continue;
   const H=[i,j,l],v=H.map((h,z)=>loc[h][E[z]]);if(v.some(x=>!x.length))continue;
   let n=0n;
   for(let d=rc;d<=k;d++){let m=gb(k-rc,d-rc)*t((k-d)*(k-d-1)/2);if((k-d)%2)m=-m;H.forEach((h,z)=>{m*=gb(d-E[z],h-E[z]);});n+=m;}
   put(ans,v.reduce((s,x)=>s+x[0],0),cc*n*v.reduce((s,x)=>s*x[1],1n));
  }
 }spec.push(ans.map(String));
}
return [loc.map(a=>a.map(b=>b.map(String))),spec];
})());
```
</details>
