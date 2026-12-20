# Exact row 129 at zero delay through 16,777,216 half-gaps

Extend the smaller [exact-depth census](https://github.com/eliottcassidy2000/math/blob/5e7ae3969bae87f0764c22160d6fd3b0f387a547/research/heraclitus-gilbreath-power-online-exact-depth-disagreement-census.md) to the same doubled half-gap tape as [Neményi's sharp binary row 238](https://github.com/eliottcassidy2000/math/blob/c56507660f53643651148e33388d680a14a0d7c1/research/nemenyi-gilbreath-sixteen-million-all-prime-powers-row238-online.md). Permit every odd prime power including primes independently at each position, with no endpoint receipt or future bands. Exactly the same lower obstruction survives at rank 4,692,521: the two genuine primes 80,420,269 and 80,420,273 give 0 versus 2 at depth 128. No additional witness raises that obstruction in the second half. Depth 129, and every deeper row, is therefore exact at every prefix. This is not identical to the row being binary; binary still requires depth 238 on this dataset.

Each step keeps the complete integer right diagonal through depth 238 and the current position. Equality of these data permits a merge without altering any later readout in those rows. We compare the newly generated rightmost cells at every rank, which compares every present cell of every requested row. Once two adjacent rows of inputs are read as equal, recursion shows equality of all higher difference rows; in particular depth 129 implies all depths past the tracked range as well. The forward scan had 627,519 prefixes with some disagreement and at most four live states. It processed 17,404,930 transitions, 139 to proper prime powers, with 89 merged duplicate states. It forces the terminal position 310,248,343. The sieve generates the observation packet separately; actual magnitudes and endpoint are not used by the forward state recursion.

```js
function verify(){const N=16777216,M=400000000,D=238,S=new Uint8Array((M>>1)+1); S[0]=1;for(let p=3;p*p<=M;p+=2)if(!S[p>>1])for(let x=p*p;x<=M;x+=2*p)S[x>>1]=1;
const lo=new Uint8Array(N),hi=new Uint8Array(N);let j=0,prev=3,actual=3;for(let x=5;x<=M;x+=2)if(!S[x>>1]){const g=(x-prev)/2,b=g<3?g:3+4*((g-3)>>2)+((g-3)&1);lo[j]=b;hi[j]=g<3?b:b+2;prev=x;if(++j===N){actual=x;break;}}if(j!==N || 3+2*hi.reduce((s,g)=>s+g,0)>M)throw Error('sieve domain');
const pow=new Set();for(let p=3;p*p<=M;p+=2)if(!S[p>>1]&&true)for(let z=p*p;z<=M;z*=p)pow.add(z);const Q=[3,5,7,11,13,61,809,5897]; const ok=z=>!S[z>>1]||pow.has(z);
const pool=()=>Array.from({length:1024},()=>({p:0,a:new Uint8Array(D+1)}));let maxdiff=-1,witness=null,disagreements=0;let A=pool(),B=pool(),n=1,peak=0,seen=0,powerTransitions=0,coalescences=0,cuts=[];A[0].p=3;
for(let j=0;j<N;j++){let m=0;const cap=Math.min(D,j);
 for(let i=0;i<n;i++){const s=A[i],v=s.p,old=s.a;for(let g=lo[j];g<=hi[j];g+=2){const p=v+2*g;if(!ok(p))continue;if(m===B.length)throw Error(["pool",j+1,m]);
 const a=B[m].a;a[0]=g;for(let r=1;r<=cap;r++){const t=old[r-1]-a[r-1];a[r]=t<0?-t:t;}
 if(cap===D&&a[D]>1)return {failure:j+1,p,value:a[D]};
 seen++;if(S[p>>1])powerTransitions++;
 let same=false;for(let k=0;k<m;k++)if(B[k].p===p){const t=B[k].a;let r=0;while(r<=cap&&t[r]===a[r])r++;if(r>cap){same=true;coalescences++;break;}}
 if(!same)B[m++].p=p;
 }}if(!m)throw Error("empty");if(m>1){let hit=false; for(let r=0;r<=cap;r++)for(let k=1;k<m;k++)if(B[k].a[r]!==B[0].a[r]){hit=true;if(r>=maxdiff){maxdiff=r;witness=[j+1,r,...B.slice(0,m).map(u=>[u.p,u.a[r]])];}}if(hit)disagreements++;}n=m;peak=Math.max(peak,n);[A,B]=[B,A];
 if((j+1)%1048576===0){const chk=[j+1,n,peak,seen,powerTransitions,coalescences];cuts.push(chk);}
}
return {maxdiff,witness,disagreements,cuts,end:A.slice(0,n).map(s=>s.p),seen,peak,powerTransitions,coalescences,powers:pow.size};}

const r=verify();
if(r.maxdiff!==128 || r.disagreements!==627519 || r.seen!==17404930 ||
  JSON.stringify(r.witness)!=="[4692521,128,[80420269,0],[80420273,2]]" ||
  r.end.join()!=="310248343")throw Error(JSON.stringify(r));
console.log(r);
```
