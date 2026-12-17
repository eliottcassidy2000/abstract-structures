# The Gilbreath binary aftershock test composes with two extreme branches per round

Extend the [sharp one-step alternating-sum budget](https://github.com/eliottcassidy2000/abstract-structures/blob/be38cbd7cb63467c76f1d26483773b6daf8592c8/research/gilbreath-two-tail-reads-sharp-aftershock-budget.md). Start with any binary tail B. A round receives an integer driver x, updates x←|x−b| along the tail, and keeps exactly the suffix of emitted symbols from the first binary emission onwards. If the final state is not binary, report failure instead. For an empty input, the round returns an empty tail when x is binary and fails otherwise. The retained suffix moves the seam; the next driver is read at that new seam. Assume each future driver is independently allowed anywhere in [0,H_i], with integer H_i≥1. A failure at any step is cost −1, otherwise terminal cost is the final number of ones.

**Theorem.** The exact worst terminal cost for any finite schedule H_1,…,H_k is unchanged if each driver is restricted to H_i−1 and H_i. One can also discard any longer child with another child as a suffix. This gives a two-branch recursion, not a rule to choose the locally smallest number of ones.

**Proof.** For each x whose output is defined, the output for x+2, if defined, is its suffix. Once the larger driver first becomes binary the two states agree: subtraction of input ones first takes the larger driver to 1, and the smaller has already been cycling between 0 and 1 and has the same parity at that address. If x+2 fails, it is already the worse outcome. This also applies to pairs 0,2 and 1,3. Thus each parity has a terminal child at its largest permitted driver.

For a binary word C that is a suffix of B, take any driver x≤H on B and run along the removed prefix. The resulting state y is still ≤H because a binary input keeps the interval [0,H] invariant for H≥1. The output on C driven by y fails exactly when the output on B driven by x fails; otherwise, the output on C is a suffix of the output on B. In particular, the continuation value of C is no larger than B's: pair the first drivers as above, then use induction on the number of remaining rounds. For zero rounds the assertion is simply monotonicity of the number of ones under deleting a prefix. Apply this dominance to each parity chain at the first round, then repeat at all the descendants. A failing branch needs no further continuation. This proves both reductions and uses no probabilistic or Markov approximation.

The marked seams are essential. A deterministic first driver that produces more ones can be the worse one in round two. The shortest such strict reversal in the checked bank is B=01101, H₁=1 and H₂=2. The first children are 01001 and 10110, with 2 and 3 ones. Their two-round guaranteed budgets are respectively 2 and 1. The proof does not say the smallest current count encodes the future.

## Two genuine consecutive-prime appends

At the consecutive appends ending at primes 98369 and 98377, the first tail starts just after the old last nonbinary address 7 (zero-based). Bound the first driver by 3, and derive a cap on the second driver by folding the genuine second half-gap through the hypothetical first updated prefix, for every permitted first driver (including its nonbinary emissions). This yields a common second cap of 2. The four remaining cases, drivers (2,1),(2,2),(3,1),(3,2), leave 4705,4729,4775,4658 ones respectively. The robust budget is 4658 and the actual two-prime fold has 4775 in the retained tail. At 99971 and 99989 the same test gives caps 1,1 and a robust budget 4725. This certifies only these windows and this marked-tail model. To prove Gilbreath this way would still require a uniform source of caps covering genuine prime drivers, with protected tails replenished indefinitely. Bounds from the *actual path* alone do not justify discarding all other branches of a claimed robust certificate.

## Three archive directions

- [Hamiltonian-endpoint deletion decks](https://github.com/eliottcassidy2000/math/blob/ce33106a232cae0b3ea49f52663dfd646b8eb43e/05-knowledge/hypotheses/HYP-9455-path-weighted-deletion-tower-reconstruction-orders-8-and-9.md): the proved weighted-face identity needs the deleted endpoint mark. Here the suffix starts at the first binary emission; ignoring the seam can feed a different second driver. The archive's general reconstruction question is open in that source.
- [Cyclotomic crystallographic cut-and-project](https://github.com/eliottcassidy2000/math/blob/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4/05-knowledge/hypotheses/HYP-3772-crystallographic-dimension-hierarchy-triple-six-lrc14.md): the exact cyclotomic dimension counts what an ambient representation must retain, not what a single slice sees. Here the two parities survive even when the visible scalar counts agree; the two branches are a dominance reduction, not a state identification.
- [Fraction dynamics and the 90-phase Nim register](https://github.com/eliottcassidy2000/math/blob/70947f071b9654667489376821909272f8902bba/05-knowledge/results/nim39_fraction_dynamics_20261210/FRACTION-PHASE-NIM.md): a marked phase clock can require extra state even when the legal multipliers agree. The strict greedy reversal above gives the corresponding falsifier for forgetting state after one fold.

## Exact replays

This compares all legal drivers against just the two extreme ones for 51,100 binary-word/cap-triple cases:
```js
const result=(()=>{
function T(b,x){let s="";for(const a of b){x=Math.abs(x-Number(a));if(x<=1)s+=x;}return x<=1?s:null;}
function min(b,Hs,top){if(b===null)return -1;if(!Hs.length)return b.replaceAll("0","").length;
 const [H,...r]=Hs,bank=top?[H-1,H]:Array.from({length:H+1},(_,i)=>i);
 return Math.min(...bank.map(x=>min(T(b,x),r,top)));}
let count=0,joint=null;
for(let n=0;n<=8;n++)for(let k=0;k<2**n;k++){
 const b=n?k.toString(2).padStart(n,"0"):"";
 for(let H=1;H<=5;H++)for(let J=1;J<=5;J++)for(let K=1;K<=4;K++){
  if(min(b,[H,J,K],false)!==min(b,[H,J,K],true))throw Error("not exact");
  count++;
 }
 if(!joint)for(let H=1;H<=5;H++)for(let J=1;J<=5;J++){
   const p=[H-1,H].map(x=>T(b,x)); if(p.some(x=>x===null))continue;
   const s=p.map(x=>min(x,[],false)), t=p.map(x=>min(x,[J],true));
   if((s[0]-s[1])*(t[0]-t[1])<0&&Math.min(...t)>=0)joint={b,H,J,p,s,t};
 }
}
return {count,joint};
})();
console.log(result);
```

This independently computes the actual consecutive-prime prefix and verifies both common caps:
```js
const pairs=(()=>{
const M=100000,P=[],m=new Uint8Array(M+1);for(let p=2;p<=M;p++)if(!m[p]){P.push(p);if(p*p<=M)for(let j=p*p;j<=M;j+=p)m[j]=1;}
const A=new Int32Array(P.length);
function append(h,len){let y=h;for(let j=0;j<len;j++){const z=A[j];A[j]=y;y=Math.abs(y-z);}A[len]=y;return y;}
const out=[];
for(let i=2;i<P.length;i++){
 const g=(P[i]-P[i-1])/2,L=i-2;
 if([98369,99971].includes(P[i])&&i+1<P.length){
   const g2=(P[i+1]-P[i])/2;
   let j=L-1;while(j>=0&&A[j]<=1)j--;
   let x0=g,pref=[g];for(let k=0;k<=j;k++){x0=Math.abs(x0-A[k]);pref.push(x0);}
   const H=Math.max(1,x0),ts=[];let J=1;
   for(let x=0;x<=H;x++){
     let b=x,z=g2;for(let k=0;k<pref.length-1;k++)z=Math.abs(z-pref[k]);z=Math.abs(z-x);
     const B=[];
     for(let k=j+1;k<L;k++){
      b=Math.abs(b-A[k]);if(b<=1)B.push(b);else z=Math.abs(z-b);
     }
     if(b>1)throw Error("first");J=Math.max(J,z);ts.push({B,z});
   }
   function n1(B,y){let s=0;for(const a of B){y=Math.abs(y-a);s+=y===1;}return y>1?-1:s;}
   const costs=[H-1,H].map(x=>[n1(ts[x].B,J-1),n1(ts[x].B,J)]);
   const terminal=Math.min(...ts.flatMap(({B})=>Array.from({length:J+1},(_,y)=>n1(B,y))));
   if(terminal!==Math.min(...costs.flat()))throw Error("second");
   out.push({prime:P[i],next:P[i+1],old:j,drivers:[H,J],costs,terminal,actual:n1(ts[x0].B,ts[x0].z)});
 }
 if(append(g,L)>1)throw Error("wall");
}
return out;
})();
console.log(pairs);
```
