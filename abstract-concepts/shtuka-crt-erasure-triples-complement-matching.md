# Robust triple-chart banks: a complement matching law

[The CRT chart-cover dictionary](https://github.com/eliottcassidy2000/math/blob/472f3685797fcdc3a1b04555f75c4ce1150adea8/research/absolute-shtuka-simultaneous-chart-cover-crt-np-complete.md) lets named pairs be the only nonsingleton residue obligations. This adds an exact polynomial-time algorithm on **triangle-free** obligation graphs when charts must be physically distinct and up to r−1 entire charts can disappear. It also gives the full erasure curves for the K5 / K3,3 / Petersen comparison.

For a triangle-free graph with no isolated vertices on n sites, form an auxiliary graph with one vertex for each obligation edge. A triple hitting two obligations gives one auxiliary edge between them (the line-graph edge); a triple hitting only one gives one edge to its own private leaf. A triple hitting none is unnecessary. An obligation vertex is incident to exactly n−2 auxiliary edges, because any third site defines exactly one triple containing that obligation. Set its capacity to n−2−r and each private leaf's capacity to one. Then

    minimum retained triples = number of auxiliary edges − maximum cardinality b-matching.

Indeed, start with every useful triple and mark those omitted. An erased bank can still force gluing precisely when at least r original chosen triples cover every obligation. In the complement this is exactly the capacity bound. Triangle-freeness matters: with a triangle an omitted triple may consume three obligations at once. A capacity below zero means the requested coverage is impossible.

There is an elementary reduction to ordinary maximum matching. For each auxiliary edge xy create two ends e_x,e_y joined by an internal edge. Give each vertex x a bank of b(x) copies and join its edge ends to all its copies. If just one end is assigned to a copy, replacing that assignment by the internal edge does not lower matching size; if both ends are unused, add the internal edge. An edge whose ends are both assigned is the chosen omission, using one slot at each endpoint and contributing one match above the internal-edge baseline.

## Exact physical chart counts

| board | r=1 | r=2 | r=3 | r=4 | r=5 | r=6 | r=7 | r=8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| K5 | 4 | 8 | 10 | — | — | — | — | — |
| K3,3 | 5 | 9 | 14 | 18 | — | — | — | — |
| Petersen | 8 | 15 | 23 | 30 | 45 | 60 | 75 | 90 |

For K5, coverage two means omitted triples cannot share a pair. At most two can be omitted: two already intersect at one vertex, and their three-point sets exhaust all five vertices, so a third triple intersects one of them in two points. Four base charts and eight charts for coverage two are verified by the replay.

The two triangle-free line graphs are 4-regular. Coverage two is a 2-factor (split an Euler orientation into two perfect matchings of the in/out bipartite graph), and coverage three is obtained by omitting a maximum matching from all double charts. The matching sizes 4 and 7 follow from the adjacent edge-pairing proof in the pinned CRT source. The lower bound is ceil(r|E|/2) for r≤4, achieved in both graphs. Above four, the Petersen graph has four single charts per obligation, and at most 30 double charts overall. Every bank of size b can supply at most b+30 units of coverage, giving b≥15r−30; the double charts plus r−4 private charts per obligation attain it. The *physical distinctness* is the reason the counts above four are not repetitions of a smaller bank.

Archive comparison: the [fixed-left Gilbreath two-read gate](./gilbreath-left-column-infinite-strict-fold-two-read-reset.md) names two precise observations that can jointly force a result; the matching reduction applies only when one physical read covers at most two whole obligations. It is not a reduction of the Gilbreath wall or a proof of global arithmetic descent.

## Exact witness replay

```js

function k(G,n,maxr){
const edge=new Set(G.map(a=>a.join(","))),ts=[];
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
 let hits=G.map((ab,i)=>ab.every(x=>[a,b,c].includes(x))?i:-1).filter(i=>i>=0);
 if(hits.length)ts.push([[a,b,c],hits]);
}
const M=G.length,D=Array.from({length:M},()=>[]);
ts.forEach(([t,h],k)=>h.forEach(i=>D[i].push(k)));
function verify(E,r){let a=Array(M).fill(0);for(let i of E)for(let j of ts[i][1])a[j]++;if(Math.min(...a)<r||new Set(E).size!==E.length)throw Error("bank");return E.map(i=>ts[i][0].map(x=>x+1).join("")).join(" ")}
if(n===5){
let out=[];for(let r=1;r<=maxr;r++){
let b=null;for(let m=0;m<1<<ts.length;m++){
 let e=ts.map((_,i)=>i).filter(i=>m>>i&1);if(b&&b.length<=e.length)continue;
 let a=Array(M).fill(0);for(let i of e)for(let j of ts[i][1])a[j]++;
 if(Math.min(...a)>=r)b=e;
}out.push([r,b.length,verify(b,r)]);}return out;
}
const double=ts.map(([,h],i)=>h.length===2?i:-1).filter(i=>i>=0);
const possible=Array.from({length:M},()=>[]);
for(const i of double){const [a,b]=ts[i][1];possible[a].push([b,i]);possible[b].push([a,i]);}
function pairing(mask){
 if(!mask)return [];
 let i=31-Math.clz32(mask&-mask),u=mask^(1<<i),champ=pairing(u);
 for(const [j,k] of possible[i])if(u>>j&1){let a=pairing(u^(1<<j));if(a.length+1>champ.length)champ=[k,...a];}
 return champ;
}
const match=pairing((1<<M)-1);
let c=Array(M).fill(0),sol=[];
function factor(k){
 if(k===double.length)return c.every(x=>x===2);
 let j=double[k],[a,b]=ts[j][1]; if(c[a]<2&&c[b]<2){c[a]++;c[b]++;sol.push(j);if(factor(k+1))return true;sol.pop();c[a]--;c[b]--;}
 if(c.some((x,i)=>x+possible[i].filter(([_,j])=>j>double[k]).length<2))return false;
 return factor(k+1);
}
if(!factor(0))throw Error("factor");
let out=[];for(let r=1;r<=maxr;r++){
 let e=r===1?[...match]:r===2?[...sol]:r===3?double.filter(x=>!match.includes(x)):[...double];
 for(let i=0;i<M;i++){let v=e.filter(x=>ts[x][1].includes(i)).length;for(let j of D[i])if(v<r&&!e.includes(j)){e.push(j);v++;}}
 out.push([r,e.length,verify(e,r)]);
}
return out;}
const complete=Array.from({length:5},(_,i)=>Array.from({length:i},(_,j)=>[j,i])).flat();
const bip=Array.from({length:3},(_,i)=>[3,4,5].map(j=>[i,j])).flat();

const V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push((1<<i)|(1<<j));
const pet=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!(V[i]&V[j]))pet.push([i,j]);
console.log({K5:k(complete,5,3),K33:k(bip,6,4),P:k(pet,10,8)});

```
