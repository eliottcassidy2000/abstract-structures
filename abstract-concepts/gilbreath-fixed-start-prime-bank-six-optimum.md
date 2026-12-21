# Six anchored primes repair the ten all-wheel Gilbreath obstructions

Keep the bands, parities and unanchored admissibility of the [100-panel wheel test](https://github.com/eliottcassidy2000/abstract-structures/blob/cddc82af41df3d90f5a4efa8be0ed2d84247a434/abstract-concepts/gilbreath-wheel-optimum-and-admissible-opposite-apex-tapes.md). The ten ambiguous panels are known by name. For a single common bank of chosen primes, supply each of their ten starting residues at each prime in that bank, and require all sites to avoid zero there. For this comparison let probe primes be below 185543, the least actual start among the ten; no actual site in any of the ten equals a probe prime. A prime in the bank is one modulus choice, not one residue digit overall.

The exact optimum is **six prime moduli**, with four minimum banks: take 11,17,31,47, one of 59 or 22067, and one of 463 or 941. The smallest allowable largest prime is **463**. Giving all exact spans for free leaves the six-prime minimum unchanged, but enables twelve optimum banks: replace 47 by any of 47,73,127. No exact start magnitude or interior site residue is required by the successful verifier.

## Why the optimization is finite

For an admissible wrong tape with offsets A and actual panel start s, a prime q rejects the tape under a supplied phase iff q divides s+a for some a in A. Therefore every wrong tape determines a finite factor set; the whole task is a hitting problem. Factoring s+a in the construction labels which residues to request; the eventual verifier can use the start residue directly. Deduplicate tapes before factoring because unanchored phases do not change A. Six actual rivals, even with exact spans, have pairwise disjoint factor sets:

    {31,14057}, {463,941}, {11,71843}, {59,22067}, {17,19,71}, {47,73,127}.

One rival in the panel ending at 435817 starts at 435559, has the *same* span, and scores 0 instead of 2. It avoids every anchored prime below 463. Its only factor hits below the stipulated bound are 463 and 941. Thus supplying exact span cannot substitute for some anchored prime on this example. The fixed minimax cutoff and the number of prime choices are separate costs.

For replay, keep the first note's code through the end of the function wheel (omit the verification starting at const spec), then append:

```js

const q0=185543, trial=primes.filter(p=>p<=1500), E=[], F=[];
function factors(n){
 if(n>=1500**2)throw Error("extend trial bank");
 const f=[];for(const q of trial){if(q*q>n)break;if(n%q===0){f.push(q);do{n/=q}while(n%q===0);}}
 if(n>1&&n<q0)f.push(n);
 return f;
}
const more=[13,17,19,23,29,31,37,41,43];
for(const [d,p,S] of out){
 const a=apex(S.slice(1).map((v,i)=>(v-S[i])/2));
 const seen=new Set();
 wheel(S,1155,false,(t,k)=>{
  if(k===a||seen.has(t.join()))return;seen.add(t.join());
  const P=[0];for(const x of t)P.push(P.at(-1)+2*x);
  if(more.some(q=>new Set(P.map(x=>x%q)).size===q))return;
  const V=[...new Set(P.flatMap(x=>factors(S[0]+x)))].sort((x,y)=>x-y);
  E.push(V);if(P.at(-1)===p-S[0])F.push(V);
 });
}
const lower=[[31,14057],[463,941],[11,71843],[59,22067],[17,19,71],[47,73,127]];
if(!lower.every(e=>F.some(f=>String(f)===String(e))))throw Error("lower bound");
function solve(rows){
 const min=rows.sort((a,b)=>a.length-b.length).reduce((L,e)=>L.some(f=>f.every(q=>e.includes(q)))?L:[...L,e],[]);
 const sol=new Set();
 function go(S,R){
  if(!R.length){sol.add(S.slice().sort((a,b)=>a-b).join());return;}
  if(S.length===6)return;
  for(const q of R[0])go([...S,q],R.filter(e=>!e.includes(q)));
 }
 go([],min);return [...sol].sort();
}
const X=solve(E),Y=solve(F);
if(X.length!==4||Y.length!==12||!X.includes("11,17,31,47,59,463"))throw Error("bank census");
console.log(X,Y);

```

This is finite panel identification, not a proof of Gilbreath or a simultaneous-primality claim. The site-factor calculation plays the same structural role as the independent phase guard in the prior atlas; it is additional phase data, not a larger unanchored wheel.
