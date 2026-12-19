# Four arithmetic progressions suffice for every Rule 150 window count spectrum

The [joint endpoint spectrum](https://github.com/eliottcassidy2000/abstract-structures/blob/2ecb2af4962aa53be1694e0e8305282376d70548/abstract-concepts/rule150-arbitrary-window-exact-count-spectrum.md) can be compressed: at any block displacement h, fixing the two endpoint clock bits leaves a **gapless interval of possible clock counts**. As a result, for any finite seed, fixed window length and fixed starting residue, the possible counts of ones are a union of at most four finite arithmetic progressions, all with the same spacing |C|, where C is the signed full-block clock coefficient. For C=0 each progression reduces to a point. The four pairs of endpoint clock bits supply the at most four progressions.

## Gapless conditioned counts

Write g(q)=v₂(q+1) mod 2 and K_h(q)=Σ_{0≤j<h}g(q+j). Two observations:

1. With just one endpoint bit fixed, the attainable K_h values form an integer interval. The occurrences of 0 have gaps at most two because all even indices are zeros. Occurrences of 1 are at odd indices, with gaps two or four because g(q)=1 at every q≡1 mod 4. Between successive eligible starts, K_h changes by the difference of two equally long pieces of length at most two or exactly four. The length-at-most-two pieces contain 0 or 1 ones; every four-piece contains either 1 or 2 ones. Hence there is never a jump of more than one. This applies whether it is the left or the right endpoint that is fixed, and to truncated starts q≥0.
2. At even h=2k, even starts have joint bits 00 and count k−K_k(v). At odd starts the bits are the complements of the coarse pair and the count is again k−K_k(v). The 00 class therefore gets the whole unmarked interval from even starts (the odd-start contribution is contained in it); every other class is the reflected shorter joint interval.

For odd h=2k+1 a nonzero joint pair is possible in at most one parity class. At even starts the left bit vanishes, and fixing the right bit fixes the *right coarse endpoint*; the count is k−K_k(v). At odd starts the right bit vanishes, and fixing the left bit fixes the *left coarse endpoint*; the count is k+1−K_(k+1)(v). Observation 1 gives an interval in each nonempty branch.

The only union that could have a gap is 00 at odd h. But g(q)=0 on q≡3 mod 8, so the 00 class contains the odd starts q≡3 mod 8 and the even starts q≡3−h mod 8. Those two residue classes have representatives arbitrarily far out at distance one or three. For shift one the count changes by at most one. For shift three the first term of both exchanged three-pieces is 0, because the earlier start has joint bits 00. The two remaining consecutive terms in each piece contribute at most one, so again the two counts differ by at most one. Thus the parity intervals touch or overlap. The trivial h=0 starts the induction.

The affine transfer from clock counts to the center window count has integer slope C once the endpoint bits are fixed. In the earlier 45-tick example at residue 3, all possible counts (19, 22, 25) lie on one lattice of spacing 3. The proof allows shifted lattices from the other pairs, explaining why a single min/max interval is not enough in general. The four interval endpoints can be computed by the earlier dyadic recursion, keeping only minima and maxima separately per joint pair; there are at most two neighboring lengths per level. This concerns Rule 150 only.

## Replay

Checks all four conditioned spectra against the exact joint endpoint recursion for every h≤100,000, including empty classes.

~~~js
function scan(W){
 let M=1;while(M<=W)M*=2;
 const A=[],B=[];let q=1n<<BigInt(M);
 for(let r=0;r<M;r++){
  let a=0,b=0;for(let j=1;j<=W;j++){
   a|=Number((q>>BigInt(M+j))&1n)<<(j-1);
   b|=Number((q>>BigInt(2*M-j))&1n)<<(j-1);
  }
  A.push(a);B.push(b);
  q=(q<<1n)^q^(q>>1n);
 }
 return [M,A,B];
}
const par=x=>{let q=0;while(x){q^=1;x&=x-1;}return q;};

const k0=()=>Array.from({length:4},()=>new Set());
const memo=new Map();
function profile(h){
 if(memo.has(h))return memo.get(h);
 const R=k0();
 if(h===0){R[0].add(0);R[3].add(0);}
 else if(h===1){R[0].add(-1);R[1].add(-1);R[2].add(2);}
 else for(let a=0;a<2;a++){
  const b=(h+a)%2,P=profile(Math.floor((h+a)/2));
  for(let s=0;s<4;s++){
   const x=a?1-(s>>1):0,y=b?1-(s&1):0;
   for (const d of P[s])R[2*x+y].add(-d+a-b);
  }
 }
 memo.set(h,R);return R;
}

let checks=0;
for(let h=0;h<=100000;h++)for(const P of profile(h)){
 const a=[...P].sort((u,v)=>u-v);
 if(a.some((u,i)=>i&&u-a[i-1]!==3))throw Error("hole at "+h);
 checks++;
}
console.log(checks);
~~~

## Sharpness at the native spacing

The four-progression bound at spacing |C| is already sharp for a seed consisting of one occupied site at distance four from the origin. Use M=8. At length 81, starting residue 5, the far endpoint has residue 6 and the coarse displacement is h=10. Here C=−4, p_6−p_5=1, c_5=−1 and c_6=−2. The four exact count sets are:

    00: 25,29,33
    01: 27,31
    10: 26,30
    11: 24,28

Each occupies a different residue modulo 4, so no fewer than four progressions of spacing 4 represent the spectrum. This is sharpness for the native spacing, not a lower bound for representations that mix arbitrary spacings. Radius four is the smallest seed radius that can force four distinct residue classes modulo its native spacing: at radius at most three, the possible |C| values are 0, 1, and 2. The latter statement follows by checking the eight reflection masks at M=4, and the magnitude is unchanged if the dyadic M is doubled. Complementing the center flips the sign of C.

Append this check to the replay:

~~~js
function packet(mask,j,M,A,B){
 let p=0,c=0;
 for(let r=0;r<j;r++){const a=par(mask&A[r]);p+=a;c+=(1-2*a)*par(mask&B[r]);}
 return [p,c];
}
{
 const [M,A,B]=scan(4),mask=8,h=10;
 const [p,c]=packet(mask,M,M,A,B);
 const [p5,c5]=packet(mask,5,M,A,B), [p6,c6]=packet(mask,6,M,A,B);
 const got=profile(h).map((S,j)=>[...S].map(d=>h*p+c*(h+d)/3+p6-p5+c6*(j&1)-c5*(j>>1)).sort((a,b)=>a-b));
 if(c!==-4||JSON.stringify(got)!=="[[25,29,33],[27,31],[26,30],[24,28]]")throw Error(JSON.stringify(got));
 const [M3,A3,B3]=scan(3);
 const seen=new Set(Array.from({length:8},(_,x)=>Math.abs(packet(x,M3,M3,A3,B3)[1])));
 if(String([...seen].sort())!=="0,1,2")throw Error("radius-three spacing");
}
~~~
