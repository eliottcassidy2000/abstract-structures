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
