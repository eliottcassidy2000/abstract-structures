# Mixed Gilbreath reads: minimum count 10, sharp prime cutoff 31

[Euclid's 100-panel anchored test](https://github.com/eliottcassidy2000/math/blob/dab61436280407a9136c53fb773e9015c313f9db/research/euclid-gilbreath-ten-anchors-close-unanchored-wheel.md) proves ten marks are optimal for primes at most 97. Retain that unanchored admissibility model and the named panels with the same gap bands and parities. The following strengthens the fixed-bank result:

- Ten marks remain necessary even allowing any prime below the smallest start of the ten ambiguous panels, 185543.
- Among ten-mark banks, the smallest achievable largest prime is **31**. At that cutoff the two overlapping panels have exactly one usable two-mark bank: read **435679 mod 19** and **435733 mod 31**. Each of the other eight ambiguous panels can use one mod-3 mark.

The eight individual mod-3 sites, in increasing order, are 185543, 360803, 407359, 790277, 1053617, 1240271, 1301957, 1446703. The two marks in the overlap concern actual observed residues, not defined candidate magnitudes. All other phases remain free subject to wheel avoidance.

## Why this proves a lower bound over the large catalogue

A wrong tape has offsets A_j. Reading the true residue of site named S_i modulo q pins its candidate starting phase to S_i−A_i mod q. It rejects precisely when q divides at least one of the named integers S_i−A_i+A_j. Thus for a fixed position i, every effective prime is in a finite union of factor sets. Factoring these integers for each wrong tape and intersecting its effective-prime sets shows that **neither** of the overlapping panels can be settled with even one mark. The other eight panels have mutually disjoint sites and do not overlap the pair. Consequently at least ten reads are necessary.

For distinct probe primes, two reads reject a tape exactly when at least one rejects it alone: if neither does, their surviving phases glue by CRT. At a common prime, also reject if the two forced starts differ. The exact search includes this common-prime case. Testing primes in order, all candidate pairs through 29 fail; at 31 only the pair above works. These are finite planted-certificate bounds, not a uniform decoder or a leading-wall theorem.

## Replay
Take the [all-wheel replay](https://github.com/eliottcassidy2000/abstract-structures/blob/cddc82af41df3d90f5a4efa8be0ed2d84247a434/abstract-concepts/gilbreath-wheel-optimum-and-admissible-opposite-apex-tapes.md) up to and including the function wheel. Append the following code. The catalogue is built only from exact prime factors; the enumeration checks all tape/start pairs that qualify for the unanchored wheel.

```js

const tr=primes.filter(p=>p<=1500), top=185543;
const f=n=>{let F=[];for(const q of tr){if(q*q>n)break;if(n%q===0){F.push(q);while(n%q===0)n/=q;}}if(n>1&&n<top)F.push(n);return F;};
const rows=[], saved=[];
for(const [d,p,S] of out){
 const tar=apex(S.slice(1).map((v,i)=>(v-S[i])/2)),comps=new Map();
 wheel(S,1155,false,(t,k)=>{if(k!==tar)comps.set(t.join(),t.slice());});
 const bad=[];
 for(const t of comps.values()){const O=[0];for(const x of t)O.push(O.at(-1)+2*x);
 if([13,17,19,23,29,31,37,41,43].some(q=>new Set(O.map(x=>x%q)).size===q))continue;
 bad.push(O);}
 if(!bad.length)continue;
 const m=new Map();for(let i=0;i<S.length;i++){
  const tmp=new Map();for(let j=0;j<bad.length;j++){
   const O=bad[j],b=S[i]-O[i], F=new Set(O.flatMap(x=>f(b+x)));
   for(const q of F)tmp.set(q,(tmp.get(q)??0n)|(1n<<BigInt(j)));
  }
  m.set(S[i],tmp);
 }
 rows.push([p,bad.length,S,m,bad]);
}

for(const [p,n,S,m] of rows){
 const full=(1n<<BigInt(n))-1n;
 const q3=[...m].filter(([i,v])=>v.get(3)===full).map(([i])=>i);
 const one=[...m].some(([i,v])=>[...v.values()].includes(full));
 if(p===435817||p===435859){if(one)throw Error("one mark unexpectedly works");}
 else if(!q3.length)throw Error("missing mod-three mark");
}

const a=rows.find(x=>x[0]===435817),b=rows.find(x=>x[0]===435859),x=[a,b];
const sites=[...new Set([...a[2],...b[2]])].sort((a,b)=>a-b);
let prev=0,best=0,answers=[];
for(const q of tr.filter(p=>p<=47)){
 const bank=tr.filter(p=>p<=q).flatMap(p=>sites.map(i=>[p,i]));
 function works([q1,i],[q2,j]){
  for(const [p,n,S,m,W] of x){
   const z1=S.indexOf(i),z2=S.indexOf(j);
   let rejects=(m.get(i)?.get(q1)??0n)|(m.get(j)?.get(q2)??0n);
   if(q1===q2&&z1>=0&&z2>=0){
    for(let k=0;k<n;k++)if((i-W[k][z1]-j+W[k][z2])%q1)rejects|=1n<<BigInt(k);
   }
   if(rejects!==(1n<<BigInt(n))-1n)return false;
  }
  return true;
 }
 for(let i=0;i<bank.length;i++)for(let j=Math.max(i+1,prev);j<bank.length;j++)if(works(bank[i],bank[j]))answers.push([bank[i],bank[j]]);
 if(answers.length){best=q;break;}prev=bank.length;
}
if(best!==31||answers.length!==1||String(answers[0])!=="19,435679,31,435733")throw Error("unexpected cutoff");

```
