/* Exact finite arithmetic replay. Coordinate setup adapted from Littlewood, math/e341142345c693761a57b4d350cccf8ef8844938. See the accompanying proof. Run with node. */
const text=console.log;

const id=Array.from({length:81},(_,i)=>i), mod=x=>(x%3+3)%3,V=id.map(i=>[0,1,2,3].map(j=>Math.floor(i/3**j)%3)), idx=x=>x.reduce((s,y,j)=>s+mod(y)*3**j,0),sub=(i,j)=>idx(V[i].map((v,k)=>v-V[j][k])),add=(i,j)=>idx(V[i].map((v,k)=>v+V[j][k])),Q=([a,b,c,d])=>mod(a*b+c*c+d*d);
const adj=(i,j)=>i!==j&&Q(V[sub(i,j)])===0;
const plus=([a,b],[c,d])=>[((~(a|b))&c)|(a&(~(c|d)))|(b&d),((~(a|b))&d)|(b&(~(c|d)))|(a&c)];
const neg=([a,b])=>[b,a]; const zero=[0n,0n];
function makePivot(){const p=new Map; const push=row=>{let z=row;while(z[0]||z[1]){let u=z[0]|z[1], b=u&(-u), w=p.get(b);if(z[1]&b)z=neg(z);if(w) z=plus(z,neg(w));else{p.set(b,z);return true;}}return false;};return {p,push};}
const U=id.filter(x=>x!==0&&Q(V[x])===0&&x<sub(0,x));
const Z=id.filter(x=>Q(V[x])!==0&&x<sub(0,x));
const dirs=U.map((u,i)=>({u,i,leading:V[u].findIndex(t=>t),v:V[u]}));
const exps=V, degree=e=>e.reduce((a,b)=>a+b,0);
const evalM=(p,e)=>mod(p.reduce((res,v,i)=>res*v**e[i],1));
const routes=Z.map(w=>U.flatMap(u=>[u,sub(0,u)]).filter(z=>adj(z,w)));
function setup(D){
 const vars=dirs.flatMap(d=>exps.filter(e=>e[d.leading]<=1&&degree(e)<=D).map(e=>({id:d.i,e,degree:degree(e)}))).sort((a,b)=>a.degree-b.degree);
 const bv=vars.map((_,i)=>1n<<BigInt(i));
 const vv=dirs.map(d=>vars.map((x,i)=>x.id===d.i?i:-1).filter(i=>i>=0));
 const lookup=new Map;for(const d of dirs){lookup.set(d.u,[d,1]);lookup.set(sub(0,d.u),[d,2]);}
 const er=id.map(()=>[]);for(const x of id)for(const y of id)if(adj(x,y)){const [d,s]=lookup.get(sub(y,x));const z=s===1?V[x]:V[y],t=mod(z[d.leading]*d.v[d.leading]);const vals=z.map((j,i)=>i===d.leading?t:mod(j-t*d.v[i]));let a=0n,b=0n;for(const j of vv[d.i]){const q=mod(s*evalM(vals,vars[j].e));if(q===1)a|=bv[j];if(q===2)b|=bv[j];}er[x][y]=[a,b];}
 const lin=makePivot();
 for(let g=0;g<Z.length;g++)for(const x of id){const y=add(x,Z[g]);let row=zero;for(const a of routes[g]){const z=add(x,a);row=plus(row,plus(er[x][z],er[z][y]));}lin.push(row);}
 const free=bv.map((b,i)=>lin.p.has(b)?-1:i).filter(i=>i>=0);
 const mono=exps.filter(e=>degree(e)===D+1);
 const deriv=(d,e,em)=>{
   const i=d.leading;
   // (t+1)^exponent derivative at top degree is the original directional derivative.
   // coefficient of t^e[i] transverse e[j] in the derivative after x_i=t*v_i and x_j=y_j+t*v_j.
   // evaluate on the three-point affine coordinate grid and interpolate instead.
   const vals=id.map(z=>{const w=V[z],x=idx(w.map((a,j)=>j===i?w[i]*d.v[i]:a+w[i]*d.v[j]));return mod(evalM(V[add(x,d.u)],em)-evalM(V[x],em));});
   let ans=0;
   for(const z of id){
     let v=vals[z];for(let j=0;j<4;j++){const a=V[z][j],p=e[j];v*=p===0?(a===0?1:0):p===1?(a===1?2:a===2?1:0):(a===0?2:a===1?2:2);}
     ans+=v;
   }
   return mod(ans);
 };
 const hi=free.filter(i=>vars[i].degree===D), gauge=makePivot();
 const gaugeRows=[];
 for(const em of mono){let p=0n,q=0n;hi.forEach((i,j)=>{const {id,e}=vars[i],v=deriv(dirs[id],e,em);if(v===1)p|=1n<<BigInt(j);if(v===2)q|=1n<<BigInt(j);});gauge.push([p,q]);gaugeRows.push([p,q]);}
 const gRank=gauge.p.size, selected=[];
 for(let n=0;n<hi.length;n++)if(gauge.push([1n<<BigInt(n),0n]))selected.push(hi[n]);
 const chart=selected.map(sel=>{const v=vars.map(()=>0);v[sel]=1;for(let i=vars.length-1;i>=0;i--){const row=lin.p.get(bv[i]);if(!row)continue;let acc=0;for(let j=i+1;j<vars.length;j++)if(v[j])acc+=v[j]*((row[0]&bv[j])?1:(row[1]&bv[j])?2:0);v[i]=mod(-acc);}
 let a=0n,b=0n;v.forEach((f,i)=>{if(f===1)a|=bv[i];if(f===2)b|=bv[i];});return [a,b];});
 const ev=(x,y,c)=>{const [a,b]=er[x][y];let r=(a&c[0])|(b&c[1]),s=(a&c[1])|(b&c[0]);let q=0;while(r){r&=r-1n;q++;}while(s){s&=s-1n;q+=2;}return mod(q);};
 const tables=routes.map((rr,g)=>id.map(x=>rr.map(t=>chart.map(c=>mod(ev(x,add(x,t),c)+ev(add(x,t),add(x,Z[g]),c))))));
 return {D,variables:vars.length,rank:lin.p.size,hi:hi.length,gRank,selected,tables,highItems:hi.map(i=>vars[i]),gaugeRows,highIDs:hi,charts:chart.map(c=>id.map(x=>id.map(y=>adj(x,y)?ev(x,y,c):0)))};
}




const A=setup(4),L=[3,2,1,0].map(setup), n=L.reduce((s,x)=>s+x.selected.length,0);
const pair=Array.from({length:n},(_,i)=>Array.from({length:n-i},(_,j)=>[i,i+j])).flat(), N=pair.length+n+1;
const bits=Array.from({length:N},(_,i)=>1n<<BigInt(i));const encode=a=>{let u=0n,v=0n;for(let i=0;i<N;i++){if(a[i]===1)u|=bits[i];if(a[i]===2)v|=bits[i];}return [u,v];};
const has=(a,i)=>a[0]&bits[i]?1:a[1]&bits[i]?2:0;
const rows=[];
for(let d=0;d<30;d++)for(const x of id){let Q=new Uint8Array(pair.length),l=Array.from({length:6},()=>new Uint8Array(n)),e=new Uint8Array(36);
 for(let t=0;t<6;t++){
  const z=L.flatMap(O=>O.tables[d][x][t]), a=A.tables[d][x][t];
  for(let i=0;i<pair.length;i++){const [b,c]=pair[i];Q[i]=(Q[i]+z[b]*z[c]*(b===c?1:2))%3;}
  for(let i=0;i<6;i++)if(a[i]){for(let j=0;j<n;j++)l[i][j]=(l[i][j]+2*a[i]*z[j])%3;for(let j=0;j<6;j++)e[i*6+j]=(e[i*6+j]+a[i]*a[j])%3;}
 }
 rows.push([Q,l,e]);
}
for(const sig of ["000010","221122"]){
 const w=[...sig].map(Number),s=makePivot();
 for(const [q,l,e] of rows){
  const v=new Uint8Array(N);v.set(q);for(let i=0;i<6;i++)if(w[i]){for(let j=0;j<n;j++)v[pair.length+j]=(v[pair.length+j]+w[i]*l[i][j])%3;for(let j=0;j<6;j++)v[N-1]=(v[N-1]+w[i]*w[j]*e[i*6+j])%3;}
  s.push(encode(v));
 }
 let runs=0, verified=false;const runlin=s;
 while(runs++<10){
 const before=s.p.size;if(s.p.has(bits[N-1])){verified=true;break;}
 const lin=[];
 for(let i=0;i<n;i++){const t=s.p.get(bits[pair.length+i]);if(t)lin.push(Array.from({length:n+1},(_,j)=>has(t,pair.length+j)));}
 for(const coeff of lin)for(let g=0;g<n;g++){const v=new Uint8Array(N);for(let i=0;i<pair.length;i++){const [j,k]=pair[i];v[i]=j===g?coeff[k]:k===g?coeff[j]:0;}v[pair.length+g]=coeff[n];s.push(encode(v));}
 text({sig,runs,lin:lin.length,before,after:s.p.size,inconsistent:s.p.has(bits[N-1])});
 if(s.p.size===before)break;
 }

const data=runlin;
const free=Array.from({length:n},(_,i)=>i).filter(i=>!data.p.has(bits[pair.length+i])), f=free.length, J=free.map((_,i)=>i);
const X=Array.from({length:n},()=>Array(f+1).fill(0));
for(let i=n-1;i>=0;i--){const w=data.p.get(bits[pair.length+i]);if(!w){X[i][free.indexOf(i)]=1;continue;}
 X[i][f]=mod(-has(w,N-1));for(let j=i+1;j<n;j++){const q=has(w,pair.length+j);if(q)for(let v=0;v<=f;v++)X[i][v]=mod(X[i][v]-q*X[j][v]);}}
const b2=Array.from({length:f+1},(_,i)=>Array.from({length:f+1-i},(_,j)=>[i,i+j])).flat(),vv=b2.map((_,i)=>1n<<BigInt(i)),P2=makePivot();
const normalize=q=>{let a=0n,b=0n;q.forEach((v,i)=>{if(v===1)a|=vv[i];if(v===2)b|=vv[i];});return [a,b];};
for(let d=0;d<30;d++)for(const x of id){const q=new Int16Array(b2.length);for(let t=0;t<6;t++){
 const z=L.flatMap(o=>o.tables[d][x][t]),a=A.tables[d][x][t];const z1=Array(f+1).fill(0);z1[f]=a.reduce((s,x,i)=>s+x*w[i],0);
 for(let i=0;i<n;i++)if(z[i])for(let j=0;j<=f;j++)z1[j]+=z[i]*X[i][j];for(let i=0;i<=f;i++)z1[i]=mod(z1[i]);
 for(let i=0;i<b2.length;i++){const [j,k]=b2[i];q[i]+=z1[j]*z1[k]*(j===k?1:2);}
 }
 P2.push(normalize(Array.from(q,mod)));
}
const cubic=[];for(let i=0;i<=f;i++)for(let j=i;j<=f;j++)for(let k=j;k<=f;k++)if(i!==k||i===f)cubic.push([i,j,k]);
const cbits=cubic.map((_,i)=>1n<<BigInt(i));const cmap=new Map(cubic.map((a,i)=>[a.join(),i]));const P3=makePivot();
let addRows=0;
for(const p of P2.p.values()){
 let nz=b2.map((a,i)=>[a,p[0]&vv[i]?1:p[1]&vv[i]?2:0]).filter(x=>x[1]);
 for(let i=0;i<=f;i++){let u=0n,v=0n;for(const [[j,k],q] of nz){
 let args=[i,j,k].sort((a,b)=>a-b);
 if(args[0]===args[2]&&args[0]<f)args=[args[0],f,f];
 const l=cmap.get(args.join()); const bit=cbits[l];
 [u,v]=plus([u,v],q===1?[bit,0n]:[0n,bit]);}
 if(P3.push([u,v]))addRows++;
 }
}
text({sig,free:f,quadRank:P2.p.size,cubicAmbient:cubic.length,cubicRank:P3.p.size,constant:P3.p.has(cbits[cubic.length-1])});

}
