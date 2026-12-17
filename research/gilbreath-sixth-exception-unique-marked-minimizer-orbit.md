# The sixth-exception equality case has one marked orbit

The [independent sixth ceiling](https://github.com/eliottcassidy2000/math/blob/653cc1deed1f81c20e3b2326a70cee9b74b370b8/research/hardy-gilbreath-sharp-fourth-fifth-sixth-outlier-increments.md) and the [separate exact replay](https://github.com/eliottcassidy2000/abstract-structures/blob/7317cf71a0e614fc2a75cc76532be108ddb89658/research/gilbreath-final-band-sixth-outlier-sharp-increment.md) give distance 20 on the full and punctured six-cube. Here is the equality structure of the nearest five-exception approximants to one six-bit parity.

There are **180** optimal banks for a fixed six-bit support. They form exactly one orbit, represented by [1,6,24,42,52]. In variables (a,b,c,d,e,f) this is the XOR of a, bc, de, bdf, cef. The singleton a and the common bit f of the two cubic terms are intrinsic. The remaining four bits carry two perfect matchings: bc|de from the quadratic terms, and bd|ce from removing f from the cubic terms. They are distinct and ordered. This gives 6·5·3·2=180 banks. The stabilizer acts as the Klein four group on the four remaining bits. No unnamed digit can occur in any optimal approximant, for every ambient dimension d≥6.

## Exhaustion and lifting

Use the exact kernel in the second linked note, adding a stack bank of chosen labels. Replace visit with the following, without changing pop, L, H, X or Y. It counts optimal punctured banks and checks they are all in the orbit. One can generate the complete orbit by simply permuting the six labels; the displayed matching description generates nothing else.

```js
const allowed=new Set(), bank=[];
const seed=[1,6,24,42,52];
function orbit(p){
 if(p.length===6){
  allowed.add(seed.map(a=>p.reduce((s,k,i)=>s|(((a>>i)&1)<<k),0))
                  .sort((a,b)=>a-b).join());
 }else for(let i=0;i<6;i++)if(!p.includes(i))orbit([...p,i]);
}
orbit([]);
let hits=0,total=0;
function scan(i,left,x,y){
 total++;
 const n=pop(x)+pop(y)-(x&1);
 if(n<20)throw Error("smaller than sharp distance");
 if(n===20){
  hits++;
  if((x&1)||!allowed.delete(bank.join()))throw Error("new orbit or moved origin");
 }
 if(left)for(;i<64;i++){
  bank.push(i);
  scan(i+1,left-1,x^L[i],y^H[i]);
  bank.pop();
 }
}
scan(0,5,X,Y);
if(hits!==180||total!==8303633||allowed.size)throw Error("incomplete orbit");
```

For a bigger cube, restrict all unnamed digits to zero. Every other fiber separately costs at least 20, and the zero fiber still costs at least 20 after puncturing. Thus every global optimum must restrict to a zero-fiber optimum. That restriction has exactly five monomials by the orbit calculation. An unnamed variable would delete its entire monomial in that fiber, leaving at most four, so cannot occur. Conversely every lifted orbit member is optimal. This is a rigid marked repair statement for the synthetic parity target, not an assertion about an observed prime tape.
