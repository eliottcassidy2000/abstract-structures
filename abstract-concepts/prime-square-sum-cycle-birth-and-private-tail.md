# Prime square-sum graph: when a private exit becomes a cycle

Read [the shared-contact, private-exit and first-return card](first-exit-first-return-shared-contact-register.md) before using this one. Here the extra retained mark is the *largest prime label allowed in the whole graph*, not just whether a new prime touches multiple ports.

* **Carrier:** primes as literal labels. Between odd primes square-sum edges go across mod-4 classes; put 2 on the 1 mod 4 side, since its neighbors are 7 mod 8. The graph is bipartite. This blocks importing the consecutive-label graceful palette’s odd-cycle obstruction verbatim.
* **Cycle transition:** at greatest prime q, a four-cycle is born precisely when a pair of its older neighbors already has another common neighbor. The first such q is 167 on all primes, 193 on odd primes, and 293 on primes >3. The witnesses are (2,167,29,7), (3,193,131,13) and (31,293,191,5). By contrast the first-25 bank/exterior rectangle has just one repeated bank pair (2,89), through 167 and 1847; both witnesses must be outside the bank in that register.
* **Mark-loss test:** first exit, first private exit, first path return, first cycle birth and last shared exit are different tests. Factoring a difference of two squares makes the mixed-port incidence tail empty for any fixed bank, but does not settle the diagonal counts. Iwaniec gives infinite private almost-prime leaves at nonsquare ports; the corresponding actual-prime case remains a quadratic Bunyakovsky problem. This is neither an Erdős #600 triangle-covered graph nor a result on an absolute shtuka.

[Pinned proof and exact replay](https://github.com/eliottcassidy2000/math/blob/d061264830b21626c45cece1cd6355f1a7cb9360/research/fermat_prime_square_sum_sharing_horizon_20261213.md).
