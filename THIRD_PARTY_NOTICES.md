# Third-Party Notices

All MoonBit source code in `lashvkb-boop/moonadsb` is an original clean-room implementation written from public aviation standards (ICAO Annex 10 Volume IV, ICAO Doc 9871, and RTCA DO-260B) and licensed under the [Apache License, Version 2.0](LICENSE).

---

## Over-the-Air 1090MHz RF Test Sample (`antirez/dump1090`)

The sample capture file [`examples/real_modes1_excerpt.cu8`](examples/real_modes1_excerpt.cu8) (excluded from the `mooncakes.io` library package via `.moonignore`) and the four 496-byte over-the-air RF burst test vectors in [`demod/demod_test.mbt`](demod/demod_test.mbt) are unmodified excerpts from `testfiles/modes1.bin` in Salvatore Sanfilippo's [`antirez/dump1090`](https://github.com/antirez/dump1090), distributed under the **BSD-3-Clause** license reproduced verbatim below:

```text
Copyright (c) 2012-present, Salvatore Sanfilippo <antirez@gmail.com>
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice,
   this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors
   may be used to endorse or promote products derived from this software
   without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE
LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
POSSIBILITY OF SUCH DAMAGE.
```
