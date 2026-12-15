# An adaptive equality bit retains the entire two-draw reinforcement experiment

The [moving-frame overlap law](https://github.com/eliottcassidy2000/abstract-structures/blob/648b84def92371728343eb6e2c730e6b031d9980/abstract-concepts/moving-pooling-frames-reinforcement-overlap.md) assumes report channels fixed before the draws. Revealing the first label and letting it choose the second partition breaks the fixed-rank information bound, in the smallest multi-label example.

Let the baseline be two iid draws from an arbitrary positive q-label distribution p. The calibrated Pólya alternative starts at that same distribution, of initial total concentration c>0. Its whole-label likelihood ratio is
```
R/H(x,y) = [c + 1_(x=y)/p_x] / (c+1).
```
Therefore (X_1, B), B=1_(X_2=X_1), is sufficient for the comparison for every c, simultaneously. It retains exactly the full total variation, not just the full Fisher information. A predetermined binary partition on the second label, even with the first label given, keeps only 1 of q−1 score-variance units by the fixed-frame formula. For q≥3 it cannot yield the full finite likelihood ratio: pigeonhole two distinct positive labels in the same bin, fix the first to one of them, and vary the second between the two. With uniform labels a device that knows both latent labels can omit the first report altogether and report just equality. When p is unequal, the likelihood on a hit also needs p_x, not the particular identity within an equal-probability class.

Here the refinement is protocol-sensitive: the analyst already knows X_1 when selecting the second question. A general adaptive first-order formula makes this transparent. At the iid baseline write e(x) for the vector of an orthonormal basis of L²_0(p) evaluated at x, m_t=E[e(X_t)|past reports,Y_t], and S_(t−1)=sum_(i<t)m_i. Given past reports, the channel on X_t is fixed so E[m_t|past]=0, and E[m_t m_t^T|past]=P_t is its centered conditional report operator. Past posteriors are not altered by later reports because the later read channel only depends on already revealed history and the new iid label. Therefore the projected reinforcement score has martingale increments S_(t−1)^T m_t and information
```
sum_t E[S_(t−1)^T P_t S_(t−1)].
```
For prechosen channels this reduces to the sum of pairwise trace overlaps. For the adaptive equality read after an exact first label x, the function e(x)^T e(y)=1_(x=y)/p_x−1 is exactly a centered function of the one-bit report. Thus P_2 S_1=S_1 for each realized history, even though P_2 has rank one. This is exact feedback gain, not random rotation, and the sufficiency statement for two draws does not assume longer protocols can track latent labels from those same bits.

## Adaptive choices can couple calibration and reinforcement

For fixed channels the two score directions are orthogonal for every p. In the adaptive model the covariance is instead the sum of E[<f,P_t S_(t−1)>], where f(x)=q−1/p_x. This follows by the same martingale calculation: the calibration increment is f^T m_t in the common orthonormal basis. It need not vanish even with just two draws and one adaptive binary read.

Take p=(1/2,1/3,1/6), observe the first label exactly, and at the second draw isolate label 0 if the first label was 0; otherwise isolate label 1. The centered calibration function is (1,0,−3). The fixed label-1 singleton bank kills calibration since its two conditional means of f are both zero. At the history X_1=0 the label-0 singleton bank keeps the pair score and its inner product with f is 1. Hence the cross information is exactly 1/2. The full finite information matrix, in the order calibration, reinforcement, is
```
[ 5/2   1/2 ]
[ 1/2   5/4 ].
```
The first diagonal comprises 2 at the first draw and 1/2 at the second. The second diagonal is 1/2+2/3+1/12 by the three possible first labels. Eliminating a locally unknown calibration parameter leaves efficient reinforcement information 23/20 rather than 5/4. By contrast, always asking equality retains the whole pair score and gives zero cross term: the conditional pairing with f is then f(X_1), whose expectation is zero. Thus adaptive readability alone neither preserves nor destroys calibration orthogonality; the policy matters.
