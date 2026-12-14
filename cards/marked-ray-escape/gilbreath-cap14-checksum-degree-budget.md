# Algebraic degree is a third budget for the compressed Rule 90 checksum

Use the cap-14 mode-2 relative shape bank and the two deepest minimum-width blocks from the [marked block certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/0a25b322df65e9a58bf5ae5ff22c4443377e79d4/cards/marked-ray-escape/gilbreath-cap14-short-block-auxiliary-alphabet.md). The [tap conflict graph](https://github.com/eliottcassidy2000/math/blob/2633c91692e7df75f81e989e47b62e3f71ca3296/research/gilbreath_cap14_nonlinear_checksum_conflict_graph_20261214.md) determines the least raw reads when any one-bit function is allowed. Refining by polynomial degree gives:

| Labels | Block (width, depth, offset) | Minimum second-bit taps, linear | Quadratic | Cubic |
|---|---|---:|---:|---:|
|57|(10,44,1)|6|5|4|
|58|(7,44,3)|5|4|4|

Thus the four-tap 57-label checksum **really needs a cubic interaction**, not just a nonlinear implementation. By contrast the 58-label checksum can be quadratic on four taps. Gap indices and block offsets start at zero. “Second bit” means bit 1 of half-gap, i.e. bit 2 of full gap.

For 57 labels at five taps (0,9,12,19,55), in variables (a,b,c,d,e), take ab+bc+d+e+be+ce over F₂. At four taps (0,11,48,55), take ab+c+bc+d+bcd. For 58 labels at four taps (1,14,19,55), take a+ab+bc+d+ad. A constant term is immaterial.

## Certificate

Each required separation pair yields one equation over F₂: the value of the polynomial at the two marked words must add to one. A literal XOR is degree 1; a genuine two-contact term is degree 2; a three-way term is degree 3. Candidate columns are monomials of degree at most the chosen cutoff evaluated by pair differences. Thus the all-ones target must lie in the column span. This is more selective than testing pair coverage or bipartiteness.

Before row reduction discard any tap support that does not cover the collision pairs. With 57 labels there are 2 separating three-tap supports, 196 separating four-tap supports and 6,286 separating five-tap supports. Of the four-tap supports exactly 12 permit a checksum, all of minimum degree 3. Of the five-tap supports 190 have minimum degree 2, 1,674 have minimum degree 3 and 2 have minimum degree 4. No degree-1 support survives; the six-tap XOR in the first linked note gives the upper bound. At 58 labels the three-, four-, and five-tap separator counts are 10, 610, and 15,886. Exactly 3 of the four-tap choices permit a checksum, all quadratic, and 8 of the five-tap choices permit a linear one.

Prepend the shapes() function and primes from the [pinned replay](https://github.com/eliottcassidy2000/math/blob/5a5ea087af130f921968ca65b379fc2b540bea63/research/replay_gilbreath_cap14_rule90_endpoint_marks_20261214.js) (everything before const expect). Run:

```js
const S=shapes();
function study(n,k,d,j){
 const G=S[n].map(w=>w.slice(1).map((d,i)=>d-w[i]));
 let T=G.map(g=>g.map(x=>x>>1&1));for(let l=0;l<d;l++)T=T.map(r=>r.slice(1).map((x,i)=>x^r[i]));
 const F=new Map;T.forEach((r,i)=>{const z=r.slice(j,j+k).join('');if(!F.has(z))F.set(z,[]);F.get(z).push(i);});
 const E=[...F.values()].flatMap(f=>f.flatMap((a,i)=>f.slice(i+1).map(b=>[a,b])));
 const X=G.map(g=>g.map(x=>x>>2&1)), L=X[0].length, A=(1n<<BigInt(E.length))-1n;
 const C=Array.from({length:L},(_,i)=>E.reduce((z,[a,b],e)=>z|(X[a][i]===X[b][i]?0n:1n<<BigInt(e)),0n));
 const D=E.map((_,e)=>C.flatMap((v,i)=>(v>>BigInt(e)&1n)?[i]:[]));
 const pop=x=>{let q=0;for(;x;x&=x-1)q++;return q};
 let stats=[],witness=[];
 for(let size=1;size<=5;size++){
  const seen=new Set, covers=[];
  function rec(mask,t){
   const key=t.join();if(seen.has(key))return;seen.add(key);
   if(t.length===size){if(mask===A)covers.push(t);return;}
   if(mask===A){for(let i=0;i<L;i++)if(!t.includes(i))rec(mask,[...t,i].sort((a,b)=>a-b));return}
   let e=-1;for(let i=0;i<E.length;i++)if(!(mask>>BigInt(i)&1n)&&(e<0||D[i].length<D[e].length))e=i;
   for(let p of D[e])rec(mask|C[p],[...t,p].sort((a,b)=>a-b));
  }
  rec(0n,[]);
  let counts=Array(size+1).fill(0),W=[];
  for(let t of covers){
    let vals=X.map(g=>t.reduce((a,i,b)=>a|(g[i]<<b),0));let mon=Array.from({length:(1<<t.length)-1},(_,i)=>i+1);
    let found;
    for(let dd=1;dd<=size;dd++){
     let M=mon.filter(m=>pop(m)<=dd), basis=new Map;
     const v=M.map(m=>E.reduce((v,[a,b],i)=>v|(BigInt(((vals[a]&m)===m)!==((vals[b]&m)===m))<<BigInt(i)),0n));
     for(let i=0;i<v.length;i++){let x=v[i],b=1<<i;while(x){let h=x.toString(2).length;if(!basis.has(h)){basis.set(h,[x,b]);break;}let q=basis.get(h);x^=q[0];b^=q[1];}}
     let x=A,b=0;while(x){let h=x.toString(2).length,q=basis.get(h);if(!q)break;x^=q[0];b^=q[1];}
     if(!x){found={degree:dd,t,mons:M.filter((_,i)=>(b>>i)&1)};counts[dd]++;break;}
    }if(found)W.push(found);
  }
  stats.push([covers.length,counts]);witness.push(W.find(w=>w.degree===2)??W[0]);
 }
 return {n,k,d,j,stats,witness};
}
const A=study(57,10,44,1),B=study(58,7,44,3);
const expectedA=[[0,[0,0]],[0,[0,0,0]],[2,[0,0,0,0]],[196,[0,0,0,12,0]],[6286,[0,0,190,1674,2,0]]];
const expectedB=[[0,[0,0]],[0,[0,0,0]],[10,[0,0,0,0]],[610,[0,0,3,0,0]],[15886,[0,8,557,34,0,0]]];
if(JSON.stringify(A.stats)!==JSON.stringify(expectedA)||JSON.stringify(B.stats)!==JSON.stringify(expectedB))
 throw Error('degree census');
console.log(A,B);
```

The branching enumerates every separator: take an uncovered pair and branch over every tap that splits it, then permit arbitrary added taps once coverage is reached. Monomial column masks suffice for testing span; witness reconstruction is used only at degree at most four on at most five variables, which fits its bitwise representation. This distinguishes “second moment is enough” in one marked comparison chart from the cubic obstruction one chart away. It is finite relative-shape recovery, not a prime-wall proof.
