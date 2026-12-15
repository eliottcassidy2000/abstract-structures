# Pivot marks specialize the Gram–Smith polygon over the original DVR

Littlewood's [marked Gram comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/92a6a093bcc36ba5335fa2249dfd36941395f580/abstract-concepts/marked-gram-newton-polygon-and-smith-loss.md) uses one independent mark per row and column to prevent cancellation between minors. The formal marks can be specialized deterministically over the original DVR, with a predictable quadratic precision overhead and no residue-field extension. The specialization uses a pivot order from the supplied matrix; it is not an oracle for finding that order from an unmarked Gram determinant.

Let π be a uniformizer and let A be m×n, rank r. Greedily choose a minimum-valuation nonzero entry of the current Schur complement as pivot, recording its **physical** row and column. Delete its slots and continue until rank r is exhausted. Give the ith chosen row weight x=π^(i−1) and the ith chosen column weight y=π^(i−1). Give unchosen rows and columns arbitrary distinct later positions in their respective orders. If s_k is the valuation of the k-th determinantal divisor, then

    v([t^k] det(I + t Y A^transpose X A)) = 2s_k + k(k−1)   (0≤k≤r).

All higher coefficients are zero. Subtract 2(k−1) from the kth Newton slope and divide by two to recover the kth Smith exponent. One useful check is the [weighted dyadic triangle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48ee5acbdf9d246c4cc9f6523285737926fcc671/notes/project11-boolean-singleton-pair-graph-smith.md): (15,15,19) gives coefficient valuations (30,62,104) under these specialized marks.

## Why the same orders work at every rank

If a pivot a is of minimum valuation, all row and column multipliers used to isolate it are integral. The residual entries b−xy/a each have valuation at least v(a). Repeating yields a diagonal with nondecreasing pivot valuations, so they are the finite Smith exponents. For the physical rows and columns of the first k pivots, the original k×k determinant is the product of those pivots up to sign. This follows by the same Schur updates restricted to the chosen rows and columns. Thus the k-th smallest minor valuation is attained by one chain nested in both row and column marks. In the graph slice it gives a nested selection of minimizing marked rooted-tree / odd-unicycle banks; the component types need not stay unchanged as the rank grows.

Now expand the marked coefficient by Cauchy–Binet. Any k-row and k-column pair has combined mark valuation ≥k(k−1), with equality only for the two physical prefixes. The prefix minor already attains s_k. Thus it is the unique least-valued summand, with no possible cancellation even in residue characteristic two. Over a complete DVR the formula can be used with capped precision only if enough digits survive the specified overhead. Unit specializations from the original mark note have no overhead but can cancel.

## One integer mark bank for a finite list of primes

For an integer matrix and finite marked prime set S, calculate the physical pivot orders separately at each p. Put the row weight equal to the product over p∈S of p^(its zero-based position in that row order), and similarly for columns. At any p∈S, marks from all other primes are p-adic units, so the same coefficient formula and unique leading term hold there. The weight height is at most (m−1)Σ log p for rows and (n−1)Σ log p for columns. This separates local pivot choices from a common finite integer register; it does **not** force the same pivot chain at each prime, as the row (2,3) already illustrates. It also does not identify the joint arithmetic frame in the Lean sources.

## Replay

The independent check enumerates minors and evaluates the specialized coefficient sums for 240 integer matrices over 2-, 3-, and 5-adic valuations, including 35 rank-deficient cases, verifying 458 finite layers.

```js
function check(count=240){
 const abs=x=>x<0n?-x:x;
 const val=(x,p)=>{if(!x)return Infinity;let n=0;while(x%p===0n){x/=p;n++;}return n};
 const gcd=(x,y)=>y?gcd(y,x%y):abs(x);
 const rat=(x,y=1n)=>{const d=gcd(x,y);return [x/d,y/d]};
 const sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
 const comb=(n,k,i=0)=>k===0?[[]]:Array.from({length:n-i},(_,j)=>j+i).flatMap(j=>comb(n,k-1,j+1).map(v=>[j,...v]));
 function det(M){if(!M.length)return 1n;return M.reduce((s,row,i)=>s+(i%2?-1n:1n)*row[0]*det(M.filter((_,j)=>j!==i).map(r=>r.slice(1))),0n);}
 let seed=256123678;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
 let checkedLayers=0, rankDeficient=0;
 for(let tr=0;tr<count;tr++){
  const p=[2n,3n,5n][tr%3],m=1+rnd()%5,n=1+rnd()%5;
  let A=Array.from({length:m},()=>Array.from({length:n},()=>BigInt(rnd()%17-8)*p**BigInt(rnd()%4)));
  if(tr%4===0&&m>1)A[m-1]=[...A[0]];
  if(tr%11===0)A=A.map(r=>r.map(()=>0n));
  let S=A.map(r=>r.map(x=>rat(x))),rows=[...Array(m).keys()],cols=[...Array(n).keys()],R=[],C=[],sv=[];
  while(rows.length&&cols.length){
   let b=Infinity,bi=-1,bj=-1;
   for(let i=0;i<rows.length;i++)for(let j=0;j<cols.length;j++){
    let v=val(S[i][j][0],p)-val(S[i][j][1],p);if(v<b){b=v;bi=i;bj=j;}
   }
   if(bi<0)break;
   let pivot=S[bi][bj];sv.push(b);R.push(rows.splice(bi,1)[0]);C.push(cols.splice(bj,1)[0]);
   let T=S.filter((_,i)=>i!==bi).map((row)=>row.filter((_,j)=>j!==bj).map((x,j)=>sub(x,div(mul(row[bj],S[bi][j+(j>=bj)]),pivot))));
   S=T;
  }
  let t=0;if(sv.length<Math.min(m,n))rankDeficient++;
  const RR=[...R,...rows],CC=[...C,...cols];
  for(let k=1;k<=Math.min(m,n);k++){
   let least=Infinity,g=0n;
   for(const I of comb(m,k))for(const J of comb(n,k)){
    const d=det(I.map(i=>J.map(j=>A[i][j])));
    least=Math.min(least,val(d,p));
    let w=I.reduce((s,i)=>s+RR.indexOf(i),0)+J.reduce((s,j)=>s+CC.indexOf(j),0);
    g+=d*d*p**BigInt(w);
   }
   if(k>sv.length){if(g||least!==Infinity)throw Error('rank');continue;}
   checkedLayers++; t+=sv[k-1];
   const pivot=det(R.slice(0,k).map(i=>C.slice(0,k).map(j=>A[i][j])));
   if(t!==least||val(pivot,p)!==t||val(g,p)!==2*t+k*(k-1))throw Error('value');
  }
 }
 return {count,checkedLayers,rankDeficient};
}
console.log(check());
```
