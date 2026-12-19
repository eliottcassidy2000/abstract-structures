# The six cheapest-cap depth-12 Gilbreath cones also have minimum guard product 30030

This replay corrects two transposed phases in the earlier note; the bound and counts are unchanged.

The [guard cap census](https://github.com/eliottcassidy2000/abstract-structures/blob/097811dabc0cc10d6b08d405406693d082b8dd48/abstract-concepts/gilbreath-depth-twelve-guard-spectrum.md) gives these six words with cap 13 and a unique phase through 13. This note separates the old cap bound from a global product bound, allowing smaller products to use primes larger than 13, including primes beyond the span. No square powers are needed for prime-divisibility guards.

For each word let A be zero and twice its prefix sums, U its unmarked integer offsets, L its span. A chosen guard prime p can cover any one congruence class of U that avoids A modulo p. A guard system chooses at most one class per prime; the cost is the product of chosen primes. Above L each prime covers any single chosen hole and no second hole. A solution using large primes can therefore replace them by the same number of smallest primes above L, without increasing product. A product strictly below 30030 uses at most five primes, since 30030 is the product of the six smallest. Keeping the first seven larger primes is more than enough.

The replay repeatedly chooses an uncovered hole with the fewest feasible guards, branches over every possible guard for it, and discards branches reaching 30030. A branch can finish early once no holes remain. The node counts below include the root. None finds a cover of smaller product. The old phases attain equality, and square-free factorization forces exactly the old six primes at equality, so the old uniqueness at cap 13 also gives uniqueness at minimum product.

| word | span | nodes |
|---|---:|---:|
| 3133212343215 | 66 | 2954 |
| 3132123432153 | 66 | 3371 |
| 1234321534321 | 68 | 3882 |
| 1234351234321 | 68 | 3207 |
| 3512343212313 | 66 | 3456 |
| 5123432123313 | 66 | 2683 |

~~~js
const check = (w,upper=30030) => {
 const A=[0]; for(const x of w) A.push(A.at(-1)+2*+x);
 const L=A.at(-1);
 const U=Array.from({length:L},(_,i)=>i).filter(i=>!A.includes(i));
 let extra=0,P=[];
 for(let p=2;extra<7;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d)){P.push(p);if(p>L)extra++;}
 const tab=U.map(i=>P.flatMap((p,j)=>A.some(a=>(a-i)%p===0)?[]:[[p,j,U.reduce((m,k,b)=>(k-i)%p===0?m|1n<<BigInt(b):m,0n)]]));
 let nodes=0,best=upper,witness=null;
 function go(left,used,prod,ans){
  nodes++;
  if(!left){if(prod<best){best=prod;witness=ans;}return;}
  let opts=null;
  for(let i=0;i<U.length;i++)if(left>>BigInt(i)&1n){
   const b=tab[i].filter(([p,j])=>prod*p<best&&!(used>>BigInt(j)&1n));
   if(!b.length)return;
   if(!opts||b.length<opts.length)opts=b;
  }
  for(const [p,j,m] of opts)go(left&~m,used|1n<<BigInt(j),prod*p,[...ans,[p,U.find((_,i)=>m>>BigInt(i)&1n)%p]]);
 }
 go((1n<<BigInt(U.length))-1n,0n,1,[]);
 return {w,L,best,nodes,witness};
};
const words=["3133212343215","3132123432153","1234321534321","1234351234321","3512343212313","5123432123313"];
const phases=[6023,8843,8861,21101,21121,23941];
for(const [i,w] of words.entries()){
 const A=new Set([0]); let L=0;
 for(const g of w){L+=2*+g;A.add(L);}
 const P=[2,3,5,7,11,13];
 for(let j=0;j<=L;j++)
  if(A.has(j)===P.some(p=>(phases[i]+j)%p===0))throw Error([w,j]);
 const r=check(w); if(r.witness!==null)throw Error(JSON.stringify(r));
 console.log(r);
}
~~~

The congruence forces interstitial composites only for sufficiently large starts; it does not show simultaneous primality of the marked offsets or prove Gilbreath.
