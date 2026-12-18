# The depth-72 minimum inverse has an exact bad-append wheel

[Henriksson's two-flip depth-72 inverse](https://github.com/eliottcassidy2000/math/blob/c45f3453c5613bdaa756a417815394c4bf09c527/research/gilbreath-two-lower-inverse-flips-admissible-depth-72.md) produces a specific 73-mark admissible offset board with the unscaled minimum fragmented driver. This classifies the unsafe positive appends *inside its aperture* and counts exactly how many still give an admissible extended board. The calculation is about interior prime windows, not the leading prime-2 wall.

For d≥2, let the moving height start at x and the driver be (2^d+1,2^(d−1),...,2). In the aperture 1≤x≤2^(d+1), its final height is ≥2 exactly when x≡1 mod 4. At the exceptional x=1 the result is 2 directly. For x≥2, the first fold places the height in [0,2^d−1], the suffix aperture. An induction on the successive powers of two shows that each fold by a power divisible by four preserves the distance from residue 2 on the cycle mod 4 and takes the previous aperture into the next. The final fold by 2 gives exactly that distance on [0,3]. As 2^d+1≡1 mod 4, the claimed bad class follows. These are 2^(d−1) isolated bad half-gaps, not a set of arbitrary intervals.

For the pinned depth-72 offsets, place the append at rightmost label plus 2x. An old site set can become inadmissible mod an odd prime p only if it already occupies exactly p−1 classes. In that case the append vetoes exactly one class of x. Directly reading the offsets gives the full list:

    p:          3  5  7  11  13  17  23
    forbidden x:2  1  4   4   3  11   7

Parity creates no veto since all offsets are even. No larger prime than the 74-mark count can be filled by appending. On the bad class x=1+4k, CRT inclusion-exclusion leaves **815441378003740765941** admissible appends out of **2361183241434822606848**. The first is **x=9**, so the appended full gap 18 yields terminal interior half-height 2 and remains all-prime admissible.

If Dickson holds, this particular marked board including x=9 can be realized as consecutive odd primes, not merely as an increasing subsequence: for each unmarked even offset in its finite span, pick a separate odd prime larger than the entire span and use CRT to force that missing offset composite. No marked form is then killed at those primes. Restrict the translation to the resulting CRT progression and apply the prime-tuples conclusion to the remaining admissible forms. Odd offsets are already composite by parity. This conditional realization does not include the fixed 2, and therefore does not refute Gilbreath.

```js

const w="11010001011011010101111011011111101100101010110011011110110111111101000",flip=new Set([64,63]),d=72;
let H=(1n<<BigInt(d))+1n,D=0n,x=0n,Q=[2n*H,x];
for(let k=0;k<w.length;k++){let h=d-1-k,z=1n<<BigInt(h);H+=BigInt(w[k]==="1"?1:-1)*(z+D);x-=2n*H;Q.push(x);if(flip.has(h))D+=z;}
const mod=(x,p)=>(x%p+p)%p, primes=Array.from({length:Q.length+1},(_,i)=>i+2).filter(p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;});
const active=[];
for(const p of primes){const P=BigInt(p),S=new Set(Q.map(x=>Number(mod(x,P))));if(S.size===p)throw Error(p);if(S.size!==p-1||p===2)continue;
const miss=Array.from({length:p},(_,i)=>i).find(i=>!S.has(i));let c=mod((BigInt(miss)-Q[0])*BigInt((p+1)/2),P);
active.push([p,Number(c)]);
}
const last=(1n<<BigInt(d+1))-3n,N=(last-1n)/4n+1n;
const veto=active.map(([p,c])=>{let z=0;while((1+4*z)%p!==c)z++;return [BigInt(p),BigInt(z)];});
let count=0n;
function crt(i,a,m,sgn){if(i===veto.length){if(a<N)count+=sgn*(1n+(N-1n-a)/m);return;}
 const [p,z]=veto[i];let k=0n;while((a+m*k)%p!==z)k++;
 crt(i+1,a,m,sgn);crt(i+1,a+m*k,m*p,-sgn);}
crt(0,0n,1n,1n);
let f=0n;while(veto.some(([p,z])=>f%p===z))f++;
console.log({active,Q:Q.length,N:String(N),count:String(count),first:String(1n+4n*f)});

```
