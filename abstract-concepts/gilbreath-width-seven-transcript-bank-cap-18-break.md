# Width seven: selecting the bank from the transcript, and the sharp cap-18 break

Same model as the [fixed two/six-read result](https://github.com/eliottcassidy2000/abstract-structures/blob/550a35f2e408dba143d7c4823265e6792eab1ea7/abstract-concepts/gilbreath-width-seven-first-hit-fixed-second-bit-bank.md): start at a prime above 7, write seven half-gaps, allow at most two ordinary gaps above 8, and report first *positive-depth* left-wall value above 1, or none. The trusted transcript consists of all parities and signs of every adjacent comparison, ties included. Each fresh query gets the second least significant bit of a chosen cell. Unlike the fixed bank, here the choice of which cells to query may use this trusted transcript, but need not use any fresh answers.

For each ordinary cap 10,12,14,16, the sharp budgets are **one** clean read and **three** reads with one arbitrary wrong answer, with no rereads. In fact each ambiguous transcript has exactly two wheel-admissible candidate words, and their second-bit vectors differ at at least seven cells. Read one of those cells or take majority on three such cells. Lower bounds hold even if fresh-query feedback is allowed: actual starts 17 and 6691457 already supply opposite targets at cap 10, and with at most two queries a common answer transcript for two candidates can always be forged with at most one lie on either candidate. The cap-8 case needs no fresh bits.

**Cap 18 is the first even ordinary gap cap at which all second-bit reads fail.** Starts 10,403,209 and 143,239 have half-gap words (2,3,4,2,1,5,3) and (2,3,4,2,1,9,3). Their cell residues modulo 4 and every adjacent direction agree, including ties. The first stays binary on its positive-depth left wall, while the second first hits at depth five. Their first and last gaps agree; their spans do not. This complements the [larger-cap arbitrary-precision rays](https://github.com/eliottcassidy2000/math/blob/99e11941ebdd9a2d719a66acb988afb076adaef8/research/gilbreath-seven-gap-arbitrary-low-bits-first-entry-ray.md); the cap-18 failure here is unconditional for actual consecutive-prime windows. Neither result is about the wall at prime 2.

The finite upper proof enumerates the 3,5,7 wheel. Any block above 7 passes those filters, because all its required prime sites are units. Trial division proves the lower windows and checks all interlopers.

```js
let cap=4;
const groups=new Map(),seen=new Set(),masks=new Set();
function obs(row){
  let id='', z=0, bit=0, d=0, hit=-1;
  while(row.length){
    if(d&&hit<0&&row[0]>1)hit=d;
    for(const x of row){id+=x&1;z|=((x>>1)&1)<<bit++;}
    const a=row.slice(1).map((v,i)=>v-row[i]);
    id+=':'+a.map(x=>Math.sign(x)+1).join('')+';';
    row=a.map(Math.abs);d++;
  }
  return [id,z,hit];
}
function go(x,w,k){
  if(w.length===7){
    const t=w.join('');if(seen.has(t))return;seen.add(t);
    const [id,z,l]=obs(w),g=groups.get(id)||[];
    
    g.push([z,l]);groups.set(id,g);return;
  }
  for(let h=1;h<=cap;h++) {
    const j=k+ +(h>4),y=x+2*h;
    if(j<=2&&y%3&&y%5&&y%7)go(y,[...w,h],j);
  }
}
function pc(x){let n=0;while(x){x&=x-1;n++;}return n;}
const expected=[[370,0],[2074,20],[6801,28],[10146,34],[14914,69]];
for(let cap0=4;cap0<=8;cap0++){
  cap=cap0;seen.clear();groups.clear();
  for(let x=1;x<105;x++)if(x%3&&x%5&&x%7)go(x,[],0);
  let a=0,dist=99;
  for(const g of groups.values())if(new Set(g.map(v=>v[1])).size>1){
    a++;if(g.length!==2)throw Error('not two');
    dist=Math.min(dist,pc(g[0][0]^g[1][0]));
  }
  const e=expected[cap0-4];
  if(seen.size!==e[0]||a!==e[1]||(a&&dist!==7))throw Error('cap '+cap0);
}
function prime(n){for(let p=2;p*p<=n;p++)if(n%p===0)return false;return n>=2;}
function witness(x,w){
  let y=x;if(!prime(y))throw Error('start');
  for(const h of w){for(let k=1;k<2*h;k++)if(prime(y+k))throw Error('gap');y+=2*h;if(!prime(y))throw Error('mark');}
  return obs(w);
}
const a=witness(10403209,[2,3,4,2,1,5,3]),b=witness(143239,[2,3,4,2,1,9,3]);
if(a[0]!==b[0]||a[1]!==b[1]||a[2]!==-1||b[2]!==5)throw Error('cap 18');
const c=witness(17,[1,2,3,1,3,2,1]),d=witness(6691457,[3,4,5,1,5,4,3]);
if(c[0]!==d[0]||c[2]===d[2])throw Error('cap 10 lower');

```

Archive draws: the [Farey profile](https://github.com/eliottcassidy2000/math/blob/2d01a067b163c13dc17c15ebbc83a1fe8343508d/01-canon/theorems/THM-826-farey-profile-theorem-interval-core-measure.md) treats a parameterized obstruction through its full set of breakpoints rather than a single sample, as in the cap sweep here. The [seeded square-sum cycle](https://github.com/eliottcassidy2000/math/blob/ed3275b9a7226ccee968c0fefa03c953886316ee/05-knowledge/results/seeded_interval_cycle_6242_20261019/square_sum_seeded_interval_cycle_6242_20261019.md) motivates checking the exact marked endpoints independently of the internal repair: cap 18 kills even with both end gaps the same. The [resonant toothpick blocker](https://github.com/eliottcassidy2000/math/blob/0b8f0df8fe2f0acbf4a645d830be051e8b8bd821/01-canon/theorems/THM-1239-two-blocker-curvature-erasure-guardrail.md) distinguishes an erased local observable from a true global failure: here the entire low-bit observer dies before the first-hit distinction does.
