# Rule 150's first phase split is one periodic word, with an exact count

Let B≥2 be dyadic. Compare rows A=B−1 and D=3B−1 of the Rule 150 singleton. Their moving word sets agree at **every width through B**. At width **B+1** row D has exactly one extra word, a rotation of the repeated 110 sequence:
- if B≡1 (mod 3), it starts 110 and occurs exactly 2 floor(B/3) times in D;
- if B≡2 (mod 3), it starts 101 and occurs exactly 2 ceil(B/3) times in D.

This identifies the single observer that distinguishes these particular rows in the [sharp three-block whole-language replay](https://github.com/eliottcassidy2000/abstract-structures/blob/ba89637865f1b024e53fb19cb23756d3dad5f71c/abstract-concepts/rule150-singleton-three-block-whole-language-horizon.md). It also gives an exact population identity: for every nonzero word w of width k≤2B+1,

    occurrences_D(w) = occurrences_A(w) + 2 cyclic_occurrences_T(w),

where T is the 2B-bit block obtained by taking row A on sites 0 through 2B−1, including its terminal zero, and cyclic occurrences count starts modulo 2B.

## Three copies and the invisible seam

For p(X)=1+X+X², Frobenius yields p(X)^(3B−1)=p(X)^(B−1)(1+X^(2B)+X^(4B)): D is three contiguous copies of T, padded with exterior zeros. For k≤2B+1 the two sets of starts whose windows meet the exterior on opposite ends do not overlap. Their nonzero word counts are identical for A and D. All other starts in D consist of the same interior starts in one T plus two full periods of starts with periodic continuation. This gives the population identity, with no claim about the infinite zero word count.

Let F be the repeated sequence beginning 110. The first B-bit half of T is F; the second is the rotation beginning 011 if B≡1, or 101 if B≡2. This follows from p(X)^(B−1)=(1+X^B+X^(2B))/p(X), with 1/p(X)=(1+X)/(1+X³). The *internal* join of the two halves changes phase. The *external* join from one T to the next preserves the phase, since shifting the second rotation by B begins 110. Any newly available word across a copy seam, up to width B+1, is therefore a phase of F.

At width B, the starts 0 and B show the two block phases. When B≡2 the third phase is read starting at −1; when B≡1 it is read starting at B−1, using that the last bit of the first block agrees with the backward continuation of the second. Thus every width through B has all three periodic phases already. At width B+1 and B≥4, a word entirely inside the support has to cross the internal join. Start 0 fails on its last bit, and the other wholly interior starts have at least two bits on each side, impossible for a pure rotation crossing different phases. A word can use only one exterior zero, so only starts −1 and B−1 remain. These show exactly the two rotations other than the one stated above, as is also verified by direct comparison of their boundary bits. B=2 is the padded seed row 1110 and can be checked directly. Across each external join there are B starts (local offsets 0 through B−1 of the second half), giving floor(B/3) or ceil(B/3) copies of the missing rotation. Two joins double that count.

The old [all-width four-counter model](https://github.com/eliottcassidy2000/math/blob/6620345781124658926084f37b5ab9c9e64c2bd5/research/rule150-all-width-word-populations-four-counter-register.md) computes general populations. This specialized identity explains why two whole language phases agree until exactly one width and then differ by only one word. It concerns Rule 150's moving windows, not Rule 30's stationary singleton center.

## Replay

~~~js

const step=x=>x^(x<<1n)^(x<<2n);
function count(x,k){const m=(1n<<BigInt(k))-1n,v=new Map();for(let z=x<<BigInt(k-1);z;z>>=1n){const a=z&m;if(a)v.set(a,(v.get(a)??0)+1);}return v;}
function cycle(x,p,k){
 const m=(1n<<BigInt(k))-1n;let y=x|(x<<BigInt(p))|(x<<BigInt(2*p));const v=new Map();
 for(let i=0;i<p;i++,y>>=1n){const a=y&m;if(a)v.set(a,(v.get(a)??0)+1);}return v;
}
let checks=0;
for(let B=2;B<=64;B*=2){
 let x=1n,a;for(let t=0;t<3*B-1;t++){if(t===B-1)a=x;x=step(x);}
 for(let k=1;k<=2*B+1;k++){
  const A=count(a,k),D=count(x,k),C=cycle(a,2*B,k);
  for(const w of new Set([...A.keys(),...D.keys(),...C.keys()]))if((D.get(w)??0)!==(A.get(w)??0)+2*(C.get(w)??0))throw Error([B,k,w.toString()]);
  if(k<=B&&D.size!==A.size)throw Error("early split");
  if(k===B+1&&D.size!==A.size+1)throw Error("wrong first split");
  checks++;
 }
}
console.log(checks);
~~~
