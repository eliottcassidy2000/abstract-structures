# Minimum total span and largest gap are different objectives for prime collisions

For dyadic prime-site modulus M≥8, consider two five-site windows of primes greater than 5 with matching ordered residues, capped penultimate rows in {0,2}², and opposite apices 0 and 2. The exact minimum **larger physical span** in the admissible integer template problem is

    2M+8   for M=8,16,
    2M+16  for M≥32.

This is an unconditional lower bound for real prime windows; actual consecutive-prime witnesses attain it for M=8,16,32,64. For all higher dyadic moduli the template optimum is attained by consecutive primes conditional on Dickson, using the [same CRT isolation as the gap-cap work](https://github.com/eliottcassidy2000/math/commit/cc6f2d40b91ca8ea712f38999a6c9f443da96836). This sharpens the [span obstruction](https://github.com/eliottcassidy2000/math/commit/2792fe483b804803cb7878d3399658d3abb63bae) from 2M+4 to the values above. No claim concerns the prime-3 apex.

Among span-optimal admissible templates with M≥32, put s=M/4 and m=M/2. The smallest possible maximum half-gap is m+3 if s≡1 mod 15, m+1 if s≡4 mod 15, and m+2 if s≡2 or 8 mod 15. Thus for M=64, minimizing total span requires a half-gap at least 35; minimizing largest gap alone permits 33. The exhibited total span is 144, versus 148 for the previously posted largest-gap-optimal witness.

## Exhaustive finite certificate, uniform in the modulus

Measure span as the sum of half-gaps (half of physical span). It suffices to search up to 2m+8. Put y=c−b for the middle signed raw difference; set x=b−a and z=d−c. The [signed-key argument](https://github.com/eliottcassidy2000/math/commit/07d88b11ac946e49fb86a1d6a9e57e37bdb540c9) gives 2y≡±2 mod m as necessary. This necessity holds also at m=4: cardinality of the lists can decrease but the same modulus equation follows from an endpoint magnitude allowed to differ by 2 in the same signed residue. Given y, the only possibilities are x=±(|y|+u), z=±(|y|+v) with u,v∈{−2,0,2}, and nonnegative magnitudes. Apex 2 is exactly one of u,v zero. Reconstruct the gap list as a plus the four offsets (0,x,x+y,x+y+z). Bucket these by the three signed residues and apex.

For each pair in one bucket the starting gaps are a and a+km. From positivity and the sum bound, |km|≤2m+4. For each k, maximize the two lower bounds on a from positivity. Test that bound and the next 14 integers: mod-3 and mod-5 admissibility depends only on a modulo 15, and beyond those representatives every repeated class costs more. Larger primes cannot be obstructions to either five-site tuple. This also finds the second optimum by minimizing the largest gap among minimum-span pairs. The conditional CRT construction needs only the same odd starting residue mod M, which is legal regardless of its value.

To reduce infinitely many s to a fixed finite check, for s≥256 write y=αs±1, |α|≤4; the sum cap gives |y|≤4s+4. Endpoint steps have affine constant terms of absolute value at most 3. All relative-gap offsets have constants of absolute value at most 7. The positivity bound has constants bounded by 8, and the 15 trials by 22. Hence constants of the entire span comparison expressions have magnitude at most 102 (four copies of 22 plus at most 14 from the summed offsets); differences are at most 204. As s≥256, comparisons of distinct slopes can never change sign, including comparisons for the final maximum half-gap. Residue match is likewise constant in s in this range: comparing two step values modulo 2s requires equal constant parts and coefficient parity. Mod-3 and mod-5 admissibility depends only on s modulo 15. Therefore four evaluations at s=256,257,259,263 prove the whole tail. The earlier powers s=2,4,8,16,32,64,128 are checked directly.

## Replay

```js
function diam(m){
 const mod=(x,l)=>(x%l+l)%l; const lim=2*m+8, all=new Map();
 for(const y0 of [1,m/2-1,m/2+1,m-1])for(let y=y0+Math.ceil((-lim-y0)/m)*m;y<=lim;y+=m){
  const h=Math.abs(y);
  for(let dl of [-2,0,2])for(let dr of [-2,0,2])for(let sx of [-1,1])for(let sz of [-1,1]){
   if(h+dl<0||h+dr<0)continue;
   const x=sx*(h+dl), z=sz*(h+dr),r=[0,x,x+y,x+y+z],s=r.reduce((a,b)=>a+b,0), low=1-Math.min(...r);
   if(4*low+s>lim)continue;
   const key=[x,y,z].map(v=>mod(v,m)).join(",");let v=all.get(key);if(!v)all.set(key,v=[[],[]]);v[Number((dl===0)!==(dr===0))].push({r,s,low});
  }
 }
 const okay=a=>[3,5].every(p=>{let S=0,B=1;for(const x of a){S=mod(S+x,p);B|=1<<S;}return B!==2**p-1});
 let best=lim+1,cases=[];
 for(const [key,[L,R]] of all)for(const u of L)for(const v of R)for(let k=-Math.floor((lim-4)/m);k<=Math.floor((lim-4)/m);k++){
  const D=k*m,min=Math.max(u.low,v.low-D);
  for(let i=0;i<15;i++){
   const a=min+i,S=Math.max(4*a+u.s,4*(a+D)+v.s);if(S>best)break;
   const A=u.r.map(x=>x+a),B=v.r.map(x=>x+a+D);
   if(!okay(A)||!okay(B))continue;
   if(S<best){best=S;cases=[];}cases.push({A,B,key});break;
  }
 }
 return [m,best,cases.length,cases];
}
for (const s of [2,4,8,16,32,64,128,256,257,259,263]) {
 const m=2*s,[,span,,list]=diam(m);
 const maxgap=Math.min(...list.map(({A,B})=>Math.max(...A,...B)));
 if(span!==4*s+(s<=4?4:8))throw [s,span];
 const ex=s===2?6:s===4?9:m+({1:3,4:1,2:2,8:2}[s%15]);
 if(maxgap!==ex)throw [s,maxgap,ex];
}
const witnesses=[[4,[3167,1487],[1,6,3,2],[1,2,3,6]],[8,[10709,76213],[1,6,3,2],[9,6,3,2]],[16,[1423,1524143],[2,1,2,3],[18,1,18,3]],[32,[16897483,30821387],[35,18,1,18],[3,18,1,18]]];
const prime=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>=2;};
for(const [m,start,A,B] of witnesses){
 const sites=[A,B].map((g,j)=>{let p=start[j];return[p,...g.map(t=>p+=2*t)]});
 for(const a of sites){
  const b=[];for(let v=a[0];v<=a.at(-1);v++)if(prime(v))b.push(v);
  if(String(a)!==String(b))throw [a,b];
 }
 if(sites[0].some((v,i)=>(v-sites[1][i])%(2*m)))throw sites;
 const [,span,,list]=diam(m);
 if(Math.max(...sites.map(t=>t.at(-1)-t[0]))!==2*span ||
    !list.some(o=>String(o.A)===String(A)&&String(o.B)===String(B)))throw sites;
}
```
