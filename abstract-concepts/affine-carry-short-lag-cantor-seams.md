# Affine carry of two shifted Cantor phases

Carrier: ternary 0/1 digit word z and marked initial carry c=(a u−v)/3 between two power-of-two phase units u,v.
Move: read one digit x; move t to floor((t+ax)/3) only if output digit is 0 or 1.
Read: exact prefix path count, whole finite words via exit into the zero trap, and common Perron component for longer lags.
Composition: gap two gives a Fibonacci gate or a forced infinite repunit; gap three gives linear vs quadratic counts and one whole forward intersection using a classical Pillai equation; gap five gives a shared seven/two return-cycle root. A universal forbidden block for each fixed gap gives strict entropy loss compared with the one-phase binary digit bank.
Proof: [short-lag classification and replay](https://github.com/eliottcassidy2000/each-problem/commit/6451793c82ffa86ebdca0e6af7631f012fd16c0e); [original marginal/adjacent gate](https://github.com/eliottcassidy2000/each-problem/commit/aafa16ea936851f58342b6bd18dcefd71b8b35c8).
Scope: finite suffix and joint-digit theorems, not a density bound for actual unrestricted integer power exponents. Whole exits require a separate exponential Diophantine argument. The isolated Erdős digit conjecture remains open.
