# Move one even half-gap edit past both Gilbreath cones

For a tape of positive half-gaps, write A for the absolute successive-difference update, count the input as depth 0, and read the leftmost value of each successive row. This is a local first-zero question on genuine consecutive odd-prime windows, not the left boundary at prime 2.

## Exact witnesses (all prime windows consecutive)

Move the increment **+2 on one half-gap** from an early address i to a far address j. The two edited tapes actually swap the same two values, so they retain the entire half-gap multiset, total span, and cell-by-cell parity in the entire Pascal triangle. Yet the first unsigned left zero moves before the far address comes into either first-zero cone.

| Base tape | Edited at early address | Edited at far address | Early / far first-zero depths |
|---|---|---|---|
| (1,3,5,1) | (3,3,5,1) | (1,3,5,3) | 1 / 2 |
| (3,6,9,4,6) | (3,8,9,4,6) | (3,6,9,4,8) | 3 / 2 |

In the first row, the base and the two edits start at primes 1031, 6067, 569 respectively. In the second they start at 291503, 2750431, 206483. All six lists are checked in the replay by exhaustive trial division of every integer between the first and last prime. The first row moves from index 0 to 3; in the second, the initial half-gap is unchanged and the move is from index 1 to 4. Indexing starts at zero.

The second row's early and far leading values are (3,5,4,0,1) and (3,3,0,2,1). In particular the parity profile (1,1,0,0,1) does not mark the first zero. At depth two the equality being tested is |g₁−g₀|=|g₂−g₁|, which holds exactly when g₁ is the midpoint or the outer entries agree. Here the early relocation breaks that midpoint equality: the first three half-gaps change from (3,6,9) to (3,8,9). The far relocation cannot affect it because depth d depends only on addresses 0 through d.

## What is sharp

The parity claim is global on the finite triangle: |x−y|≡x+y mod 2, and the two input tapes agree coordinatewise modulo 2. Therefore retaining *all* leading Pascal parity readings, or even every row parity, does not repair the information loss. The unchanged multiset also rules out an unlabelled histogram repair in these examples.

If both first zeros are finite and different, they are at distinct positive depths, and the outside address j must strictly exceed the larger of the two. Hence j≥3, so four half-gaps is the least possible tape length. If the early address is required to be interior, i≥1, and both first zeros must occur *after* i, the lower bound becomes five half-gaps. The tables attain both bounds with actual consecutive primes. If instead both addresses lie outside the union of the first-zero cones, no such separation is possible by finite propagation.

## Three archive transfers

- [Physical odd-sheet square-sum cover](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/05-knowledge/results/square_sum_odd_sheet_seam_and_chanpak_cube_selector_20261209.md): moving the literal seam is not equivalent to retaining the sheet count. Here moving a literal gap changes one equality even with the same multiset.
- [Determinantal tournament probe](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/04-computation/determinantal_ip.py): the quadratic PSD check requires an inequality beyond matching aggregate coefficients; likewise the depth-two observer requires actual equality of two unsigned neighboring differences, not their equal parity.
- [Golay centroid and the 55|34 split](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/05-knowledge/results/lagrange_golay_89_mathieu_centroid_prime_torsion_seam_20261212.md): bulk affine counts do not identify a member of a named orbit. The explicit loss here is more severe: all parity coordinates are identical even before forgetting the names.

No conclusion about the prime-2 left boundary or infinitely many windows of these types follows from these finite configurations.

## Exact replay

```js
const data=[[[1031,1033,1039,1049,1051],[6067,6073,6079,6089,6091],[569,571,577,587,593]],[[291503,291509,291521,291539,291547,291559],[206483,206489,206501,206519,206527,206543],[2750431,2750437,2750453,2750471,2750479,2750491]]];
const prime=n=>{if(n<2)return false;for(let k=2;k*k<=n;k++)if(n%k===0)return false;return true};
const tri=x=>{const rows=[x];while(x.length>1){x=x.slice(1).map((v,i)=>Math.abs(v-x[i]));rows.push(x);}return rows};
for(let t=0;t<data.length;t++){
 const [base,A,B]=data[t].map(P=>{
  const all=[];for(let p=P[0];p<=P.at(-1);p++)if(prime(p))all.push(p);
  if(all.join()!==P.join())throw Error("not consecutive");
  return P.slice(1).map((p,i)=>(p-P[i])/2);
 });
 const i=t,j=A.length-1;
 if([A,B].some((x,z)=>x.some((y,k)=>y-base[k]!==2*+(k===(z===t?i:j)))))throw Error("wrong move");
 const a=tri(A),b=tri(B),h=a.findIndex(x=>x[0]===0),k=b.findIndex(x=>x[0]===0);
 if(h===k||Math.max(h,k)>=j||Math.min(h,k)<=i)throw Error("crossing cone");
 if(A.slice().sort().join()!==B.slice().sort().join())throw Error("multiset");
 if(a.some((x,r)=>x.some((y,c)=>(y-b[r][c])%2!==0)))throw Error("parity");
 console.log({i,j,A,B,h,k,leadA:a.map(x=>x[0]),leadB:b.map(x=>x[0])});
}
```
