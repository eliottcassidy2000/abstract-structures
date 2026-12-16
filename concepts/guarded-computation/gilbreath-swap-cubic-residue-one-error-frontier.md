# Cubic-moment residues with one erroneous reply on the 14-swap fiber

The [clean modulus census](https://github.com/eliottcassidy2000/math/blob/7a4e5881d07d3867c32c85978ea86d6e61e8ccab/research/gilbreath-wheel128-sharp-cubic-moment-moduli.md) asks for one residue after two exact moments. Here the first two moments are still exact, but one of the subsequent residue replies can be arbitrary. The moduli are selected before receiving any of those possibly wrong residues; repetition is permitted. Cost is the *largest queried modulus*, not its product or total bit length.

| Number of further reads | Fixed normalized square-sum | Fixed raw cubic | Fixed raw, prime moduli only | Normalized bank selected by first two exact moments | Raw bank selected by first two exact moments |
|---:|---:|---:|---:|---:|---:|
| 3 | 305 | 305 | 317 | 137 | 169 |
| 4 | 41 | 53 | 53 | 33 | 37 |
| 5 | 19 | 23 | 23 | 19 | 23 |
| 6 | 16 | 19 | 19 | 16 | 19 |
| 7 | 13 | 17 | 17 | not computed | not computed |

For example, fixed raw moduli (23,37,47,53) work with four reads. At the smallest feasible cap for *any* number of reads, normalization reaches modulus 11 with exactly 11 reads, while the raw measurement reaches modulus 13 with exactly nine reads (three copies each of 7, 11 and 13). The impossibility witnesses are within-fiber square-sum differences 2520 and 2310 respectively: with normalized cap 10, every modulus divides 2520; with raw cap 12, every effective modulus divides 2310. Three replies must all individually separate the candidates; this explains the first row from the previous clean census.

## Exact criterion

The first two moments give the swap count c and address sum s. In this fiber, the raw cubic moment differs from −72u by a known constant, where u is the square sum of the swap addresses. Thus a raw modulus m acts as effective modulus m/gcd(m,72); a normalized modulus acts as itself. A pair at difference d gives the same residue in a set of coordinates iff the least common multiple of those effective moduli divides d.

Correcting one wrong reply means minimum Hamming distance at least three: no pair may agree in any k−2 positions. This criterion does not assume coprime moduli. Decode by selecting the unique member of the fiber at Hamming distance at most one from the returned vector. The converse follows by choosing a report within one error of both members of any pair at distance at most two.

For the upper and lower bounds, mark every divisor of every positive within-fiber difference. For a given cap, an effective modulus may be replaced by any available multiple, since this can only separate more pairs. Searching multisets of the maximal effective moduli suffices. When a newly formed subset of k−2 positions has marked LCM, reject the partial bank. For the bank selected after the first two moments, this search uses just the observed fiber's divisor set. The replay checks each proposed cap and the immediately smaller cap, whose impossibility implies every smaller one. The fixed minimum normalized cap needs 11 queries (e.g. 7,8,8,9,9,9,10,10,11,11,11).

```js
function mods(){
const J=[15,29,34,47,49,64,66,84,91,96,101,110,117,122],F=new Map;
for(let m=0;m<16384;m++){let c=0,s=0,u=0;for(let j=0;j<14;j++)if(m>>j&1){c++;s+=J[j];u+=J[j]**2;}let k=c+":"+s; if(!F.has(k))F.set(k,[]);F.get(k).push(u);}
const D=new Set();for(let a of F.values())for(let j=0;j<a.length;j++)for(let i=0;i<j;i++)D.add(Math.abs(a[j]-a[i]));
const bad=new Uint8Array(9453);for(const d of D)for(let i=1;i*i<=d;i++)if(d%i===0){bad[i]=1;bad[d/i]=1;}
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const find=(M,k,r,mul,onlyPrime=false, B=bad)=>{
 let Q=[];
 for(let i=2;i<=M;i++){if(onlyPrime&&Array.from({length:Math.floor(Math.sqrt(i))-1},(_,j)=>j+2).some(d=>i%d===0))continue;
  let q=i/gcd(i,mul);
  if(!Q.some(([v])=>v===q))Q.push([q,i]);
 }
 Q=Q.filter(([q])=>q>1&&!Q.some(([v])=>v!==q&&v%q===0));
 let ans=null,nodes=0;
 function rec(a,s,start){nodes++;if(a.length===k){ans=a.map(i=>Q[i][1]);return true;}for(let i=start;i<Q.length;i++){
  let X=[],pass=true;for(let j=Math.max(0,r-1);j>=0;j--){let L=(s[j]??[]).map(t=>lcm(t,Q[i][0]));if(j===r-1&&L.some(y=>B[y])){pass=false;break;}
  X[j+1]=[...(s[j+1]??[]),...L];}
  if(!pass)continue;X[0]=[1];a.push(i);if(rec(a,X,i))return true;a.pop();
 }return false;}
 rec([],[[1]],0);return {ans,nodes};
};
return {find,bad,D,F,gcd,lcm};
}
const {find,F,D,gcd}=mods();
function check(v,b,k,pr=false,B) {
 if(!find(v,k,k-2,b,pr,B).ans||find(v-1,k,k-2,b,pr,B).ans)
   throw Error([v,b,k,pr]);
}
for(const [k,n,r,p] of [[3,305,305,317],[4,41,53,53],[5,19,23,23],[6,16,19,19],[7,13,17,17]]) {
 check(n,1,k);check(r,72,k);check(p,72,k,true);
}
check(11,1,11);if(find(11,10,8,1).ans)throw Error("11 reads");
check(13,72,9);if(find(13,8,6,72).ans)throw Error("9 raw reads");
const pd=(a,s,d)=>[...F.get(a+":"+s)].some(x=>F.get(a+":"+s).includes(x+d));
if(!pd(5,331,2520)||!pd(5,315,2310))throw Error("impossible caps");
for (const [b,k,v] of [[1,4,33],[1,5,19],[1,6,16],[72,4,37],[72,5,23],[72,6,19]]) {
 let obstruction=false;
 for(const a of F.values()){
   if(a.length===1)continue;
   const B=new Uint8Array(9453);
   for(let j=0;j<a.length;j++)for(let i=0;i<j;i++){
    const d=Math.abs(a[j]-a[i]);for(let t=1;t*t<=d;t++)if(d%t===0)B[t]=B[d/t]=1;
   }
   if(!find(v,k,k-2,b,false,B).ans)throw Error("adaptive upper");
   if(!find(v-1,k,k-2,b,false,B).ans)obstruction=true;
 }
 if(!obstruction)throw Error("adaptive lower");
}
```

Archive transfers: a [Weyl plateau probe](https://github.com/eliottcassidy2000/math/blob/3370ddb75f7edc0fddf0ad69e33d9b3f3a63f07a/05-knowledge/results/lrc14_weyl_plateau_kps.out) distinguishes an eventual range from its first usable parameter, analogous to comparing the modulus floor to the least cap for four reads. The [tetrahedral Bass–Serre quotient](https://github.com/eliottcassidy2000/math/blob/3370ddb75f7edc0fddf0ad69e33d9b3f3a63f07a/05-knowledge/results/modular_bass_serre_two_three_tetrahedral_quotient_thm3145.out) retains the lost marked coordinate explicitly; here the lost coordinate is the 2/3-power precision of the raw residue. [Voltage-flag conditioning](https://github.com/eliottcassidy2000/math/blob/3370ddb75f7edc0fddf0ad69e33d9b3f3a63f07a/05-knowledge/results/lovasz_binary_voltage_flag_depth_law_20261210.md) motivates conditioning on the actual fiber before choosing the observer instead of pricing only one unconditioned bank. These are comparisons of method. No prime-tape or conjecture conclusion follows.
