# How many named vertices recover an integral doubly regular tournament clock?

The [single-vertex directed Hankel versus Gram comparison](https://github.com/eliottcassidy2000/math/blob/d4a706db6872fcbb228f9a37beddd3e5e8866673/research/hardy-doubly-regular-tournament-two-clock-smith-laws.md) has rank three in either convention. Keep several named vertices instead. Now there is a concrete distinction among rational spanning, prime-by-prime spanning with a freely chosen bank, and one fixed bank that works integrally.

For an order n=4t+3 doubly regular tournament put k=(n−1)/2 and c=t+1. Write A for adjacency, I for a nonempty set of marked vertices, and 1 for the all-ones column. The integral spans of all marked reads are exactly

    forward only       span_Z{e_i, A e_i, c·1 : i∈I},
    either direction   span_Z{e_i, A e_i, 1   : i∈I}.

Indeed A²+A+cI=cJ and A1=k1; this proves forward closure and generation. In the two-direction case A+Aᵗ+I=J supplies the unit all-ones column. Thus a forward-only bank loses at most one cyclic factor relative to the two-direction bank. For exactly k marks of full rational rank that factor is exactly c, since the 2k+1 displayed generators are independent. Any additional rows of moments may improve which alphabet of marks is sufficient, not this exact span.

## Rational and modular minima

At least k marks are needed over Q by the generator count. Exactly k suffice: on the zero-sum space A has two conjugate nonreal eigenvalues, each of multiplicity k. Choose k coordinate marks whose projections onto the first eigenspace form a basis. Conjugation gives a basis on the other, and every coordinate mark has nonzero projection onto the all-ones eigenspace. The three eigenspaces are separated by polynomials in A over C; hence the forward span has full rank over C and thus over Q.

If c>1, every forward-only bank with exactly k marks fails mod any prime dividing c. The displayed generators already give dimension at most 2k there. Another way to see the obstruction is that A reduces to an operator satisfying A²=−A; its two eigenspaces on the zero-sum space have dimension k by the transpose identity, and the −1 eigenspace also contains the stationary line. A two-direction bank need not lose the same prime.

## Exact catalogue census

Use the order-15 and order-19 rows in [Brendan McKay's catalogue](https://users.cecs.anu.edu.au/~bdm/data/digraphs.html#re), previously used for the [labeled Gram collision](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/tournament_labeled_gram_collision_doubly_regular_20261210.md). For a k-mark set J the full two-direction determinant, up to sign, is det[1 | A_(Jᶜ,J)] after pivoting on the e_i columns. This is a small exact integer test. Its absolute value is unchanged by taking the converse: each off-diagonal column becomes its complement and the 1 column absorbs the translation.

| Catalogue row | Rational minimum | Integral minimum, both directions | Integral minimum, forward only | k-mark banks of determinant ±1 |
|---|---:|---:|---:|---:|
| 15, first | 7 | 8 | 8 | 0 |
| 15, second | 7 | 8 | 8 | 0 |
| 19, first | 9 | 9 | 10 | 3420 |
| 19, second | 9 | 9 | 10 | 3615 |

For each order-15 row, among 6435 seven-sets there are 672 singular, 938 of index 2, and 168 of index 3. So **for every prime one can choose seven good marks**, but no seven-set works at all primes. On order 19, the first row has no singular nine-set, and the second has 1860. This named reconstruction statistic distinguishes the catalogue rows even though their labeled Gram matrices are the same. It is not a formula for their Hamilton counts.

For a literal upper certificate, augment the stated base set by its final vertex (labels start at 0). On 15 the base two-direction index is 2, and the base forward-only index is 8. On 19 those indices are 1 and 5. The augmentation has full forward rank at the only prime that could divide its index, so it spans integrally:

* 15 first: (0,1,2,3,5,10,12) + 13.
* 15 second: (0,1,2,4,5,6,12) + 14.
* 19 first: (0,1,2,3,4,5,6,8,17) + 18.
* 19 second: (0,1,2,3,4,5,6,14,16) + 18.

One can replay by iterating all k-subsets, using integer Bareiss determinants of the complement matrix, then adding the displayed column pair and reducing modulo 2 or 5. This is the exact quantifier distinction between changing the marked bank with the prime and keeping one name set throughout. It concerns finite labeled paths and moments, not a structural proof of the Chan–Pak realization conjecture.

## Exact replay

```js
function survey(row) {
 const n=Math.round((1+Math.sqrt(1+8*row.length))/2),k=n>>1, T=Array.from({length:n},()=>new Uint8Array(n));
 let p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){T[i][j]=+row[p++];T[j][i]=1-T[i][j];}
 const twos=[]; const C=[],R=[],a=new Int32Array((k+1)**2),W=k+1,hist={},mins=[];
 function det(){
  for(let i=0;i<W;i++){a[i*W]=1;for(let j=0;j<k;j++)a[i*W+j+1]=T[R[i]][C[j]];}
  let prev=1;
  for(let i=0;i<W-1;i++){
   let q=i;while(q<W&&a[q*W+i]===0)q++;
   if(q===W)return 0;
   if(q!==i)for(let j=i;j<W;j++){let t=a[i*W+j];a[i*W+j]=a[q*W+j];a[q*W+j]=t;}
   const z=a[i*W+i];
   for(let r=i+1;r<W;r++)for(let j=i+1;j<W;j++)a[r*W+j]=(z*a[r*W+j]-a[r*W+i]*a[i*W+j])/prev;
   prev=z;
  }
  return Math.abs(a[W*W-1]);
 }
 function go(i){
  if(i===n){const d=det();hist[d]=(hist[d]??0)+1;if(d===1&&mins.length<2)mins.push(C.slice());if(d===2&&twos.length<30)twos.push(C.slice());return;}
  if(C.length<k){C.push(i);go(i+1);C.pop();}
  if(R.length<W){R.push(i);go(i+1);R.pop();}
 }
 go(0);
 function rank(J,p,both){
 const V=both?[Array(n).fill(1)]:[];
 for(const j of J){V.push(Array.from({length:n},(_,i)=>+(i===j)));V.push(Array.from({length:n},(_,i)=>T[i][j]));}
 let r=0;
 for(let j=0;j<n;j++){
 let u=r;while(u<V.length&&V[u][j]%p===0)u++;if(u===V.length)continue;
 [V[r],V[u]]=[V[u],V[r]];
 let g=1;while(g*V[r][j]%p!==1)g++;
 V[r]=V[r].map(x=>x*g%p);
 for(let i=r+1;i<V.length;i++){let z=V[i][j];V[i]=V[i].map((x,l)=>(x-z*V[r][l]+p*p)%p);}
 r++;
 }return r;
 }
 let extra;
 for(const J of (n===15?twos:mins))for(let j=0;j<n;j++)if(!J.includes(j)&&rank([...J,j],n===15?2:5,false)===n)extra=[J,j];
 return {n,hist,mins,extra};
}
const rows=[
  "111111100000001110001111000100111010011101101011101010011101000100111010010111110100010110001011001010101",
  "111111100000001110001111000100111010011110100111100110101101001000111001010111110100100110101011001010101",
  "111111111000000000111100001111100000110110011000111100011000111110110111010110011101010110011010110001011000011011011110101100101010110000111011001010100110001011000011101",
  "111111111000000000111100001111100001101010010010111110101001011101110111011000110111010111010100110001011101001011011011101100101010110010011100100110100101110011000011101"
];
const got=rows.map(survey);
if(got.some(r=>!r.extra) || got.map(r=>r.hist[1]??0).join()!=="0,0,3420,3615" ||
   got.map(r=>r.hist[0]??0).join()!=="672,672,0,1860" ||
   got.slice(0,2).some(r=>r.hist[2]!==938||r.hist[3]!==168))throw Error("census");
```
