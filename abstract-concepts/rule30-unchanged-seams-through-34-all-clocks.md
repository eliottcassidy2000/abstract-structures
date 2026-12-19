# The first four unchanged Rule 30 seams, at every temporal period

The [Rule 30 seam permutation](https://github.com/eliottcassidy2000/abstract-structures/blob/b2368ae9acda38781236c714fbb18a02cfac1585/abstract-concepts/rule30-spatial-boundary-permutation-nonaffine-eight-clock.md) takes a temporal wall word z to the word just before the next zero wall. A finite census over clock periods cannot exclude longer-period words with short spatial seams. Transposing the test gives a finite census over *spatial* depth that applies to every clock period.

**Classification.** Among nonzero words, an unchanged seam of spatial length at most 34 has one of exactly four primitive temporal words up to rotation:

| Spatial length | Primitive word |
|---:|---|
| 2 | 1 |
| 4 | 01 |
| 11 | 011 |
| 28 | 0001 |

Repetitions of these necklaces give the complete list for each arbitrary temporal period P, so the count is 1+2[2 divides P]+3[3 divides P]+4[4 divides P]. The virtual zero fixed point is separate, and seams with length greater than 34 are not counted.

**Transposed test.** Starting at the exit, let B₀=0 and B₁=z. Read spatially backward via Bⱼ₊₂=R Bⱼ XOR (Bⱼ OR Bⱼ₊₁), where R shifts time forward. A fixed seam of length d is exactly B_d=z and B_(d+1)=0, with B₁,…,B_d all nonzero words. Indeed the reversed path then begins and ends at the required wall pairs, and all of its interior steps are determined by a reset. Inductively B_j(t) uses only z_t,…,z_(t+floor((j−1)/2)) for j≥1. Thus the two output conditions are Boolean constraints on time windows of length L=1+floor(d/2).

Make a binary overlap graph with vertices of length L−1 and edges the length-L windows satisfying those two output conditions at their first position. Every periodic z satisfying them reads a closed directed walk and conversely; it lies in one cyclic strongly connected component. In the exact calculation through d=34, every cyclic component is a simple cycle, so reading its bit labels describes all admissible necklaces and all their repetitions. The zero loop occurs at every depth but fails the nonzero condition. For the four nonzero cycles, a direct backward sweep verifies no intermediate zero. At d=34 the graph has 131072 vertices, 65525 edges and only the zero loop in its cyclic part.

Replay below uses two passes for strong components. A window is encoded with its first bit least significant; shifting right evaluates the next temporal position. For d=1 (length-one windows) both overlap vertices are the empty word; the only surviving edge is the zero loop, which the replay represents by its one bit.

```js
function clocks(d) {
  const K=d>>1, N=1<<K;
  if (!K) return ["0"];
  const A=Array.from({length:N},()=>[]), I=Array.from({length:N},()=>[]);
  for(let x=0;x<2*N;x++) {
    let a=0,b=x;
    for(let j=0;j<d;j++) [a,b]=[b,(a>>>1)^(a|b)];
    if((a&1)!==(x&1)||(b&1)) continue;
    const u=x&(N-1),v=x>>>1;
    A[u].push(v); I[v].push(u);
  }
  let seen=new Uint8Array(N), next=new Uint8Array(N), order=[];
  for(let i=0;i<N;i++) if(!seen[i]){
    const stack=[i];seen[i]=1;
    while(stack.length){
      const u=stack.at(-1);
      if(next[u]===A[u].length){order.push(stack.pop());continue;}
      const v=A[u][next[u]++];
      if(!seen[v]){seen[v]=1;stack.push(v);}
    }
  }
  seen.fill(0);const necklaces=[];
  for(let j=order.length-1;j>=0;j--){
    const t=order[j];if(seen[t]) continue;
    const stack=[t],C=[];seen[t]=1;
    while(stack.length){
      const u=stack.pop(); C.push(u);
      for(const v of I[u]) if(!seen[v]){seen[v]=1;stack.push(v);}
    }
    if(C.length===1&&!A[t].includes(t)) continue;
    const Z=new Set(C), bits=[];
    let u=t;
    do{
      bits.push(u&1);
      const F=A[u].filter(v=>Z.has(v));
      if(F.length!==1) throw Error("nonsimple recurrent component");
      u=F[0];
    }while(u!==t);
    if(bits.length!==C.length) throw Error("component mismatch");
    const word=bits.map((_,i)=>bits.slice(i).concat(bits.slice(0,i)).join("")).sort()[0];
    if(word!=="0"){
      let a=bits.map(()=>0),b=bits;
      for(let j=1;j<=d;j++){
        if(!b.some(Boolean)) throw Error("premature seam");
        [a,b]=[b,a.map((c,i)=>a[(i+1)%a.length]^(c|b[i]))];
      }
      if(String(a)!==String(bits)||b.some(Boolean)) throw Error("bad seam");
    }
    necklaces.push(word);
  }
  return necklaces.sort();
}
for(let d=1;d<=34;d++){
  const expect=({2:"1",4:"01",11:"011",28:"0001"})[d];
  if(String(clocks(d))!==(expect ? "0,"+expect : "0")) throw Error(d);
}
```

This classifies the labeled fixed seams at small spatial width even when the temporal period is huge. It says nothing yet about which of these seams occur in the actual single-impulse asymptotic columns or about its center-column sequence.
