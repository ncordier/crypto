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
        shiftVal = $('caesar-shift-val'), slider = $('caesar-shift');
    if (!input) return;

    function update() {
      var shift = parseInt(slider.value, 10);
      shiftVal.textContent = shift;
      output.textContent = caesar(input.value, shift, true);
    }
    slider.addEventListener('input', update);
    input.addEventListener('input', update);
    update();

    $('caesar-decrypt').addEventListener('click', function () {
      var shift = parseInt(slider.value, 10);
      output.textContent = caesar(input.value, shift, false);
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
        output = $('vigenere-output');
    if (!input) return;

    function update() {
      output.textContent = vigenere(input.value, key.value, true);
    }
    input.addEventListener('input', update);
    key.addEventListener('input', update);
    update();

    $('vigenere-decrypt').addEventListener('click', function () {
      output.textContent = vigenere(input.value, key.value, false);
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
    while (true) {
      var c = min + BigInt(Math.floor(Math.random() * Number(max - min)));
      if (c % 2n === 0n) c += 1n;
      if (isPrime(c)) return c;
    }
  }

  function textToBigInt(text) {
    var result = 0n;
    for (var i = 0; i < text.length; i++) {
      result = result * 256n + BigInt(text.charCodeAt(i));
    }
    return result;
  }

  function bigIntToText(num) {
    var chars = [];
    while (num > 0n) {
      chars.unshift(Number(num % 256n));
      num /= 256n;
    }
    return chars.map(function (c) { return String.fromCharCode(c); }).join('');
  }

  var rsaState = { p: null, q: null, n: null, e: null, d: null, phi: null };

  function initRSA() {
    var genBtn = $('rsa-generate'), encBtn = $('rsa-encrypt'),
        decBtn = $('rsa-decrypt'), input = $('rsa-input'),
        output = $('rsa-output'), pubBox = $('rsa-pubkey'),
        privBox = $('rsa-privkey');
    if (!genBtn) return;

    function displayKeys() {
      pubBox.innerHTML = '<div class="key-label">Clé publique (e, n)</div>e = ' +
        rsaState.e.toString() + '<br>n = ' + rsaState.n.toString();
      privBox.innerHTML = '<div class="key-label">Clé privée (d, n)</div>d = ' +
        rsaState.d.toString() + '<br>n = ' + rsaState.n.toString();
    }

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
        rsaState = { p: p, q: q, n: n, e: e, d: d, phi: phi };
        displayKeys();
        genBtn.disabled = false;
        genBtn.textContent = 'Générer de nouvelles clés';
        output.textContent = '';
      }, 50);
    });

    encBtn.addEventListener('click', function () {
      if (!rsaState.n) { output.textContent = 'Générez d\'abord des clés.'; return; }
      var m = textToBigInt(input.value);
      if (m >= rsaState.n) {
        output.textContent = 'Message trop long pour ce petit module n. Utilisez un message court (max ~' +
          Math.floor(rsaState.n.toString().length / 3) + ' caractères).';
        return;
      }
      var c = modPow(m, rsaState.e, rsaState.n);
      output.textContent = 'Chiffré (c) = ' + c.toString();
      output.dataset.c = c.toString();
    });

    decBtn.addEventListener('click', function () {
      if (!rsaState.n) { output.textContent = 'Générez d\'abord des clés.'; return; }
      var c = output.dataset.c ? BigInt(output.dataset.c) : null;
      if (c === null) { output.textContent = 'Chiffrez d\'abord un message.'; return; }
      var m = modPow(c, rsaState.d, rsaState.n);
      output.textContent = 'Déchiffré (m) = "' + bigIntToText(m) + '"';
    });
  }

  /* ---------- Init all ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    initCaesar();
    initVigenere();
    initAtbash();
    initHash();
    initRSA();
  });

})();
