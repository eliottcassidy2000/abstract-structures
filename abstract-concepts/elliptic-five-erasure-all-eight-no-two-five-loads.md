# The all-eight 26-lane bank cannot contain two load-five columns

In the [remaining all-eight profile](https://github.com/eliottcassidy2000/math/blob/68cdeac5541107e97ff8d266d5a46ad871a2598a/research/gauss-elliptic-five-erasure-only-all-eight-at-26.md), the previous [maximum-column-load bound](https://github.com/eliottcassidy2000/abstract-structures/blob/e002788f34bf8d5bb994b3af2b5196fb6bf615da/abstract-concepts/elliptic-five-erasure-all-eight-no-six-load.md) left five as a possibility. **At most one column can have that load.** The proof below uses only labeled pair incidence and a finite split-side replay, not a parent Reed–Muller assumption. The unrestricted optimum is still 26 or 27.

Let A,B be the two five-name columns. Their excess contributions consume the whole six-unit budget, so every pair of names occurs exactly twice and the other columns are ten pairs and fourteen triples. Let T be the four names outside A and r=|B∩T|. A T-name outside B has all eight sites on triples to attain its sixteen intersections; a T-name in B has five triple sites, two pair sites and B. There are therefore 32−3r incidences of T with triples, and at most 12−C(r,2) of them can be pair coincidences within those triples. Thus the union of T's triple sites has size at least 20−3r+C(r,2), which is >14 unless r=3 or r=4. In both remaining cases it is 14 exactly. Every triple then touches T, none touches three members of T, and no double lies wholly in T: each such deviation would make the inequality strict. This step uses the exact union/pair identity on a column: k−C(k,2) equals its union indicator for k=0,1,2 but is strictly smaller for k≥3.

Normalize A to names 0–4 and B∩T to the first r names of T. For each T-pair select its one or two distinct A labels to make its triple columns; the number is fixed by whether B already contains the pair. Each T-name then has a fixed number of single-T triples, whose A-pairs must be distinct across the bank (A already uses each pair once). Fill the unused A-pairs as double columns. The remaining A–T demands force all cross doubles. Finally test all named weights and every nontrivial outside word. This enumerates all completions up to the initial renaming; we do not divide the counts by stabilizers.

- Intersection |A∩B|=1: **1,299,168** pair-incidence completions; all **70,848** of weight eight fail a split-side test.
- Intersection |A∩B|=2: **118,800** pair-incidence completions; all **1,224** of weight eight fail.

## Exact replay

```js
const search = (r)=>{
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const A=31,B=((1<<(5-r))-1)|(((1<<r)-1)<<5), need=Array.from({length:4},(_,i)=>Array.from({length:5},(_,s)=>2-((B>>(i+5)&B>>s)&1)));
const EE=[], SS=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let n=2-((B>>(i+5)&B>>(j+5))&1);EE.push({i,j,n});}
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(((B>>i&B>>j)&1)===0)SS.push((1<<i)|(1<<j));
const ns=Array.from({length:4},(_,i)=>{let tally=EE.filter(e=>e.i===i||e.j===i).reduce((s,e)=>s+e.n,0);return 8-(B>>(i+5)&1)-tally-2*(B>>(i+5)&1)});
let charts=0,complete=0,bad=0,correctWeight=0,first=null;
const cols=[A,B];
function test(){
 complete++;
 let R=Array(9).fill(0);
 cols.forEach((M,k)=>R.forEach((_,i)=>{if(M>>i&1)R[i]|=1<<k}));
 if(cols.length!==26||new Set(cols).size!==26)throw Error("columns"); if(R.some(x=>pop(x)!==8))return; correctWeight++;
 const words=[0];
 for(const x of R)words.push(...words.map(y=>x^y));
 for(let i=0;i<9;i++)for(let m=1;m<512;m++)if(m!==(1<<i)&&pop(words[m]&~R[i])<6){bad++;return}
 first=cols.slice();
}
function singles(i,j,used){
 if(first)return;
 if(i===4){const add=[];for(let l=0;l<SS.length;l++)if(!(used>>l&1))add.push(SS[l]);
 cols.push(...add);test();cols.length-=add.length;return;}
 if(j===ns[i]){if(need[i].some(x=>x>1)||need[i].reduce((a,b)=>a+b)!==2*(B>>(i+5)&1))return;
 const add=[];for(let s=0;s<5;s++)if(need[i][s])add.push((1<<s)|(1<<(5+i)));cols.push(...add);singles(i+1,0,used);cols.length-=add.length;return;}
 for(let k=0;k<SS.length;k++)if(!(used>>k&1)){if(j&&k<((singles.last[i]??-1)+1))continue;
 let M=SS[k], ok=true;for(let s=0;s<5;s++)if((M>>s&1)&&!need[i][s])ok=false;
 if(!ok)continue;
 for(let s=0;s<5;s++)if(M>>s&1)need[i][s]--;
 const old=singles.last[i];singles.last[i]=k;cols.push(M|(1<<(i+5)));singles(i,j+1,used|(1<<k));cols.pop();singles.last[i]=old;
 for(let s=0;s<5;s++)if(M>>s&1)need[i][s]++;
 }
}
singles.last=[];
function fill(k,step,lo){
 if(first)return;
 if(k===EE.length){charts++;singles(0,0,0);return;}
 let {i,j,n}=EE[k]; for(let s=lo;s<5;s++)if(need[i][s]&&need[j][s]){
 need[i][s]--;need[j][s]--;
 cols.push((1<<s)|(1<<(i+5))|(1<<(j+5)));
 if(step+1===n)fill(k+1,0,0);else fill(k,step+1,s+1);
 cols.pop();need[i][s]++;need[j][s]++;
 }
}
fill(0,0,0);return {r,ns,charts,complete,correctWeight,bad,first};
};
for(const [r,complete,correct] of [[4,1299168,70848],[3,118800,1224]]) {
  const z=search(r);
  if(z.complete!==complete||z.correctWeight!==correct||z.bad!==correct||z.first) throw Error(JSON.stringify(z));
  console.log(z);
}
```

## Archive transfers

- [Marked Petersen tournament encoder](https://github.com/eliottcassidy2000/math/blob/6521f5de10d8b0197f6e8a16e57acd6455679c48/04-computation/petersen_tournament_s288.py): retaining the selected path distinguishes the underlying graph edges from added arcs. Here distinguishing the two named heavy columns turns a raw histogram into a forced cross-pair ledger.
- [Mondrian parity placements and higher lifts](https://github.com/eliottcassidy2000/math/blob/34a3aad6fbf1ec71944bb9c3065145de3a6af151/research/mondrian-24-mod4-parity-certification-and-eight-digit-lift.md): just as a parity-compatible tiling need not be identifiable from its reports, the 72,072 all-weight-eight completions still fail the stronger split-side observations.
- [Hadwiger minor branch sets](https://github.com/eliottcassidy2000/math/blob/dfef346e4edd5a2042977abf5d0b9c7020976792/07-reflections/the-k6-minor-test-on-g7z2-hadwiger-number-at-least-12-deathstar-S59x.md): a union witness keeps track of which original sites a component actually uses; the four outsider rows force all fourteen actual triple lanes, not just fourteen incidences.
