# Prime gaps control the degree of fully symmetric pure omission tables

[Fermat’s root-pair obstruction](https://github.com/eliottcassidy2000/math/blob/6515bf932e3bbb14ec527bc1bf77bd5ff97a12e9/research/fermat-gilbreath-pure-omission-symmetric-degree-barrier.md) rules out the naive half-degree extreme under full symmetry. One can usually force much more. Let h(w) be the integer height of a fully symmetric table on k bits, binary at weights 0,…,k−1 and equal to H≥2 at k. Its cube degree equals its univariate degree d in w (Newton's binomial basis).

* For every prime p≤k, **d≥p−1**. If d<p−1 then the (p−1)-st forward difference at zero vanishes. Its coefficients are all 1 modulo p because `C(p−1,j) ≡ (−1)^j`. Therefore the sum of the first p binary heights is 0 modulo p. They must all be identical. A polynomial of degree <p with p equal values is constant, contradicting the overflow.
* In the elementary shift version of [Gauss’s stronger lcm bound](https://github.com/eliottcassidy2000/math/blob/f15c78f90764ba11e60ea9b1a125633bd4fddb3d/research/gauss-gilbreath-symmetric-omission-prime-power-degree-barrier.md), for every prime power q=p^a≤k with **H not congruent to 0 or 1 modulo p**, one has **d≥q**. If d<q, use the integer Newton coefficients (finite differences at zero). For r<q, `C(t+q,r) ≡ C(t,r) mod p` since `(1+z)^q ≡ 1+z^q`. Thus h(k) and h(k−q) would have the same residue, contrary to purity. In particular, when H=2 at an odd prime-power width, the degree is exactly k. The unrestricted nonsymmetric construction using two ANDs of balanced blocks has degree only ceil(k/2).

For unrestricted H, at every odd prime k=p the minimum is exactly p−1, witnessed by the polynomial `C(w−1,p−1)` (interpret at zero by falling factorial). At k=p+1 for odd p the minimum is again p−1 with that same polynomial. For prime gaps, the exact finite census gives these degrees for k=2,…,24:
`1,2,2,4,4,6,6,7,8,10,10,12,12,12,12,16,16,18,18,19,20,22,22`.
The two exceptional rows at widths 15 and 16 each have a **unique** degree-12 table, both of height 209, with proper words `111100110011111` and `1111100110011111`.

## Height 2: the first odd exception is 35

For a prescribed overflow of exactly 2, a finite census leaves degree k at every odd k=3,…,49 **except k=35**. At 35 the exact minimum is 34, attained by 28 proper binary strings. One is
`00110011000010010011001010110010000`.
This is a statement about abstract symmetric height tables, *not* a realized prime-omission register.

For odd k, pairing j with k−j in the top finite difference leaves opposite signed copies of `C(k,j)`. Vanishing of that difference at height 2 is equivalent to a signed sum of the interior half-row with coefficients −1,0,1 attaining 1 or 2. The first replay checks this criterion. To count at 35 and exclude degree 33, keep both top differences as a pair of integers. Split the complementary pairs in two and match their contributions to these two linear equations; each pair has exactly four binary assignments. The final replay checks the entire classification by integer arithmetic.

The links are structural: [Pascal residue transport](https://github.com/eliottcassidy2000/math/blob/477f258eafd85c4ea0170b9d96a792a446da41e2/research/cauchy-gilbreath-omission-parity-transposed-pascal-theorem.md) controls reductions of the binomial basis, [marked degree versus overflow](https://github.com/eliottcassidy2000/abstract-structures/blob/f778e02e8fc55a20e569fbb713ffd3243752e89d/concepts/marked-path-jet-comparison/gilbreath-pure-fourth-order-omissions-zero-top-coefficient.md) separates height from a threshold, and the [pentagon/octahedron gluing census](https://github.com/eliottcassidy2000/math/blob/7eb86b5d21c9488254d4e286a1cc340e7c060d56/research/shannon-gilbreath-cubic-omission-pentagon-octahedron-classification.md) shows what much lower-degree asymmetric responses can retain.

## Replay

```js
function solve(k){
 function next(a,d,C){let x=0;for(let j=0;j<=d;j++)x+=a[a.length-1-j]*C[j];return x;}
 for(let d=Math.ceil(k/2);d<k;d++){
  const C=[d+1];for(let j=1;j<=d;j++)C.push(-C[j-1]*(d+1-j)/(j+1));
  const N=2**(d+1);let pred=0,prev=0,F=[],marks=new Set(),cnt=0;
  for(let z=0;z<N;z++){
   const m=z^(z>>1),g=m^prev;if(g){const j=31-Math.clz32(g);pred+=(m&g?1:-1)*C[d-j];}prev=m;
   if(k===d+1){if(pred<2)continue;}else if(pred!==0&&pred!==1)continue;
   const a=Array.from({length:d+1},(_,j)=>m>>j&1);
   for(let j=d+1;j<=k;j++){const x=j===d+1?pred:next(a,d,C);if(j<k?(x!==0&&x!==1):x<2)break;a.push(x);}
   if(a.length===k+1){cnt++;marks.add(a[k]);if(F.length<5)F.push([a.slice(0,k).join(""),a[k]]);}
  }
  if(cnt)return {k,d,cnt,marks:[...marks].sort((a,b)=>a-b).slice(0,20),F};
 }
 return {k,d:k};
}
const ds=[1,2,2,4,4,6,6,7,8,10,10,12,12,12,12,16,16,18,18,19,20,22,22];
for(let k=2;k<=24;k++){
 const r=solve(k);
 if(r.d!==ds[k-2])throw Error([k,r]);
 if([15,16].includes(k)&&(r.cnt!==1||r.marks.join()!=="209"))throw Error("unique");
}
function oddH2(k){
 let a=[],c=1n;for(let j=1;j<=((k-1)>>1);j++){c=c*BigInt(k+1-j)/BigInt(j);a.push(c);}
 let n=a.length>>1,L=new Map();
 function left(j,s,m){if(j===n){if(!L.has(s))L.set(s,m);return;}for(let e=-1;e<2;e++)left(j+1,s+BigInt(e)*a[j],m+e);}
 left(0,0n,"");let hit;
 function right(j,s,m){if(hit)return;if(j===a.length){for(let t of [1n,2n])if(L.has(t-s)){hit=[String(t),L.get(t-s),m];return;}return;}for(let e=-1;e<2;e++)right(j+1,s+BigInt(e)*a[j],m+e);}
 right(n,0n,"");return hit||null;
}
for(let k=3;k<=49;k+=2)if(!!oddH2(k)!==(k===35))throw Error("odd "+k);
function oddScan(k){
 const A=[1n],B=[1n];
 for(let j=1;j<=k;j++)A.push(A[j-1]*BigInt(k+1-j)/BigInt(j));
 for(let j=1;j<k;j++)B.push(B[j-1]*BigInt(k-j)/BigInt(j));
 const m=(k-1)>>1,n=m>>1,L=new Map();const mul=(arr,N,j)=>j>N?0n:((N-j)%2?-1n:1n)*arr[j];
 const pair=Array.from({length:m},(_,i)=>{let j=i+1;return [mul(A,k,j),mul(A,k,k-j),mul(B,k-1,j),mul(B,k-1,k-j)];});
 function go(j,end,s,t,mask,cb){if(j===end){cb(s,t,mask);return;}
  const [a,b,c,d]=pair[j];for(let i=0;i<4;i++)go(j+1,end,s+(i&1?a:0n)+(i&2?b:0n),t+(i&1?c:0n)+(i&2?d:0n),mask|BigInt(i)<<BigInt(2*j),cb);}
 go(0,n,0n,0n,0n,(s,t,w)=>{let row=L.get(s);if(!row)L.set(s,row=new Map());let cell=row.get(t);if(cell)cell.n++;else row.set(t,{w,n:1});});
 let ce=0,ce2=0,res;
 go(n,m,0n,0n,0n,(s,t,w)=>{for(let z=0;z<2;z++){
  let row=L.get(BigInt(z-2)-s);if(!row)continue;for(let cell of row.values())ce+=cell.n;
  let p=row.get(-BigInt(z)-t);if(p)ce2+=p.n;
  if(!res){let u=w|row.values().next().value.w,F=Array(k).fill(0);F[0]=z;
   for(let j=1;j<=m;j++){let a=Number(u>>BigInt(2*j-2)&3n);F[j]=a&1;F[k-j]=a>>1;}
   res=F.join("");}
 }});
 return {k,ce,ce2,res};
}
const x=oddScan(35);
if(x.ce!==28||x.ce2!==0||x.res!=="00110011000010010011001010110010000")throw Error(x);
```
