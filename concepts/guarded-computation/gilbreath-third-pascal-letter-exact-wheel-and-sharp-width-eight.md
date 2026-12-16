# The free third Pascal letter: exact wheel menu and sharp width-eight cost

Keep an even-site alternating Pascal block on letter 1 and a full block on letter 5, of common dyadic width b≥4. The positive even filler is C and the mark increment is K per unit letter (C,K both positive even), with 3∤C as in the [mixed-mask source](https://github.com/eliottcassidy2000/math/blob/20881af7cd8963630150a9b01d18cf24f0ce8e5d/research/gilbreath-mixed-pascal-mask-common-first-hit-admissible.md). Append any width-b nonwrapping Pascal mask with a positive integral letter a, using the same C,K. The threshold is C+K and we require the original depth-b first hit, equivalently C<3K. On width eight, the exact least largest gap among all admissible tapes in this class is **770**. With a full third mask it is **1050**. Both cost minima uniquely keep the original C=10,K=40; they change the third letter to 19 (alternating) or 26 (full), respectively. Both use a letter different from the first two. Repeating the first letter and prescribing a full block on letter 2 are the different optimizations in the [repeat-letter](https://github.com/eliottcassidy2000/math/blob/85d270ea440e2d8d7468e5613494acd68673e83d/research/gilbreath-alternating-full-alternating-third-wheel.md) and [letter-2](https://github.com/eliottcassidy2000/math/blob/01eb56b66e8843bae8af56ff42d0f279b885664a/research/gilbreath-alternating-full-full-pascal-seam-sharp-wheel.md) notes.

## Exact three-block test

Write k=b/2, R=2C+K, H=C+5K, Q=kR, and D=Q+bH. In a modulus p, let the prefix offset set be
```
P = {jR : 0≤j≤k} ∪ {jR+C+K : 0≤j<k} ∪ {Q+jH : 0≤j≤b}.
```
The prefix lives in p iff P is not the whole field. Let G=C+Ka. The third mask is forced into one of two types by p=3. The first blocks force K=C (mod 3), come home to their starting class, and that class is 2 in units of C. A full third mask needs G=0 (mod 3), hence a=2 (mod 3). Any proper mask avoiding a zero residue has to alternate normalized steps −1,+1: a zero mark and two or more filler steps would already fill the wheel, equal adjacent nonzero steps would fill it, and a nonzero mark equal to the filler would fill it. The even-site version is the only one that can start at the inherited class 2, so it needs G=−C (mod 3), hence a=1 (mod 3).

After this reduction, the exact wheel test is whether **some element of F_p minus P is still outside D+T**, where
```
T (full)        = {jG : 0≤j≤b}
T (alternating) = {j(C+G) : 0≤j≤k} ∪ {j(C+G)+G : 0≤j<k}.
```
This is two translated short progressions at most, and it preserves the actual seam and endpoint. The union condition over p≤3b+1 is sufficient since later primes exceed the number of addresses. The third block is outside every first-hit cone through depth b, and so cannot change those reads.

## Complete fixed-prefix menu at width eight

With C=10,K=40, the following are the **forbidden** values of a (mod p); 2,5,19,23 have no forbidden class. The menu is exhaustive since each wheel depends only on a mod p and larger primes are harmless.
```
 p    alternating        full
 3     0,2                0,1
 7     0,1,2,4,6          0,1,2,3,4,6
11     2,4,7,9            1,2,5,6,7,9,10
13     1,8,10,12          2,4,5,6,7,11
17     9                  5
```
By CRT, the exact menu has 2016 alternating classes or 448 full classes per fundamental period 51051. This period is minimal for each menu: omitting a prime factor would make membership invariant under a nonzero translation of a nonempty proper subset of its prime field. The lowest positive letters are 19 and 26. The respective tapes admit simultaneous starts 171266351 and 28564001 modulo the product of primes through 23. Those are residue certificates, not prime witnesses.

For the unrestricted ratio proof, the two fixed-ratio witnesses supply upper caps 770 and 1050. Under a cap M, every possible positive even C,K has C+5K≤M, and every letter satisfies 1≤a≤floor((M−C)/K). Filter 3∤C, K=C modulo 3 and C<3K, check the appropriate third class mod 3, and test the displayed union. The replay does it by independent accumulation of the physical gaps. In either shape, the corresponding cap admits a unique triple C,K,a, proving the sharp lower bound as well. No result here settles the conjecture for actual consecutive primes.

## Independent archive draws

- [Egyptian-split and runner residue ledger](https://github.com/eliottcassidy2000/math/blob/86fe1ab1a78b702f03a2667e68fce706bfec7348/07-reflections/lrc-egyptian-q-bridge-s397.md): a divisor in the correct residue class is a discrete witness, unlike an approximate reciprocal sum. Here both the accepted third-letter residue and an omitted start residue must be witnessed prime by prime.
- [Rhombus unit-distance carrier](https://github.com/eliottcassidy2000/math/blob/a002004e161acf040918b01521e92b00f5f93efb/05-knowledge/results/rhombus_overlap_elliptic_20261011.md): a specific coordinate ring maps unit differences into the two edges of a residue cycle. Likewise only after normalizing by a unit mod 3 do the permissible third mask steps become precisely −1,+1; a nonunit filler is not covered.
- [Path/cycle Jacobsthal taxonomy](https://github.com/eliottcassidy2000/math/blob/a002004e161acf040918b01521e92b00f5f93efb/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): the archive distinguishes path and cycle recurrences rather than discarding their boundary. At a Pascal seam this means retaining D before translating the third residue silhouette, rather than combining standalone silhouettes.

## Portable exact replay

```js
function prime(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1;}
const P=Array.from({length:26},(_,i)=>i).filter(prime);
function make(C,K,kind,a,b=8){return Array.from({length:3*b},(_,i)=>i<b?C+K*(i%2===0):i<2*b?C+5*K:C+K*a*(kind==="F"||i%2===0));}
function bad(g){return P.filter(p=>{let x=0,mask=1;for(const v of g){x=(x+v)%p;mask|=1<<x;}return mask===(1<<p)-1;});}
function out(g){let r=[];while(g.length){r.push(g[0]);g=g.slice(1).map((v,i)=>Math.abs(v-g[i]));}return r;}

const first=[
 [[0,2],[0,1,2,4,6],[2,4,7,9],[1,8,10,12],[9]],
 [[0,1],[0,1,2,3,4,6],[1,2,5,6,7,9,10],[2,4,5,6,7,11],[5]]
];
const m=[3,7,11,13,17], wires=['A','F'], answers=[[10,40,19],[10,40,26]], starts=[171266351,28564001];
for(let i=0;i<2;i++){
 const mode=wires[i],hit=answers[i],cap=hit[0]+hit[1]*hit[2];
 for(const p of P){
  const z=Array.from({length:p},(_,a)=>a).filter(a=>bad(make(10,40,mode,a)).includes(p));
  const want=m.includes(p)?first[i][m.indexOf(p)]:[];
  if(String(z)!==String(want))throw Error("menu");
 }
 const winners=[];
 for(let K=2;2+5*K<=cap;K+=2)for(let C=2;C+5*K<=cap;C+=2){
  if(C%3===0||(K-C)%3||C>=3*K)continue;
  for(let a=i+1;C+a*K<=cap;a+=3){
   const g=make(C,K,mode,a);
   if(!bad(g).length)winners.push([C,K,a]);
  }
 }
 if(JSON.stringify(winners)!==JSON.stringify([hit]))throw Error(JSON.stringify(winners));
 const g=make(...hit.slice(0,2),mode,hit[2]),a=[0];
 for(const v of g)a.push(a.at(-1)+v);
 if(P.some(p=>a.some(y=>(y+starts[i])%p===0)))throw Error('start');
 if(out(g).findIndex(x=>x>50)!==8)throw Error('left read');
}
```
