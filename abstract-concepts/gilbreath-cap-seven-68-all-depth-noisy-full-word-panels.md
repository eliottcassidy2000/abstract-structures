# Every full-row depth has a sharp noisy original-gap budget

Take the 3,904 admissible cap-seven 68-gap words and suppose the CRT phase, span, and entire integer row at one depth d are trusted. The observer must recover the **whole original tape**, not just the positions of the 14s. A fixed side panel queries original named gap positions, with repeats allowed. For e errors and f erasures write D=2e+f+1, the required distance between transcripts. The exact minimum size is:

| Depth d | With span trusted | Distinct optimal panels at D=1 |
| --- | ---: | ---: |
| 0 | 0 | 1 |
| 1–2 | 4D | 16 |
| 3–45 | 6D | 16 |
| 46 | 6D | 9 |
| 47–58 | 10D | 2,704 |
| 59–60 | 11D + (D mod 2) | 25,600 |
| 61 | 12D + 2(D mod 2) | 102,400 |
| 62 | 12D + 2(D mod 2) | 1,024 |
| 63–65 | 18D | 2,304 |
| 66 | 19D | 4,608 |
| 67 | 20D | 2,304 |

**Without the span, add exactly D reads at every positive depth**, all at gap index 67 (zero-based). Knowing the span fixes that gap within each phase. If two words have different spans they differ at 67; conversely some same-row words differ only there already at depth one. Thus the exact conflict family without span is the old family plus a singleton. This extends [the original depth-four recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/cd90956c68a53f1cd5358813e67eba3587a0fd68).

At depth 62, one wrong physical report needs **38 reads with span, 41 without**, rather than the 42 or 45 from tripling a noiseless bank. The savings come from two coupled families of conflicts, not from sending coded XORs.

## Reduce read multiplicities to a finite covering problem

For any two words with the same trusted receipt, record the original gap indices on which they differ. Correcting the prescribed errors and erasures is equivalent to putting at least D units of read multiplicity on each such support. Subsumed supports can be removed. Compare depths using the full integer row; all subsequent rows are functions of it, so constraints can only accumulate before subsumption. The complete lists change at depths 0,1,3,46,47,59,61,62,63,66,67.

At all depths except 59–62 the maximum number of pairwise disjoint conflict supports equals the noiseless panel size. Multiplying that packing bound by D and repeating a noiseless minimizer certifies the first, second, third, fourth, fifth, ninth, tenth and eleventh table entries. A support of size four or eight still charges D, because all four or eight coordinates may differ in just one competing pair.

At 59–60 the conflict components are two mirrored copies of two disjoint pairs plus a triangle on three *pair masses*, with one redundant cross test; the other four components each cost D. For one nontrivial component the pair constraints contribute 2D, and the triangle contributes ceil(3D/2). The cross test can be met by putting each of the first two pair masses on its endpoint belonging to the cross test. For example the left component has mandatory pairs {22,23},{6,7}; its triangle pair masses are on {4,5},{8,9},{56,57}; and the cross test is {7,8,23,24}. This gives 11D+(D mod 2) in total.

At 61 there are two mirrored nontrivial components. Each has the same two independent mandatory pairs, a K₄ and a K₃ on pair masses sharing one vertex, and a cross test met as before. On the left the K₄ masses are {4,5},{8,9},{30,31},{56,57}, and the added triangle masses are {30,31},{28,29},{46,47}. If x is the shared mass, the minimum cost on the glued cliques is
`x + max(ceil(3D/2),3(D−x)) + max(D,2(D−x))`.
For x≤D/2 this decreases in x, and above D/2 the best nearest integer is ceil(D/2). The value is 3D+(D mod 2). Add the two mandatory masses per component and the two independent three-address paths, obtaining 12D+2(D mod 2).

At 62, the lower bound from depth 61 persists. A demand-two witness costs 24: put multiplicity two at 7,13,23,54,61 and multiplicity one at 5,9,11,20,29,31,37,39,44,45,47,57,59,63 (zero-based). A demand-one witness of size 14 is verified in the replay. Add copies of the demand-two witness and one demand-one witness when needed. This certifies the same exact formula even though the optimal noiseless family shrinks by a factor of 100.

## Exact replay

Load `words` as in the [depth-four replay](https://github.com/eliottcassidy2000/abstract-structures/blob/188b74ce363e747c7d2f9bbfb145bf5a163bd458/abstract-concepts/gilbreath-cap-seven-68-integer-tail-seven-mark-recovery.md): use depth 68 in the published backtracker, with half-gap prefix arrays. The following code reproduces the minimal conflict lists and exact noiseless panel counts by splitting connected components. The packing computation verifies all the repetition lower bounds.

```js
const pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n};
const B=Array.from({length:68},(_,i)=>1n<<BigInt(i));
const V=words.map(({start,p})=>{
 const h=p.slice(1).map((v,i)=>(v-p[i]-1)/2);
 let a=0n,b=0n;for(let i=0;i<68;i++){if(h[i]&1)a|=B[i];if(h[i]&2)b|=B[i];}
 return {key:start+':'+p.at(-1),row:h,a,b};
});
function analyze(E){
 let F=E.slice(),k=0,m=0,total=1;
 while(F.length){
  let u=F[0],v;do{v=u;for(const x of F)if(x&u)u|=x;}while(u!==v);
  const H=F.filter(x=>x&u);F=F.filter(x=>!(x&u));
  let K=0,S=new Set();
  function cover(a,t){const x=H.find(x=>!(a&x));if(!x){S.add(a);return;}if(t)for(let z=x;z;z&=z-1n)cover(a|(z&-z),t-1);}
  for(;!S.size;K++)cover(0n,K);k+=K-1;total*=S.size;
  const memo=new Map();
  function pack(L){if(!L.length)return 0;const key=L.join();if(memo.has(key))return memo.get(key);
   const x=L[0],v=Math.max(pack(L.slice(1)),1+pack(L.slice(1).filter(y=>!(x&y))));memo.set(key,v);return v;}
  m+=pack(H);
 }
 return {k,m,total};
}
const rows=[],starts=[0,1,3,46,47,59,61,62,63,66,67];
let prior='';
for(let d=0;d<68;d++){
 const G=new Map(),H=new Set();
 for(const x of V){const k=x.key+':'+x.row.join();if(!G.has(k))G.set(k,[]);G.get(k).push(x);}
 for(const W of G.values())for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)H.add((W[i].a^W[j].a)|(W[i].b^W[j].b));
 const M=[];for(const h of [...H].sort((a,b)=>pop(a)-pop(b)))if(!M.some(x=>(x&h)===x))M.push(h);
 const key=M.slice().sort((a,b)=>a<b?-1:a>b?1:0).join()||'.';
 if(key!==prior){rows.push({d,...analyze(M)});prior=key;}
 if(d===62){
  const twice=new Set([7,13,23,54,61]),once=new Set([5,9,11,20,29,31,37,39,44,45,47,57,59,63]);
  for(const m of M){let x=0;B.forEach((v,j)=>{if(v&m)x+=twice.has(j)?2:once.has(j)?1:0});if(x<2)throw Error('demand two');}
 }
 for(const x of V)x.row=x.row.slice(1).map((v,j)=>Math.abs(v-x.row[j]));
}
if(rows.map(z=>z.d).join()!==starts.join())throw Error('changes');
if(rows.map(z=>z.k).join()!=="0,4,6,6,10,12,14,14,18,19,20")throw Error('covers');
if(rows.map(z=>z.m).join()!=="0,4,6,6,10,10,12,12,18,19,20")throw Error('packings');
if(rows.map(z=>z.total).join()!=="1,16,16,9,2704,25600,102400,1024,2304,4608,2304")throw Error('panel counts');
```

This is a finite statement about named admissible gap tapes. It does not assert that they occur on actual primes or settle Gilbreath's leading wall.
