# The inverse prime-3 sieve through three to six Gilbreath folds

A fixed depth-d absolute-difference row with m heights nonzero modulo 3, s positive multiples of 3, and z zeros has at most
```
C_d * lambda_d^m * 2^(d*s) * 2^((d−1)*z)
```
raw preimages passing the mod-3 prime-site wheel per fixed initial left collar and starting residue, for **any interleaving**, at each depth d=3,4,5,6. This scale is attained up to a depth-dependent constant if the neutral entries are grouped first and the collar can be taken large. The transfer recursion itself works at every depth; the mixed bound is proved here only at the four listed depths.

| d | growth base for active entries | Unrestricted branches |
|---|---:|---:|
| 3 | 5.317412060562… | 8 |
| 4 | 10.542931753866… | 16 |
| 5 | 21.300370695378… | 32 |
| 6 | 42.568530740293… | 64 |

For depth three the exact base is the largest positive root of
```
x^6 − x^5 − 13x^4 − 24x^3 − 160x^2 − 64x + 512.
```

This extends the earlier [two-fold cubic growth](https://github.com/eliottcassidy2000/abstract-structures/blob/410c54e60e1a5866ee9809c42047941d050d07f1/abstract-concepts/gilbreath-inverse-fold-prime-three-fibonacci-and-cubic-growth.md) and its [arbitrary mixed-order bound](https://github.com/eliottcassidy2000/abstract-structures/blob/e7404a654fccc6ccadf004fa466b73b46e0d1862/abstract-concepts/gilbreath-mixed-inverse-fold-wheel-five-vector-bound.md). In a different application, the [original Witt three-sector slot-bound count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b08b426678d39107ab5db8aa029d169dd1f4216/sources/hardy-witt-three-sector-small-positive-cut-with-slot-bounds.md) also preserves the marked boundary condition before replacing the interior by a smaller exact carrier. No theorem transfers between the two applications.

## Transfer of one more fold

At each rightward step descend from the prescribed new top cell. At every lower layer append the previous height plus or minus the newly available height immediately above. The (d) signs specify all raw increments once a left collar is fixed. Ignoring negativity and counting both signs of an intermediate zero are safe upper bounds. Start with the mod-3 raw state (g,r), r nonzero for the running prime sites in half-gap units. Reflection identifies (g,r) with (−g,−r). After the first step only a=(g=0) and c=(g=−r) are possible: if g=r at a new position then the old cumulative residue would have been zero. For the projected lower states (a,c) the active and positive-neutral transfer matrices are
```
A_1 = [[0,1],[1,1]],  Z_1 = [[2,0],[0,0]].
```
For a fixed depth d>1, add a bit for whether the first intermediate height is nonzero modulo 3. The same arbitrary continuation count applies in either of its nonzero classes. This follows by backward induction because adding and subtracting a nonzero residue can reach exactly the two *other* residues, regardless of its sign. At a positive neutral input those two integer signs instead both preserve the bit. Consequently the block recursions are
```
A_d = [[0, 2 A_(d−1)], [Z_(d−1), A_(d−1)]]
Z_d = diag(2 Z_(d−1), 2 A_(d−1)).
```
Here a literal zero at the prescribed top row uses Z_d/2. Keeping both signs of an intermediate zero accounts for the upper bound; later sharpness uses only strictly positive intermediate layers. There are 2^d possible projected states. One may retain the dropped initial raw state just for its first step; the number of extra outgoing edges is at most 2^d.

## Two vectors suffice at all four depths tested

Let v>0 be the indicated Perron vector, T=A_d/lambda_d and N=Z_d/2^d. The integer replay proves
```
Tv=v,   T(Nv) <= v,   N(Nv) <= v.
```
Thus {v,Nv} is closed up to coordinatewise domination. In contrast to depth two, the certificate requires only two vectors. To verify the inequalities exactly, use the synthetic quotient of the characteristic polynomial by x−lambda, evaluated at A_d on the all-ones vector. Cayley–Hamilton gives the eigen equation. Positivity gives the spectral radius by bounding the operator in the weighted maximum norm; no irreducibility assumption is needed. The replay uses exact integer trace Newton identities and rational isolation, and reduces the comparison polynomials modulo the characteristic polynomial. This proves the upper bound for every word at these depths, without trusting floating-point eigenvectors.

For a matching lower bound choose the initial height at each layer divisible by 3, strictly greater than the sum of the largest possible subsequent upper-layer heights. Make these choices from the top down. They can all be realized by a consistent initial triangular collar, for instance by making each comparison in that collar rise. All branches remain positive at every intermediate layer. Group the prescribed multiples of 3 (including literal zeros) before the active block. From the all-zero residue state with scaled r=1, each neutral step keeps that state and keeps all its 2^d or 2^(d−1) genuinely different choices. On the active block, positivity of the eigenvector gives matching lower and upper multiples of lambda_d^m even from this single start, by comparing the terminal all-ones vector above and below to multiples of v. Every surviving sign tape gives a distinct raw tape because forward differences recover all its intermediate rows. This prices a necessary wheel test for true prime tapes, not their realized number nor a bound on the prime-2 wall.

## Replay
```js
const a1=[[0n,1n],[1n,1n]], b1=[[2n,0n],[0n,0n]];
function next(M,Z){
 const O=M.map(r=>r.map(()=>0n)), R=M.map(r=>r.map(x=>2n*x));
 return [[...O.map((l,i)=>[...l,...R[i]]),...Z.map((l,i)=>[...l,...M[i]])],
         [...Z.map((l,i)=>[...l.map(x=>2n*x),...O[i]]),...R.map((l,i)=>[...O[i],...l])]];
}
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)));
const act=(A,v)=>A.map(r=>r.reduce((s,x,i)=>s+x*v[i],0n));
const [a2,b2]=next(a1,b1), [a3,b3]=next(a2,b2), [a4,b4]=next(a3,b3);
function verify(M,Z,d,lb,ub){
 const n=M.length, D=10n**24n, q=2n**BigInt(d);
 let traces=[],P=M;
 for(let k=0;k<n;k++){traces.push(P.reduce((s,r,i)=>s+r[i],0n));P=mul(P,M);}
 const c=[1n];
 for(let k=1;k<=n;k++)c.push(-c.reduce((s,x,i)=>s+x*traces[k-i-1],0n)/BigInt(k));
 const f=x=>c.reduce((s,a,j)=>s+a*x**BigInt(n-j)*D**BigInt(j),0n);
 let lo=BigInt(lb)*D/1000n,hi=BigInt(ub)*D/1000n;
 if(f(lo)>=0n||f(hi)<=0n)throw Error("wrong bracket");
 while(hi-lo>1n){const m=(hi+lo)/2n;if(f(m)>0n)hi=m;else lo=m;}
 let powers=[M.map(()=>1n)];for(let k=1;k<n;k++)powers.push(act(M,powers[k-1]));
 let v=M.map((_,i)=>M.map((_,j)=>c.slice(0,n-j).reduce((s,a,k)=>s+a*powers[n-1-j-k][i],0n)));
 const on=(A,v)=>v.map((_,i)=>A[i].reduce((s,a,j)=>s.map((x,k)=>x+a*v[j][k]),Array(n).fill(0n)));
 const lower=p=>p.reduce((s,a,i)=>s+a*(a>=0n?lo:hi)**BigInt(i)*D**BigInt(p.length-1-i),0n);
 if(!v.every(p=>lower(p)>0n))throw Error("not positive");
 const vz=on(Z,v), mzi=on(M,vz), zzi=on(Z,vz);
 let plus=M.map((_,i)=>[0n,...v[i]].map((a,j)=>q*a-(mzi[i][j]??0n)-v[i][n-1]*q*c[n-j]).slice(0,n));
 let neutral=M.map((_,i)=>v[i].map((x,j)=>q*q*x-zzi[i][j]));
 if(!plus.every(p=>lower(p)>=0n)||!neutral.every(p=>lower(p)>=0n))throw Error("domination failed");
 return [String(lo),String(hi)];
}
const [a5,b5]=next(a4,b4),[a6,b6]=next(a5,b5);
for(const args of [[a3,b3,3,5317,5318],[a4,b4,4,10542,10543],[a5,b5,5,21300,21301],[a6,b6,6,42568,42569]]) console.log(args[2],verify(...args));```
