# The lightest fragmented driver survives the 210 wheel at every depth

The [minimum-mass fragmentation proof](./gilbreath-maximal-fragmentation-all-deficits-minimum-mass.md) found a mod-3 obstruction for one monotone inverse of the unscaled tape (2^d+1,2^(d−1),...,2). Move the signs only in the first row of the inverse triangle. This keeps that same minimum driver and avoids 2,3,5,7 for **every** d. The next prime wheel, including 11, distinguishes 14 of 60 phases at all d≥61 in this sign-restricted inverse family.

## The actual inverse, not just residues

Starting from the right, let the half-gaps be h_0=2^d+1 and h_(k+1)=h_k ± 2^(d−k−1) for k=0,...,d−2. The right diagonal at the k-th inverse column is (h_k,2^(d−k−1),2^(d−k−2),...,2). To move one column left, subtract consecutive lower driver entries, leaving the next descending powers of two; at the top, choose either sign. The smaller possible h_k is at least 2^(d−k)+1, so every label remains strictly ordered. Forward absolute differences verify the exact named right diagonal for every sign choice. No scale and no change to the fragmented driver is needed.

If the rightmost label is odd, all labels are odd. Over mod 3, the next earlier label x−2(h±2^e) has two distinct possible residues. At most one is forbidden, so one can always proceed, already showing the monotone mod-3 obstruction is not intrinsic.

## The 7 and 11 wheels

For an odd wheel modulus M use state (x,h), the current label and right-to-left half-gap mod M. One reverse step at phase e sends (x,h) to (x−2u,u) with u=h±2^e; keep only unit labels x and x−2u. Start with any unit label and h=2^d+1. The transition clocks have period ord_M(2). Apply a full period to the **reachable set**, not to one guessed path. A repeated nonempty set proves nonemptiness for all further periods and all prefixes between them. An empty full period rules out that phase as soon as the actual inverse is at least one period long.

For M=105, all 12 initial depth phases repeat nonemptily within six blocks. With M=1155, the period is 60; for d≥61 the viable phases are exactly

    0, 1, 2, 21, 45, 46, 47, 48, 51, 52, 53, 57, 58, 59   (mod 60).

All other phases empty on the first full block. This classifies only inverses with lower subtraction and top signed choices, not all inverses or true consecutive-prime realizations. Compare the [monotone-geometric prime wheel](https://github.com/eliottcassidy2000/math/blob/ba9c982d13cc48dc1411d5abceec77adac311366/research/gilbreath-dyadic-fragmentation-prime-realization-artin-append.md): here it is the retained sign freedom, not a changed common scale, that repairs the first wheel.

```js

function check(M){
 let P=1;for(let z=2%M;z!==1;z=z*2%M)P++;
 let two=[1];for(let i=1;i<=P;i++)two.push(two.at(-1)*2%M);
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
 let all=[];for(let a=0;a<M;a++)if(gcd(a,M)===1)all.push(a);
 let ok=new Uint8Array(M);for(const a of all)ok[a]=1;
 const next=(z,e,s)=>{let h=z%M,x=(z-h)/M,u=(h+M+s*two[e])%M,y=(x+2*(M-u))%M;return ok[y]?y*M+u:-1;};
 let results=[];
 for(let phase=0;phase<P;phase++){
  const h=(two[phase]+1)%M;let A=new Set(all.map(a=>a*M+h)),seen=new Map(),out;
  for(let k=0;k<15;k++){
   let key=[...A].sort((a,b)=>a-b).join(",");
   if(!A.size){out=[k,"empty"];break;}
   if(seen.has(key)){out=[k,seen.get(key),A.size];break;}
   seen.set(key,k);
   for(let j=1;j<=P;j++){const e=(phase-j+P)%P,B=new Set();for(const z of A)for(const s of [-1,1]){const w=next(z,e,s);if(w>=0)B.add(w);}A=B;}
  }
  results.push(out??[null,A.size]);
 }
 return [M,P,results];
}
console.log([3,15,105,1155].map(check));
```
