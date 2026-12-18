# Named Fano lift supports require outside rows even in parity

The [unrestricted signed width-39 lift](./septenary39-signed-transport-lattice-no-congruence-obstruction.md) permits all permutations. Restricting support to a particular positive fractional witness changes the parity problem. For the two published scale-eight supports and the published scale-twelve support the exact checks give:

| Support | Distinct rows | Binary rank | Outside rows required by parity |
|---|---:|---:|---:|
| [Four-orbit 8D](https://github.com/eliottcassidy2000/math/blob/26bfd8e38857d6cc89b2b19ea14c317a09ebc047/research/septenary39-fano-symmetric-integer-lift-exact-eight.md) | 260 | 258 | at least 5 |
| [Distinct-row 8D](https://github.com/eliottcassidy2000/math/blob/011b66c848bde137eaf752585313537f711812c6/research/littlewood-septenary39-invariant-denominator-eight.md) | 312 | 310 | at least 5 |
| Scale 12 from the same source | 402 | 384 | exactly 3 in the binary relaxation |

For scale 12, outsider IDs 1367452, 1432567, 7543261 suffice in the binary relaxation only. Success means that after adding those three transport columns the target reduces to zero modulo the old span; it is not an integer or nonnegative construction. The first two lower bounds are for the two named supports, not for the [pool of all scale-eight lifts](https://github.com/eliottcassidy2000/math/blob/ca343eb82eeaab48f143e43f200b8b5e88fbf623/research/littlewood-septenary39-outside-all-minimum-invariant-lifts.md).

**Method.** Reduce the target and every individual outsider column in the quotient by the binary span of the support. A bank with at most j outsiders would express the target remainder as the XOR of at most j outsider remainders. Repeated residues can be cancelled, so the search takes distinct quotient representatives. For up to four outsiders, pair sums can be indexed with a linear 32-bit hash. The hash only selects possible matches; the full 1,225-bit remainder decides every equality. The lower bound also holds if the coefficients of the 39 total signed rows are arbitrary integers, counting support positions outside the named bank.

**Replay.** Use the linked scale-twelve note through its definitions of `perms,cells,desired,GA,act`, then run:
```js

const orb=new Map(),seen=new Set();
for(const P of perms)if(!seen.has(P.join())){const O=[...new Map(GA.map(g=>{const Q=act(P,g);return [Q.join(),Q]})).values()];O.forEach(Q=>seen.add(Q.join()));orb.set(P.join(""),O);}
const bases=[["1234567","1254637","1342756","1367452"],["1234567","1234657","1432567","1237465","1256437","1367452"],["2143576","1234657","1235476","1254637","1275463","1237465"]];
const masks=new Map([...orb].map(([k,O])=>[k,O.map(P=>cells(P).reduce((x,j)=>x|(1n<<BigInt(j)),0n))]));
const b=desired.reduce((n,v,j)=>n|(BigInt(v&1)<<BigInt(j)),0n);


function outside(L) {
 const N=new Set(L.flatMap(k=>orb.get(k).map(P=>P.join()))), inside=perms.filter(P=>N.has(P.join())), A=new Map();
 function red(x,add){let z=0n;while(x){const u=x&-x,F=A.get(u);if(F)x^=F;else{if(add){A.set(u,x);return 0n;}z|=u;x^=u;}}return z;}
 const v=P=>cells(P).reduce((x,j)=>x|(1n<<BigInt(j)),0n);
 inside.forEach(P=>red(v(P),true));const T=red(b,false),M=new Map();
 for(const P of perms)if(!N.has(P.join())){const j=red(v(P),false);if(!M.has(j))M.set(j,P.join(""));}
 let one=M.get(T),two;
 for(const [x,w] of M)if(M.has(T^x)){two=[w,M.get(T^x)];break;}
 
 const hash=z=>{let g=0;for(let i=0;z;z>>=32n,i++){let v=Number(z&4294967295n)|0;g^=(v<<i)|(v>>>(32-(i&31)));}return g|0;};
 const E=[...M].map(([v,p])=>[hash(v),v,p]), H=new Set(E.map(x=>x[0])), ht=hash(T);let three=null;
 loop:for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
   if(!H.has(ht^E[i][0]^E[j][0]))continue;
   const a=T^E[i][1]^E[j][1];if(M.has(a)){three=[E[i][2],E[j][2],M.get(a)];break loop;}
 }
 
 let four=null;
 if(!three){const n=E.length,H=1<<21,D=H-1,head=new Int32Array(H), next=new Uint32Array(n*(n-1)/2+1),pair=new Uint32Array(next.length);let t=0;
 loop4:for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   const h=E[i][0]^E[j][0], u=h^ht;
   for(let x=head[u&D];x;x=next[x]){
    const k=(pair[x]/n)|0,v=pair[x]%n;
    if((E[k][0]^E[v][0])===u&&(E[i][1]^E[j][1]^E[k][1]^E[v][1])===T){four=[E[i][2],E[j][2],E[k][2],E[v][2]];break loop4;}
   }
   pair[++t]=i*n+j;next[t]=head[h&D];head[h&D]=t;
 }
 }
 return {rows:inside.length,rank:A.size,one,two,three,four};
}
const RR=bases.map(outside);
if(JSON.stringify(RR)!=='[{"rows":260,"rank":258,"three":null,"four":null},{"rows":312,"rank":310,"three":null,"four":null},{"rows":402,"rank":384,"three":["1367452","1432567","7543261"],"four":null}]')throw Error("outside");

```
This concerns the balanced Fano target; feasibility at width 39 remains open.
