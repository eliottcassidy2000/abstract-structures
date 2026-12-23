# Exactly five fixed centers are needed for the dyadic adjacent tetrahedral wheel

Let F_m(a,b)=m(m+1)(2m+1)/3+m a²+(m+1)b², the sum for two reflected tetrahedral pairs at adjacent positive centers m,m+1. Offsets are unrestricted 2-adic integers. The minimum fixed palette whose images cover Z_2 is **five**.

The [five-center construction](https://github.com/eliottcassidy2000/math/commit/882414a7c1e349d62667a14809e47818040e01e8) {2,5,6,18,19} covers every dyadic precision: varying a term u a² with v_2(a)=j fills one complete cylinder of depth v_2(u)+2j+3, because odd squares in Z_2 are precisely 1+8 Z_2. Vary the other offset to capture the complete cylinders of depth at most 5. The five sets of covered residues modulo 32, independently replayed, are:
- 2: 5,7,8,12,13,15,21,22,23,24,28,29,30,31
- 5: 1,2,3,4,8,9,11,17,19,20,24,25,26,27
- 6: 3,5,8,10,11,12,13,18,19,21,24,27,28,29
- 18: 5,6,7,8,12,13,14,15,21,23,24,28,29,31
- 19: 0,3,7,8,11,12,15,16,19,23,24,27,31.

For the lower bound **no four cover modulo 1024**, checking all center residues. The constant C_m is a polynomial over Z_2 (3 is invertible), so this rules out every positive integer palette, even a palette of arbitrary 2-adic centers. Four do cover modulo 512 (e.g. 4,1,58,202). Thus 1024 is the first obstructing dyadic precision.

## Exact replay (JavaScript)

Compute each image as a cyclic union of rotations by scaled square residues. Discard any mask contained in another, since that replacement cannot reduce coverage. If replacements leave fewer than four distinct masks, one can pad from the 770 masks to four. Form every distinct pair's missing mask. Four cover iff two of these missing masks are disjoint, allowing the pairs to overlap. The tree below partitions them by actual residue tests; an intersection with the node-wide AND rules out the entire node. At a split residue, if the query misses it too, only the 0 branch is admissible. All surviving leaf comparisons are exact BigInt intersections.

```js
const Q=1024,BQ=1024n,full=(1n<<BQ)-1n;
const bits=Array.from({length:Q},(_,i)=>1n<<BigInt(i));
const sq=[...new Set(bits.map((_,i)=>i*i%Q))], masks=new Map();
for(let m=0;m<Q;m++){
  let raw=0n,image=0n;
  const c=m*(m+1)*(2*m+1)/3%Q;
  for(const v of sq) raw|=bits[(m+1)*v%Q];
  for(const v of sq){
    const q=BigInt((m*v+c)%Q);
    image|=((raw<<q)|(raw>>(BQ-q)))&full;
  }
  if(!masks.has(image)) masks.set(image,m);
}
const rows=[...masks];
const C=rows.filter(([s])=>!rows.some(([t])=>t!==s&&(s&t)===s));
const miss=new Set();
for(let i=0;i<C.length;i++)
  for(let j=i+1;j<C.length;j++)
    miss.add(full^(C[i][0]|C[j][0]));
const M=[...miss];
function tree(L,depth){
  let a=full,o=0n;
  for(const z of L){a&=z;o|=z;}
  let diff=o^a;
  if(depth===30||L.length<16||!diff)return {a,L};
  const candidates=[];
  for(let h=0;h<16&&diff;h++){const c=diff&-diff;diff^=c;candidates.push(c);}
  let b,n=-1;
  for(const c of candidates){
    let z=0;for(const x of L)if(x&c)z++;
    const t=Math.min(z,L.length-z);if(t>n){n=t;b=c;}
  }
  const P=[],Z=[];
  for(const x of L)(x&b?P:Z).push(x);
  return {a,b,P:tree(P,depth+1),Z:tree(Z,depth+1)};
}
const T=tree(M,0);
let leafChecks=0;
function disjoint(t,z){
  if(t.a&z)return false;
  if(t.L){for(const x of t.L){leafChecks++;if(!(x&z))return true;}return false;}
  return disjoint(t.Z,z)||(!(t.b&z)&&disjoint(t.P,z));
}
const cover=M.some(z=>disjoint(T,z));
console.log(C.length,M.length,leafChecks,cover);
// 770 111805 41527543 false
```

This settles the unrestricted-offset dyadic palette, not a uniform positive-height representation by those fixed centers and not the global Pollock conjecture.
