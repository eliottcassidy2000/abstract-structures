# Self-converse skew spectrum from a signed tournament on half the vertices

Take a tournament with a marked converse involution and normalize every exchanged pair x_i,y_i by x_i→y_i. This extends the paired tournament/graph dictionary from its isomorphism data to exact linear algebra; it does not use the symmetric-group diameter problem. Write S for the skew adjacency (a forward arrow contributes +1). In the order all x, all y,
  S = [[A,B],[-B,-A]]
with A skew, B symmetric, B_ii=1. Set C=A+B. Its diagonal is 1; in each opposite pair of off-diagonal entries one is zero and the other is +2 or −2. Thus C=I+2D, where D is a tournament adjacency with an independently assigned sign on every directed edge. Conversely every such signed tournament determines A=(C−C^T)/2 and B=(C+C^T)/2.

## Exact spectral reduction and the marked center

The symmetric/antisymmetric basis (x_i+y_i)/sqrt(2), (x_i−y_i)/sqrt(2) conjugates S to [[0,−C^T],[C,0]]. Hence the even characteristic polynomial is det(λ²I+CC^T). In the interleaved normalized order x_1,y_1,... the Pfaffian is exactly det C: in grouped order the extra sign is (−1)^(m(m−1)/2), which the interleaving permutation removes.

If a fixed center is present, write u_i=S_(x_i,center)∈{−1,1}, so S_(y_i,center)=−u_i. The map from the enlarged plus sector to the minus sector is [C,sqrt(2)u]. The odd characteristic polynomial is exactly
  λ det(λ² I + CC^T + 2uu^T).
Thus adding the center is a *rank-one Gram update*, not merely another generic vertex. These characteristic-polynomial identities hold over Z by their real derivation and equality of integer coefficients. The odd rational kernel is one-dimensional, since det C is odd. In grouped order it has the integer generator up to content
  (−adj(C)u, −adj(C)u, det C).
Every coordinate of the primitive generator is odd because C≡I mod2. This is a concrete marked-center extension of the usual odd Pfaffian kernel.

## Where the sign register first becomes visible

The determinant expansion of I+2D is a signed sum over unions of disjoint directed cycles. There are no 2-cycles. Modulo 32 only single 3- or 4-cycles can contribute:
  Pf(S) ≡ 1 + 8 Σ_(directed triangles) product of edge signs
                −16 Σ_(directed quadrilaterals) product of edge signs (mod32).
In particular Pf(S)≡1 mod8. Mod16 it reads only parity of the unsigned triangle count of D. **Mod32 can see signs which mod16 and the entire unsigned tournament both miss**: a directed triangle with positive edge signs gives Pf 9, while flipping one edge sign without reversing that directed edge gives Pf −7. This loses a different bit from the two-bit class-count seam below.

Exact integer checks on all 4165 signed tournaments of order 1–4 compared Pfaffians, signed-triangle congruences, and both characteristic determinant formulas at two integral test points:
```js
function det(M){
 const A=M.map(r=>r.map(BigInt));const n=A.length;let s=1n,prev=1n;
 for(let k=0;k<n-1;k++){if(!A[k][k]){let i=k+1;while(i<n&&!A[i][k])i++;if(i===n)return 0n;[A[k],A[i]]=[A[i],A[k]];s=-s;}
 let z=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++)A[i][j]=(z*A[i][j]-A[i][k]*A[k][j])/prev;A[i][k]=0n;}prev=z;
 }return s*A[n-1][n-1];
}
function pf(A,ix){if(!ix.length)return 1;let t=0;for(let k=1;k<ix.length;k++)t+=(k%2?1:-1)*A[ix[0]][ix[k]]*pf(A,ix.slice(1,k).concat(ix.slice(k+1)));return t;}
let count=0;
for(let m=1;m<=4;m++){
 const pairs=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)pairs.push([i,j]);
 for(let code=0;code<4**pairs.length;code++){
  let C=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>+(i===j)));let k=code;
  for(let [i,j] of pairs){let h=k%4;k=(k-h)/4;if(h>=2)[i,j]=[j,i];C[i][j]=(h%2?-2:2);}
  let D=det(C);
  let A=C.map((row,i)=>row.map((x,j)=>(x-C[j][i])/2)), B=C.map((row,i)=>row.map((x,j)=>(x+C[j][i])/2));
  let S=Array.from({length:2*m},(_,i)=>Array.from({length:2*m},(_,j)=>i%2===j%2?(i%2?-1:1)*A[i>>1][j>>1]:(i%2?-1:1)*B[i>>1][j>>1]));
  if(BigInt(pf(S,[...S.keys()]))!==D)throw Error("Pf");
  let cyc=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let r=j+1;r<m;r++)cyc+=(C[i][j]*C[j][r]*C[r][i]+C[i][r]*C[r][j]*C[j][i])/8;
  if((D-1n-8n*BigInt(cyc))%16n)throw Error("triangle");
  const u=Array.from({length:m},(_,i)=>(code>>i&1)?-1:1),v=S.map((row,i)=>[...row,(i%2?-1:1)*u[i>>1]]);v.push([...v.map(row=>-row[2*m]),0]);
  for(let lam of [1,2]){
   let g=C.map((row,i)=>C.map((col,j)=>row.reduce((t,x,k)=>t+x*col[k],0)+(i===j?lam*lam:0)));
   let ch=S.map((row,i)=>row.map((x,j)=>(i===j?lam:0)-x));
   let chOdd=v.map((row,i)=>row.map((x,j)=>(i===j?lam:0)-x));
   if(det(ch)!==det(g)||det(chOdd)!==BigInt(lam)*det(g.map((r,i)=>r.map((x,j)=>x+2*u[i]*u[j]))))throw Error("gram");
  }
  count++;
 }
}
if(count!==4165)throw Error(count);
```

## Archive connections
- [March matching/cycle duality](https://github.com/eliottcassidy2000/math/blob/ecbc1e1bf0b1a9a0e7f5d4c46f9289951ade671d/04-computation/matching_cycle_duality.py) computed the odd Pfaffian kernel on individual tournaments. The Gram factorization identifies that direction from a signed half-sized matrix.
- [October doubled doubly regular tournaments](https://github.com/eliottcassidy2000/math/blob/0d8aa0df3f3863f9f365be5299d6581c98c536a0/01-canon/theorems/THM-4557-doubling-a-doubly-regular-tournament-keeps-its-automorphism-group-hyp-9162.md) imposes a special relation between the two rails and one fixed center. A doubled construction need not itself be self-converse under naive rail exchange; the new matrix claim applies when the marked anti-involution is actually present.
- [December first two bits of converse gluing](https://github.com/eliottcassidy2000/math/blob/232dd99bef09b41abe31e878a82137160e54a9fb/research/heraclitus-self-converse-tournament-first-difference-two-bits.md) reads valuations on class counts. Here the modulus instead locates the first lost signed-cycle information of an individual object; these are distinct observations.
