# Gilbreath: zero-free cap-nine depth-two ceiling is 16

Let g be the half-gaps between consecutive primes >7, with 1≤g≤9. A positive multiple of three at depth two means its two successive first differences d,d' are congruent modulo three but unequal. Thus every cell of a positive run uses one fixed first-difference class R. Zeros cannot be restored by treating them as nonzero residues: the unequal-value constraint requires remembering the full last first difference.

Use the 105-wheel in half-gap coordinates starting from u = (p_start)/2 mod 105 (2 is invertible). Keep states (position mod 105, last gap, last first difference). The starting state set includes all two-step walks whose three sites are units and whose first difference lies in R. Append a gap if the new site is a unit, the new first difference has class R, and it differs from the stored value. This is an exact finite state test of wheel paths; periodicity creates no issue because the state sets become empty, not merely small. For R=0,1,2 the maximum gap counts are 18,18,5, hence the corresponding depth-two maxima are **16,16,3**. For caps 4 through 9 the overall numbers of positive cells allowed by this wheel are 0,2,3,8,14,16, respectively. In contrast the [zero-inclusive ceiling is 125](https://github.com/eliottcassidy2000/abstract-structures/blob/c7ddc0f7318885c39a08446762a66f9b465a068f/abstract-concepts/gilbreath-cap-nine-125-admissible-extremizer.md).

```js
function cyclic(B,H){
 const W=B.reduce((a,b)=>a*b,1);
 const ok=x=>B.every(p=>x%p!==0), report=[];
 for(let r=0;r<3;r++){
 const E=[];for(let x=0;x<W;x++)if(ok(x))for(let a=1;a<=H;a++)if(ok((x+a)%W))for(let b=1;b<=H;b++)if(ok((x+a+b)%W) && Math.abs(a-b)%3===r)E.push([ (x+a+b)%W,b,Math.abs(a-b)]);
 let S=new Set(E.map(([x,b,d])=>(x*10+b)*9+d)),l=2;
 for(;S.size&&l<200;l++){
  let Q=new Set();for(const k of S){const d=k%9,b=Math.floor(k/9)%10,x=Math.floor(k/90);
   for(let c=1;c<=H;c++){const y=(x+c)%W,e=Math.abs(b-c);if(e!==d&&e%3===r&&ok(y))Q.add((y*10+c)*9+e)}
  } S=Q;
 }
 report.push([l-1,S.size]);
 }
 return report;
}
const B=[3,5,7];
for(const [h,w] of [[4,0],[5,2],[6,3],[7,8],[8,14],[9,16]]) {
 const s=cyclic(B,h);
 if(s.some(([l,n])=>n)||Math.max(...s.map(([l])=>l))-2!==w)throw Error("wheel "+h);
}
if(JSON.stringify(cyclic(B,9))!=="[[18,0],[18,0],[5,0]]")throw Error("classes");
const words=[[6,3,9,6,6,9,9,3,3,6,6,9,9,6,6,9,3,6],[9,2,1,5,4,8,1,5,4,8,7,3,2,6,7,3,2,9],[3,1,6,8,3]];
const prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;};
const fold=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
for(let r=0;r<3;r++){
 const g=words[r],O=[0]; for(const x of g) O.push(O.at(-1)+2*x);
 if(g.some(x=>x<1||x>9)||fold(g).some(d=>d%3!==r)||fold(fold(g)).some(d=>!d||d%3))throw Error("word");
 for(let p=2;p<=O.length;p++)if(prime(p)&&new Set(O.map(x=>x%p)).size===p)throw Error("inadmissible");
}
for(const [p,q] of [[3632701,3632803],[9117809,9117887]]){
 const A=[];for(let x=p;x<=q;x++)if(prime(x))A.push(x);
 const g=A.slice(1).map((x,i)=>(x-A[i])/2),out=fold(fold(g));
 if(out.length!==7||out.some(x=>x<=0||x%3)||g.some(x=>x>9))throw Error("actual");
}
```

The three witness words are admissible at all primes; no further divisibility sieve can improve these cap-nine positive bounds. The CRT argument in the preceding card forces skipped sites composite, so Dickson would realize every one of the three bounds on actual consecutive primes. Unconditionally, a streaming exact sieve through 50 million found a maximum of seven positive cells, attained twice, starting at 3,632,701 and 9,117,809; trial division verified the two complete intervals above. The first interval gives seven copies of 3; the second gives 6 then six copies of 3. This computation concerns capped interior blocks, not the prime-2 left wall.

## Three archive connections

* [Rational billiards in the Lonely Runner problem](https://github.com/eliottcassidy2000/math/blob/9df946775c6c2dfe661d35379d9f828beb5b4395/07-reflections/lrc-creative-reframes-s520.md#2-billiard-good-box-volume--e-2): phase compatibility must follow a single trajectory; the wheel tests every path, not a product of residue densities.
* [Odd tournament switching lift](https://github.com/eliottcassidy2000/math/blob/9df946775c6c2dfe661d35379d9f828beb5b4395/05-knowledge/results/riemann_tournament_switching_edit_shells_cut_code_20261211.md): phase quotients discard representative information; here distinct first differences in the same residue class cannot be identified before testing equality.
* [Clebsch cubic opposite-pair planes](https://github.com/eliottcassidy2000/math/blob/9df946775c6c2dfe661d35379d9f828beb5b4395/05-knowledge/results/pollock_zero_cube_clebsch_rational_lines_20261210.md): equality removes specific low-dimensional families, not whole congruence classes. When the first difference is treated as a marked integer, removing the diagonal eliminates long zero plateaux without deleting every path of its residue class.
