# One compacted deletion plus one flip: quartic suffices at optimal tap count

**Carrier.** The [twelve-tap compound-channel result](https://github.com/eliottcassidy2000/math/blob/21ce4f53c487282b6cfa5f35c193c245db7e1206/research/gilbreath_cap14_compound_blind_deletion_flip_exact_twelve_20261214.md) uses the full 58-label capped relative shape, ten trusted cells at depth 45 and offset 1, up to one compacted raw bit deletion and up to one bit flip. Its 340 successful minimal profiles use ordered-column equivalence in the three exterior regions. They are **not** labeled address counts.

**New optimum.** With twelve taps, the minimum degree of the fixed checksum on the received word, taken as the maximum of its degrees on the two received lengths, is **four**. Among the 340 successful profiles, precisely 199 require degree four and 141 require degree five. The optimum has the explicit tap bank

    26,28,30,35,36,40,81,132,137,138,140,141.

The original successful bank (18,30,35,36,38,39,125,130,132,137,138,139) is in the degree-five class. On **each** profile a cubic on undeleted length suffices with the same required color on each shape as the short polynomial. Thus the decoder needs no received-length mark: the two encoder formulas have exactly the same orientation within every trusted fiber. The encoder can see the received length, as in the source. A single polynomial adding an explicit length-indicator variable is a different degree model.

**Equations and replay.** For each projected shape a (the 14 doubleton endpoints suffice), S_a is either the singleton full reading or the set of distinct one-deletion readings, all at the current length. If v(x) is the monomial vector up to the tested degree, first impose (v(s_a)+v(s_b))·w=1 for each native pair a,b, with s_a an arbitrary element of its nonempty center set. Then impose equality of f at all centers within S_a, and equality between each center and all its Hamming neighbors. This makes f constant on the compound neighborhood, so the test is necessary and sufficient. For the second length additionally impose the color already computed for each shape in the first length. Degrees at most three were all impossible in the shorter branch. Lower bounds follow from this branch alone; upper bounds were jointly checked.

To replay, collect each successful T in the source's n=12 loop. Append the following function and loop, using the same Y. Variables are in increasing surviving order; integer bit zero is the first symbol.

```js
function separation(T,drop,d,color){
 const L=T.length-Number(drop), A=Y.map(y=>T.reduce((a,j,i)=>a|(y[j]<<i),0));
 const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
 const P=Array.from({length:1<<L},(_,i)=>i).filter(i=>pc(i)<=d);
 const b=1n<<BigInt(P.length),mask=b-1n,B=[],V=new Map();
 const S=A.map(x=>drop?[...new Set(T.map((_,i)=>(x&((1<<i)-1))|((x>>(i+1))<<i)))]:[x]);
 function val(x){
   if(!V.has(x))V.set(x,P.reduce((s,m,i)=>s|((x&m)===m?1n<<BigInt(i):0n),0n));
   return V.get(x);
 }
 function add(v){
   while(v&mask){
     const j=(v&mask).toString(2).length-1;
     if(B[j])v^=B[j];else{B[j]=v;return true;}
   }
   return !v;
 }
 for(let i=0;i<S.length;i+=2)if(!add(val(S[i][0])^val(S[i+1][0])^b))return null;
 if(color)for(let i=0;i<S.length;i++)if(!add(val(S[i][0])^(color[i]?b:0n)))return null;
 for(const X of S)for(const x of X){
   if(!add(val(X[0])^val(x)))return null;
   for(let j=0;j<L;j++)if(!add(val(x)^val(x^(1<<j))))return null;
 }
 let poly=0n;
 function parity(u){let e=0;while(u){u&=u-1n;e^=1;}return e;}
 for(let j=0;j<P.length;j++)if(B[j]&&((B[j]&b?1:0)^parity(B[j]&poly)))poly|=1n<<BigInt(j);
 return S.map(X=>parity(val(X[0])&poly));
}
let ct=[0,0,0,0,0,0];
for(const T of successfulProfiles){
 if(separation(T,true,3))throw Error("cubic short branch");
 let d=4,c=separation(T,true,d);
 if(!c)c=separation(T,true,++d);
 if(!c||!separation(T,false,3,c))throw Error("incompatible branch colors");
 ct[d]++;
}
if(ct[4]!==199||ct[5]!==141)throw Error("degree profile");
```

This does not assert the same degrees for reads suffering two missing positions or two flips, a decoder without its trusted row, actual prime blocks, or the unrestricted Gilbreath wall.
