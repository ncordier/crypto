'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  caesar,
  vigenere,
  atbash,
  sha256,
  modPow,
  egcd,
  modInv,
  isPrime
} = require('../assets/js/demos.js');

test('caesar: chiffrement avec décalage', () => {
  assert.equal(caesar('ABC', 3, true), 'DEF');
});

test('caesar: déchiffrement inverse le chiffrement', () => {
  assert.equal(caesar('DEF', 3, false), 'ABC');
  assert.equal(caesar(caesar('BONJOUR', 7, true), 7, false), 'BONJOUR');
});

test('caesar: conserve les non-lettres et met en majuscules', () => {
  assert.equal(caesar('abc xyz!', 3, true), 'DEF ABC!');
});

test('caesar: gère les grands décalages', () => {
  assert.equal(caesar('A', 26, true), 'A');
  assert.equal(caesar('A', 29, true), 'D');
  assert.equal(caesar('Z', 1, true), 'A');
});

test('vigenere: vecteur classique ATTACKATDAWN/LEMON', () => {
  assert.equal(vigenere('ATTACKATDAWN', 'LEMON', true), 'LXFOPVEFRNHR');
});

test('vigenere: déchiffrement inverse le chiffrement', () => {
  assert.equal(vigenere('LXFOPVEFRNHR', 'LEMON', false), 'ATTACKATDAWN');
});

test('vigenere: ignore les caractères non alphabétiques de la clé', () => {
  assert.equal(vigenere('ATTACKATDAWN', 'LE-MON', true), 'LXFOPVEFRNHR');
  assert.equal(vigenere('ABC', '', true), 'ABC');
  assert.equal(vigenere('ABC', '  123', true), 'ABC');
});

test('vigenere: conserve les non-lettres du texte', () => {
  assert.equal(vigenere('A A', 'B', true), 'B B');
});

test('atbash: inverse l\'alphabet', () => {
  assert.equal(atbash('ABC'), 'ZYX');
  assert.equal(atbash('xyz'), 'CBA');
});

test('atbash: double application redonne le texte en majuscules', () => {
  assert.equal(atbash(atbash('Bonjour 123')), 'BONJOUR 123');
});

test('sha256: vecteurs connus', async () => {
  assert.equal(
    await sha256('abc'),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
  );
  assert.equal(
    await sha256(''),
    'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  );
});

test('modPow: exemple classique 4^13 mod 497', () => {
  assert.equal(modPow(4n, 13n, 497n), 445n);
  assert.equal(modPow(123n, 0n, 5n), 1n);
});

test('egcd: pgcd et identité de Bézout', () => {
  const [g, x, y] = egcd(240n, 46n);
  assert.equal(g, 2n);
  assert.equal(240n * x + 46n * y, g);
  assert.equal(egcd(17n, 3120n)[0], 1n);
});

test('modInv: inverse modulaire', () => {
  assert.equal(modInv(3n, 11n), 4n);
  assert.equal(modInv(17n, 3120n), 2753n);
});

test('isPrime: petits nombres', () => {
  assert.equal(isPrime(0n), false);
  assert.equal(isPrime(1n), false);
  assert.equal(isPrime(2n), true);
  assert.equal(isPrime(3n), true);
  assert.equal(isPrime(4n), false);
  assert.equal(isPrime(91n), false);
  assert.equal(isPrime(97n), true);
  assert.equal(isPrime(7919n), true);
});

test('RSA: aller-retour chiffrement/déchiffrement (petits nombres premiers)', () => {
  const p = 61n, q = 53n;
  const n = p * q;
  const phi = (p - 1n) * (q - 1n);
  const e = 17n;
  const d = modInv(e, phi);
  assert.equal(n, 3233n);
  assert.equal(d, 2753n);

  const message = 'Bonjour';
  const bytes = new TextEncoder().encode(message);
  const encrypted = Array.from(bytes, (b) => modPow(BigInt(b), e, n));
  const decrypted = encrypted.map((c) => Number(modPow(c, d, n)));
  assert.equal(new TextDecoder().decode(new Uint8Array(decrypted)), message);
  assert.equal(modPow(65n, e, n), 2790n);
});
