# At odd cap M≥3, no finite Gilbreath prefix shields the wall

Let a be any nonempty length-m row with heights in [0,M], where M≥3 is odd. There exists a suffix of **at most m letters, all 0 or M**, that makes the left wall attain a height at least 2. If the original wall already fails, no extension is needed. At cap 2 a first nonzero 1 is a permanent shield, by the [ternary wall law](gilbreath-ternary-first-nonzero-wall-certificate.md). At cap 3 there is no finite shield at all. This is a controlled adversarial continuation, not a prediction on prime data.

## Proof

Keep a strip of width m, using a right-hand drive x at each step: update to (|a1−a2|,…,|a(m−1)−am|,|am−x|). The drive at step t is the leftmost entry of the (t−1)-st difference row of the suffix. Because the suffix alphabet is {0,M}, divided by M it follows binary differences. The map from its first k input bits to its first k left-boundary bits is the unit-triangular Pascal transform, so any drive in {0,M} is realizable by a suffix of the same length.

After m−1 steps the first coordinate has not yet seen the drive. If it is ≥2, stop. Otherwise its value w is 0 or 1. The parity of coordinate i, zero-indexed for i=1,…,m−1, is an affine function of the first i drives with coefficient one on the i-th drive: the newest input has one path to that coordinate. Since M is odd, choose the m−1 drives in order to set every parity equal to w.

* If w=0 and the resulting row is nonzero, keep driving with zero. The row stays even, and its first nonzero walks left unchanged, reaching the wall within m−1 further steps.
* If w=0 and the resulting row is zero, drive with M once and then with zeros. The new M walks left through zeros; it reaches the wall after m further steps.
* If w=1, drive with M once. The new row is even and not identically zero, since its first parent equals 1 and the appended parent equals M. Continue with zero and again the first nonzero reaches the wall within m further steps.

These cases produce a failure by **depth** 2m−1. At depth t the leftmost height only depends on input positions 0 through t, so at most max(0,t+1−m) actual appended letters are needed. This proves the m-letter bound. It is **sharp at M=3 for all m**, by the [extreme-suffix wall code](https://github.com/eliottcassidy2000/math/blob/48313f720cc1c14693633711dee30e2f7c051bc4/research/gilbreath-extreme-suffix-wall-code.md): the starter (1,2,…,2) first fails when the parity wall sees m consecutive zeros, and any m requested suffix wall bits can be realized. The reverse reachability check below independently gets sharp depth 2m−1 through width ten.

## Consequence for finite prime wheels

Given any genuine finite consecutive prime prefix from 2, ending at a prime above every prime in a prescribed finite odd wheel W, one can keep that prefix intact and extend it by a strictly increasing **synthetic** candidate tape which avoids every prime in W at every new site but fails the 2-rooted wall. Use half-gaps starting from 3. Append the half-gap A equal to the product of the named primes (use A=1 for an empty wheel). Apply D once to the resulting finite half-gap row and choose an odd multiple M of A, at least 3 and at least its maximum. The theorem supplies a {0,M} continuation of that difference row. It lifts to ordinary positive half-gaps in {A,A+M}: start from the last baseline A and toggle the two choices on a difference M, staying put on a difference 0. Thus every new candidate keeps the last true prime's residue at every wheel prime. A height ≥2 in the half-gap wall forces failure at the original leading 1, unless an earlier failure already occurred. This construction only constrains a fixed wheel. It does not enforce primality, consecutiveness beyond the retained prefix, a prescribed polylogarithmic cap, or the arithmetic needed by the [deterministic inverse theorem](https://arxiv.org/abs/2607.08712).

## Exact replay

```js
function driven(a, x){return a.slice(1).map((v,i)=>Math.abs(v-a[i])).concat(Math.abs(x-a.at(-1)));}
function diff(a){return a.slice(1).map((v,i)=>Math.abs(v-a[i]));}
function poison(a,M){
 const m=a.length; if(!m)throw Error("empty");
 let d=Array(m-1).fill(0);const run=()=>d.reduce(driven,a);
 const wall=run()[0];if(wall>=2)return d;
 for(let i=1;i<m;i++)if((run()[i]&1)!==wall)d[i-1]=M;
 let row=run();if(row.some(x=>(x&1)!==wall))throw Error("parity");
 if(wall===1){d.push(M);row=driven(row,M);}
 else if(row.every(x=>!x)){d.push(M);row=driven(row,M);}
 while(row[0]<2){d.push(0);row=driven(row,0);if(d.length>2*m-1)throw Error("bound");}
 return d;
}
function ext(d,M){let b=d.map(x=>x/M),s=[];for(let i=0;i<b.length;i++){s.push(b[0]*M);b=b.slice(1).map((v,j)=>v^b[j]);}return s;}
function wall(a){const o=[];while(a.length){o.push(a[0]);a=diff(a);}return o;}
let checked=0;
for(let M of [3,5,7])for(let n=1;n<=6;n++)for(let i=0;i<(M+1)**n;i++){
 let v=i,a=Array.from({length:n},()=>{const k=v%(M+1);v=Math.floor(v/(M+1));return k;});
 const d=poison(a,M);
 if(d.length>2*n-1||wall([...a,...ext(d,M).slice(0,Math.max(0,d.length+1-n))]).every(x=>x<2))throw Error([a,M]);
 checked++;
}
if(checked!==361038)throw Error("count");
```

Reverse-distance check at M=3:

```js
function trans(s,n,v){let a=s&3,r=0;for(let i=1;i<n;i++){let b=(s>>>(2*i))&3;r|=Math.abs(b-a)<<(2*(i-1));a=b;}return r|(Math.abs(v-a)<<(2*(n-1)));}
for(let n=1;n<=10;n++){
 const N=4**n,F=new Int16Array(N).fill(-1),head=new Int32Array(N).fill(-1),tail=new Int32Array(N*2);let Q=new Int32Array(N),l=0;
 for(let s=0;s<N;s++){if((s&3)>1){F[s]=0;Q[l++]=s;}for(let b=0;b<2;b++){const t=trans(s,n,3*b);tail[2*s+b]=head[t];head[t]=2*s+b;}}
 let M=0,S=0;for(let j=0;j<l;j++){const t=Q[j];for(let v=head[t];v>=0;v=tail[v]){const s=v>>1;if(F[s]<0){F[s]=F[t]+1;Q[l++]=s;if(F[s]>M){M=F[s];S=s;}}}}
 if(l!==N||M!==2*n-1)throw Error("bound at " + n);
}
```
