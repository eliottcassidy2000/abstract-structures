# The half-wheel quotient has an exact four/six renewal clock

In the [half-minus-one quotient classification](https://github.com/eliottcassidy2000/math/blob/becd20fbae24c5d326194790d3c6e3b1398889f6/research/gilbreath-half-minus-one-quotient-cuts-mixed-4513.md), let a and b be the quotient steps of 5 and 7. If a=3b, every degree-one quotient cut is obtained by a cyclic concatenation of **four-step** and **six-step** return words, independently on each b-orbit. With an orbit of length L, the number of labelled choices is u_L, where

    sum_{L>=1} u_L z^L = (4z^4+6z^6)/(1-z^4-z^6).

On a q-element quotient with b of order L, the total is u_L^(q/L). The precursor quotient rigidity theorem, and hence the wheel census below, assumes p>4095 and 2,3 quadratic residues. The renewal formula is purely combinatorial and requires neither assumption.

## Reading the cut

Along a b-orbit write x_i=1 on the selected half. The outgoing condition at a selected position i is x_(i+1) != x_(i+3). The incoming condition at an unselected i is x_(i−1) != x_(i−3). Thus a four-bit window A B C D is allowed exactly when A=1 implies B!=D and D=0 implies C!=A. List the nine allowed windows:

    0001 0010 0011 0101 0110 0111 1001 1011 1100.

Join their overlapping three-bit states. States 000 and 111 cannot participate in a closed walk. Every return to 001 then follows one of just two circuits:

    001 -> 011 -> 110 -> 100 -> 001
    001 -> 010 -> 101 -> 011 -> 110 -> 100 -> 001.

Each cyclic word on a named orbit corresponds bijectively to a closed walk with the start position named, not to a walk modulo rotation. The determinant of I−zT is 1−z^4−z^6, since the two directed simple cycles overlap and cannot both appear in a cycle cover. Taking −z times its logarithmic derivative gives the stated generating function for traces. The balance condition is automatic on each orbit: the number of cross edges equals the count of selected sources and, by the incoming test, also the count of unselected destinations. Each return has as many zero bits as one bits.

In particular odd L and L=2 have no solutions, and all even L>=4 do: use L=4i+6j. After keeping only even lengths the denominator becomes 1−z²−z³, so growth per two positions is governed by the plastic number (the positive root of x³=x+1). If a and b both have odd log classes and b generates the quotient, neither checkerboard shore is legal: a selected point would have two exits. All surviving cuts are mixed.

At L=12 only 4+4+4 and 6+6 occur. The ten labelled cuts are therefore four of period four and six of period six, **none of period twelve**. At L=26 all 78 cuts are primitive (the proper divisors are 1,2,13 and support no cuts). Thus there are exactly three rotation classes there: one with a six-step return and two with three six-step returns.

## Applying the clock to a named stem

A bank needs exactly one prefix address y in the unselected half. In a quotient fiber containing at least two distinct prefix addresses y is impossible; for every viable singleton fiber, force its bit to 0 and force the other occupied fibers to 1. This supports a direct finite-state counter even when enumerating all cuts would be too expensive: retain only edges with the required first bit at each position, multiply the eight-state matrices around each orbit, and take the product of the traces. Different choices of y are disjoint. For the small named orbits in the table the replay uses explicit closed walks with bit masks instead, independently replays each displayed witness at the address level, and counts all normalized prefix ratios.

| p | Orbit length | Labelled cuts | Attaining ratios | Attaining banks |
|---:|---:|---:|---:|---:|
| 4,513 | 12 | 10 | 105 | 107 |
| 83,233 | 12 | 10 | 1,661 | 1,685 |
| 180,623 | 26 | 78 | 17,202 | 27,672 |
| 417,553 | 16 | 20 | 14,818 | 16,208 |
| 759,263 | 14 | 14 | 19,316 | 20,506 |

At 180,623 the clock splits the 27,672 banks into 9,365 with one six-step return and 18,307 with three. A concrete bank at C/K=0 uses quotient mask 13847859 (coordinate j represents 7^j H), exterior prefix address 180598, and deleted owner 180618. It has 90,310 indispensable arms. The standard positive CRT lift applies; this is not a consecutive-prime result and the finite prime search does not assert that quotient relations a=3b of arbitrary order are realized by primes.

## Three archive transfers

- [Quaternion half-negation](https://github.com/eliottcassidy2000/math/blob/084913b4b621ba5503e8d0a9c6871a49559173f9/05-knowledge/results/imaginary_units_s138.out): state marking separates return lengths from an operation's order. The 12-position quotient supports cuts of proper periods only, a concrete example where ambient order is not witness order.
- [Septimal toothpick stalk](https://github.com/eliottcassidy2000/math/blob/6e133aa3ed41b6edc8388172b0a366226716472f/01-canon/theorems/THM-2372-hard-septimal-signed-stalk-and-toothpick-divisibility.md): a single named absorber handoff changes which otherwise legal pattern survives. Here a singleton exterior fiber pins one mark to delete, while a doubly occupied fiber cannot be exterior.
- [Two-apex low-cycle tournament language](https://github.com/eliottcassidy2000/math/blob/fc1a43e808cd76d19bef809775763dde42462b3b/session196/lowcycle/PROOF.md): local overlap-state transfers count named cyclic traversals rather than isomorphism classes. Here the same distinction is trace versus rotation-class count.

## Exact replay (JavaScript)

```js

const gcd=(a,b)=>b?gcd(b,a%b):a;
function pow(x,n,p){let a=1;for(;n;n=Math.floor(n/2),x=x*x%p)if(n%2)a=a*x%p;return a;}
function divis(n){const V=[];for(let j=2;j*j<=n;j++)if(n%j===0){V.push(j);while(n%j===0)n/=j;}if(n>1)V.push(n);return V;}
function ord(x,p,D,base=p-1){let n=base;for(const q of D)while(n%q===0&&pow(x,n/q,p)===1)n/=q;return n;}
function scan(L){
 const sieve=new Uint8Array(L+1),R=[];for(let i=2;i<=L;i++)if(!sieve[i]){
  for(let j=i*i;j<=L;j+=i)sieve[j]=1;
  if(i<=4095||pow(2,(i-1)/2,i)!==1||pow(3,(i-1)/2,i)!==1)continue;
  const [a,b]=[2,3].map(x=>ord(x,i,divis(i-1))),m=a*b/gcd(a,b),q=(i-1)/m;
  const j=pow(7,m,i),k=pow(5,m,i);
  if(k!==pow(j,3,i))continue;
  const t=ord(j,i,divis(q),q);
  if(t%2===0)R.push([i,m,q,t]);
 }
 return R;
}


function matrix(){
 const T=Array.from({length:8},()=>[]);
 for(let n=0;n<16;n++){
  const [a,b,c,d]=[3,2,1,0].map(k=>n>>k&1);
  if((!a||b!==d)&&(d||c!==a))T[n>>1].push(n&7);
 }
 return T;
}
function patterns(q){
 const T=matrix(),V=[];
 function dfs(root,s,i,word){if(i===q){if(s===root)V.push(word);return;}
  for(const t of T[s])dfs(root,t,i+1,word+((s>>2)<<i));}
 for(let s=0;s<8;s++)dfs(s,s,0,0);
 return V;
}
function banks(p,q){
 const D=divis(p-1),h=(p-1)/q, G=new Int32Array(p);
 let g=2;while(D.some(l=>pow(g,(p-1)/l,p)===1))g++;
 let a=1,b=-1;
 for(let i=0;i<p-1;i++){if(a===7)b=i%q;a=a*g%p;}
 if(gcd(b,q)!==1||a!==1)throw Error('7 quotient');
 let k=1;while(k*b%q!==1)k++;
 let x=1;for(let i=0;i<p-1;i++){G[x]=(i*k)%q;x=x*g%p;}
 if(G[5]!==3%q||G[2]||G[3])throw Error('clock');
 const V=[44,43,43,42,42,41,41,40,40,35,30,25,20,15,10,5],L=patterns(q);
 const seen=new Uint32Array(p), hits=new Uint32Array(q);
 let count=0,ratios=0,witness=null,other=0;
 for(let c=0;c<p;c++){
  let found=false,P=0,U=0;
  for(let i=0;i<V.length;i++){
   const t=(-(16-i)*c-V[i]+17*p)%p;if(!t||seen[t]===c+1)continue;seen[t]=c+1;
   const b=1<<G[t]; if(P&b)U|=b;P|=b;
  }
  for(const w of L){const z=P&~w;if(!z||(z&(z-1))||(z&U))continue;
    count++;found=true;if(!witness)witness=[c,w,z];
    if((w>>>0)!==w)throw Error('width');
  }
  if(found)ratios++;
 }
 const [c,w,z]=witness??[];
 if(witness){
  const H=new Set(V.map((v,i)=>(17*p-(16-i)*c-v)%p));H.add(0);
  const L=Array.from({length:p-1},(_,i)=>i+1).filter(x=>w>>G[x]&1);
  const y=[...H].find(x=>x&&(z>>G[x]&1));
  const owner=L.filter(x=>Array.from({length:8},(_,j)=>(j+1)*x%p).includes(y));if(owner.length!==1)throw Error('owner');
  const hit=new Uint8Array(p);
  for(const x of L)if(x!==owner[0])for(let j=1;j<=8;j++)hit[j*x%p]++;
  if(L.length*2!==p-1||hit.some((v,i)=>!v&&!H.has(i))||L.some(x=>x!==owner[0]&&!Array.from({length:8},(_,j)=>(j+1)*x%p).some(y=>hit[y]===1&&!H.has(y))))throw Error('replay');
  witness.push(y,owner[0]);
 }
 return {p,q,g,cuts:L.length,count,ratios,witness};
}

const expected=[[4513,12,10,105,107],[83233,12,10,1661,1685],[180623,26,78,17202,27672],[417553,16,20,14818,16208],[759263,14,14,19316,20506]];
for(const row of expected){const {p,q,cuts,ratios,count}=banks(row[0],row[1]);if(String([p,q,cuts,ratios,count])!==String(row))throw Error(row);}
function longReturns(w,q){let n=0;for(let i=0;i<q;i++)if([0,0,1,0].every((b,j)=>(w>>((i+j)%q)&1)===b))n++;return n;}
const p0=banks(180623,26);
if(String(p0.witness)!=="0,13847859,524288,180598,180618")throw Error('witness');
if(patterns(26).filter(w=>longReturns(w,26)===1).length!==26||patterns(26).filter(w=>longReturns(w,26)===3).length!==52)throw Error('renewal types');
```
