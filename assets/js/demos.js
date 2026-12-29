/* ============================================================
   Interactive crypto demos — runs entirely in the browser
   ============================================================ */

(function () {
  'use strict';

  var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function $(id) { return document.getElementById(id); }

  /* ---------- Caesar Cipher ---------- */

  function caesar(text, shift, encrypt) {
    var s = encrypt ? shift : -shift;
    return text.toUpperCase().split('').map(function (ch) {
      var idx = A.indexOf(ch);
      if (idx === -1) return ch;
      return A[(idx + s + 26) % 26];
    }).join('');
  }

  function initCaesar() {
    var input = $('caesar-input'), output = $('caesar-output'),
        shiftVal = $('caesar-shift-val'), slider = $('caesar-shift'),
        encryptBtn = $('caesar-encrypt'), decryptBtn = $('caesar-decrypt');
    if (!input) return;

    function update() {
      var shift = parseInt(slider.value, 10);
      shiftVal.textContent = shift;
      output.textContent = caesar(input.value, shift, true);
      decryptBtn.disabled = false;
    }
    slider.addEventListener('input', update);
    input.addEventListener('input', update);
    encryptBtn.addEventListener('click', update);
    update();

    decryptBtn.addEventListener('click', function () {
      var shift = parseInt(slider.value, 10);
      output.textContent = caesar(output.textContent, shift, false);
      decryptBtn.disabled = true;
    });
  }

  /* ---------- Vigenère Cipher ---------- */

  function vigenere(text, key, encrypt) {
    var k = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!k) return text;
    var ki = 0;
    return text.toUpperCase().split('').map(function (ch) {
      var idx = A.indexOf(ch);
      if (idx === -1) return ch;
      var ks = A.indexOf(k[ki % k.length]);
      ki++;
      return A[(idx + (encrypt ? ks : -ks) + 26) % 26];
    }).join('');
  }

  function initVigenere() {
    var input = $('vigenere-input'), key = $('vigenere-key'),
        output = $('vigenere-output'), encryptBtn = $('vigenere-encrypt'),
        decryptBtn = $('vigenere-decrypt');
    if (!input) return;

    function update() {
      output.textContent = vigenere(input.value, key.value, true);
      decryptBtn.disabled = false;
    }
    input.addEventListener('input', update);
    key.addEventListener('input', update);
    encryptBtn.addEventListener('click', update);
    update();

    decryptBtn.addEventListener('click', function () {
      output.textContent = vigenere(output.textContent, key.value, false);
      decryptBtn.disabled = true;
    });
  }

  /* ---------- Atbash ---------- */

  function atbash(text) {
    return text.toUpperCase().split('').map(function (ch) {
      var idx = A.indexOf(ch);
      if (idx === -1) return ch;
      return A[25 - idx];
    }).join('');
  }

  function initAtbash() {
    var input = $('atbash-input'), output = $('atbash-output');
    if (!input) return;
    function update() { output.textContent = atbash(input.value); }
    input.addEventListener('input', update);
    update();
  }

  /* ---------- SHA-256 Hash ---------- */

  async function sha256(text) {
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, '0');
    }).join('');
  }

  function initHash() {
    var input = $('hash-input'), output = $('hash-output');
    if (!input) return;
    async function update() {
      if (!input.value) { output.textContent = ''; return; }
      output.textContent = await sha256(input.value);
    }
    input.addEventListener('input', update);
    update();
  }

  /* ---------- RSA Demo (BigInt) ---------- */

  function modPow(base, exp, mod) {
    base = base % mod;
    var result = 1n;
    while (exp > 0n) {
      if (exp & 1n) result = (result * base) % mod;
      base = (base * base) % mod;
      exp >>= 1n;
    }
    return result;
  }

  function egcd(a, b) {
    if (b === 0n) return [a, 1n, 0n];
    var r = egcd(b, a % b);
    return [r[0], r[2], r[1] - (a / b) * r[2]];
  }

  function modInv(e, phi) {
    var g = egcd(e, phi);
    return ((g[1] % phi) + phi) % phi;
  }

  function isPrime(n) {
    if (n < 2n) return false;
    if (n < 4n) return true;
    if (n % 2n === 0n) return false;
    for (var i = 3n; i * i <= n; i += 2n) {
      if (n % i === 0n) return false;
    }
    return true;
  }

  function randomPrime(bits) {
    var min = (1n << BigInt(bits - 1)) + 1n;
    var max = (1n << BigInt(bits)) - 1n;
    var range = max - min + 1n;
    var byteLength = Math.ceil(bits / 8);
    var excessBits = byteLength * 8 - bits;
    var bytes = new Uint8Array(byteLength);
    while (true) {
      crypto.getRandomValues(bytes);
      if (excessBits > 0) bytes[0] &= 0xff >> excessBits;
      var random = 0n;
      for (var i = 0; i < bytes.length; i++) {
        random = (random << 8n) + BigInt(bytes[i]);
      }
      if (random >= range) continue;
      var c = min + random;
      if (c % 2n === 0n) c += 1n;
      if (isPrime(c)) return c;
    }
  }

  var rsaState = { p: null, q: null, n: null, e: null, d: null, phi: null, ciphertext: null };

  function initRSA() {
    var genBtn = $('rsa-generate'), encBtn = $('rsa-encrypt'),
        decBtn = $('rsa-decrypt'), input = $('rsa-input'),
        output = $('rsa-output'), pubBox = $('rsa-pubkey'),
        privBox = $('rsa-privkey');
    if (!genBtn) return;

    function clearCiphertext() {
      rsaState.ciphertext = null;
      output.textContent = '';
      decBtn.disabled = true;
    }

    function displayKeys() {
      pubBox.innerHTML = '<div class="key-label">Clé publique (e, n)</div>e = ' +
        rsaState.e.toString() + '<br>n = ' + rsaState.n.toString();
      privBox.innerHTML = '<div class="key-label">Clé privée (d, n)</div>d = ' +
        rsaState.d.toString() + '<br>n = ' + rsaState.n.toString();
    }

    decBtn.disabled = true;
    input.addEventListener('input', clearCiphertext);

    genBtn.addEventListener('click', function () {
      genBtn.disabled = true;
      genBtn.textContent = 'Génération en cours...';
      setTimeout(function () {
        var p = randomPrime(16), q;
        do { q = randomPrime(16); } while (q === p);
        var n = p * q;
        var phi = (p - 1n) * (q - 1n);
        var e = 65537n;
        if (egcd(e, phi)[0] !== 1n) e = 3n;
        while (egcd(e, phi)[0] !== 1n) e += 2n;
        var d = modInv(e, phi);
        rsaState = { p: p, q: q, n: n, e: e, d: d, phi: phi, ciphertext: null };
        displayKeys();
        clearCiphertext();
        genBtn.disabled = false;
        genBtn.textContent = 'Générer de nouvelles clés';
      }, 50);
    });

    encBtn.addEventListener('click', function () {
      if (!rsaState.n) { output.textContent = 'Générez d\'abord des clés.'; return; }
      var bytes = new TextEncoder().encode(input.value);
      if (bytes.length === 0) {
        clearCiphertext();
        output.textContent = 'Entrez un message.';
        return;
      }
      rsaState.ciphertext = Array.from(bytes, function (byte) {
        return modPow(BigInt(byte), rsaState.e, rsaState.n);
      });
      output.textContent = 'Chiffré (c) = [' + rsaState.ciphertext.join(', ') + ']';
      decBtn.disabled = false;
    });

    decBtn.addEventListener('click', function () {
      if (!rsaState.n) { output.textContent = 'Générez d\'abord des clés.'; return; }
      var ciphertext = rsaState.ciphertext;
      if (!ciphertext) { output.textContent = 'Chiffrez d\'abord un message.'; return; }
      var bytes = ciphertext.map(function (c) {
        return Number(modPow(c, rsaState.d, rsaState.n));
      });
      rsaState.ciphertext = null;
      output.textContent = 'Déchiffré (m) = "' + new TextDecoder().decode(new Uint8Array(bytes)) + '"';
      decBtn.disabled = true;
    });
  }

  /* ---------- Init all ---------- */

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      initCaesar();
      initVigenere();
      initAtbash();
      initHash();
      initRSA();
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      caesar: caesar,
      vigenere: vigenere,
      atbash: atbash,
      sha256: sha256,
      modPow: modPow,
      egcd: egcd,
      modInv: modInv,
      isPrime: isPrime
    };
  }

})();
