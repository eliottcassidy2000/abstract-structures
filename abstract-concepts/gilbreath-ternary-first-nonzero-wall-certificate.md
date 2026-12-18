# A cap-two row needs only its first nonzero entry to certify the Gilbreath wall

Let D be the adjacent absolute difference, applied to a finite row with entries in {0,1,2}. All subsequent left-edge entries are in {0,1} **if and only if the first nonzero entry is 1 or the row is entirely zero.** This complements the [two-boundary observer](gilbreath-arbitrary-strip-exact-two-boundary-observability.md): for a yes/no wall certificate a cap-two row has a much smaller observable than it has under arbitrary external drives.

**Proof.** If the row starts with positive-length zeros, its first nonzero moves one place left unchanged under D. In particular a first 2 eventually arrives at the wall. If instead a 1 is already at the wall, the initial run of 1s differentiates to zeros; its first drop or rise, if present, is to 0 or 2 and yields 1. Thus an all-zero row or a first nonzero 1 remains in that class at every depth. The cap is invariant under differences. The cap cannot directly be increased to 3: the row (1,3) fails one step later.

## Stronger Rule 90 read

For a fixed parity tape p, let j be the first 1. Through depth j−1 the left wall is the binary Pascal transform of the {0,2} prefix divided by 2 and then multiplied by 2. From depth j onwards the wall is the parity alone, i.e. the binary Pascal transform of p. To see the second assertion, compare the input with its binary parity tape after deleting all 2s; until the first 1 reaches the wall, a disagreement strictly to its right cannot cross it. Indeed, initial consecutive 1s become zeros and the first different parity on the right yields a 1 regardless of whether that neighbor is 0 or 2. If the first 1 is not at the wall, it moves left one place, and the cell directly on its right is also independent of any 2 replacing the following 0 or vice versa. More formally, two rows with equal parity that agree through the first 1 agree through the first 1 of their next rows: when the first 1 is at index j>0 it moves to j−1, and when it is at zero, only the initial run of 1s and the boundary difference matter. If there is no next 1 because the current row is all ones, both rows become identical zeros. After j steps first 1 is at zero, so this proves the full later-wall assertion, with no information from the original prefix required. With no 1, the row remains the {0,2} Pascal transform at all depths.

## Genuine prime half-gaps

Use the half-gaps between consecutive odd primes starting with the gap 3→5. The original leading 1 from 2→3 remains 1 exactly while the left edge of the half-gap triangle stays in {0,1}: the original recurrence at the wall, as long as its previous value is 1, is |1−2a|. One can therefore check the shallow wall up to a verified cap-two row and then check that row's first nonzero instead of actually making it binary everywhere.

| Number of half-gaps | Last prime | First cap-two depth | Position of first 1 (zero-based) | First all-binary depth |
|---:|---:|---:|---:|---:|
| 128 | 733 | 9 | 5 | 14 |
| 1024 | 8171 | 28 | 0 | 34 |
| 8192 | 84053 | 58 | 5 | 64 |
| 131072 | 1742563 | 108 | 1 | 110 |
| 524288 | 7754113 | 131 | 0 | 134 |
| 1048576 | 16290089 | 144 | 1 | 146 |

All fourteen dyadic sizes in the replay pass. For an unconditional infinite proof it would suffice to exhibit arbitrarily long such capped truncations with a verified shallow wall. This replay does not provide that unbounded renewal, and a single fixed global cap-two depth is not assumed. The [Chase–Hunter–Tao inverse theorem](https://arxiv.org/abs/2607.08712) instead asks for controls on long shallow obstructions under a gap hypothesis.

```js
const targets=[128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576];
const N=targets.at(-1),L=18000000,C=new Uint8Array(L>>1);
for(let p=3;p*p<L;p+=2)if(!C[p>>1])for(let j=(p*p)>>1;j<C.length;j+=p)C[j]=1;
const a=new Uint16Array(N),ends=[];let prev=3,k=0;
for(let p=5;p<L&&k<N;p+=2)if(!C[p>>1]){a[k++]=(p-prev)/2;prev=p;if(k===targets[ends.length])ends.push(p);}
if(k!==N)throw Error('too short');
const cap=Array(targets.length).fill(null),binary=cap.slice();
for(let r=0;binary.some(x=>x===null);r++){
 if(a[0]>1)throw Error("wall "+r);
 let max=0,i=0,z=0;while(z<N-r&&a[z]===0)z++;
 for(let j=0;j<targets.length;j++){
  const end=targets[j]-r;
  for(;i<end;i++)max=Math.max(max,a[i]);
  if(cap[j]===null&&end>0&&max<=2){if(z<end&&a[z]!==1)throw Error("ternary anchor");cap[j]=[r, z<end?z:null];}
  if(binary[j]===null&&end>0&&max<=1)binary[j]=r;
 }
 for(let i=0;i<N-r-1;i++)a[i]=Math.abs(a[i+1]-a[i]);
}
console.log(targets.map((n,i)=>[n,ends[i],...cap[i],binary[i]]));
```
