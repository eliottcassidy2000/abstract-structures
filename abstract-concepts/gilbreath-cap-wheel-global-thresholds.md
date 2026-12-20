# Global cap-five through cap-nine Gilbreath run ceilings

Let the input be consecutive odd-prime half-gaps, and a run mean successive positive multiples of 3 in their **third** absolute-difference row, with every participating input gap at most C. The following ceilings hold at **all starting heights**. They are sharp among admissible templates, and hence would be attained infinitely often by consecutive primes under the prime-tuples conjecture.

| C | ceiling | extremal half-gap word (one orientation) | span |
|---:|---:|---|---:|
| 3,4 | 0 | — | — |
| 5 | 8 | 51545154515 | 82 |
| 6 | 10 | 6515451545156 | 106 |
| 7 | 14 | 37651545154515673 | 146 |
| 8 | 27 | 848781518151876267848784812373 | 312 |
| 9 | 28 | 9848781518151876267848784812373 | 330 |

This extends the [finite-height cap-nine check](gilbreath-cap-nine-length-nine-sharp-through-ten-billion.md) in a different direction: 28 is a proof at arbitrary height, but 28 has not been observed. Caps 5–7 have one extremal word each, all palindromes. The cap-eight and cap-nine word pairs are reversals. Cap nine prefixes one 9 to the cap-eight word and gains just one site. The earlier step from seven to eight changes the entire family, raising the wheel ceiling from 14 to 27.

## Certificate

Use wheel W=3·5·7·11=1155 and divide each odd prime's coordinate by two modulo W. A state is (u,a,b,c), last prime position u and last three half-gaps. It is valid when those four positions avoid all four forbidden zero residues. Set D(a,b,c)=||a−b|−|b−c||. Appending d advances u by d and exposes third difference |D(a,b,c)−D(b,c,d)|. Retain that transition iff it is positive, divisible by 3, and the new position passes the wheel. Every actual run with starting prime >11 gives a path in this directed graph; the starts 3,5,7,11 yield initial third differences 1,0,0,0 and cannot start a positive multiple-of-3 run.

Start with the full state set and advance its image until empty. At the last nonempty layer, the counts of word-and-start-phase paths (caps 5 through 9) are 6,2,2,2,2. Backtracking produces the displayed words and reversals. For the longest cap-nine word, the missing-residue counts for odd primes through 31 are 1,1,1,1,1,1,3,4,9,11 respectively. For smaller caps check similarly; primes larger than the number of selected sites cannot be fully covered. Thus the upper certificates have matching all-prime local templates, not just wheel survivors.

For conditional consecutive attainment, assign a fresh prime larger than the span to each omitted odd site, pinning that site to a multiple of the fresh prime by CRT. Pin start odd too. The resulting affine forms at the retained sites remain admissible: pinned primes kill no retained site, and at other primes the progression slope is invertible. The prime-tuples conjecture would give infinitely many simultaneous prime values, with all omitted positions proper composites, so they would be consecutive. This implication is conditional and does not improve the observed cutoff of nine through 10^10.

```js
const census=function(cap){
const W=1155,ok=Array.from({length:W},(_,x)=>[3,5,7,11].every(p=>x%p)),U=x=>ok[(x+W)%W],D=(a,b,c)=>Math.abs(Math.abs(a-b)-Math.abs(b-c));const G=new Map();
for(let u=0;u<W;u++)if(U(u))for(let a=1;a<=cap;a++)for(let b=1;b<=cap;b++)for(let c=1;c<=cap;c++){const h=D(a,b,c);if(!U(u-c)||!U(u-c-b)||!U(u-c-b-a))continue;
const out=[];for(let d=1;d<=cap;d++){let y=D(b,c,d),g=Math.abs(y-h);if(g&&g%3===0&&U(u+d))out.push(1000*((u+d)%W)+100*b+10*c+d);}G.set(1000*u+100*a+10*b+c,out);}
let A=new Set(G.keys()),counts=[A.size], layers=[A];for(let l=1;l<=40;l++){let B=new Set();for(let x of A)for(let y of G.get(x))B.add(y);counts.push(B.size);layers.push(B);if(!B.size||B.size===A.size)break;A=B;}
const rev=new Map();for(const [x,vs] of G)for(const y of vs){if(!rev.has(y))rev.set(y,[]);rev.get(y).push(x);}
let stats=[];for(let len=layers.length-2;len>=0;len--){let count=0,ad=0,ex,min=Infinity,words=[];const primes=[13,17,19,23,29,31].filter(p=>p<=len+4);
function back(x,k,w){if(k){for(const y of rev.get(x)??[])if(layers[k-1].has(y))back(y,k-1,(x%10)+w);return;}w=String(x%1000)+w;count++;let off=[0];for(const a of w)off.push(off.at(-1)+2*Number(a));for(const p of primes)if(new Set(off.map(z=>z%p)).size===p)return;ad++;words.push([w,(Math.floor(x/1000)-Number(w[0])-Number(w[1])-Number(w[2])+W)%W]);if(off.at(-1)<min){min=off.at(-1);ex=w;}}
for(const x of layers[len])back(x,len,"");stats.push({len,count,ad,ex,min,words});if(ad)break;}return {counts,stats};
};
for(const [cap,max,paths] of [[5,8,6],[6,10,2],[7,14,2],[8,27,2],[9,28,2]]){
 const a=census(cap),s=a.stats[0];
 if(a.counts[max+1]!==0||s.len!==max||s.ad!==paths||s.count!==paths)throw Error(JSON.stringify(a));
 console.log(cap,s);
}
for(const cap of [3,4])if(census(cap).counts[1]!==0)throw Error("small cap");
```

The finite wheel graph and CRT construction do not address the leading one at the prime-2 wall.
