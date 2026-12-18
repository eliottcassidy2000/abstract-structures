# Centered even Mersenne packings are minimum-weight words of an affine code

Start with the [centered doubling equation](https://github.com/eliottcassidy2000/math/blob/565c4b2367a74afef4c38fa2694dc6d6bdd27bf7/research/tournament-even-mersenne-affine-census-and-doubling-fixed-words.md) and the [even-clock window model](https://github.com/eliottcassidy2000/abstract-structures/blob/e1e0d3c782f635cb9869b9c137a01cb7654b7cbe/concepts/local-update-global-read/even-mersenne-perfect-packings-balanced-windows.md). For even m and N=2^m−1, a packing fixed by doubling about 0 is given by a binary word F with
`F(2t+1)+F(t)+F(t+1)=1`
as an integer equality at every t mod N.

## A complete parametrization before the integer test

Write G(t)=F(t−1) and A(t)=G(t) XOR G(t+2). Then mod 2, the exact-one equation is `G(2t)+G(t)+G(t+1)=1`. In characteristic two the difference between the left sides at t and t+1 is exactly A(2t) XOR A(t). Thus the mod-two equation holds iff A is constant on every doubling orbit and G has odd weight: if the left sides are constant, their total mod 2 is wt(G).

Conversely, choose one free bit for each **nonzero doubling orbit modulo N**, fill that orbit with its bit, and choose A(0) so A has even weight. Integrate A in cyclic steps of two, possible because N is odd and A has even total. The two lifts are complementary. Exactly one lift has odd weight, so this gives an affine binary code without any search for consistency. If c(m) denotes the number of cyclic binary necklaces of length m, its dimension is c(m)−2: the position labels are m-bit strings under cyclic rotation except the excluded all-ones word, and the orbit of zero sets the total. The same observation explains what is lost by reading through XOR alone: the witnesses form a large affine code, not necessarily valid centered packings.

## The integer repair is one weight

On a parity-valid word each local sum is either 1 or 3 (including repeated sites where they occur). If b is the number of rows with sum 3, counting contributions over all rows gives
`3 wt(G)=N+2b`.
Hence the centered perfect packings are exactly the **minimum-weight words** in this affine code, of weight N/3. This weight is attained by the period-three solution, e.g. in F-coordinates take F(t)=1 iff t≡0 mod 3. There is no need to evaluate any of the local integer constraints once the mod-two code and the weight are known. This mirrors the [Gilbreath inverse-Pascal question](https://github.com/eliottcassidy2000/abstract-structures/blob/04800ac01d822f92301bbbcbcbda9ab022711024/abstract-concepts/gilbreath-inverse-pascal-coordinate-fixed-adaptive-fault-budget.md) only in keeping the named binary derivative: the exact scalar integer repair above comes from the even-clock nonnegative conservation law and is not a proof that such a repair exists for actual Gilbreath differences.

At N=15 the parity code has 16 words; the weight profile is 5:4, 7:5, 9:4, 11:2, 15:1. At N=63 it has 4,096 words and just 7 minimum-weight words, agreeing with the prior centered count. The complete second histogram comes out of this orbit enumeration, independently of the exact-one search.

```js
function centeredSpectrum(m) {
 const N=2**m-1, parts=[],done=new Uint8Array(N);
 for(let i=1;i<N;i++)if(!done[i]){const O=[];for(let j=i;!done[j];j=2*j%N){O.push(j);done[j]=1;}parts.push(O);}
 const A=new Uint8Array(N),H=new Map(),G=new Uint8Array(N);let solutions=0;
 const visit=i=>{if(i<parts.length){visit(i+1);for(const j of parts[i])A[j]^=1;A[0]^=parts[i].length%2;visit(i+1);for(const j of parts[i])A[j]^=1;A[0]^=parts[i].length%2;return;}
 let q=0,p=0,w=0;for(let j=0;j<N;j++){G[q]=p;w+=p;p^=A[q];q=(q+2)%N;}
 if(p!==0)throw Error("total");
 if(w%2===0){w=N-w;for(let j=0;j<N;j++)G[j]^=1;}
 H.set(w,(H.get(w)??0)+1);let bad=0;
 for(let t=0;t<N;t++){const e=G[2*t%N]+G[t]+G[(t+1)%N];if(e!==1&&e!==3)throw Error("parity");if(e===3)bad++;}
 if(bad!==(3*w-N)/2)throw Error("weight");if(!bad)solutions++;
 };
 visit(0);return {parts:parts.length,H:[...H].sort((a,b)=>a[0]-b[0]),solutions};
}
for(const m of [2,4,6]) console.log(m,centeredSpectrum(m));
```
