# Independent two-hole core replay with named local capacity

This independently checks the [27-cell negative-core exclusion](https://github.com/eliottcassidy2000/math/blob/e41a5be158a084934c2071361b6c2becbb1b951b/research/moore57-397-coclique-excludes-all-27-cell-negative-cores.md) on the six normalized two-hole layouts described there. See also the distinct [four-ball-only veto](https://github.com/eliottcassidy2000/math/blob/f4c512004e18874f07c4a5699031954a9d2483bb/research/gauss-moore57-core27-two-hole-four-wing-ball-veto.md). The replay uses the [exact wing forest and degree constraints](https://github.com/eliottcassidy2000/abstract-structures/blob/1c23e2de141065168080cd0a8327e00c9eaee661/abstract-concepts/moore57-two-hole-core-wing-forest-and-distance-budget.md): 23 degree-four sites and four degree-five wings, with no edge or two-step route joining cells that share a line. It is a finite local test, not a conclusion on a 397-coclique with more negative contacts or on Moore-57.

Enumerate each wing forest and its complete internal neighbor assignments. For a fixed assignment, a wing having g wing neighbors must reach exactly 20+g nontrivial core vertices in at most two steps. For each not-yet-reached and line-eligible site, check whether at least one still legal interior edge could reach it through that wing's fixed bank. A site failing this can only spend slack. If a wing has zero slack, every unreached eligible site must eventually choose an incident edge to that wing's bank. Test each site's incomplete degree against both these obligations and distinct row and column coordinates. These tests keep choices local; the final exhaustive recursion tests coexistence, adding all neighbors still needed at the interior vertex with fewest surplus choices. In a valid graph its actual neighbors always supply one branch, so each prune is a necessary restriction.

Across the six layouts: **158,904 wing banks; 23,112 pass the single-route test; 3,744 pass each individual vertex's degree-and-route test; 9,096 recursive interior nodes; zero completions.** The figures count these precise filters, not the nodes of the prior two replays.

```js
const results=(()=>{
const out={};
for(let same=0;same<2;same++)for(let dr=0;dr<2;dr++)for(let dc=0;dc<2;dc++){
 if(same&&dc)continue;
 const pos=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(!(i===0&&j===0)&&!(i===(same?0:1)&&j===1))pos.push([i,j]);
 pos.push([0,5],[same?0:1,dc?5:6],[5,0],[dr?5:6,1]);
 const n=27,L=23, bit=i=>1<<i, adj=Array(n).fill(0), line=(i,j)=>pos[i][0]===pos[j][0]||pos[i][1]===pos[j][1];
 const counts={};out[[same,dr,dc]]=counts;
 const B=Array.from({length:n},(_,i)=>{let x=0;for(let j=0;j<n;j++)if(line(i,j))x|=bit(j);return x;});
 const iter=function*(x){while(x){const b=x&-x;x^=b;yield 31-Math.clz32(b);}};
 const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
 function link(a,b){adj[a]^=bit(b);adj[b]^=bit(a);}
 function balls(a){let x=adj[a];for(const j of iter(adj[a]))x|=adj[j];return x;}
 function ok(a,b){
  if(B[a]&bit(b)||adj[a]&bit(b)||adj[a]&adj[b])return false;
  for(const k of iter(adj[a]))if((B[k]&bit(b))||(adj[k]&adj[b]))return false;
  for(const k of iter(adj[b]))if((B[k]&bit(a))||(adj[k]&adj[a]))return false;
  return true;
 }
 const wPairs=[];for(let w=L;w<n;w++)for(let os=w+1;os<n;os++)wPairs.push([w,os]);
 for(let mask=0;mask<64;mask++){
   let used=[],valid=true;
   for(let e=0;e<6;e++)if(mask&bit(e)){let [a,b]=wPairs[e];if(!ok(a,b)){valid=false;break;}link(a,b);used.push([a,b]);}
   const wDeg=adj.slice(L).map(pop);
   if(valid&&wDeg.every(d=>d===1||d===2)&&used.length>=2&&used.length<=3){
     const kind=used.length===2?"M":used.some(([a,b])=>(a<25)===(b<25))?"P_mid":"P_alt";
     const cnt=counts[kind]??=[0,0,0,0,0,0]; cnt[0]++;
     const required=wDeg.map(d=>5-d);
     function banks(i){
       if(i===4){test();return;}
       const w=L+i;
       function take(start,need){
         if(need===0){banks(i+1);return;}
         for(let j=start;j<=L-need;j++)if(ok(w,j)){link(w,j);take(j+1,need-1);link(w,j);}
       }take(0,required[i]);
     }
     function test(){
       cnt[1]++;
       const deg=adj.map(pop), avail=[], target=[], slack=[];
       for(let a=0;a<L;a++){
         let m=0;for(let b=0;b<L;b++)if(deg[b]<4&&ok(a,b))m|=bit(b);
         avail.push(m);
       }
       for(let i=0;i<4;i++){
         const w=L+i, reach=balls(w), have=adj[w]&((1<<L)-1);let missing=0;
         slack[i]=22-(pop(B[w])-5)- (20+wDeg[i]);
         const known= ((1<<n)-1)&~B[w]&~reach;
         for(const b of iter(known))if(b>=L||!(avail[b]&have))missing++;
         if(missing>slack[i])return;
         target[i]=known;
       }
       cnt[2]++;
       for(let a=0;a<L;a++){
         let needs=0;
         for(let i=0;i<4;i++)if(slack[i]===0&&(target[i]&bit(a)))needs|=bit(L+i);
         function pick(m,k,seen,chosen){
           if(k===0)return ((seen&needs)===needs);
           for(const b of iter(m)){
             m^=bit(b);
             if(adj[b]&chosen)continue;
             if(pick(m&~B[b],k-1,seen|adj[b],chosen|bit(b)))return true;
           }return false;
         }
         if(!pick(avail[a],4-deg[a],0,0))return;
       }
       cnt[3]++;
       function inner(){
         cnt[4]++;
         let v=-1, cand=0, spare=24;
         for(let a=0;a<L;a++)if(deg[a]<4){
           let m=0;for(let b=0;b<L;b++)if(deg[b]<4&&ok(a,b))m|=bit(b);
           const free=pop(m)-4+deg[a];if(free<0)return false;
           if(free<spare){v=a;cand=m;spare=free;}
         }
         if(v<0)return true;
         function put(m,k){
           if(k===0)return inner();
           for(const b of iter(m)){
             m^=bit(b);
             if(!ok(v,b))continue;
             link(v,b);deg[v]++;deg[b]++;
             const found=put(m&~B[b],k-1);
             deg[v]--;deg[b]--;link(v,b);if(found)return true;
           }return false;
         }
         return put(cand,4-deg[v]);
       }
       if(inner())cnt[5]++;
     }
     banks(0);
   }
   for(const [a,b] of used)link(a,b);
 }
}
return out;
})();
let totals=Array(6).fill(0);
for(const layout of Object.values(results))
  for(const v of Object.values(layout))v.forEach((x,i)=>totals[i]+=x);
if(totals.join()!=="31,158904,23112,3744,9096,0")throw Error(totals);
console.log(totals);
```
