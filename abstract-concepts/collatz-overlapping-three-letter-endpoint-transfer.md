# An overlapping three-letter Collatz transfer is cheaper than a two-letter switch

[Principia's public frontier](https://github.com/PrincipiaMathOrg/collatz/blob/main/agent-code/collatz-frontier/most_promising_approaches.md) separates the exact fixed-depth inverse envelope from control of its moving minimum. This explicit overlap broadens the cheap competitors in the former. It extends [the two-letter transfer law](https://github.com/eliottcassidy2000/math/blob/e78b7f828e23b861641da3a56ee9a163df21b4a5/research/riemann-principia-collatz-equal-budget-endpoint-transfers.md), not the conjecture.

Let A_l be the prefix sum before letter l in a length-r positive valuation word. The carry is sum_{l=0}^{r-1} 3^(r-1-l)2^A_l. A common total budget means that two words give a common endpoint progression exactly when their carries agree mod 3^r. An odd endpoint in that progression produces odd predecessors with those exact valuations by reversing division by 3 at each step; take it sufficiently large for positivity.

Take three consecutive letters a,b,c ending at letter j>=2 (zero-based), with c>=3. Replace them by a+1,b+1,c-2. Only the two prefix sums before b and c change, respectively by 1 and 2. If P is the prefix sum before a, the carry increment is exactly
     
    3^(r-j) 2^(P+a) (1+2^b).

It is positive. The endpoint class is preserved if and only if 3^j divides 1+2^b. For b even this fails. For b odd, LTE gives v_3(1+2^b)=1+v_3(b). Thus the precise minimum donor middle letter is b=3^(j-1), and the minimum budget in the moving triple is 4+3^(j-1). Where positive predecessors exist, the edited word always gives the smaller predecessor because its carry is strictly larger and its total halving budget is unchanged.

The first case j=2, word length 3, has total budget 7. The words (1,3,3) and (2,4,1) have carries 31 and 85, congruent modulo 27. For z=11+54t with t a nonnegative integer,
     
    51+256t -> 77+384t -> 29+144t -> 11+54t
    49+256t -> 37+192t ->  7+36t -> 11+54t.

The smaller predecessor has its first drop at odd step one, while the larger first drops at odd step two. So common endpoint, same total and first-drop time are three different observations. The replay checks that below budget seven no two distinct length-three valuation words have the same carry mod 27, and that this pair is unique at seven. The least any two-letter transfer can cost at length three is 3+6=9, by the previous theorem. Thus the overlapping pair strictly beats all two-letter transfers at that length. This is not a bound on all possible overlapping transfers at greater depth or on eventual first descent of arbitrary seeds.

```js
const expected = [[7,4,[1,3,3],[2,4,1]]], got=[];
for(let B=3; B<=7; B++){
 const seen=new Map();
 for(let a=1; a<B-1; a++)for(let b=1;b<B-a;b++){
  const c=B-a-b, h=(9+3*2**a+2**(a+b))%27, w=[a,b,c];
  if(seen.has(h))got.push([B,h,seen.get(h),w]);else seen.set(h,w);
 }
}
if(JSON.stringify(expected)!==JSON.stringify(got))throw Error('wrong collision count');
for(let t=0;t<1000;t++)for(const [start,word] of [[51+256*t,[1,3,3]],[49+256*t,[2,4,1]]]){
 let x=start;for(const a of word){x=(3*x+1)/2**a;if(!Number.isInteger(x)||x%2!==1)throw Error('bad valuation');}
 if(x!==11+54*t)throw Error('bad endpoint');
}
```

## All depths: exact first collision budget and classification

At every r>=3 the smallest budget permitting distinct words at a common endpoint is r+4. At this budget there are exactly r-2 unordered colliding pairs of words (and no triple), each giving a predecessor gap of two. This upgrades the overlapping construction to all-word optimality. Riemann already documented attainability at every depth by appending ones; Weil independently documented the shifted triple. The lower bound and classification below allow arbitrary valuation words, not just those edits.

Let u_l=A_l-l and v_l=B_l-l denote the cumulative extras in the two words, with endpoints u_0=v_0=0 and u_r=v_r=k. Starting with c=0, read positions l from r-1 to 0. At each position update c to (2c+2^u_l-2^v_l)/3, requiring divisibility by 3. This is exactly trailing-digit stripping of the original carry difference: just before the division, the last stripped carry has gained the factor two because the index has decreased by one. At the end c=(C-C')/3^r. A successful path must finish u=v=0 and must have read unequal u,v at least once. Given u_l nondecreasing in forward time, any backward path of precisely r such transitions is realized by a positive word. With fixed k, |c|<=2^k-1 is invariant; the graph is finite and exact, even for unbounded r.

The exhaustive closure counts for k=0,1,2,3,4 are 1,2,7,14,29 states. At k<=3 no unequal path reaches u=v=0. For k=4, restrict to paths that can reach a successful terminal. One orientation of the live graph has these arrows and no others, writing states as (u,v,c):

    (4,4,0) -> (4,4,0) or (2,4,-4)
    (2,4,-4) -> (0,1,-3) or (2,3,-4)
    (2,3,-4) -> (2,3,-4) or (0,1,-3)
    (0,1,-3) -> (0,0,-2).

The other orientation swaps u,v and negates c. Thus there is one unoriented route with base length three and a freely padded common suffix of ones. The other has base length four with both arbitrary common suffix and arbitrary internal run of ones. There are 1+(r-3) routes at length r>=3, counting the second family as zero at r=3. Both terminate at difference of magnitude two. No word has more than one rival: on this orientation one word begins (1,3), the other begins (2,4) in the first family and (2,3) in the second. Within either family a word uniquely determines the padding lengths. All endpoints in the associated odd residue class sufficiently large give actual realizations. This is an exact fixed-depth result, not control of the exposed minimum along every orbit.

```js
const close=k=>{const todo=[[k,k,0,false]],dist=new Map([[todo[0].join(),0]]);let hits=[];for(let p=0;p<todo.length;p++){let [u,v,c,d]=todo[p],a=dist.get(todo[p].join());if(u===0&&v===0&&d)hits.push([a,c]);for(let x=0;x<=u;x++)for(let y=0;y<=v;y++){let z=2*c+2**x-2**y;if(z%3)continue;let w=[x,y,z/3,d||x!==y],key=w.join();if(!dist.has(key)){dist.set(key,a+1);todo.push(w)}}}return {k,count:todo.length,hits,states:todo}};
for(let k=0;k<=4;k++)console.log(close(k));
const a=close(4).states, live=new Set(["0,0,-2,true","0,0,2,true"]);
function edge([u,v,c,d],[x,y,e,f]){return x<=u&&y<=v&&3*e===2*c+2**x-2**y&&f===(d||x!==y);}
let n;do{n=live.size;for(const x of a)if(a.some(y=>live.has(y.join())&&edge(x,y)))live.add(x.join());}while(live.size!==n);
for(const x of a.filter(x=>live.has(x.join())))console.log(x,a.filter(y=>live.has(y.join())&&edge(x,y)));
```
