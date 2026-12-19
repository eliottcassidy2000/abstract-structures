# Rule 150 has a five-state, nonperiodic spatial triple language

A moving spatial observer for the Rule 150 singleton sees exactly five possible **sets** of length-three words over all times. The sequence of sets is automatic but not eventually periodic. This distinguishes it from the [periodic Rule 90 spatial language](https://github.com/eliottcassidy2000/abstract-structures/blob/1f6505e0aea578e1b7a5e6b3996efaa53176d394/abstract-concepts/rule90-periodic-spatial-language-and-pascal-count-law.md) while refining the [early moving-window cutoff](https://github.com/eliottcassidy2000/math/blob/de50a697dd724a7b6368667492496928af0fdd40/research/affine-eca-universal-moving-window-cutoff.md): every individual word appears by row two, but no single row has all eight words.

Encode a spatial triple by its three-bit integer, and always include the exterior word 000. Read the ordinary binary digits of t from most significant to least, starting in A.

| State | Word codes present | Append 0 | Append 1 | Time density |
|---|---|---|---|---|
| A | 0,1,2,4 | A | B | 1/4 |
| B | 0,1,3,4,6,7 | C | D | 1/8 |
| C | 0,1,2,4,5 | A | E | 1/4 |
| D | 0,1,2,3,4,5,6 | C | E | 1/6 |
| E | 0,1,3,4,5,6,7 | C | D | 5/24 |

## Exact transition

Allow a time-dependent spatial translation so the row is represented by (1+X+X²)^t. For t→2t insert zero between spatial coefficients. Thus a coarse triple (a,b,c) contributes (b,0,c) and (0,b,0). For t→2t+1, apply 1+X+X² after the same dilation: at even index 2i write a_i XOR a_(i−1) and at odd index 2i+1 write a_i. A coarse triple contributes exactly the following fine triples, as the fine start ranges over its two parities:

    (a XOR b, b, b XOR c)
    (b, b XOR c, c)

Every fine start is covered, so taking these images of the whole coarse language is exact, not just containment. The singleton starts with A, and its five reachable languages are precisely the table above. All five states have different readouts, so none can merge in a deterministic automaton for this language.

A occurs at t≡0 mod 4, C at t≡2 mod 4, and B at t≡1 mod 8. D occurs exactly when t ends in a positive even run of ones, that is v₂(t+1) is positive and even. In fact the first 1 after an even prefix goes to B or E, the second goes to D, and subsequent 1s alternate D/E. The remaining odd times are E. Summing 2^(−v−1) over positive even v gives density 1/6 for D and then 5/24 for E.

For a proposed period p>0, choose t=2^k−1 with k>v₂(p) and parity opposite v₂(p). For both k tending to infinity and fixed p, v₂(t+p+1)=v₂(p); exactly one of t and t+p lies in D when v₂(p)>0. If v₂(p)=0 choose even k so t is in D and t+p is an even time. Thus the spatial language is not eventually periodic. This is about the additive Rule 150 singleton, not the nonlinear Rule 30 center.

## Replay

Verifies the transition table and compares all 2,048 initial language sets with direct row expansion.

~~~js

function next(mask,bit){
 let R=0;
 const add=w=>R|=1<<w;
 for(let w=0;w<8;w++)if(mask>>w&1){
  const a=w>>2,b=w>>1&1,c=w&1;
  if(!bit){add(4*b+c);add(2*b);}
  else{add(4*(a^b)+2*b+(b^c));add(4*b+2*(b^c)+c);}
 }
 return R;
}
const states=[23],edges=[]; // 000,001,010,100 at time zero
for(let i=0;i<states.length;i++){const T=[0,1].map(b=>next(states[i],b));for(const q of T)if(!states.includes(q))states.push(q);edges.push(T.map(v=>states.indexOf(v)));}

const expected=[[23,[0,1]],[219,[2,3]],[55,[0,4]],[127,[2,4]],[251,[2,3]]];
if(JSON.stringify(states.map((m,i)=>[m,edges[i]]))!==JSON.stringify(expected))throw Error(JSON.stringify(states));
let Q=1n;
for(let t=0;t<2048;t++){
 const s=Q<<2n;let mask=1;
 for(let k=0;k<=2*t+2;k++)mask|=1<<Number((s>>BigInt(k))&7n);
 let n=t+1,v=0;while(!(n&1)){v++;n>>=1;}
 const idx=t%4===0?0:t%4===2?2:t%8===1?1:v>=2&&v%2===0?3:4;
 if(mask!==states[idx])throw Error([t,mask,states[idx]]);
 Q=Q^(Q<<1n)^(Q<<2n);
}
console.log(states,edges);
~~~
