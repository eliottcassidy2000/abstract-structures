# Least admissible half-gap for the cap-18 head and one flat tail

The [fixed-shift horizon](https://github.com/eliottcassidy2000/abstract-structures/blob/cebaa439a75831718ba8feb13332231ba7772cb0/abstract-concepts/gilbreath-first-missing-prime-and-exact-tail-horizon.md) asks when a given a must stop. Invert the question: what is the **least positive a** when L flat marks are required after the cap-18 head? The offsets are
```
2ja+C_j,    C_0,...,C_5 = 0,0,4,18,34,34;
             C_j=70 for 6≤j≤L+5.
```
For L=1,2,3,4 the least locally admissible a is 3,6,12,15, respectively. For **every L≥5** it is the odd primorial P_L or exactly twice P_L. This is the one-ended packet; the [two-ended cap-18 wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/e236f1209c18a01bf1f0050720abe58c9bcf4169/abstract-concepts/gilbreath-exact-cap-eighteen-two-ended-primorial-wheel.md) has a different list of exceptional primes.

For 5≤L≤1050, the doubling lengths are precisely
```
5, 6, 10, 15, 16, 36, 52, 82, 136, 315, 316, 348.
```
For larger L, check at most one prime. If L is even it is p=L+1 when prime; if L is odd it is p=L+2 when prime. Put b=(2P_L)^−1 in F_p. In the even case double exactly when b reduces from one of −1/14, −2/35, −1/22, −1/26, −1/36. In the odd case double exactly when b=−2/35.

## Proof

Every odd prime p≤L must divide a: otherwise the L flat marks exhaust residues mod p. Thus a is a positive multiple of P_L. When it is such a multiple, the primes p≤L do not obstruct: the offset set {0,4,18,34,70} misses a residue at every prime (check 2,3,5, then cardinality). The only remaining primes to test are L<p≤L+6, because there are L+6 marks.

Write d=p−L and scale the offsets by (2a)^−1=b after first subtracting 70. The flat marks cover j=6,…,L+5 mod p, so the d missing positions are S={6−d,…,5}. The j-th head mark hits s∈S precisely when b=(j−s)/(70−C_j). Both primorial candidates give b nonzero since p>L. Each numerator has absolute value at most five, and each denominator is at most 70. If p>1050, modular coincidence of two candidate fractions, or of one candidate and half another, forces rational equality, by the cross-multiplied integer bound 1050. Therefore the exact rational table decides the large-prime test. There are no complete covers of S for d≥3. With d=1 the five listed fractions cover S; with d=2 only −2/35 covers both slots. In each list halving any bad b moves it out of the list. At most one of L+1 and L+2 can be an odd prime. So doubling indeed repairs every large-L failure, and the finite remainder is checked below. This proves least **local admissibility**, not least a for actual prime realization. In particular, it does not provide infinitely many consecutive packets or solve Gilbreath.

```js

const ps=n=>Array.from({length:n-1},(_,i)=>i+2).filter(p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;});
const P=ps(1100), C=[0,0,4,18,34,34];
function pass(L,a){
 for(const p of P.filter(p=>L<p&&p<=L+6)){
  const b=Number((2n*a)%BigInt(p)), seen=new Set();
  for(let j=0;j<L+6;j++)seen.add((j*b+(C[j]??70))%p);
  if(seen.size===p)return false;
 }
 return true;
}
let A=1n;const fail=[];
for(let L=5;L<=1050;L++){
 if(L===5)A=15n;else if(P.includes(L))A*=BigInt(L);
 if(!pass(L,A)){if(!pass(L,2n*A))throw Error("both "+L);fail.push(L);}
}

if(fail.join()!=="5,6,10,15,16,36,52,82,136,315,316,348")throw Error("finite range");
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const rat=(a,b)=>{const q=gcd(a,b);return [a/q,b/q].join("/");};
const answers=[];
for(let d=1;d<=6;d++){
 const M=new Map();
 for(let j=0;j<6;j++)for(let s=6-d;s<=5;s++)if(j!==s){
  const b=rat(j-s,70-C[j]);if(!M.has(b))M.set(b,new Set());M.get(b).add(s);
 }
 answers.push([...M].filter(([,S])=>S.size===d).map(([b])=>b));
}
if(JSON.stringify(answers)!==JSON.stringify([["-1/14","-2/35","-1/22","-1/26","-1/36"],["-2/35"],[],[],[],[]]))throw Error("rational table");
for(const ls of answers)for(const w of ls){const [a,b]=w.split("/").map(Number);if(ls.includes(rat(a,2*b)))throw Error("double");
}
function general(L,a){for(const p of P.filter(p=>p<=L+6)){
 const v=new Set(Array.from({length:L+6},(_,j)=>(2*j*a+(C[j]??70))%p));if(v.size===p)return false;
}return true;}
for(const [L,a] of [[1,3],[2,6],[3,12],[4,15]])if(!general(L,a)||Array.from({length:a-1},(_,j)=>j+1).some(x=>general(L,x)))throw Error("small minima");
```
