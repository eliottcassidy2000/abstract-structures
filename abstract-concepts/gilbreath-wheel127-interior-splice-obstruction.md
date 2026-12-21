# A cutoff-127 interior splice breaks the finite Gilbreath wall

The [cutoff-2803 certificate and endpoint obstructions](https://github.com/eliottcassidy2000/math/blob/a8e32b4b745db5aa237c94e986f2be4a87985219/research/gilbreath-wheel-2803-all-completions-and-sharp-early-wall-obstruction.md) leave the first 2,054 ranks fixed at cutoff 127. Nevertheless the whole all-completion wall fails at 127. The new necessary cutoff is **at least 131** (as a sieve-prime cutoff), while the sufficient 2803 is unchanged.

Take the indexed mod-4 ending word and two anchors 3 and 16,290,089 from the first 2^20 half-gaps. Write E and L for earliest and latest wheel paths. At rank i=163513 take E through rank i−1 and L from rank i onward. This is a valid whole completion because E[i−1]<L[i] and each path matches every marked residue. The splice joins 2,211,949 to 2,469,889, creating an input half-gap of 128,970. Both named endpoints are prime, but their splice is not a consecutive-prime gap.

In the preceding normalized prefix, the first binary row is at depth 120. Its previous right boundary drivers have sum 106, so the new gap is still 128,864 there. Its remaining drivers are binary and have exactly 81,937 ones. Thus the final normalized apex before interacting with the leading odd column is 46,927. Normalization omitted the initial odd gap from 2 to 3. For the earlier prefix, its true odd wall has value 1 through row 120 (verified by direct fold), and remains 1 thereafter since all adjacent normalized values are binary. Therefore the full row-i wall of the spliced tape is **93,853**. In particular, no part of the completion after rank i influences this witness.

## Replay (JavaScript)

```js
const N=1<<20,M=16290089,i=163513;
const f=new Uint16Array(M+1),p=[],c=[];
for(let q=3;q*q<=M;q+=2)if(!f[q])
  for(let x=q*q;x<=M;x+=2*q)if(!f[x])f[x]=q;
for(let x=3;x<=M;x+=2){if(!f[x])p.push(x);if(!f[x]||f[x]>127)c.push(x);}
const req=x=>{if(!x)throw Error("witness")};
req(p[N]===M);
const E=[0];
for(let k=1,j=0;k<i;k++){do{j++}while((c[j]^p[k])&2);E[k]=j;}
let end=c.length-1;
for(let k=N-1;k>=i;k--)do{end--}while((c[end]^p[k])&2);
req(c[E[i-1]]===2211949 && c[end]===2469889);
const A=Int32Array.from(E.slice(1),(e,k)=>(c[e]-c[E[k]])/2);
const n=1<<18,z=new Uint8Array(n);
for(let j=0;j<A.length;j++)z[j]=A[A.length-1-j]&1;
for(let s=1;s<n;s*=2)for(let k=0;k<n;k+=2*s)
 for(let t=0;t<s;t++)z[k+s+t]^=z[k+t];
let h=(c[end]-c[E[i-1]])/2,len=A.length,r=0,wall=1;
while(true){
 let max=0;
 for(let k=0;k<len;k++)max=Math.max(max,A[k]);
 if(max<=1)break;
 wall=Math.abs(wall-2*A[0]);req(wall===1);
 h=Math.abs(h-A[len-1]);
 for(let k=0;k<len-1;k++)A[k]=Math.abs(A[k]-A[k+1]);
 len--;r++;
}
req(r===120&&h===128864);
let w=0;for(let k=r;k<i-1;k++)w+=z[k];
req(w===81937);
req(2*(h-w)-1===93853);
```

Once a prefix is binary its driver values agree with the parity Pascal transform of the reversed raw tape (the XOR subset transform in the replay). Since the incoming half-gap stays above its remaining total cost, actual equality holds by repeated subtraction, not a parity heuristic. A scan of the whole cutoff-131 rank envelope found no single-gap cut with normalized budget above half its rank; this is not a proof about combined splices or even an exact bound using the true driver counts.

## Transfers

- [Multivertex tensor cut](https://github.com/eliottcassidy2000/math/blob/b3897e3e2ec66227c311a4c2b8e771cf4a5cfa23/research/gauss-gilbreath-exact-multivertex-tensor-cut.md): a seam must permit the particular prefix/suffix splice. Here the ordered rank inequality, rather than language independence, certifies the named splice.
- [Binary exposed-ray clock](https://github.com/eliottcassidy2000/math/blob/b44499c4c4c78016519dee923cede86135338843/research/heraclitus-gilbreath-binary-reference-exposed-ray-clock.md): move the large excess along a single boundary. The exact cost on this ray replaces a quadratic replay.
- [Dyadic fixed-wheel copy](https://github.com/eliottcassidy2000/math/blob/dc3e849d94cb8972e0067191180ccd946aef8d82/research/euclid-gilbreath-dyadic-copy-seam-width-with-fixed-wheel-marks.md): a full ending tape fixes a linear shadow but not integer heights. Here that distinction is visible on the indexed million-gap fixture itself, albeit only in its relaxed completion model.
