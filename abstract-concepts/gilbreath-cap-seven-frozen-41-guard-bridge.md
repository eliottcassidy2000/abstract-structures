# One fixed residue at 41 opens the cap-seven guard seam

Take the span-110 word `765154515673`. The [wheel through 37](https://github.com/eliottcassidy2000/abstract-structures/blob/2f84f24555ed03acfa5c8fdf9a51e86740922dff/abstract-concepts/gilbreath-cap-seven-guard-37-exact-phase-census.md) has 96 full guards. Under changes of up to three named prime residues, their [two old families](https://github.com/eliottcassidy2000/abstract-structures/blob/41a4ed25d1027fcbecf6a6b0cd4175c16f2aeb8e/abstract-concepts/gilbreath-cap-seven-guard-reconfiguration-exact-seam.md) have sizes 9 and 87. A guard must keep all 13 marks safe and cover every one of the 43 holes; no temporary uncovered hole is allowed here.

Adding prime 41 gives **10,151** full phases, in **2,845** components under single-prime changes if all coordinates may move. Two-prime changes connect all 10,151. In the auxiliary counting experiment below, each safe residue at 41 is instead fixed separately. **Only start residue 39 mod 41** lets one-prime moves join any old small-family guard to an old large-family guard. In that lane there is exactly one mixed component, with **517** phases, including all **9** old small-family guards and **13** old large-family guards, each lifted at the fixed residue. This does not say that all 96 old guards can be connected by one spare prime.

Residue 39 guards offsets +2 and +84. Offset +2 was already covered by the forced phase modulo 5. A shortest cross-family route is four one-prime steps, changing the coordinates at **19, 7, 23, 31**, in order. The replay lists the full vectors. It is shortest since the projections of its endpoints belong to different three-change components, so every cross-family route must change at least four of the original coordinates in total.

Both [unique-bank phases that omit 7 and 23](https://github.com/eliottcassidy2000/math/blob/009599c3288c0b98bfa8a8be2143aca790498171/research/littlewood-gilbreath-cap-seven-guard-count-and-size-frontier.md) land in this same 517-phase component: each has exactly 20 lifts to the full wheel, from the two safe residues at 7 and ten at 23. Thus the sparsest banks sit inside the bridge lane rather than identifying all its vertices.

## Exact replay

Primes 37 and 41 can each cover at most two holes because their hits on even offsets are respectively 74 and 82 apart. Enumeration through 31 therefore retains only deficits of four or less before choosing the final two coordinates. The component search uses equal projected keys after deleting one or two coordinates; two phases are joined iff some such projection matches, exactly the Hamming-distance rule.

```js
const Z=[0,14,26,36,38,48,56,66,68,78,90,104,110], H=[2,4,6,8,10,12,16,18,20,22,24,28,30,32,34,40,42,44,46,50,52,54,58,60,62,64,70,72,74,76,80,82,84,86,88,92,94,96,98,100,102,106,108];
const P=[2,3,5,7,11,13,17,19,23,29,31,37,41];
const enumerate=(z,H)=>{
 const P=[2,3,5,7,11,13,17,19,23,29,31,37,41];
 const bank=P.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>z.every(a=>(a+r)%p)).map(r=>{let a=0,b=0;H.forEach((h,i)=>{if((h+r)%p===0){if(i<24)a|=1<<i;else b|=1<<(i-24);}});return {r,a,b};}));
 const allA=(1<<24)-1,allB=(1<<(H.length-24))-1;const pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;};
 const hist={},miss={},by37={},guard=[];let count=0;
 const phase=[];
 function go(j,a,b){
 if(j!==11){for(const q of bank[j]){phase[j]=q.r;go(j+1,a|q.a,b|q.b);}return;}
 const x=allA^a,y=allB^b,k=pop(x)+pop(y);
 hist[k]=(hist[k]||0)+1;
 if(k>4)return;
 const offsets=H.filter((_,i)=>i<24?(x>>i&1):(y>>(i-24)&1));
 const key=offsets.join(',');miss[key]=(miss[key]||0)+1;
 for(const t of bank[11])for(const v of bank[12])if(!(x&~(t.a|v.a))&&!(y&~(t.b|v.b))){count++;guard.push([...phase,t.r,v.r]);}
 }
 go(0,0,0);return {hist,miss,by37,count,guard};
};
const cc=(G,k)=>{
 const l=G.map((_,i)=>i), f=i=>l[i]===i?i:(l[i]=f(l[i]));
 const join=(a,b)=>{a=f(a);b=f(b);if(a!==b)l[Math.max(a,b)]=Math.min(a,b);};
 const width=G[0].length;
 function subsets(J,s){
  if(J.length===k){
   const M=new Map();
   G.forEach((v,i)=>{const key=v.filter((_,j)=>!J.includes(j)).join();if(M.has(key))join(i,M.get(key));else M.set(key,i);});
   return;
  }
  for(let j=s;j<width;j++)subsets([...J,j],j+1);
 }
 subsets([],3);
 return l.map((_,i)=>f(i));
};
const G=enumerate(Z,H).guard;
const mask=(v,h)=>P.some((p,i)=>(v[i]+h)%p===0);
const prefixes=new Map(G.map(v=>[v.slice(0,-1).join(),v]).filter(([_,v])=>H.every(h=>P.slice(0,-1).some((p,i)=>(v[i]+h)%p===0))));
const old=[...prefixes.values()].map(v=>v.slice(0,-1));
const oldRoots=cc(old,3);
const sizes={};oldRoots.forEach(r=>sizes[r]=(sizes[r]||0)+1);
const fam=new Map(old.map((v,i)=>[v.join(),sizes[oldRoots[i]]]));
if(old.length!==96||Object.values(sizes).sort().join()!=="87,9")throw Error("old families");
if(G.length!==10151||new Set(G.map(v=>v.join())).size!==10151||G.some(v=>Z.some(h=>mask(v,h))||H.some(h=>!mask(v,h))))throw Error("guard census");
if(new Set(cc(G,1)).size!==2845||new Set(cc(G,2)).size!==1)throw Error("components");
const joined=[];
for(const a of [...new Set(G.map(v=>v[12]))].sort((a,b)=>a-b)){
 const V=G.filter(v=>v[12]===a), labels=cc(V,1), n={};
 V.forEach((v,i)=>{const x=n[labels[i]]??=[0,0,0];x[0]++;const f=fam.get(v.slice(0,-1).join());if(f)x[f===9?1:2]++;});
 for(const [lab,v] of Object.entries(n))if(v[1]&&v[2])joined.push([a,...v, V.filter((_,i)=>labels[i]===+lab)]);
}
if(joined.length!==1||joined[0].slice(0,4).join()!=="39,517,9,13")throw Error("frozen lane");
const J=new Set(joined[0][4].map(v=>v.join()));
const smallBanks=[1003093216403,1288301476223].map(n=>G.filter(v=>v.every((a,i)=>[7,23].includes(P[i])||a===n%P[i])));
if(smallBanks.some(B=>B.length!==20||B.some(v=>!J.has(v.join()))))throw Error("bank lifts");
const path=[[1,2,3,5,3,5,14,11,17,8,13,13,39],[1,2,3,5,3,5,14,13,17,8,13,13,39],[1,2,3,3,3,5,14,13,17,8,13,13,39],[1,2,3,3,3,5,14,13,12,8,13,13,39],[1,2,3,3,3,5,14,13,12,8,9,13,39]];
if(path.some((v,i)=>!J.has(v.join())||(i&&v.filter((a,k)=>a!==path[i-1][k]).length!==1))||fam.get(path[0].slice(0,-1).join())!==9||fam.get(path.at(-1).slice(0,-1).join())!==87)throw Error("path");
console.log(G.length, joined[0].slice(0,4), smallBanks.map(B=>B.length));
```

## Three archive transfers
- [Friedman's fence corners](https://github.com/eliottcassidy2000/math/blob/57eb9dd9cce128474211d5306ab8fde2d00c1a2f/01-canon/theorems/THM-4509-fence-corner-lemma-and-density-bound.md): distinguish named junctions from aggregate counts. Here the one useful fixed residue becomes visible only when the missed offsets retain their names.
- [Primitive Farey frames](https://github.com/eliottcassidy2000/math/blob/4027a39ffb8d9590c197a5add24a682569d12a2b/research/farey-primitive-frame-count-projective-line-cover.md): projective-line coverage separates local feasibility from global gluing. Here guard feasibility and reachability between two guard families are different tests even under the same admissibility rules.
- [Lonely-runner CRT winding](https://github.com/eliottcassidy2000/math/blob/9fd8a883f6e42a681be8f0acd75d7ab846a61f71/research/heraclitus-lonely-runner-crt-mask-winding-smith-kleene.md): an actual-time mask retains relationships lost in independently chosen phases. In this note the graph uses residue assignments only; the integer locations of prime hits are a separate question.
