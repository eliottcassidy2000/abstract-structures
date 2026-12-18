# A sparse Gilbreath bank can lock twelve changed terminal labels at once

[Fermat's one-label reset](https://github.com/eliottcassidy2000/math/blob/f22b4a43735c093675043ec3166b72fe28e03669/research/fermat-gilbreath-optimal-ten-read-local-resets-through-thirty-million.md) uses two mod-8 reads surrounding an exact 0→2 fold with driver 2. A different use of the same gate is **composition across columns**, permitting several adjacent prime labels to change at once. This extends the [leading coalescence fence](./gilbreath-precision-independent-leading-diagonal-61-row-fence.md), which froze all but the final label.

Let C_j[r] be row r of the original right diagonal at prefix ending at original prime p_j (row zero is the prime). In the modified array use D_j[r]. The update is
     
    D_j[r+1] = |D_j[r]−D_(j−1)[r]|.
     
Freeze all labels before a chosen block of q consecutive terminal labels. The q modified labels may be arbitrary integers, individually unrelated or unordered. Choose rise indices r_j≥1 satisfying
     
    C_j[r_j]=0,   C_(j−1)[r_j]=2,   C_j[r_j+1]=2,
    r_(j+1) ≥ r_j+1.
     
Read just the two residues mod 8 in column j at these two rows. If they match, then **the entire tail** D_j[r]=C_j[r] for r≥r_j+1, up to the end of that column. Indeed the preceding column has already merged by r_j (or was frozen). Its exact driver is 2. A nonnegative integer x≡0 mod 8 with |x−2|≡2 mod 8 is necessarily zero. The two columns then agree and remain equal through every later fold. This inductively proves the certificate for the whole block, including the last leading apex, without reading or bounding any substituted integer.

Taking the earliest rise not below the preceding merge row gives the earliest final merge **among these cascades of adjacent reset pairs**, by induction on columns. It need not be the best unrestricted residue bank. Row-zero labels and ordering are not needed; r_j≥1 ensures candidate values are nonnegative.

## Exact finite check through ten million

For **every** block of twelve consecutive prime labels starting at or after 97 and ending at or below 10,000,000, the greedy cascade uses **24 named mod-8 reads** in rows at most **149**. There are **664,544** tested blocks of twelve. The deepest ends at 3,826,393 and starts at 3,826,177. For q=1 through 12 the respective maximum merge rows are
     
    129, 131, 132, 135, 137, 138, 141, 142, 145, 147, 148, 149.
     
The single-column result (129) refers to this specific mod-8 adjacent-reset rule; a different modulus or bank may merge earlier. The block result does not verify the true leading value or imply an infinite fixed row bound. It establishes stability of the terminal apex against simultaneous replacements that preserve the cited sparse bank.

### Replay
     
```js
const N=10000000,K=384,Q=12,INF=65535;
const composite=new Uint8Array((N>>1)+1);
for(let p=3;p*p<=N;p+=2)if(!composite[p>>1])
  for(let j=p*p;j<=N;j+=2*p)composite[j>>1]=1;
let prev=new Int32Array(K+1),next=prev.slice(),len=1,seen=0;
prev[0]=2;
let old=new Uint16Array(Q+1),now=old.slice();
old.fill(INF);old[0]=1;
const result=Array.from({length:Q+1},()=>({peak:0,at:0,fail:0,count:0}));
const R=new Uint16Array(K);
for(let p=3;p<=N;p+=2)if(!composite[p>>1]){
  let x=p,rc=0;next[0]=p;
  for(let j=0;j<Math.min(K,len);j++){
    const a=prev[j];
    if(j>=1&&x===0&&a===2)R[rc++]=j;
    x=Math.abs(x-a);next[j+1]=x;
  }
  [prev,next]=[next,prev];len++;
  if(p<97)continue;
  seen++;now[0]=1;
  for(let q=1;q<=Q;q++){
    let l=0,h=rc;
    while(l<h){const i=(l+h)>>1;if(R[i]<old[q-1])l=i+1;else h=i;}
    const r=l<rc?R[l]+1:INF;
    now[q]=r;
    if(seen<q)continue;
    const s=result[q];s.count++;
    if(r===INF)s.fail++;
    else if(r>s.peak){s.peak=r;s.at=p;}
  }
  [old,now]=[now,old];
}
const rows=result.slice(1);
if(rows.some((r,i)=>r.fail||r.count!==664555-i)||
   String(rows.map(r=>r.peak))!=="129,131,132,135,137,138,141,142,145,147,148,149"||
   rows[11].at!==3826393)throw Error("unexpected census");
```

Diagonals use signed 32-bit storage so actual prime labels are retained; only the bounded row indices use 16-bit storage. The next obligation is proving sufficient order-compatible rises without a finite census, or using a coalescence certificate that remains valid when later columns start before the earlier certificate has fully reset.
