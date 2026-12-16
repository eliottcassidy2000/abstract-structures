# Two fringe primes make a six-entry head need nine primorials

Extend the [single-fringe construction requiring six](https://github.com/eliottcassidy2000/math/blob/f9ccf8365be648ea329bdde8a47906ca9148cbde/research/gilbreath-general-constant-tail-fringe-factor-two-not-universal.md) and the [atlas's named holes](https://github.com/eliottcassidy2000/abstract-structures/blob/0a0ed83fbe5fe97a4f97eaeb295e9da068359ba5/abstract-concepts/named-tail-holes-rational-fringe.md). Let p,p+2 be twin primes with p>90, take a six-entry head followed by m=p−3 constant-tail entries, and let M be the odd primorial through m. There are L=p+3 marks; the only fringe primes are p and q=p+2 (p−2 is divisible by 3). Work with heads whose unshifted constants pass every forced prime and whose deficits D_i=plateau−head_i are nonzero mod p and q. The worst possible least locally admissible shift in this chart is **exactly 9M**, attained by strictly increasing heads. The 101,103 chart gives an unconditional example. This is neither a new prime packet nor a change to the original head's factor-two law.

For shift kM, divide deficits by M in each fringe field. Mod p, a multiplier k fails iff all three holes j=3,4,5 receive values d_i=k(i−j); mod q there is only hole j=5. Thus q can reject at most five of the first nine multipliers. For p to reject four of the first nine, pick their four-element set S. Each of the six head indices has compiled options: one value d_i, covering the pairs (k,j) with k∈S and j∈{3,4,5} for which d_i=k(i−j). Zero is prohibited. Since the integer products have absolute value at most 45, p>90 makes their equality table independent of p. The exact subset DP below rejects all 126 possible S. Its masks choose one head value at a time; they cannot combine different values at one index. This proves that at least one of the first nine multipliers passes both primes, with no need to enumerate actual modular heads.

For attainment prescribe d_i mod p by (−4,−4,−6,−6,3,2), which rejects 1,2,3 and not 9. Prescribe d_i mod q by (−20,−20,−18,−14,−8,1), which rejects 4,5,6,7,8 and not 9. For each index choose the CRT residue r_i in [1,pq−1] with these normalized deficits, set D_i=M(r_i+(5−i)pq), choose plateau D_0 and head_i=D_0−D_i. These actual deficits are strictly decreasing and positive, and every unshifted constant is zero modulo all forced primes. For shifts not divisible by M a forced prime vetoes by the full tail. This proves the least shift is nine times M.

```js
let tested=0;
for(let a=1;a<=9;a++)for(let b=a+1;b<=9;b++)
for(let c=b+1;c<=9;c++)for(let d=c+1;d<=9;d++){
  const S=[a,b,c,d];
  let states=new Set([0]);
  for(let i=0;i<6;i++){
    const v=new Map();
    S.forEach((k,s)=>[3,4,5].forEach((j,r)=>{
      if(i===j)return;
      const x=k*(i-j);
      v.set(x,(v.get(x)||0)|(1<<(3*s+r)));
    }));
    const next=new Set();
    for(const mask of states){
      next.add(mask); // a nonzero deficit outside these products
      for(const m of v.values())next.add(mask|m);
    }
    states=next;
  }
  if(states.has(4095))throw Error("unexpected cover "+S);
  tested++;
}
if(tested!==126)throw Error("incomplete census");
```
