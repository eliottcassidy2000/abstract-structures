# Independent first-match weights: the prime-local crown seam

The [single-band Smith law](https://github.com/eliottcassidy2000/math/blob/330b1f21e7d2d75836b9815f11197ab10adcf191/research/lagrange-gilbreath-crown-named-first-match-weight-smith.md) and the [mixed-cell edit classification](https://github.com/eliottcassidy2000/abstract-structures/blob/1cea9cab98cbae758b0b60935197cf1596c0d575/concepts/marked-path-jet-comparison/gilbreath-crown-mixed-cell-smith-edits.md) change different geometries. Here we allow the whole first-match band in every named color, with independent weights. It is not the representative-prefix count operator.

For m>=3 colors and inventories a,b each totaling K>=1, use the signed matrix with entries
```
1[all a_i+b_i <= K] + sum_i w_i 1[a_i+b_i = K+1].
```
Set z_i=1-w_i, A_i=z_i^K and D=mK(K+1)/2-K^2. The determinant of the square marginal core of size mK, up to global sign, is
```
Delta = product_i A_i * (D + sum_i (K w_i + w_i^2))
        - sum_i w_i^2 (-w_i)^K product_{j != i} A_j.
```
Let r be the number of indices with p dividing z_i; write their positive valuations v_p(A_i) as b_1<=...<=b_r (including infinity when A_i=0). If r<=1, all but the last of the mK primary factors are units and the last has valuation v_p(Delta). If r>=2, the first mK-r+1 factors are units; the next r-2 have valuations b_1,...,b_(r-2); the last has valuation v_p(Delta) minus their sum. If Delta=0 and all these summands are finite, the last is zero. More generally the statement is via the ordered determinantal valuations: after the units, the first j determinantal valuations for j<=r-2 are sums of the j smallest b's, with all factors at and after the first infinite increment being zero. All composition coordinates outside the mK core give zero factors.

For example m=4, K=4 and weights (3,5,9,17) give the 2-primary nonunit factors 2^4, 2^8, 2^12. The nominal largest scale 2^16 disappears. In general, if at p there is one strictly largest positive valuation, the determinant sum has a unique lowest-valuation term, and the gluing removes exactly that largest valuation. With (m,K)=(3,8) and weights (4,4,4) the 3-primary nonunits instead have valuations 8 and 9: a tie introduces one extra digit. These are purely inventory statements, not claims about a prime tape.

## Proof

Use the saturated column hyperplane H and saturated row quotient L/Q from the single-band proof. The ambient matrix T has a mass unit and one triangular block per color, with diagonal z_i and ones strictly below. Border T with column q=(K,F_i(s)=s), row ell(v,x)=sum u x_i(u)-Kv, and bottom-right entry zero. Since q and ell are primitive, the bordered matrix has two additional unit factors compared to the core H -> L/Q; this is just row and column elimination after splitting q and ell into basis coordinates. Its determinant is up to sign ell adj(T) q. Solving each inverse block as in the single-band proof gives Delta, initially with all z_i nonzero and then polynomially for all weights.

Over the integers localized at p, eliminate the mass and every invertible color block. For each noninvertible block, rows 2..K and columns 1..K-1 form an invertible submatrix, because modulo p this minor is lower triangular with diagonal 1. Eliminate these K-1 pivots too. The remaining diagonal entry for this color is A_i times a unit. Modulo p, the block's left kernel is the first row and right kernel the last reversed column. The extra column has entry q_1=1 in the left kernel, and the extra row reads the last reversed column with moment weight 1. Thus each of the remaining border entries is a unit, even after pivot elimination.

The remaining matrix is diagonal with one bordering row and column. If r is zero or one, only the final determinant can contribute a nonunit factor. Otherwise for each minor size 2<=k<=r, every determinant term uses at least k-2 of the small diagonal entries. The bound from the k-2 smallest valuations is attained by choosing these k-2 indices on both shores and adding the border plus a different spare index on each shore. There is then just one nonzero matching, a product of the chosen entries and two units. For the full (r+1)-minor use Delta. This proves every primary Smith factor, including vanishing factors. If exactly one b is strictly largest, the term of Delta omitting that index is uniquely smallest because w_i is a unit at the relevant prime. That proves the largest-scale deletion rule.

## Replay

The direct check reduces the uncompressed matrices modulo p^18 and compares all truncated primary valuations across 256 cases, including weights exactly one, distinct weights, and ties.

```js
function* c(n,m){if(m===1){yield[n];return;}for(let i=0;i<=n;i++)for(const a of c(n-i,m-1))yield[i,...a];}
function val(x,p,L){if(!x)return L;let v=0;while(x%p===0n){x/=p;v++;}return Math.min(v,L);}
function check(K,m,W,p,L){let E=p**BigInt(L),norm=x=>(x%E+E)%E;const C=[...c(K,m)],A=C.map(a=>C.map(b=>norm(BigInt(+(a.every((x,i)=>x+b[i]<=K)))+W.reduce((s,w,i)=>s+(a[i]+b[i]===K+1?w:0n),0n))));
const Z=W.map(w=>1n-w),a=Z.map(z=>z**BigInt(K)),prod=a.reduce((x,y)=>x*y,1n);
const D=BigInt(m*K*(K+1)/2-K*K);
const det=prod*(D+W.reduce((s,w)=>s+BigInt(K)*w+w*w,0n))-W.reduce((s,w,i)=>s+w*w*(-w)**BigInt(K)*a.reduce((u,v,j)=>j===i?u:u*v,1n),0n);
const vs=a.map(x=>val(x,p,L)).filter(v=>v>0).sort((a,b)=>a-b),k=vs.length;
const expected=Array(Math.max(0,m*K-Math.max(1,k-1))).fill(0);
if(k>=2)expected.push(...vs.slice(0,k-2));
const needed=expected.reduce((s,v)=>s+v,0);
let total=det===0n?Infinity:0;for(let x=det;x&&x%p===0n;x/=p)total++;
expected.push(Math.min(L,total-needed));while(expected.length<C.length)expected.push(L);
function inverse(x,q){let a=x,b=q,u=1n,v=0n;while(b){let t=a/b;[a,b]=[b,a-t*b];[u,v]=[v,u-t*v];}if(a!==1n)throw Error("nonunit");return u;}
let actual=[];for(let i=0;i<C.length;i++){let v=L,R=i,S=i;for(let r=i;r<C.length;r++)for(let s=i;s<C.length;s++){let t=val(A[r][s],p,L);if(t<v){v=t;R=r;S=s;}}actual.push(v);if(v===L)continue;[A[R],A[i]]=[A[i],A[R]];for(const row of A)[row[S],row[i]]=[row[i],row[S]];const q=p**BigInt(v),u=inverse(A[i][i]/q,E/q);for(let r=i+1;r<C.length;r++){let b=A[r][i]/q*u;for(let s=i;s<C.length;s++)A[r][s]=norm(A[r][s]-b*A[i][s]);}}
if(String(expected)!==String(actual))throw Error([K,m,W,p,expected,actual]);}
let checks=0;for(let m=3;m<=4;m++)for(let K=1;K<=4;K++)for(let w of [[1,1,1,1],[4,4,4,4],[3,5,9,17],[5,-1,9,0],[0,0,0,0],[1,1,2,3],[2,2,2,2],[4,7,10,-2]])for(let p of [2n,3n,5n,7n]){check(K,m,w.slice(0,m).map(BigInt),p,18);checks++;}console.log(checks);
```
