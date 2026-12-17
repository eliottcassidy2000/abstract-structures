# Chaining global 15-phase-fault Gilbreath rectangles

The [mixed-width certificate](gilbreath-multiscale-dyadic-rectangle-prime-receipt.md) can reenter at its own endpoint, rather than using the endpoints of the earlier clean chain. Each new old-edge and opposite-boundary cap is computed from exact consecutive primes. The six or more phase witnesses for a block may come from different dyadic widths. A single error pattern of at most 15 named phase substitutions across the whole prime prefix restricts to at most 15 at every anchor. Thus the same protection applies at every stage without a union bound or independent error assumption. Integer receipts are exact and are not protected by the phase budget.

## Packed exact arithmetic

When the old edge is binary from a marked index onward, start with ordinary integer updates through that index and keep doing them until the new carry enters {0,1}. The rest is exact cumulative XOR, not a mod-two approximation to unknown heights. In a 32-bit word, inclusive prefix XOR is computed by doubling shifts 1,2,4,8,16. The incoming carry complements the word if it is 1; the top bit is the carry into the next word. The updated word is shifted by one because consuming the old height at index j writes the new height at index j+1. The routine stores the last nonbinary depth separately. A deterministic check compares all entries with literal differences on 30 independent length-1000 arrays, with both binary and nonbinary inputs. The prime run also checks the literal apex value (using this exact packed representation) at every append, independently of the cap and witness selections.

For each dyadic width, invert the parity block and use the known folded-walk distance. A block at distance >15 is eligible against the named fault budget. For each possible starting cutoff, precompute the minimum ending point among eligible blocks starting no earlier. Once a whole width works at every full block, no larger aligned block can improve an ending point (it contains such a smaller block). With the opposite-boundary joint height cap H, apply the earlier greedy staircase at each height. Failure as D increases is monotone, because all starting cutoffs increase and the opposite-boundary cap cannot decrease.

## Unconditional scope limit

[Shiu's theorem on consecutive congruent primes](https://doi.org/10.1112/S0024610799007863) shows why uniform bounds over **all** anchors are too strong. Fix any finite bank of residue moduli, take a common multiple m>1, and choose an arbitrarily long string of consecutive primes all in one reduced class modulo 2m. At the last prime of that string, all half-gaps feeding an arbitrarily long shallow right-edge segment are multiples of m. Absolute differences preserve that divisibility. Every residue channel in the bank therefore reads zero throughout that segment, though the initial integer half-gap is positive and at least m. So no fixed collection of residue-zero tests gives a bounded, uniform pulse wait from depth zero at arbitrary actual anchors. This does not rule out selecting special reentry anchors, looking farther down a moving edge, or using integer pulses not detected by these moduli. It is compatible with the [annular support theorem](https://github.com/eliottcassidy2000/math/commit/7423efa7834a4d16c5e5e8abf2d62e252cb0a165), which forces many right-edge pulses at unspecified depths.

## Reproducible chain

The rows below give the chosen anchors, endpoints, actual number of appends, exact old and opposite-boundary caps, and largest raw prime gap. A larger raw gap than either cap is expected: the opposite boundary consists of prefix apices, not the raw gaps.

**Verified: 190,819 consecutive appends in 21 touching receipts, through 2,999,999.** The final row reaches the selected 3,000,000 sieve horizon; it is not a stopping obstruction. The largest block contains 33,089 appends.

| Anchor | Endpoint | Appends | Old cap | Opposite cap | Raw gap |
|---:|---:|---:|---:|---:|---:|
|299993|353917|4289|5|7|86|
|353917|408713|4225|8|5|112|
|408713|463781|4225|5|9|84|
|463781|525397|4737|9|7|114|
|525397|606811|6137|8|6|98|
|606811|679891|5441|10|9|84|
|679891|928427|18304|4|3|100|
|928427|1005679|5569|14|11|84|
|1005679|1073383|4865|7|17|90|
|1073383|1169029|6913|13|5|106|
|1169029|1258871|6401|1|15|96|
|1258871|1382039|8737|12|5|132|
|1382039|1488239|7489|15|9|110|
|1488239|1545007|3969|8|29|84|
|1545007|1965289|29249|4|5|132|
|1965289|2075867|7617|20|17|148|
|2075867|2247941|11777|14|11|108|
|2247941|2735581|33089|6|6|112|
|2735581|2847083|7553|27|8|100|
|2847083|2993083|9761|4|22|120|
|2993083|2999999|472|13|11|82|

```js
function fastTape(n){
 let x=new Int32Array(n),y=new Int32Array(n),s=new Uint32Array((n+63)>>5),t=new Uint32Array((n+63)>>5), hot=0,len=0;
 const get=i=> i<hot?x[i]:(s[i>>5]>>>(i&31))&1;
 function push(k){
   let j=0,v=k,last=0;
   while(j<len&&(j<hot||j%32||v>1)){
    y[j]=v;if(v>1)last=j+1;
    const q=j>>5,bit=j&31;
    if(!bit)t[q]=0;
    t[q]|=(v&1)<<bit;
    v=Math.abs(v-get(j));j++;
   }
   if(j===len){
    y[j]=v;if(v>1)last=j+1;
    const q=j>>5,bit=j&31;if(!bit)t[q]=0;t[q]|=(v&1)<<bit;
   }else{
    let q=j>>5;
    for(;j<len;j+=32,q++){
      let w=s[q];w^=w<<1;w^=w<<2;w^=w<<4;w^=w<<8;w^=w<<16;
      w^=-v;
      t[q]=(w<<1)|v;v=w>>>31;
    }
    if(j===len)t[q]=v;
   }
   [s,t]=[t,s];[x,y]=[y,x];hot=last;len++;
 }
 return {get,push,hot:()=>hot,len:()=>len};
}
function test(){
 let seed=982523;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)|0)>>>0;
 for(let h=0;h<30;h++){const f=fastTape(1000);let slow=[];
 for(let i=0;i<1000;i++){
  let k=h<15?rand()%2:rand()%15; const v=[k];
  for(const x of slow)v.push(Math.abs(v.at(-1)-x));
  f.push(k);if(v.some((x,j)=>x!==f.get(j)))throw Error([h,i]);slow=v;}}
}
function run(limit,f){
 const sieve=new Uint8Array(limit+1),p=[];for(let i=2;i<=limit;i++)if(!sieve[i]){if(i&1)p.push(i);for(let j=i*i;j<=limit;j+=i)sieve[j]=1;}
 const A=fastTape(p.length),anchor=p.indexOf(299993),out=[];let L=1,W=1;A.push(1);
 function advance(){L++;A.push((p[L]-p[L-1])/2);W=Math.abs(W-2*A.get(L-1));if(W!==1)throw Error("wall "+p[L]);}
 while(L<anchor)advance();
 while(L+1<p.length){
  const last=new Int32Array(512);last.fill(-1);let M=1;
  for(let i=A.hot()-1;i>=0;i--)if(A.get(i)>M){for(let j=M+1;j<=A.get(i);j++)last[j]=i;M=A.get(i);}
  const next=new Int32Array(L+1);next.fill(L);const ar=Uint8Array.from({length:L},(_,i)=>A.get(i)&1);
  for(let b=1;b<=L;b*=2){
   if(b/2+1<=f)continue;
   let all=true;
   for(let i=0;i+b<=L;i+=b){
    const row=ar.slice(i,i+b);
    for(let e=1;e<b;e*=2)for(let j=0;j<b;j+=2*e)for(let k=0;k<e;k++)row[j+e+k]^=row[j+k];
    let c=0,z=0;for(let j=0;j<b;j++){c^=row[j];if(j+1<b)z+=c;}
    const d=Math.min(z+c,b-z+(!c?1:0)-(!c&&(i/b&1)?1:0));
    if(d>f&&i+b-1<next[i])next[i]=i+b-1;
    if(d<=f)all=false;
   }
   if(all)break;
  }
  for(let i=L-1;i>=0;i--)next[i]=Math.min(next[i],next[i+1]);
  const B=fastTape(p.length-L);let H=Math.max(M,2),cap=0,raw=0,res=null;
  for(let d=1;L+d<p.length;d++){
   const gap=p[L+d]-p[L+d-1];B.push(gap/2);
   cap=Math.max(cap,B.get(d-1));H=Math.max(H,cap);raw=Math.max(raw,gap);
   if(H>=512)throw Error("cap");
   let t=-1,steps=[];for(let h=H;h>=2;h--){let j=Math.max(t,last[h])+d;if(j>=L||next[j]===L){t=L;break;}t=next[j];steps.push(t);}
   if(t===L)break;res=[p[L],p[L+d],d,M,cap,raw,steps];
  }
  if(!res)break;out.push(res);
  for(let d=0;d<res[2];d++)advance();
 }
 return {f,out,last:p[L],N:L-anchor};
}
test();
const answer=run(3000000,15);
if(answer.last!==2999999||answer.N!==190819||answer.out.length!==21)throw Error("chain mismatch");
console.log(JSON.stringify(answer));
```
