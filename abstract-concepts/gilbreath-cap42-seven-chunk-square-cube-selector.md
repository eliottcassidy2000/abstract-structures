# Seven chunks are necessary and sufficient for the frozen-suffix 32-histogram selector

The [21-chunk bank](https://github.com/eliottcassidy2000/math/blob/1e1e8d59ff8fde3c7fe4812b8dcf6268a136062a/research/gilbreath-hardy-compact-21-chunk-square-cube-selector.md) uses independent switches. Replacing their product by an entire **joint chunk-histogram fiber** cuts the budget to **seven base-64 chunks**, two of them frozen suffix chunks. It is optimal with a common two-chunk suffix and exact coverage of **all 195** residues in the mod-21 class modulo 4095. The optimum is not asserted if the suffix may vary, or if only the nine wheel-eligible starts must be hit.

## The upper bank

Freeze the two low chunks to (15,0), from low to high. The five upper chunks collectively have the base-4 and base-8 digit inventories of (18,33,47,49,56), using all three or two positions per chunk respectively. These inventories are fixed; the multiset of base-64 chunks **may change**. Choose two of the five chunks for the odd phases and put the other three in the even phases, with the largest even-phase chunk last and at least 16. This fixes the actual digit lengths in both bases. For each of the 195 resulting residues choose one witness and discard all repetitions.

Every one of the sixteen marked shifts is at most 294, so adding it to suffix 15 stays below 4096: no carry reaches the upper inventory. Thus all **32 actual histograms** are constant across the chosen witnesses. Their residues contain exactly one copy of each number congruent to 8 mod 21, including the nine starts passing the 3,5,7,13 wheels. The words are odd. The inventory and suffix values need not coincide with the 21-chunk solution.

## Why four upper chunks cannot suffice

With a fixed suffix, any ≤4 upper chunks can be zero-padded to four chunks without changing its value, and all inputs with the same actual base-4 and base-8 histograms also have the same padded histograms. The suffix contributes only a common translation modulo 4095. For a given multiset of four chunks with sum S, the residue is S+63t up to that translation, where t is the sum of the two odd-phase chunks. So each multiset contributes at most six addresses. An exact census of the 766,480 unordered four-chunk multisets gives 88,895 joint inventories. Of those, only 3,949 have ≥32 multisets; smaller classes have ≤186 addresses. The largest number of addresses in any inventory is **191**, even dropping the leading-digit restriction. Therefore 195 is impossible with four upper chunks. Padding also excludes any smaller length.

## Exact replay

```js
const A=[0,1,21,27,34,40,60,72],B=[0,1,22,25,36,39,60,72];
const shifts=A.map(x=>2*x).concat(B.map(x=>150+2*x)),V=[18,33,47,49,56],suffix=15;
const marks=Array.from({length:64},(_,x)=>[x&3,x>>2&3,x>>4&3,4+(x&7),4+(x>>3)]);
const w=marks.map(M=>M.reduce((s,i)=>s+16**i,0)); // No count reaches 16.
const target=V.reduce((s,x)=>s+w[x],0),bank=new Map();
function save(P){for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
 const O=[P[i],P[j]],E=P.filter((_,z)=>z!==i&&z!==j);
 if(E[2]<16)continue;
 const N=[suffix,0,E[0],O[0],E[1],O[1],E[2]].reduceRight((n,x)=>64n*n+BigInt(x),0n);
 bank.set(Number(N%4095n),N);
}}
const caps=Array(12).fill(0),counts=Array(12).fill(0);
for(const x of V)for(const m of marks[x])caps[m]++;
function gen(P,lo,h){if(P.length===5){if(h===target)save(P);return;}
 for(let a=lo;a<64;a++){for(const i of marks[a])counts[i]++;
 if(marks[a].every(i=>counts[i]<=caps[i]))gen([...P,a],a,h+w[a]);
 for(const i of marks[a])counts[i]--;}}
gen([],0,0);
function hist(x,b){const C=Array(Number(b)).fill(0);while(x){C[Number(x%b)]++;x/=b;}return C.join();}
const legal=Array.from({length:4095},(_,x)=>x).filter(x=>[3,5,7,13].every(p=>shifts.every(h=>(x+h)%p)));
if(bank.size!==195||[...bank.keys()].some(x=>x%21!==8)||legal.length!==9||legal.some(x=>!bank.has(x))||
 [...bank.values()].some(n=>!(n%2n)||n<64n**6n||n>=64n**7n))throw Error("coverage");
for(const h of shifts)for(const b of [4n,8n])if(new Set([...bank.values()].map(n=>hist(n+BigInt(h),b))).size!==1)throw Error("hist");
const F=new Map(),R=new Map();
function enum4(f){for(let a=0;a<64;a++)for(let b=a;b<64;b++)for(let c=b;c<64;c++)for(let d=c;d<64;d++)f([a,b,c,d],w[a]+w[b]+w[c]+w[d]);}
enum4((P,z)=>F.set(z,(F.get(z)??0)+1));
enum4((P,z)=>{if(F.get(z)<32)return;if(!R.has(z))R.set(z,new Set());
 const s=P.reduce((a,b)=>a+b,0);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)R.get(z).add((s+63*(P[i]+P[j]))%4095);});
if(F.size!==88895||R.size!==3949||Math.max(...[...R.values()].map(X=>X.size))!==191)throw Error("census");
```

This is exact integer coverage of a selected family, not uniform mixing of its full fiber or a consecutive-prime realization. For the actual Gilbreath target the prime-2 wall is unchanged.

## Just the nine eligible starts: six chunks, sharply

If only the nine wheel-eligible starts matter, the exact budget drops to **six chunks**, still with a common frozen two-chunk suffix. For the upper bound use suffix 1467 (the two base-64 digits are 59,22) and the joint inventory of (2,3,7,41). Permissions on the top chunk are the same as before. With up to three upper chunks, enumerate every padded joint inventory; for each inventory try all valid shifts that would hit the first eligible residue. No translated support hits the remaining eight simultaneously, even if leading restrictions are ignored. The suffix range is exactly odd S≥1 with S+294<4096: the search is within the carry-separated model, not an exclusion for a varying or overflowing suffix.

The code below can be appended to the preceding replay. It reuses its shifts, packed histogram weights, and legal residues.

```js
function short(n,trimLeading){
 const F=new Map(),P=[],mod=x=>(x%4095+4095)%4095;
 const masks=[];for(let m=0;m<1<<n;m++){
   const I=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
   if(I.length===(n>>1))masks.push(I);
 }
 function gen(a,z){
  if(P.length===n){
   if(!F.has(z))F.set(z,new Map());const R=F.get(z);
   for(const I of masks){
    const E=P.filter((_,i)=>!I.includes(i)), O=I.map(i=>P[i]);
    if(trimLeading&&((n%2?E:O).at(-1)<16))continue;
    const hi=[];for(let j=0;j<E.length;j++){hi.push(E[j]);if(j<O.length)hi.push(O[j]);}
    const U=hi.reduceRight((t,x)=>64n*t+BigInt(x),0n);
    R.set(Number((4096n*U)%4095n),U);
   }return;
  }
  for(let i=a;i<64;i++){P.push(i);gen(i,z+w[i]);P.pop();}
 }
 gen(0,0);return F;
}
const mod=x=>(x%4095+4095)%4095;
for(const R of short(3,false).values())for(const x of R.keys()){
 const S=mod(legal[0]-x);
 if(S%2&&S+Math.max(...shifts)<4096&&legal.every(t=>R.has(mod(t-S))))throw Error("smaller bank");
}
const id=[2,3,7,41].reduce((t,x)=>t+w[x],0),F4=short(4,true).get(id),S=1467;
const W=legal.map(x=>4096n*F4.get(mod(x-S))+BigInt(S));
if(W.some((n,i)=>Number(n%4095n)!==legal[i]||n<64n**5n||n>=64n**6n))throw Error("short bank");
for(const h of shifts)for(const b of [4n,8n])if(new Set(W.map(n=>hist(n+BigInt(h),b))).size!==1)throw Error("short hist");
```

This refinement makes the cost of complete coset coverage explicit: the seventh chunk is not required to hit the nine admissible starts.
