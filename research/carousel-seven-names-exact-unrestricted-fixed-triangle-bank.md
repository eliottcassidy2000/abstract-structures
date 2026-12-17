# Seven-name circular register: exactly 14 fixed triangle reads

This sharpens the [anchored bank and 10-read adaptive theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/cb1889a57eee83fe9b118b2ab07e504f91dd4138/research/carousel-unframed-power-exact-cyclic-order.md). This result is exhaustive finite computation, with no claim about arbitrary arity.

Cut at name 0 and store the 15 pair bits on names 1,...,6, lexicographically ordered. Each triple reads the parity of the pairs it contains (pairs to 0 are omitted). Let D be the XOR differences of two circular orders, including 0. A fixed bank is injective precisely when its binary kernel meets D only at zero. All triangles span dimension 15 by the anchored triangles.

The example bank is 012, 013, 016, 024, 026, 035, 036, 045, 046, 056, 125, 134, 145, 234. Its rank is 14 and its sole nonzero kernel vector is 684 in the indicated bit order, outside D. To exclude 13 or fewer reads, discard dependent rows and append independent triangle rows to rank 13. Appending cannot spoil injectivity. Its kernel would be a 2-plane whose three nonzero elements lie outside D. For each such plane, collect every physical triangle annihilating that plane. A rank-13 bank with that kernel exists iff these available rows span rank 13. There are 131,600 planes to test, and none attains rank 13.

The archive connections have operational content: the Paley(7) star triangles use the same cycle-coordinate system, the marked register exchanges frame values for periods as in Neményi, and the [paired cyclotomic sign bank](https://github.com/eliottcassidy2000/abstract-structures/blob/b7e7d93cbb88d53d2e5d9bfa09b4e5d2a0b1c348/concepts/coherence-vs-cost/cyclotomic-neighbor-sign-products-sharp-fault-budget.md) similarly restricts measurements physically, rather than allowing arbitrary binary combinations. Here there are no answer errors.

```js
const T=[], E=[];
for(let i=0;i<7;i++) for(let j=i+1;j<7;j++){
  if(i) E.push([i,j]);
  for(let k=j+1;k<7;k++) T.push([i,j,k]);
}
const V=T.map(t=>E.reduce((a,[i,j],k)=>a|((t.includes(i)&&t.includes(j))<<k),0));
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(q=>[x,...q])):[[]];
const P=perm([1,2,3,4,5,6]).map(p=>E.reduce((a,[i,j],k)=>a|((p.indexOf(i)<p.indexOf(j))<<k),0));
const D=new Uint8Array(32768); D[0]=1;
for(let i=0;i<P.length;i++) for(let j=0;j<i;j++) D[P[i]^P[j]]=1;
const good=[]; for(let i=1;i<32768;i++) if(!D[i]) good.push(i);
const parity=x=>{x^=x>>8; x^=x>>4; return (0x6996>>(x&15))&1};
const Z=[]; for(const a of good) Z[a]=V.reduce((m,v,i)=>m|((parity(a&v)?0n:1n)<<BigInt(i)),0n);
const rank=rows=>{const p=new Int32Array(15);let r=0;
  for(let w of rows) while(w){const b=31-Math.clz32(w);if(!p[b]){p[b]=w;r++;break}w^=p[b]}
  return r};
const bank="012 013 016 024 026 035 036 045 046 056 125 134 145 234".split(" ");
const W=V.filter((_,i)=>bank.includes(T[i].join("")));
if(rank(W)!==14||D[684]||W.some(v=>parity(v&684))) throw Error("bank");
let tested=0;
for(let i=0;i<good.length;i++) for(let j=i+1;j<good.length;j++){
 const a=good[i], b=good[j], c=a^b;
 if(c<=b||D[c]) continue;
 tested++;
 const mask=Z[a]&Z[b];
 if(rank(V.filter((_,i)=>(mask>>BigInt(i))&1n))>=13) throw Error("13-bit bank");
}
if(tested!==131600||good.length!==3024) throw Error("census");
```
