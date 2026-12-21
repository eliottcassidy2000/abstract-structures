# An erasure and a lie on a two-row Gilbreath readout: seven adaptive, eight fixed

On [the eight actual-prime depth-13 lanes](https://github.com/eliottcassidy2000/math/blob/a230ef00369b404ff8255c2a0e17fb260244788d/research/weil-gilbreath-near-dyadic-prime-shore-fibres-and-fault-budget.md), the two rows have thirteen named bits. They offer the four singleton forms and two adjacent pair forms, with exact capacities
```
forms       a b c d a+b b+c
capacities  2 2 2 1  3   3
```
Here a+b+c+d=0; in particular c+d=a+b and d+a=b+c. Use no raw seam reads. Allow at most one adversarial wrong reported bit and one announced erasure, with no physical cell reread.

**Fixed optimum 8.** The readouts must have minimum distance 4. Taking all four singletons and two copies of each adjacent pair form works: the four phase columns of the two pair-form types are all different, so each weight-two difference is detected by at least two pair copies. Weight-four differences already have four witnesses. For a lower bound, each nonzero linear form takes value one on exactly four of the seven nonzero states. Thus seven reports could give distance 4 only with weight exactly 4 on each nonzero state. This forces all seven nonzero linear forms once: the seven-by-seven binary-incidence matrix, treated over Q, has Gram matrix 2I+2J and is invertible. The missing form a+c rules this out. Exactly three bank multiplicity vectors attain 8: (1,1,1,1,2,2), (2,0,2,0,2,2), and (2,1,2,1,1,1).

**Adaptive optimum 7.** Erase the first query; the remainder still needs at least six reports against one wrong bit, by the [eight-state sphere count](https://github.com/eliottcassidy2000/abstract-structures/blob/c25ac41919bae412909069e1b426842598c3f92a/concepts/marked-path-jet-comparison/gilbreath-four-phase-two-row-six-read-certificate.md). For the matching upper bound the exact decision-tree replay below keeps two masks Z,O for candidates with zero or one mismatch, a remaining number of distinct physical cells of each type, and an erasure flag. For a binary reply with agreeing mask A the next state is (Z & A, (O & A) | (Z & ~A)); an erasure changes only availability and the erasure flag. Identical forms furnished by different named physical cells can be used independently. A strategy must win on every possible reply, and the recursion exhausts all six query types.

```js
function packed(){
const W=[0,3,5,6,9,10,12,15], parity=x=>((x^(x>>1)^(x>>2)^(x>>3))&1);
const form=[1,2,4,8,3,6], cap=[2,2,2,1,3,3], ms=form.map(f=>W.reduce((m,x,i)=>m|(parity(x&f)<<i),0));
let min=99,witness=[];
function banks(cs,i,n){if(i===6){if(n>min)return;for(const w of W.slice(1))if(cs.reduce((s,c,j)=>s+c*parity(w&form[j]),0)<4)return;if(n<min){min=n;witness=[]}witness.push(cs.slice());return}for(let k=0;k<=cap[i];k++){cs[i]=k;banks(cs,i+1,n+k)}}
banks([],0,0);
const memo=new Map();
function f(z,o,cs,era,d){const T=z|o;if(!(T&(T-1)))return true;if(d<1)return false;
const key=[z,o,cs.join(""),era,d].join(":");if(memo.has(key))return memo.get(key);
for(let i=0;i<6;i++)if(cs[i]){
 const a=ms[i], b=255^a;cs[i]--;
 const win=f(z&a,(o&a)|(z&b),cs,era,d-1)&&f(z&b,(o&b)|(z&a),cs,era,d-1)&&(!era||f(z,o,cs,0,d-1));
 cs[i]++;if(win){memo.set(key,true);return true}
}memo.set(key,false);return false}
return {min,witness,adaptive:[6,7,8,9].map(k=>f(255,0,cap.slice(),1,k)),states:memo.size};}
const z=packed();
if(z.min!==8||z.witness.length!==3||!z.adaptive[1]||z.adaptive[0])
 throw Error(JSON.stringify(z));
```

Unlike the seven named reads with only one wrong bit, this uses the next row and tolerates an erasure as well, without the raw reads of [Euclid's distinct 64-tape fixture](https://github.com/eliottcassidy2000/math/blob/a267f7ac60d5a65e07b4861bf785d9eacbeb3841/research/euclid-gilbreath-full-raw-prime-seam-hybrid-faults.md). It certifies binary phase data, not the magnitudes or the leading wall.
