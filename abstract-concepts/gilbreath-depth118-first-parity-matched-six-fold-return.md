# First equal six-fold height after the depth-118 giant reflects

The [subtraction-only comparison](./gilbreath-depth118-step30-step210-parity-matched-prefix-budget.md) excludes every parity-matched six-driver tie for the step-30 and step-210 rails while both remain on subtraction. The exclusion is sharp about that hypothesis: at the first possible end window permitting a tie, step 30 folds on its fifth driver while step 210 still only subtracts.

Use the same old half-gap G=332306998946228968225951765070086145 and the same exact six-mark admissibility bank. Starting shifts are s₃₀=2f and s₂₁₀=2g, and a=15 or 105 is half the progression step. The read word is (f,|f−a|,|f−a|,|f−a|,|f−a|,|f−a|). The exact first matching placements, minimizing the larger of the two **last** offsets, are

| Datum | Exact integer |
| --- | ---: |
| Step-30 start | 132922799578491587290380706028100840 |
| Step-210 start | 88615199718994391526920470685400720 |
| Larger last offset | 132922799578491587290380706028100990 |
| Common sixth-fold height | 66461399789245793645190353013884510 |

The larger last offset is exactly 2(G+166330)/5. The two driver parity words are identical, 011111. The fifth height on the step-30 side is just 165895; the sixth is its return to the fourth height since both lie in the interval between zero and the steady driver. On the step-210 side there is no strict reflection. Equality of the two heights is not equality of the two appended offsets.

## Proof of first occurrence

Check only larger last offsets up to the displayed witness. For f≥a and f≤G put c=f−a. After the first driver, begin with G−f. If G−f lies from jc to (j+1)c with 0≤j<5, then subtract j times and use the involution x↦c−x for the remaining 5−j steps on [0,c]. If G−f≥5c the final height is G−6f+5a. The candidate cutoff allows only j=3,4,5, where j=5 denotes this last, all-subtraction case. Their height functions are respectively G−4f+3a, 6f−G−5a, G−6f+5a. The sole short exception f<a occurs on step 210 at g=76, and has height G−221. Every step-30 start has f≥153, which gives at most G−843 in the all-subtraction strip. In the other two strips through this end cap the height is less than G/2, so the short exception cannot tie.

If neither side uses j=3, equal slopes require g−f=75 or −75 (both odd), contradicting parity. Opposite slopes would require 3(f+g)=G+300, impossible modulo 3. So at least one side must be in strip 3, i.e. beyond (G+4a)/5. The remaining range through the proposed end cap is under 34,000 starts on each side. For each such f, invert the three affine functions on the other side (there is at most one integer per function); check actual six folds, equal parity, both admissibility banks, and both ends. Exactly the displayed pair survives. The verified branches are 3 on step 30 and 5 on step 210. This gives a proof of integer minimality using a short search independent of the size of the old gap, after reducing the height comparison to affine pieces.

This resolves the one named equal-height comparison on the depth-118 sieve template. It does not realize the six marks as primes, establish maximal fragmentation after the return, or certify the leading Gilbreath column.

```js
const R=664613997892457936451903530140172290n;
const bank=[[2,[1]],[3,[2]],[5,[3]],[7,[2]],[11,[4]],[13,[12]],[17,[4]],[19,[10]],[23,[10]],[29,[22]],[31,[22]],[37,[1,9]],[41,[5,6,38]],[43,[2,7,13,27,38]],[47,[14,30,40,41]]];


const G=332306998946228968225951765070086145n;
const abs=x=>x<0n?-x:x;
const max=(x,y)=>x>y?x:y, min=(x,y)=>x<y?x:y;
const div=(x,y)=>{if(y<0n)return div(-x,-y);return x/y-(x%y<0n?1n:0n)};
const ceil=(x,y)=>-div(-x,y);
const modd=(x,y)=>((x%y)+y)%y;
const ok=(f,D,k)=>bank.every(([p,M])=>{let P=BigInt(p),v=Number(modd(R+2n*f,P));return M.some(m=>!Array.from({length:k},(_,j)=>(v+j*D)%p).includes(m));});
function pieces(a,m=5n){
 let A=[[m-1n,G-m*a,1n,a-1n,-1]];
 for(let j=0n;j<m;j++){
  const r=(m-j)%2n;
  A.push([r?j+2n:-(j+1n),r?-G-(j+1n)*a:G+j*a,ceil(G+(j+1n)*a,j+2n),div(G+j*a,j+1n),Number(j)]);
 }
 A.push([-(m+1n),G+m*a,a,div(G+m*a,m+1n),Number(m)]);
 A.push([1n-(m%2n),m%2n?G-a:-G,G,10n*G,99]);
 return A;
}

const M=(G+166330n)/5n;
const first=(a)=>(G+4n*a)/5n+1n;
function F(f,a){let z=G;for(let j=0;j<6;j++)z=abs(z-(j===0?f:abs(f-a)));return z;}
let best=[];
for(const flip of [false,true]){
 const a=flip?105n:15n,b=flip?15n:105n,da=flip?210:30,db=flip?30:210;
 const ca=5n*a,cb=5n*b;
 for(let f=first(a);f+ca<=M;f++){
  if(!ok(f,da,6))continue;
  const H=F(f,a);
  for(const [u,v] of pieces(b).filter(p=>p[4]>=3&&p[4]<=5)){
   if((H-v)%u)continue;
   const g=(H-v)/u;
   if(g<b||g+cb>M||(f-g)%2n||F(g,b)!==H||!ok(g,db,6))continue;
   best.push([flip,f,g,H,max(f+ca,g+cb)])
  }
 }
}

if(best.length!==1 || best[0][4]!==M || best[0][1]!==66461399789245793645190353014050420n || best[0][2]!==44307599859497195763460235342700360n)throw Error("minimum failure");
console.log(best);
```
