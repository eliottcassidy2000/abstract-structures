# The optimal span-two bank starts with five blind reads, not two rounds

For the [componentwise optimal 5/7/10 bank and seven legal first reads](https://github.com/eliottcassidy2000/math/blob/fa69f9565bb14eb432d976568a72591843eba2ea/research/weil-gilbreath-span-two-two-lie-all-first-queries-and-profile.md), a fixed opening can consist of up to **five** physical queries. The full list of valid opening subsets has counts (1,7,21,27,15,3) by size 0 through 5. If five queries are made blind, however, **a second blind batch cannot finish at the same profile** on any non-unanimous first transcript.

The target is the XOR between terminals 2 and 3. Put e=23, and pair the two edges through each of the common neighbors 1,4,6. In any honest transcript, the first five reads must be e plus the two pairs associated with two of these three neighbors: the endpoint and private-fringe cut argument forces it. Thus a blind opening is contained in one of three five-read fans. Conversely every fan can be opened blind; an exact decision-tree search verifies that each of its 32 transcripts is solvable at the 5/7/10 caps. Any subset of such a fan is therefore a valid blind opening. In particular the allowable subsets form one optional e times selections from at most two of the three nonempty pair groups. This gives the enumerator
```
(1+x)(1+3((1+x)^2-1)+3((1+x)^2-1)^2)
= 1+7x+21x^2+27x^3+15x^4+3x^5.
```
The eight ruled-out triples among the seven allowed edges pick one edge from each of the three pair groups, with no direct edge.

For each of the three full fans, the three path reports agree on eight raw transcripts, which finish immediately. For each of the other 24 transcripts, enumerate every subset of the ten remaining reads of size at most five. Append that entire subset regardless of its answers. Six would already exceed the maximum cap. No subset succeeds: some possible extension still has two target values or is over the cap for its minimum disagreement. This is an obstruction to a two-round scheme *with five opening reads* only. It does not assert an optimal number of rounds if the opening is shorter.

## Replay

```js
function go(caps){
const n=6,full=(1n<<64n)-1n,Q=[],edge=[];
for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++)if(j===n||j-i<=2){let a=0n;for(let z=0;z<64;z++)if(((z>>i)^(z>>j))&1)a|=1n<<BigInt(z);Q.push(a);edge.push([i,j]);}
let T=0n;for(let z=0;z<64;z++)if(((z>>2)^(z>>3))&1)T|=1n<<BigInt(z);
const memo=new Map, policy=new Map;
function move(A,B,C,v){const w=full^v;return [A&v,(B&v)|(A&w),(C&v)|(B&w)]}
function solve(A,B,C,U,q){
const S=A|B|C;if(!S)return true;
const e=A?0:B?1:2;if(q>caps[e])return false;
if(!(S&T)||!(S&(full^T)))return true;
if(q===Math.max(...caps))return false;
const key=[A,B,C,U].join(",");if(memo.has(key))return memo.get(key);
for(let i=0;i<Q.length;i++)if(U>>i&1){
const v=Q[i],V=U^(1<<i);
if(solve(...move(A,B,C,v),V,q+1)&&solve(...move(A,B,C,full^v),V,q+1)){memo.set(key,true);policy.set(key,i);return true}}
memo.set(key,false);return false
}
const init=(1<<Q.length)-1;
function check(F,q,A,B,C,U){if(!(A|B|C))return true;if(!F.length)return solve(A,B,C,U,q);const [i,...tail]=F,V=U^(1<<i);return check(tail,q+1,...move(A,B,C,Q[i]),V)&&check(tail,q+1,...move(A,B,C,full^Q[i]),V)}
const allowed=edge.map((e,i)=>i).filter(i=>check([i],0,full,0n,0n,init));const a=Array.from({length:8},()=>[]);
for(let mask=0;mask<1<<allowed.length;mask++){const F=allowed.filter((_,i)=>mask>>i&1);if(check(F,0,full,0n,0n,init))a[F.length].push(F.map(i=>edge[i].join("")))}
return {a,edge,memo:memo.size}
}
const res=go([5,7,10]);
if(res.a.map(x=>x.length).join()!=="1,7,21,27,15,3,0,0")throw Error("opening census");
for(const fan of res.a[5]){
 const ids=fan.map(e=>res.edge.findIndex(q=>q.join("")===e));
 const rem=res.edge.map((_,i)=>i).filter(i=>!ids.includes(i));
 let done=0;
 for(let y=0;y<32;y++){
   const accepts=(rest)=>{
     for(let z=0;z<1<<rest.length;z++){
       const q=ids.concat(rest), bits=y+(z<<5);let d=3,targets=0;
       for(let a=0;a<64;a++){
         let e=0;
         for(let i=0;i<q.length;i++){const [u,v]=res.edge[q[i]];e+=((a>>u)^(a>>v)^(bits>>i))&1;}
         if(e<=2){d=Math.min(d,e);targets|=1<<(((a>>2)^(a>>3))&1);}
       }
       if(targets&&(targets===3||q.length>[5,7,10][d]))return false;
     }return true;
   };
   if(accepts([])){done++;continue}
   for(let mask=1;mask<1<<rem.length;mask++){
     const rest=rem.filter((_,k)=>mask>>k&1);
     if(rest.length<=5&&accepts(rest))throw Error("two-round counterexample");
   }
 }
 if(done!==8)throw Error("unanimous census");
}
```

Three historical lenses: the [Mac Lane quartet port analysis](https://github.com/eliottcassidy2000/math/blob/0a4cce3926a345f2fa176507ebb5610d5fade7d0/05-knowledge/results/mac_lane_six_functions_quartet_ports_20261208.md) separates reassociation from downstream transport; here order within one blind batch is irrelevant, but a second adaptive choice is necessary after non-unanimity. The [Lehmer-five / Collatz memory comparison](https://github.com/eliottcassidy2000/math/blob/7e25f081c16e77f2022b2ae02614332cacf25669/05-knowledge/results/collatz_aliquot_lehmer_five_20260927.md) suggests explicitly charging for information that is not retained for free: the first transcript gives a certified lie count without a sufficient fixed continuation. The [icosahedral fifteen notebook](https://github.com/eliottcassidy2000/math/blob/fb9349806b96d8c4090df2df69f258cb479c6801/07-reflections/the-icosahedral-fifteen-s6.md) motivates a local incidence count instead of a bare fifteen; here the fifteen allowed four-read prefixes arise as three fan facets with five possible deletions each. No numerical equality implies a group action.

Scope: distinct physical reads in the six-endpoint span-two bank only. No change to the original prime-2 wall or the infinite conjecture.
