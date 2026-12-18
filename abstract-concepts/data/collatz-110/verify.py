from fractions import Fraction
from math import gcd
D=185439173519100986733232011757861
K=(D-1)//4
N=968404572821971819606878283624387
def read(f):
    for l in open(f):
        a,b,e=l.split()
        a,b,e=Fraction(a),Fraction(b),int(e)
        den=a.denominator*b.denominator//gcd(a.denominator,b.denominator)
        yield int(a*den),int(b*den),den,e
def inert(F,p,k):
    M=p**k
    def mul(u,v):
        a,b=u;c,d=v
        return ((a*c+K*b*d)%M,(a*d+b*c+b*d)%M)
    def inv(u):
        a,b=u;n=pow(a*a+a*b-K*b*b,-1,M)
        return ((a+b)*n%M,-b*n%M)
    def exp(u,e):
        if e<0:u,e=inv(u),-e
        x=(1,0)
        while e:
            if e&1:x=mul(x,u)
            u=mul(u,u);e>>=1
        return x
    V=0;ans=(1,0)
    for a,b,den,e in F:
        v=0
        while a%p==0 and b%p==0:a//=p;b//=p;v+=1
        while den%p==0:den//=p;v-=1
        V+=v*e
        ans=mul(ans,exp((a*pow(den,-1,M)%M,b*pow(den,-1,M)%M),e))
    assert V==0
    return ans
def split3(F,k):
    p=3;M=p**k
    R=[]
    for root0 in [0,1]:
        root=root0;m=3
        for i in range(1,64):
            root+=m*((-((root*root-root-K)//m)*pow(2*root-1,-1,p))%p);m*=p
        ans=1;V=0
        for a,b,den,e in F:
            z=(a+b*root)%m;v=0
            assert z
            while z%p==0:z//=p;v+=1
            assert v+k<64
            while den%p==0:den//=p;v-=1
            V+=v*e
            ans=ans*pow(z*pow(den,-1,M)%M,e,M)%M
        assert V==0
        R.append((root%M,ans))
    b=(R[1][1]-R[0][1])*pow(R[1][0]-R[0][0],-1,M)%M
    return (R[0][1]-b*R[0][0])%M,b
from functools import lru_cache
from collections import defaultdict
import gzip,base64,io
from pathlib import Path
from sympy import sqrt_mod

def rows(i):
    return list(read_text(gzip.decompress(base64.b64decode(Path(f'coordinates{i}.b64').read_bytes())).decode()))
def read_text(s):
    for l in s.splitlines():
        a,b,e=l.split()
        a,b,e=Fraction(a),Fraction(b),int(e)
        den=a.denominator*b.denominator//gcd(a.denominator,b.denominator)
        yield int(a*den),int(b*den),den,e

def prime_trial(n):
    p=2
    while p*p<=n:
        if n%p==0:return False
        p=3 if p==2 else p+2
    return n>=2
from math import prod
L=2484109588823170967; J=34777534243524393539; W=116038512091738030335866167
P,Q=715778777531,1352938370375238919577
def lucas(n,fs,known=()):
    assert prod(fs)==n-1 and all(p in known or prime_trial(p) for p in fs)
    for a in range(2,1000):
        if pow(a,n-1,n)==1 and all(gcd(pow(a,(n-1)//p,n)-1,n)==1 for p in fs):
            return a
    raise ArithmeticError(n)
print('Lucas bases:',lucas(L,[2,7,7,43,47,53,61,7333,529043]),lucas(J,[2,7,L],(L,)),lucas(W,[2,3,281,1979,J],(J,)),lucas(P,[2,5,263,272159231]),lucas(Q,[2,2,2,47,16111,25243,8847624937]))
assert D==139*11497*W and prime_trial(139) and prime_trial(11497) and N==P*Q
assert 2**110+3==7*D and 63*N==47*2**110+253
r1,r2=116087327805034338618766548875574,132260015457299094643484869563620
pr=[p for p in range(2,5522) if prime_trial(p)]+[P,Q]
@lru_cache(None)
def fac(n):
    fs={}
    for p in pr:
        if n==1:break
        k=0
        while n%p==0:n//=p;k+=1
        if k:fs[p]=k
    assert n==1
    return fs
@lru_cache(None)
def roots(p):
    z=int(sqrt_mod(D,p))
    return tuple(sorted({(1+z)*pow(2,-1,p)%p,(1-z)*pow(2,-1,p)%p}))
@lru_cache(None)
def lift(r,p,k):
    m=p
    for i in range(1,k):
        assert (r*r-r-K)%m==0
        r+=m*(-((r*r-r-K)//m)*pow(2*r-1,-1,p)%p)
        m*=p
    return r
def val(n,p):
    v=0
    assert n
    while n%p==0:n//=p;v+=1
    return v
def profile(F):
    V=defaultdict(int);sign=1
    for a,b,den,e in F:
        z=a*a+a*b-K*b*b
        assert z
        if z<0 and e%2:sign=-sign
        A=fac(abs(z));B=fac(den)
        for p in A.keys()|B.keys():
            k=A.get(p,0);j=B.get(p,0)
            if D%p==0:
                V[p,None]+=(k-2*j)*e
            elif p==2 or pow(D%p,(p-1)//2,p)==p-1:
                assert k%2==0
                V[p,None]+=(k//2-j)*e
            else:
                u,v=roots(p)
                vv=val((a+b*lift(u,p,k+1))%p**(k+1),p)
                assert vv<=k
                V[p,u]+=(vv-j)*e;V[p,v]+=(k-vv-j)*e
    return sign,{k:x for k,x in V.items() if x}
def eval_split(F,p,r,k=1):
    M=p**k; big=p**64; root=lift(r,p,64)
    V=0;ans=1
    for a,b,den,e in F:
        u=(a+b*root)%big;v=val(u,p)
        assert v+k<64
        u//=p**v
        while den%p==0:den//=p;v-=1
        V+=e*v
        ans=ans*pow(u*pow(den,-1,M)%M,e,M)%M
    assert V==0
    return ans
F,U,B=map(rows,[1,2,3])
for ff,r,k in [(F,r2,1),(U,0,0),(B,r1,2)]:
    actual=profile(ff)
    goal=(1,{(p,(1-r)*pow(2,-1,p)%p):k for p in (P,Q)} if k else {})
    assert actual==goal,(actual,goal)
    print('ideal:',actual)
assert (16*16-16-K)%61==0 and eval_split(U,61,16)==7 and pow(7,30,61)==60
assert (-K)%5==0 and eval_split(U,5,0)==1 and eval_split(B,5,0)==2 and pow(2,2,5)==4
assert split3(U,3)==(1,0) and split3(F,3)==(8,21)
a,b=inert(U,23,1)
assert (a,b)==(21,7) and pow(D%23,11,23)==22
x,y=1,0
for _ in range(8): x,y=(x*a+K*y*b)%23,(x*b+y*a+y*b)%23
assert (x,y)==(18,9)!=(1,0)
print('Both marked ideal directions excluded.')
