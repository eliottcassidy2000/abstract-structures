# Guarding both strict span-150 windows with one translation

Take half-offsets A=(0,1,25,36,124,142,145,150) and B=(0,1,22,40,121,144,145,150). Combine them in either order at the [minimum locally possible separation](https://github.com/eliottcassidy2000/math/blob/8593dbc7bf4abbc1d96d219020652bdb835e6256/research/weil-gilbreath-span-150-joint-prime-wheel-and-density.md): 210 half-units, or 420 actual units between starts. Neither independent single-board guard lists nor the [conditional interloper covariance](https://github.com/eliottcassidy2000/math/blob/add6e3442d7f8f5c69d9b5ef46cbf7edde58e87f/research/weil-gilbreath-span150-joint-interloper-order-and-covariance.md) answer whether one common CRT choice can remove all interlopers. Here are explicit common choices, with lower bounds. We count primes above 7 and guard within the two windows only, not the gap between them.

| Order | Necessary guard count | Explicit guard count | Necessary largest prime | Explicit largest prime |
|---|---:|---:|---:|---:|
| A then B | 25 | 39 | 127 | 191 |
| B then A | 25 | 39 | 113 | 191 |

These are bounds, not exact minima. Both orders force x≡149 mod 210 and leave 124 odd interloper sites unguarded by 2,3,5,7. Write O for the 16 half-offsets and E for the 124 possible extras in the two windows. At prime p a residue r can be used only if no mark in O is r mod p; it guards the extras h≡r mod p by taking x≡−2r mod p.

## Lower bounds

Exact union maxima on the first nine guard primes:
  
| Through prime | 11 | 13 | 17 | 19 | 23 | 29 | 31 | 37 | 41 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A then B | 14 | 24 | 32 | 40 | 45 | 50 | 55 | 59 | 63 |
| B then A | 14 | 24 | 32 | 40 | 46 | 51 | 56 | 60 | 64 |

In particular the maxima through 41 are 63 and 64, with 15 and eight choices attaining them, respectively. For each order let c_p be its largest single allowed guard class. For q of the first nine primes and 24−q later ones, bound the first part by the lesser of the table's endpoint and the sum of the q largest early capacities. Bound the second by the sum of the 24−q largest late capacities. For all q this gives a maximum of 122 for either order. Primes above 360 can kill only one site, since the full half-offset span is 360; they do not change this upper bound. For a bound on the largest prime, add all capacities after 41 through the proposed last prime. For A first, a last prime at most 113 gives at most 123; for B first, one at most 109 gives at most 121. Thus the quoted lower bounds differ by order, although the exact minima could still coincide.

## Checked guard lists

- A then B: [[11,4],[13,5],[17,16],[19,11],[23,6],[29,15],[31,10],[37,3],[41,23],[43,42],[47,35],[53,9],[59,21],[61,51],[67,60],[71,46],[73,45],[79,12],[83,75],[89,39],[97,61],[101,54],[103,16],[107,19],[109,22],[113,7],[127,79],[131,32],[137,82],[139,19],[149,82],[151,141],[157,24],[163,66],[167,100],[173,146],[179,130],[181,99],[191,94]]
- B then A: [[11,9],[13,5],[17,4],[19,8],[23,13],[29,10],[31,30],[37,12],[41,10],[43,7],[47,18],[53,19],[59,41],[61,20],[67,18],[71,67],[73,54],[79,45],[83,66],[89,25],[97,91],[101,16],[103,44],[107,102],[109,52],[113,15],[127,87],[131,60],[137,130],[139,79],[149,37],[151,24],[157,129],[163,86],[167,94],[173,99],[179,115],[181,120],[191,133]]

The lists give x≡966843940721623448977406794938244924968330304405752014330278819376460031829 mod 1030893141925860008499560888835674370998623848299590975192766715520279329390 and x≡573777631053059970815451621108794640217110565922826103036627839004374760829 mod 1030893141925860008499560888835674370998623848299590975192766715520279329390, respectively. The witnesses may be checked just by verifying their residue classes miss O, cover all of E, and use each prime once. At any prime dividing the indicated CRT modulus the sixteen marked forms are nonzero, and at all other primes their starting tuple admissibility is unchanged. Consequently Dickson's conjecture would yield infinitely many starts with **both** consecutive-prime windows simultaneously in either order at the exact separation. This does not show the marks actually prime. It controls no primes in the gap between windows.

```js
console.log(JSON.stringify((() => {
const A=[0,1,25,36,124,142,145,150],B=[0,1,22,40,121,144,145,150];
const P=Array.from({length:360},(_,p)=>p+1).filter(p=>p>7&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q));
const n=m=>{let s=0;while(m){m&=m-1n;s++;}return s;};
const output=[];
for(const [F,S] of [[A,B],[B,A]]){
 const O=[...F,...S.map(h=>h+210)];
 const E=[...Array.from({length:151},(_,h)=>h),...Array.from({length:151},(_,h)=>h+210)].filter(h=>!O.includes(h)&&[3,5,7].every(p=>new Set([...O,h].map(y=>y%p)).size<p));
 const C=P.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>!O.some(h=>h%p===r)).map(r=>[r,E.reduce((m,h,i)=>m|(h%p===r?1n<<BigInt(i):0n),0n)]).filter(([,m])=>m));
 const cap=C.map(cs=>Math.max(...cs.map(([,b])=>n(b))));for(const cs of C)cs.sort((a,b)=>n(b[1])-n(a[1]));
 const sorted=[...cap].sort((a,b)=>b-a);
 let lo=0,sum=0;while(sum<E.length)sum+=sorted[lo++]??1;
 let cutoff=0,cum=0;while(cum<E.length)cum+=cap[cutoff++]??1;
 let optimum=[];
 for(let k=1;k<=9;k++){
  let max=0,count=0,witness=[],path=[];
  const tail=[...cap.slice(0,k),0];for(let a=k-1;a>=0;a--)tail[a]+=tail[a+1];
  function go(j,m,s){
   if(s+tail[j]<max)return;
   if(j===k){if(s>max){max=s;count=0;witness=[...path];}if(s===max)count++;return;}
   const w=C[j].map(([r,b])=>[r,b,n(b&~m)]).sort((a,b)=>b[2]-a[2]);for(const [r,b,z] of w){if(s+z+tail[j+1]<max)break;path.push(r);go(j+1,m|b,s+z);path.pop();}
  }
  go(0,0n,0);optimum.push([P[k-1],max,count,witness]);
 }
 output.push({E:E.length,cap,optimum});
}
return output;
})(),null,2));
```
