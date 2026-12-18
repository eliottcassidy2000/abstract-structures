# Actual consecutive-prime windows can hide an entire mod-8 Gilbreath trace

The [ordered-deck parity criterion](./gilbreath-ordered-gap-deck-exact-pascal-observer.md) recovers parity at every dyadic depth from the endpoints. The [dyadic nonlinear padding result](https://github.com/eliottcassidy2000/math/blob/96ad7679b37cf0d08e41ef25e0a4f092ab829db7/research/fermat-gilbreath-dyadic-nonlinear-zero-insertion-deck-height.md) gives actual width-five windows indistinguishable mod 4, and synthetic aliases at higher precision. Here are **actual consecutive prime windows indistinguishable on every named cell mod 8**:
```
2966407, 2966419, 2966479, 2966507, 2966519, 2966531
93853327, 93853339, 93853351, 93853411, 93853439, 93853451
```
Both starts are 7 mod 8 and both spans are 124. Their half-gap tapes and entire difference arrays are
```
(6,30,14,6,6)    (6,6,30,14,6)
 (24,16,8,0)       (0,24,16,8)
  (8,8,8)           (24,8,8)
   (0,0)              (16,0)
    (0)                (16)
```
The ordered adjacent-pair multisets are both {(6,6),(6,30),(30,14),(14,6)}. Both endpoint half-gaps are 6; the starts differ mod 16 (7 versus 15). Dividing the actual ordinary prime gaps by two is the normalization here. The interior apices 0 and 16 do not imply any failure at the leading prime-2 wall.

**Width five is necessary even on unrestricted tapes** for integer apex ambiguity under the ordered-bigram deck with pinned ends. At width at most three these data fix the tape. At width four the only potential change is swapping the two middle symbols b,c of (a,b,c,d). If they differ, the transition a→b in the first tape must in the other be c→b or b→d, so a=c or a=b=d. Apply the same argument starting from the second tape, where a→c must occur in the first: a=b or a=c=d. Together these conditions force a=d∈{b,c}, making the tapes reversals, which have identical apices.

The scan through 100,000,000 tested 5,761,449 width-five odd-prime windows. This is the first collision **by completion of the later window** for the specified mod-8 observer in that scan; no mod-16 full-trace collision was found there. The latter is a finite negative, not a theorem. The scan can discard any tape with at most one distinct successor of each symbol: its start and transitions prescribe the whole tape uniquely. The maximum half-gap through this bound was 110, below the packed-key base. The positive fixtures can be verified independently by trial division on just the two short integer intervals.

```js
function scan(limit,mods){
const isComp=new Uint8Array((limit>>1)+1);for(let p=3;p*p<=limit;p+=2)if(!isComp[p>>1])for(let j=p*p;j<=limit;j+=2*p)isComp[j>>1]=1;
const maps=mods.map(()=>new Map()),hits=mods.map(()=>null),stat=mods.map(()=>0);let a=[],pr=[3];
const tri=t=>{const r=t.slice();let h=[];while(t.length>1){t=t.slice(1).map((x,i)=>Math.abs(x-t[i]));h.push(...t)}return r.concat(h)};
const key=t=>`${t[0]}|${t[4]}|${t.slice(1).map((x,i)=>512*t[i]+x).sort((a,b)=>a-b)}`;
let total=0,cand=0,max=0;for(let p=5;p<=limit;p+=2)if(!isComp[p>>1]){
 a.push((p-pr.at(-1))/2);max=Math.max(max,a.at(-1));pr.push(p);if(a.length<5)continue;
 total++;
 let amb=false;
 for(let i=0;i<4&&!amb;i++)for(let j=i+1;j<4;j++)if(a[i]===a[j]&&a[i+1]!==a[j+1]){amb=true;break;}
 if(amb){
 cand++;
 const g=key(a),tt=tri(a),ap=tt.at(-1);
 for(let i=0;i<mods.length;i++)if(!hits[i]){
  const q=mods[i],s=g+"|"+pr[0]%8+"|"+tt.map(x=>x%q).join(",");const old=maps[i].get(s);
  if(old){stat[i]++;if(old.ap!==ap)hits[i]={mod:q,old,second:{pr:pr.slice(),a:a.slice(),ap}};}
  else maps[i].set(s,{pr:pr.slice(),a:a.slice(),ap});
 }
 }
 a.shift();pr.shift();
}
if(max>=512)throw Error('packed key');return {limit,max,total,cand,stat,hits};
}
console.log(JSON.stringify(scan(100000000,[8,16]),null,2));
```
