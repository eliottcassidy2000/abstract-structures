# Finer precision cannot move this leading Gilbreath diagonal fence before row 61

This is a different observer from [the 53-row bound on the (1,2) final-parent subfamily](https://github.com/eliottcassidy2000/math/blob/925f33f22d1fd9e2d50b7a2d7656574091b8649e/research/littlewood-gilbreath-mod8-exact-53-row-alias-coalescence.md). Here use **every** leading prime endpoint through 139,999. Freeze all earlier labels and allow any larger or smaller terminal integer strictly above the preceding prime, provided the labelled right diagonal matches the true one modulo M. Row zero is the terminal label; row one is the ordinary gap. Cofinal ambiguity and singleton coalescence are different from incorrect leading apex.

For endpoint **40,693**, the true diagonal has *no strict negative comparison* in rows 1 through 60. At row 61 its variable input is 0, its fixed comparison is 2, and its output is 2. Thus:

- For every modulus M, arbitrarily large alternative terminal labels can pass the first 60 residue reports, even if they are required to exceed the actual endpoint. Their moving register takes the positive branch throughout, just as the true register does (an equality on the true diagonal causes no problem because sign is not reported here).
- For **every M>4**, the row 61 report forces the negative branch, since +2 and −2 are distinct mod M. The row-60 nonnegative input was 0 mod M; clipping it to at most 2 leaves only 0. The output is therefore the singleton 2, and every later exact cell agrees.

This proves the sharp row count **61 at this particular endpoint at arbitrarily fine finite precision**. An exact reproduction needs only the first 61 right-edge comparisons, not an estimate of prime gaps. This does not claim the true apex was already ambiguous at row 60 in every observer that also reads deeper information.

## Full finite census

For M=8,16,32 the same interval scan through 139,999 coalesces at 13,006 endpoints with maximum row count 61, first attained at 40,693. Three short rows, at 3,5,11, retain an unbounded progression under residues alone. The census is not a proof for later leading endpoints, and none of these statements concerns a change to an interior prime.

The interval rule is exact. Candidates at each row form an arithmetic progression of stride M on an interval, possibly unbounded above. At a fold with fixed a, the two sign branches each clip and reflect one subprogression. If both pass, the residue of the true folded output is 0 or M/2. Then the two nonempty images have the same smallest value, by symmetry of the progression around a, and their union is again one progression. Otherwise the observed output fixes one sign and clips just that side.

```js
const limit=139999, composite=new Uint8Array(limit+1), primes=[];
for(let p=2;p<=limit;p++) if(!composite[p]){
  primes.push(p); for(let j=p*p;j<=limit;j+=p) composite[j]=1;
}
const M=[8,16,32];
const mod=(x,m)=>(x%m+m)%m;
let prev=[2], results=M.map(()=>({max:0,at:0,ok:0,exceptions:[]}));
for(let i=1;i<primes.length;i++){
  const p=primes[i], p0=primes[i-1], next=[p];
  const s=M.map(m=>({m,l:p0+1+mod(p-(p0+1),m),h:Infinity,row:0}));
  let x=p;
  for(let j=0;j<i;j++){
    const a=prev[j], y=Math.abs(x-a);
    for(const o of s) if(!o.row){
      const {l,h,m}=o;
      let lo=Infinity,hi=-Infinity;
      if(mod(l-a-y,m)===0){
        const first=Math.max(l,a+mod(l-a,m));
        if(first<=h){lo=first-a;hi=h-a;}
      }
      if(mod(a-l-y,m)===0){
        const last=Math.min(h,a-mod(a-l,m));
        if(last>=l){lo=Math.min(lo,a-last);hi=Math.max(hi,a-l);}
      }
      if(!(lo<=y&&y<=hi)) throw Error("lost true diagonal");
      o.l=lo;o.h=hi;
      if(lo===hi)o.row=j+1;
    }
    if(p===40693 && ((j<60 && x<a)||(j===60&&(x!==0||a!==2))))throw Error("fence");
    x=y;next.push(y);
  }
  for(let k=0;k<M.length;k++){
    const o=s[k],r=results[k];
    if(!o.row)r.exceptions.push(p);
    else{r.ok++;if(o.row>r.max){r.max=o.row;r.at=p;}}
  }
  prev=next;
}
for(const r of results)if(r.ok!==13006||r.max!==61||r.at!==40693||
    r.exceptions.join()!=="3,5,11")throw Error("unexpected census");
```

The transfer from [the marked Collatz seam](./collatz-marked-band-minima-and-seam-compatibility.md) is to distinguish the first decisive branch from how precisely one samples a branch that is not decisive. A one-sided sign may act as the only bound on an unbounded family; merely refining its absolute-value residue does not move that geometric cutoff.
