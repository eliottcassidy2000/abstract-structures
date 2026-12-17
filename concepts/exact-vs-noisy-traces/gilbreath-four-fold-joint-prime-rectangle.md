# Joint phase-edit distance for up to four dyadic Gilbreath blocks

Keep the original [integer boundary caps](https://github.com/eliottcassidy2000/math/blob/73e333dfe59b7d69af69f7e95a91a308bcc6aaed/research/fermat-gilbreath-whole-rectangle-height-cooling-opposite-boundary.md) at prime 299,993. Extend the [two-block result](https://github.com/eliottcassidy2000/math/blob/f6838fc0da7371806279989860b4c31cfd8ad41f/research/hardy-gilbreath-two-block-joint-phase-rectangle.md) to three and four adjacent equal-width dyadic blocks. Optimize only the stated earliest-ending schedule, with a single shared edit budget for the named mod-4 phases.

| Allowed phase edits | Up to 2 blocks per pulse | Up to 3 | Up to 4 | Last prime using up to 4 |
|---:|---:|---:|---:|---:|
| 1 | 4328 | 4329 | 4329 | 354373 |
| 3 | 4321 | 4321 | 4323 | 354317 |
| 64 | 3969 | 4097 | 4097 | 351479 |
| 95 | 3841 | 3905 | 3969 | 349903 |
| 127 | 3585 | 3841 | 3841 | 348253 |

## Proof of exact edit distance

Choose k distinct aligned width-B blocks with addresses a_m. Block m is entirely even exactly when its folded walk q_(m,d), 0≤d≤B, is constant. For each proposed k-bit vector of constants, split the required toggles into B−1 independent k-bit interior syndromes and one joint 2k-bit endpoint syndrome:

- At interior d, a raw bit at cB+d contributes the column (1_(c submask a_m)) indexed by m. Different d give disjoint raw coordinates. The set of allowed columns is independent of d, so a histogram of interior syndromes suffices for evaluation.
- At a boundary cB, one raw bit contributes to endpoint 0 at m iff c is a submask of a_m, and to endpoint B iff c−1 is a submask of a_m with c≥1. This is one joint endpoint bank. Separate per-block distances would double-count edits affecting multiple walks.

In either syndrome bank, identical columns may be coalesced: an optimal edit set never uses two copies of one column, since both cancel. Starting at zero, include or skip each distinct column and store the minimum edit count for each XOR syndrome. This gives the exact edit count per group. Add across disjoint raw coordinates, then minimize over the constants. This proof works for any fixed k and addresses; the replay scans only adjacent blocks and k≤4. A qualifying union provides a pulse by its last index. End earlier and every next-stage wait is weakly easier, proving greedy optimality inside this certificate model.

Finite genuine-prime calculation, not a proof of Gilbreath or a robust bound on the integer cap. Infinite reentry still requires a uniform or recurring arithmetic bound on the integer boundary and simultaneous phase patterns.

## Exact replay

Each call to max computes the endpoint via monotonicity, using the separate exact last-height indices from the integer receipt. Record tuples give start, end, width, number of blocks, and shared edit distance.

```js
const n=400000, comp=new Uint8Array(n+1), p=[];
for(let i=2;i<=n;i++)if(!comp[i]){if(i&1)p.push(i);for(let j=i*i;j<=n;j+=i)comp[j]=1;}
const L=p.indexOf(299993), U=p.slice(0,L+1).reverse().map(x=>((x-1)/2)&1);
function subs(a){const v=[];for(let c=a;;c=(c-1)&a){v.push(c);if(!c)return v;}}
function bank(B,U){
 const C=[];
 for(let a=0;(a+1)*B<U.length;a++){
 const s=subs(a), q=Array.from({length:B+1},(_,d)=>s.reduce((v,c)=>v^U[c*B+d],0));
 const one=q.reduce((p,t)=>p+t,0);
 C.push({a,s,q,i:a*B,end:(a+1)*B-1,dist:Math.min(one-((a&1)&&q[0]&&q[B]?1:0),B+1-one-((a&1)&&!q[0]&&!q[B]?1:0))});
 }
 return C;
}

function span(m,gens){
 const d=Array(1<<m).fill(1e9);d[0]=0;
 for(const e of new Set(gens)){const t=d.slice();for(let j=0;j<d.length;j++)d[j]=Math.min(t[j],1+t[j^e]);}
 return d;
}
function multi(Q,B){
 let k=Q.length;const E=new Map,I=new Map;
 for(let m=0;m<k;m++)for(let c of Q[m].s){
 E.set(c,(E.get(c)||0)^(1<<(2*m)));
 E.set(c+1,(E.get(c+1)||0)^(2<<(2*m)));
 I.set(c,(I.get(c)||0)^(1<<m));
 }
 const a=span(2*k,E.values()), b=span(k,I.values());let e=0,h=new Uint32Array(1<<k);
 for(let m=0;m<k;m++)e^=(Q[m].q[0]+2*Q[m].q[B])<<(2*m);
 for(let j=1;j<B;j++){let v=0;for(let m=0;m<k;m++)v^=Q[m].q[j]<<m;h[v]++;}
 let best=1e9;
 for(let c=0;c<(1<<k);c++){
 let w=e;for(let m=0;m<k;m++)if(c>>m&1)w^=3<<(2*m);
 let total=a[w];for(let v=0;v<h.length;v++)total+=h[v]*b[v^c];best=Math.min(best,total);
 }return best;
}
const F=[];
for(let B=1;B<=L;B*=2){const C=bank(B,U);for(let j=0;j<C.length;j++){
 F.push({...C[j],kind:1,B});
 for(let k=2;k<=4&&j+k<=C.length;k++)F.push({i:C[j].i,end:C[j+k-1].end,kind:k,B,dist:multi(C.slice(j,j+k),B)});
}}
F.sort((a,b)=>a.end-b.end||a.kind-b.kind||a.B-b.B);
function sched(D,f,K){
 let end=-1,S=[];
 for(const last of [-1,-1,0,0,3,3]){
  const T=F.find(r=>r.i>=Math.max(end,last)+D&&r.dist>f&&r.kind<=K);
  if(!T)return null;S.push([T.i,T.end,T.B,T.kind,T.dist]);end=T.end;
 }return S;
}
function max(f,K){
 let l=1,r=4332;
 while(r>l+1){const m=(l+r)>>1;if(sched(m,f,K))l=m;else r=m;}return [l,p[L+l],sched(l,f,K)];
}
for(let f of [1,3,7,15,21,31,47,63,64,95,127])text([f,max(f,2)[0],max(f,3)[0],max(f,4)]);
```
