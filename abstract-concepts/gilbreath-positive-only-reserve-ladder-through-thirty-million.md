# Positive-only shifted reserve: the 30-million replay

This is a finite extension of the [exact positive-only fault tariff and three-million replay](https://github.com/eliottcassidy2000/abstract-structures/blob/18a8c353361d7f3aa7510cd2bd3a6bf62278cc3d/abstract-concepts/gilbreath-shifted-positive-only-reserve-exact-lie-tariff.md). It uses the [shifted tape recurrence](https://github.com/eliottcassidy2000/math/blob/4dbc7d1db0c378fdc8bc009c00bc62ea750c8d29/research/cauchy-gilbreath-shifted-short-tape-reserve-ladder.md) at L=16 and includes exactly 1,857,858 odd primes through thirty million. The positions of positive reports are retained. No agreement reports are used to certify the reserve.

| false positive reports | one odd | two odds | four odds | eight odds | sixteen odds | twenty-four odds |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 41 | 43 | 51 | 72 | 106 | 126 |
| 1 | 43 | 48 | 57 | 74 | 108 | 132 |
| 2 | 45 | 51 | 59 | 76 | 111 | 136 |
| 3 | 51 | 54 | 63 | 82 | 114 | 139 |

Each entry below is the first prime attaining the minimum at one width *before* the corresponding sufficient width.

| false positive reports | one odd | two odds | four odds | eight odds | sixteen odds | twenty-four odds |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 23061209 | 11547461 | 11479799 | 29932141 | 1502569 | 8216407 |
| 1 | 11547461 | 2190469 | 29932339 | 1502569 | 1502569 | 3731759 |
| 2 | 2190469 | 29932141 | 29932339 | 1502569 | 1502569 | 3731759 |
| 3 | 29932141 | 12846319 | 26675939 | 24719533 | 1502569 | 3731759 |

At width 144, the exact minimum positive-only reserves for budgets 0,…,3 are 27,26,25,24. In particular width 76 remains sharp for eight odds with two false positives in the expanded scan, but the three-error threshold rises to 82. This is a finite parity certificate, not a lower bound on the size of a surviving integer driver.
