# The exact Hamilton-path signature of a tournament module

Build on the [module-visit expansion and mod-eight correction](./rule30-module-hamilton-mod8-proper-cycle-register.md) and the [matched-excursion probe family](https://github.com/eliottcassidy2000/math/blob/329cced745a5a3ebd28389856200cdde0dd6cd20/research/riemann-tournament-transitive-module-sharp-period-all-moduli.md). The whole signature is a polynomial, and a finite explicit family of exteriors reads it completely.

For a nonempty k-vertex tournament U, run over collections C of vertex-disjoint directed odd cycles of lengths at least three, including the empty collection. Put
```
P_U(z) = Σ_C 2^|C| z^(k−Σ_{c∈C} (length(c)−1)).
```
For every marked exterior T, the exact substitution law is
```
H(T[U]) = Σ_l [z^l]P_U(z) · H(T[Tr_l]).
```
In particular H(U)=P_U(1), which explains which information the ordinary Hamilton count forgets. Two modules give identical exact counts in **every** exterior iff their P polynomials agree. For one arbitrary modulus M there is also a complete criterion with **no modular division**: for each r≥1 it is necessary and sufficient that
```
(r−1)! · (F_r(U)−F_r(V)) ≡ 0 mod M,
```
where F_r counts ordered covers by r disjoint nonempty directed paths. Since r! divides F_r, a sufficient probe bank only needs r with M not dividing r!(r−1)!, and only up to the larger module size.

**Proof.** In F_r, first partition U into r unordered path vertex-sets. Apply the [Grinberg–Stanley odd-cycle formula](https://arxiv.org/abs/2307.05569) in each set. A selected collection of odd cycles arises precisely from partitions that keep every selected cycle in a single part. Contract its cycles to atoms, leaving l atoms. There are S(l,r) such partitions, each with weight 2^|C|. Therefore F_r(U)=r! Σ_l [z^l]P_U(z) S(l,r), the same linear combination of visit fillings for transitive modules. Substitute into the exact visit expansion.

Every exterior's r-visit coefficient is divisible by (r−1)!, by reordering its r−1 interior excursions. Conversely the r-th matched probe, with r−1 out-neighbors and r−1 in-neighbors of the portal and only the matching arcs pointing out-neighbor→in-neighbor, has no more than r visits and leading coefficient (r−1)!. Induct on r: if all prior weighted differences vanish, the r-th probe detects exactly the displayed weighted difference. This proves the modular criterion without dividing a nonunit. Over the integers it recovers all F_r; the Stirling triangle recovers P_U.

**Example.** The earlier five-vertex masks 76 and 69 have compressions z⁵+10z³+4z and z⁵+8z³+6z, respectively. A deeper alias occurs on six vertices: masks 60 and 81 have compressions z⁶+12z⁴+10z² and z⁶+10z⁴+12z². Both have exactly 23 internal paths, and they agree mod eight in *every* exterior. But the directed-triangle probe gives 319 and 295, differing mod sixteen. The shared mod-eight signature is certified by F₂ values 250 and 226 and the general r≥3 argument from the mod-eight card. Masks use edge (i,j) in lexicographic order with i<j, 1 meaning i→j. Finite census found no smaller equal-exact-count, mod-eight-equivalent pair that separates mod sixteen at this probe.

```js
function board(n,z){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=z&1;A[j][i]=1-(z&1);z>>=1;}return A}
function ledger(A){const n=A.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0)),H=[1];for(let s=1;s<N;s++){let h=0;for(let v=0;v<n;v++)if(s>>v&1){if(s===1<<v)D[s][v]=1;else for(let u=0;u<n;u++)if(s>>u&1&&A[u][v])D[s][v]+=D[s^(1<<v)][u];h+=D[s][v];}H.push(h);}let p=0;for(let s=1;s<(N>>1);s++)p+=H[s]*H[(N-1)^s];return [H.at(-1),p];}
function blow(A,B){const n=A.length,m=B.length,V=Array.from({length:m+n-1},(_,i)=>i<m?0:i-m+1);return V.map((x,i)=>V.map((y,j)=>x===0&&y===0?B[i][j]:A[x][y]));}
function pathTable(A){
 const n=A.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0)),H=[1];
 for(let s=1;s<N;s++){let h=0;for(let v=0;v<n;v++)if(s>>v&1){if(s===1<<v)D[s][v]=1;else for(let u=0;u<n;u++)if(s>>u&1&&A[u][v])D[s][v]+=D[s^(1<<v)][u];h+=D[s][v];}H.push(h);}
 return H;
}
function polynomial(A){
 const n=A.length,N=1<<n,H=pathTable(A),P=Array.from({length:N},()=>Array(n+1).fill(0)),S=Array.from({length:n+1},()=>Array(n+1).fill(0));
 S[0][0]=P[0][0]=1;
 for(let k=1;k<=n;k++)for(let j=1;j<=k;j++)S[k][j]=j*S[k-1][j]+S[k-1][j-1];
 for(let s=1;s<N;s++)for(let t=s;t;t=(t-1)&s)if(t&(s&-s))for(let j=1;j<=n;j++)P[s][j]+=H[t]*P[s^t][j-1];
 let coeff=P[N-1].slice();for(let k=n;k>0;k--)for(let j=1;j<k;j++)coeff[j]-=coeff[k]*S[k][j];
 return coeff;
}
function probe(r){const n=2*r-1,A=Array.from({length:n},()=>Array(n).fill(0)),put=(i,j)=>A[i][j]=1;for(let i=1;i<r;i++){
 put(0,i);put(i+r-1,0);
 for(let j=1;j<r;j++)if(i===j)put(i,j+r-1);else put(j+r-1,i);
 for(let j=i+1;j<r;j++){put(i,j);put(i+r-1,j+r-1);}
 }return A;}
const W=[60,81].map(z=>{const U=board(6,z);return [polynomial(U),ledger(U),ledger(blow(board(3,5),U))[0]];});
if(JSON.stringify(W)!=="[[[0,0,10,0,12,0,1],[23,125],319],[[0,0,12,0,10,0,1],[23,113],295]]")
 throw Error("module compression");
for(let n=2;n<6;n++){
 const seen=new Map();
 for(let z=0;z<2**(n*(n-1)/2);z++){
  const [h,b]=ledger(board(n,z)), key=h+":"+(b%4);
  if(seen.has(key)&&seen.get(key)!==b%8)throw Error("smaller alias");
  seen.set(key,b%8);
 }
}
```
This is an exact finite substitution invariant; it is not a claim about the distribution of Hamilton counts in Chan–Pak or about Rule 30's moving center.
