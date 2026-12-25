// Casas sin fachada descrita: reparte puertas, ventanas, rejas y balcones por reglas.
// Las proporciones, los colores y la frecuencia de cada cosa salen de las fachadas reales de fachadas.js.
// El reparto se guarda en una textura calculada que lee el material `muro`, y con él se levantan los balcones y las rejas.
import * as T from 'three';
const azar=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const hex=t=>[1,3,5].map(k=>parseInt(t.slice(k,k+2),16)),lin=c=>new T.Color().setRGB(c[0]/255,c[1]/255,c[2]/255,T.SRGBColorSpace).toArray();
const FLOR=[[.62,.03,.04],[.70,.10,.25],[.72,.60,.58]],ROPA=[[.75,.74,.72],[.70,.70,.74],[.12,.22,.45],[.50,.08,.08],[.62,.50,.18],[.08,.09,.11]];
// rejas (blanco puro = negro forja, como en el resto del juego), persianas de balcón y aluminio de los balcones acristalados
const HIERROS=[[1,1,1],[.62,.61,.58],[.02,.065,.035],[.075,.032,.016]],ESTERAS=[[.05,.12,.065],[.40,.27,.12],[.28,.15,.07]],MARCOS=[[.66,.66,.65],[.10,.055,.03]];
const ANCHO=1024,BLA=[.75,.74,.70];
const PIEDRAS=[[201,196,184],[154,154,149],[164,143,134],[185,177,162]],TOLDOS=[[.10,.28,.16],[.42,.36,.24],[.16,.22,.36]];
// Colores que se ven juntos en fachadas reales (copiados de fachadas.js el 2026-12-23; van fijos para que las casas no cambien al describir otras):
// alto, avisos (1 ladrillo, 2 color vivo, 4 bajo de piedra, 8 bajo de ladrillo), pared, marco, madera, persiana, cochera, zócalo y su alto
const DON=`12.8 2 5f9468 e4e6e0 dfe2e2 3a2c30 9aa0a3 4a5450 0.8
12.6 2 a8794f 8a5c3a 5e341c 5a3a2c 6484a0
9.6 0 f3f4f8 d8d9de 26262a 4a2c28 9aa0a3 5a4a4c 1
9.7 0 f1f1f6 a06a44 5a3420 cfc4b0 9aa0a3 a8a4a8 0.7
6.3 0 f1f1f6 dcdce2 5e341c d6cfae 4c4650 4a3e42 0.7
6.5 2 efd29c a8694c 1f1a1a dcd6ca 9aa0a3 d2ceca 1.4
6.2 0 f0f0f4 d9d9df 2a3044 c9bfa4 272c40 7a7880 1.1
6.3 0 f1f2f4 dcdce0 33251f 4a2c24 9aa0a3 a89478 1.2
7 0 a3a4ae 8d8e98 d2b848 3a4a66 9aa0a3 6e6f7c 1.3
6.4 0 f1f1f6 dadae0 26282a 4a2420 9aa0a3
6.4 0 f1f2f4 dcdce0 4a2420 6a3424 9aa0a3 85838c 1.2
6.2 0 f1f1f6 dcdce2 9a6a2c 2f5a40 9aa0a3
6.4 2 eff0f2 a4603c 33343a d6d2ca 9aa0a3 b0622c 1
6.4 0 eff0f4 a85a34 2a2426 e6e6ea 9aa0a3 5a2a2c 1
6.6 0 dedda4 cfce96 3a3230 d9d6cc 9aa0a3 4c4c56 1.1
6.4 0 eeeef4 dadae2 5e341c 8a5a4c 7a461e d0bc92 1
8.3 0 f1f2f6 dcdce2 e2e4e6 b0863e 9aa0a3 b4b8b8 1.1
9.8 0 ece6d4 d2b264 6a3a1e ded8ca 9aa0a3 a8a6a6 1
6.4 2 cf9a1c b98a18 a45e1c 6a6460 9aa0a3 d2ccbc 1.1
9.6 2 edcc72 b5623a 4a3a34 8a3418 9aa0a3 4a4644 0.6
9.7 3 c0a878 a48c5e 26242a e2e2e0 33302e cbb896 3.1
12.6 2 c06a2c a4581f 4a2c20 e2ddd2 5e6168
6.8 2 f3e7ca a89a88 4a2a2e efeeea 4a2a2e b0564a 1.1
9.6 0 c9c4b8 aaa59b 2f3034 e6e4de 2f3034
6.2 0 eee8ec d9d3d8 5e341c 4a5a70 2c4454
6.2 0 efeff3 dadadf 5e341c 8a7448 4e4f52
6.4 0 efece8 d9d6d2 5a2a2c e9e9ea 5a2a2c
6.4 0 eeeef4 dcdce2 332420 4a2c24 9aa0a3
6.4 0 f3ecdc dfd6c2 5e341c 4a2414 4f2412
5 0 eceef2 d6d8de 5e341c 5a4a44 1f5a9c
15.8 2 dda92c c99a26 7a5a48 a0683a 9aa0a3 d9cfc0 3.1
12.8 2 e6e0da a8563c 5a2c20 33261f 9aa0a3 a4543a 0.9
7.2 0 eef0f2 26262a 7a5238 7a94a4 4c4d52
7 0 eceef0 d6d8dc 2a2c30 4a4c52 4c5866
6.7 0 d3cdc8 bdb7b2 5e341c 26262a 1f1c1e
6.8 0 e9e7ec 8a6a58 33302f d2ccc6 eceaea
6.8 0 f1f2f4 9c9084 2c2a2c c9cacc dedfe0
6.4 0 efece8 d9d6d2 4f3f34 e9e9ea 4f3f34
6.8 0 eeeee6 8a9a7c 9a7234 5a7060 9aa0a3 8fa084 1
6.4 0 f1f1f0 dcdcda 4a1f1a d6d2c6 232636 c9c4b8 1
6.4 0 f0e9ee d9d3d8 4c4c54 4a5a4c 9aa0a3 8f8a92 1.2
9.4 0 efece8 d9d6d0 6a2c1a 8a8478 9aa0a3 a4a2a2 0.9
9.4 2 e9c774 d2b264 b0701e a4663a 9aa0a3 d3c9a4 1.2
7.4 2 efddae f3efe2 5a2c20 3f302a 9aa0a3 d2a85c 1.1
9.6 0 efe8d8 d9d0bc a4702c a4784a 9aa0a3 3a2624 1
9.6 0 f0ecec b8693a a8783a 5a2f2a 9aa0a3 a8948c 1
12.6 0 f3f3f2 dcdbd8 3a2624 a4622c 9aa0a3 d6cdb8 1
9.7 2 ecdfc0 cdbd9a 3a322e c08a3a 9aa0a3 a0583c 0.8
6.4 2 d07a54 b9664a a4702a 7a3a30 9aa0a3 8f6a44 0.8
6.4 0 e3d6c4 d9c08e 7a4a1c e2ddd4 9aa0a3 c4bbb0 0.7
6.9 2 e29a7c b0a49a 4a2c2c e6e0d6 4a2626 cfc8c2 0.8
9.4 2 e9bd86 c9c3ba 8a4a20 b07a3c 9aa0a3 dcdcd8 1
6.4 0 f4f4f4 b08a6c 4a5f78 d8ccb0 9aa0a3 b59676 1.2
6.4 0 b7b8bc 9fa0a4 5e341c d3ccb8 3a3a40 7c7d82 0.8
6.4 0 c5cad0 a9adb3 5e341c cfcab8 26272b 4f5258 0.8
6 0 f2f1ed e4e2db 8a6236 7a5145 9aa0a3 cdb79b 0.9
6 0 efe8cc ddd5b8 2b2523 ddd9cf 9aa0a3 2f2b2b 0.95
4.9 0 f0efec dddbd5 8d6430 c9bfa4 9aa0a3 5a5f60 1.2
5.4 2 efd79c e8ddc0 7a6248 c9bfa4 9aa0a3 e9e6df 1
6 2 f3f1ec e2ded5 6b3a22 c08a4e 9aa0a3 c99a6c 1.1
6 0 ecd3cd d8bdb5 2b2422 b39b6c 9aa0a3 4e302a 1.1
6 0 f4f3f0 dedcd6 5e341c c9bfa4 2f3d3a
5.6 0 efebe8 dcd7d2 5e341c c9bfa4 94602f
4.9 0 dedbd4 cbc7be 23231f c9bfa4 9aa0a3
5.8 0 e3e0d9 d0ccc3 5e341c c9bfa4 2b2f2b
5.8 0 a79b86 94876f 4a3d30 c9bfa4 9aa0a3
5.4 0 cbbda6 b9a98f 5e341c c9bfa4 3c3a39
6 2 d9cba9 b9805c 2a2321 b07a45 9aa0a3 c98a66 1
4.4 0 e9e7e1 d4d0c8 5e341c c9bfa4 4d3b3a
6 0 e6e3dc d2cec5 5e341c c9bfa4 1f7a45
6 0 d6d3cd a9a59e 1f1b1b 8a4a38 9aa0a3 b3b0aa 1.2
6 2 eeede8 dcd9d1 9a6a3c 7a3d30 9aa0a3 a5614a 1
4.8 0 cfc3b0 b5a893 33291f c9bfa4 9aa0a3
6 0 f1efe9 e2dfd7 3a2a20 d6d0bd 7a4a34 8d8a96 0.8
6 0 f1f0ec dfdcd4 5e341c 6b3a2c 5a5654
6.5 0 f1f1f3 dcdbd8 5e341c b98a3e 5a3a33 c4c0b9 0.9
6.5 0 f0f0f1 d3cfc7 5e341c 8a5545 211c24 c9c5bc 0.9
5 0 d9d8d6 c9c7c3 474a4c c9bfa4 9aa0a3
6.8 0 f0ede2 e0dccf 3a2c22 b98f76 9aa0a3 a79fa0 1.1
5.8 2 dfc793 a9a59c 34302c c9bfa4 9aa0a3 b4b1ab 1.2
5.6 0 f4f3f0 e8e6e0 4d565c c9bfa4 9aa0a3 b9babb 1.2
6.3 2 e3cd9c d2bc8a 2c201c 8fa3a4 9aa0a3 b3afa8 1.1
6.9 0 c4b496 b5a586 3a3c40 5a5450 3f3836 8f8f90 0.9
6.3 0 eeeef0 c6c4c2 2c3442 d9d6ce 9aa0a3 dcdcdc 0.9
6.6 2 cdb08a b89a74 33261f ddd6c6 9aa0a3
9.9 0 f3f1ea e2dccb 8a4a26 c07a3a 9aa0a3 cbb98f 0.9
6.4 2 ddd09c c9bb88 3a3026 b86a34 9aa0a3
7.2 0 e9e8e6 c08a30 9a5a2a 9a5a2a 9aa0a3 cfc9bc 0.7
9.6 2 e0b06c b7b6b6 3a2c2a 8a5444 9aa0a3 c9b48c 1
9.5 0 e6e7e8 c9c9c8 5a3f2e a08468 9aa0a3 d2d2d0 0.9
7.6 0 ecebeb dcdbda 33262a c9bfa4 2a2222
8.4 2 f0ecee d3a02c 5e341c 8a8a80 2c2620 d3a02c 1
5.9 2 f0f0f2 e4e4e6 5e341c c9bfa4 6b4a2c d99f24 1.2
6.6 2 dcc074 a8482e 7a5230 5a4634 9aa0a3 a5482f 1
6.5 0 efeeea b89a6e 8a6a4c a9826e a8692c
5.9 0 efeeee dddcdc 2c1c1c c8b48c 9aa0a3
5.9 0 efeeee dddcdc 5e341c b9b4aa 5e2a1c
9.9 0 eeeef0 a9a59b 7a4a26 8a6448 9aa0a3 a39f94 1
9.8 0 efeeec 6a4a40 c9a45a c0924a 9aa0a3 6e5048 3.1
12.6 0 efe7d9 6e4046 5a2420 6a2a34 9aa0a3 aaa6aa 0.8
9.7 2 ecc9c8 d9b0ae 5a2a28 c9bfa4 9aa0a3 a8404a 0.6
10.6 0 efe7d2 cfc3a6 4a4440 e4e2da 9aa0a3 cfc6b0 0.6
9.8 2 f0eeef a65e42 7a4422 b9813c c79a4e a4604c 1.1
7.9 0 efeadb cfc7b3 3a2c24 c9bfa4 9aa0a3 bdb5a2 0.6
9.7 0 b7ae9e a79c8a 5a2a1c 6a3a30 9aa0a3 a59b8a 3.1
7 0 ebe8e4 d6d2cc 2a1c1e d9cfb4 231c1e
9.6 0 e0cdbb c4a94c 4a2018 5a5450 9aa0a3 d9c9b4 1.2
6.4 0 ecdff0 dccfe0 2a1c1c e6dcc4 9aa0a3 e6e2ea 0.5
9.4 0 dfe2ec cdd0da 3a2620 4a6a66 9aa0a3
6.2 0 eef0f2 dcdee0 5a2c1c 8a3c1c a4481e
7.8 2 dc9a5c c9b090 4a2420 8a3a2c 6a4438
6.4 0 eceff6 d9dce4 2a2a30 d9bd80 9aa0a3 cfd0d4 0.7
6.5 2 eed5a4 d9c090 a4642c e2d2a8 9aa0a3 d3d3d6 1.1
9.7 0 eceef2 e0c894 1f1a20 c49a58 26222a
9.6 0 f3ebdc e2d9c8 231c1a d2a456 9aa0a3 d9c8a0 1
9.7 2 eccb5c d8d2c8 7a3a1c c07a34 5a3420 d9d4ca 0.6
9.7 1 d9b874 c4a464 1c1a1c e6e2d8 1f1c1c d3cfca 0.6
6.4 0 efecea dcd8d6 1e1c1e c9bfa4 1e1c1e 6c6e74 0.9
9.6 2 ecb878 d9a868 6a3420 e8e4dc 33241c
9.7 0 f2e2cc 6a2028 6a3a20 c9d2dc 8a5c34 d0cbc4 0.8
9.4 0 eeeef0 dcdcde 4a1c18 8a7a68 9aa0a3
12.6 1 c89c5c a87c40 331a16 e2ddd2 9aa0a3 e2d3bc 3.1
9.6 0 f1ebdd d9c79c 2a2626 c9a050 9aa0a3 b09a80 0.7
6.6 0 eee7da d9d0c0 6a3a28 d6d0c4 9aa0a3 b0a698 0.8
6.7 2 d2ac84 b8946e e2e2e2 7a4a34 9aa0a3 d2cec8 0.7
6.9 2 a8964a a0603c d8cba0 7a4c34 9aa0a3 a4704c 1.1
6.5 2 e6cf9e cfb888 5a2e18 a8a294 9aa0a3 a09a88 0.9
9.6 0 ece6dc dcd5c8 5a2418 4a1e18 9aa0a3 c4bbaa 1
6.4 0 e9ebee d2d4d8 4a3428 234a3c 9aa0a3 c4c6cc 1
9.4 2 cf9a5c 7a3428 8a4a1c 4a2c20 4a2018 c9c9cc 1
6.4 2 e9e9ee d2d2d8 4a1c18 d0ccc4 9aa0a3 a06a50 1
6.4 0 d8d8de d2ab58 5e341c dadade 6a4c34
6.5 0 f0e4f0 dccfdc 8a3c18 6a8468 9aa0a3 7a4a3c 0.9
6.5 0 eee6d6 8a7a68 a4601e c08434 9aa0a3 5c5c60 0.9
9.8 0 d6dfe6 bfc8d0 33383e e2e4e6 9aa0a3 9aa0a6 3.1
6.4 2 eee3b0 d6ca96 5a2a18 c0742c 9aa0a3 8a5a3c 1.1
6.2 0 f6f6f6 e4e4e6 4a5a6a 1f7a4a 9aa0a3 7a7880 1.2
6.4 0 efeff2 dcdce0 26201f c08434 9aa0a3 5e5a62 1.2
6.5 0 eeeef2 dadade 1f1c1c 8a5a34 9aa0a3 7a6a5c 0.7
9.8 0 f4f5f8 b4b4b8 26262a 3a2c2c 6a5450 c6c4c4 0.9
9.6 0 d2c3ac b9ab95 4a1e1c dcd8cc 4a1e1c c0a47c 1
9.6 0 cfc4b2 b0a698 4a3a34 3f2428 6a5040 d3cfc8 0.7
6.5 2 ecc890 d9a470 33302e e2dccc 9aa0a3 d6d6d6 0.9
6.5 2 e6bc7c cfa564 a0501e dcd4c0 9aa0a3 cfd0d2 1
6.5 2 c98264 b56e52 4a2418 e2ddd2 9aa0a3 d4cfca 0.7
6.6 2 dfbf80 c9aa6c 33302e ded8c8 9aa0a3 b98e50 0.6
15.6 0 a9b0a2 e9e8e2 4a4a4c e6e2da 9aa0a3
8.2 2 f2eff0 cbbf9f 94602c 7a6a5c 94602c c9b48c 3.1
6.2 2 f2f0f0 8a3a24 2a2024 a4442c 9aa0a3 a4563a 1.2
7 2 efd584 a8a49c 4a2418 b98a4c 9aa0a3 9fa0a0 1.2
9.8 0 eceaea 9a9b9c 2a2020 5f3226 9aa0a3 8f9092 1.1
9.8 0 f5f5f3 d3bd8e 1f1a18 5a3a24 9aa0a3 cdb68a 1.1
9.8 1 7d5a44 5f4636 6a3420 5a3230 c98a34 a9a7a4 3.1
12.6 0 f3f4f6 8f9094 2a2428 6a4030 9aa0a3 8f9195 0.8
9.8 2 efd896 a8a6a2 7a3a22 8f5546 9aa0a3 a9a8a4 1
9.8 1 cf8c58 d8c6a4 5e341c d9d2c4 4a4f55
15.6 2 efdca0 d6c488 7a3a22 cfae62 a4623c
9.6 0 e9e2d3 cfc6b3 6b3a1e c9bfa4 9aa0a3 a7a196 3.1
9.7 0 efece4 dcd5c6 8a5526 c9bfa4 9aa0a3 c9bfae 0.75
9.8 0 f2f2f3 d6d5d4 8a5a22 c9a69a 9aa0a3
6.9 0 f1efe9 e6d9b4 3a3a3a c9bfa4 9aa0a3 c8c1b2 0.8
6.4 0 f4f2ec e6e1d3 6a3323 c9bfa4 6b3526 cdbb92 0.95
10.4 0 efe3c8 e2d2ae 5a2f1e c08a3e 9aa0a3 b9b1a2 0.85
12.2 0 cfc4bd d8cfc8 2a2422 a9674f 9aa0a3 a3938b 3.1
9.8 0 eee4d2 b98a4e 5a2418 a08a76 9aa0a3 8f8a86 0.6
12.6 0 ecdfc9 8a7a66 333033 a0522c 9aa0a3 8f8c88 0.9
9.7 0 eeedea b9b4aa 6e3a20 5e5148 9aa0a3 a5a6a8 1
12.6 1 c07a45 d9d9d2 a86a2a d9bfa4 5a1f2a dfe8d6 3.1
9.7 1 a2968c 8d8278 3a201c cfc9c2 9aa0a3
12.6 1 b99c6c 4c4038 5e341c c08a4a 2f2624 ebebea 3.1
9.7 0 e6e3dc cdb482 2a2830 d9cfb4 33303a a39d96 1
9.8 2 e0b64c a0523c 3a2224 4a2c2c 9aa0a3 a9a9a8 1.1
9.8 0 f4f3f2 c9b88e 6a3422 d0a06a 9aa0a3
12.6 0 f4f4f3 b9b4aa 6a3a20 6a4a3c 9aa0a3 b5b3ae 1
12.6 2 f3f2ee cbb78a 3a241e 5a3a30 3a241e c4ae84 3.1
9.8 0 f2f3f5 9a9ca0 7a4a26 8a4a30 9aa0a3 9a9ca0 1.1
9.7 0 efe9df b9b2a6 7a3a20 c9742c 9aa0a3
9.7 2 efdc9c 8f8a84 2f2226 7c9a7a 9aa0a3
12.6 0 c9c8c6 b3b2b0 4a4a4c d9d6ce 9aa0a3 d6d5d2 3.1
9.6 0 f0efec cfc8b6 4a1f1c 4a2622 9aa0a3 c9c4b8 0.35
9.7 0 efeeec b3b0aa 2f2624 6a3a30 a06a32 a9a7a3 3.1
9.7 0 ebe2d4 d6cbb8 a8622c d0b078 5b636c d8d0c2 3.1
9.9 0 f0f0f0 e2e2e2 5a2418 6a3a34 5a2418 a9a8a6 1.1
9.7 0 e5e2e0 c0bcb8 3a2a26 8a7a74 9aa0a3 a59c92 1.1
6.9 0 f4f3ee dcd6c6 3a2a26 3f2a2a 9aa0a3 d8c9a4 0.8
15.6 1 cdac6c 8d7c5c 5e341c a89c8c 5a4a44 4a2a28 3.1
9.7 2 efede8 d2a83c 4a2c1e 7a6a5c 9aa0a3 dcb03e 1
9.6 0 f1f0ec dad7cf 5e341c c9bfa4 9aa0a3 9a9a95 0.5
9.8 1 c2a273 a98658 5e341c c9bfa4 9aa0a3 8c7a62 2.7
9.8 5 cdb283 b2935f 5e341c c9bfa4 9aa0a3 b9ae97 3.05
9.8 1 a46a53 c9a13c 5e341c c9bfa4 9aa0a3 8d8a84 3
9.8 0 ece6d6 d8cba6 5e341c c9bfa4 9aa0a3 b7ad97 0.7
12.6 0 f1f1f0 c9a55a 3a3032 7a3a2a 4a4448
9.8 2 e8d493 d6bd76 5a2c1a e2ddd0 9aa0a3
9.7 0 f3f3f5 8f9094 33201e 4a3a3c 9aa0a3 8f9196 0.8
9.7 1 8a5d44 6d4a38 5a2a1e efece6 9aa0a3 b0aca6 0.8
9.4 2 eeaec4 f3eef0 eceaea cfc9b6 9aa0a3 f0eeee 1
9.8 1 cb9684 b98a2c 5e341c dcdad2 9aa0a3
9.8 3 d39c7a c9992e 5e341c dcdad2 9aa0a3 d2a02c 1.3
9.7 2 e8bd6a d2a656 7a1f2a e8e0d0 9aa0a3 e6c07c 3.1
10 0 f1f0f2 b9a69c 5e341c b98a7c 7a2a22
9.7 0 efe6cc 5e3430 5a2a20 4a7a5a 9aa0a3 dfd2b4 3.1
10.2 6 c4aa7b a8623f 5e2a1c a3b58c 9aa0a3 c0ab86 3.1
6.3 0 e9e6e0 cfcac0 3a2a24 c9bfa4 9aa0a3 8d8c8a 1
12.6 2 a3988c d9cdb8 a96a24 e8e2d2 9aa0a3 ecebe9 3.1
6.9 2 f2efe8 dcd3c2 6b4026 96683c 9aa0a3 c17c3d 0.85
9.7 4 efe8cf e3d9bb 5b3021 6d4630 9aa0a3 b9b2a2 3.1
6.8 0 e9e8e8 d9d8d8 3a2420 c9bfa4 241c26
6.6 0 ddd8c6 cfc9b6 25201e a8a096 9aa0a3
6.6 0 f1f1f2 6a6a70 b8a273 dcd8cc 9aa0a3 a8937a 1
6.4 0 f2f2f3 5f4438 5a3a22 d4cebc 9aa0a3 a9916c 1.2
9.7 1 c9ad76 e3dccb 8a4a26 cfa044 8a4a26 efeeec 3.1
9.8 1 c7aa72 8f8474 3a2424 e6e2d8 9aa0a3 b0b0b0 1
9.8 2 efdca2 d9c68c a4682a 4a4046 9aa0a3 c9c0a8 0.9
6.4 0 eceae8 cfccc8 3f2a30 c9bfa4 3f2a30
9.7 0 f3f2f1 a86038 6a3018 a07060 9aa0a3
9.7 0 f4f3f1 dddad5 5a2620 7a4438 4a2226
12.6 1 cdb27a a89468 3a3534 ded6c2 9aa0a3 b5b0a6 3.1
15.6 0 ebe6dc c9b9a8 2f2c2e b9a08c 9aa0a3 8f8b86 1
10 0 dcdde0 b9babd 3a2c28 5e5a58 3b2723 9b9b9c 3.1
9.6 0 f3f2ee dcd6c8 46291f 5a443a 8a5226 ddd5c4 3.1
9 0 f2f3f3 c9cac8 5a3524 6b4a3c 9aa0a3 c3c1ba 0.95
9.4 2 f4f4f1 c99c3c a8692c a56f5c 4a2622 d8a93f 0.85
6.6 2 f3f4f4 a98f72 3a2a22 c9bfa4 9aa0a3 b79c7a 3
9.7 0 efd6bf cbb49c 8f5626 3f8a66 9aa0a3 b0aaa2 0.8
9.8 0 f0f1f2 c9c9c8 5a221a 6a463c 9aa0a3 dcdcda 3.1
9.7 0 efeadc dcd5c3 2a1f1e 6a3226 9aa0a3 d6ceb8 0.8
9.7 0 e7e8e8 b3b5b6 6a3a20 d6d4cc 9aa0a3
9.7 0 eee6d3 a4654c 2f1f1c 9a5c48 9aa0a3 a39e94 0.7
9.8 0 f1f1f1 d9d8d6 3a2620 a47a62 9aa0a3 5a4a58 0.9
9.7 0 eeeff0 b9b4aa 3a2c28 8a7a70 9aa0a3
9.7 0 dcbfa4 b9a48c 33303a 6a4238 33303a c4b6a0 3.1
9.7 0 eeeceb c9c4be 3a2a38 5a4a4c 4a3230
12.6 0 e6d6c4 c0896c 2a2228 b9822c 9aa0a3 eceae7 3.1
9.9 0 efefef c79a30 33201c d2cdc0 9aa0a3 85797a 0.9
9.7 0 f2f3f5 8f8f90 5a2818 d29a4c 8a4a24 8a8b8c 3.1
12.6 0 f3f3f1 bfae98 7a4826 c08a4a 9aa0a3 bfae98 1
9.7 2 f3f3f2 d6b24c 3a221c 7a4a30 9aa0a3 d9c9a0 3.1
9.2 0 b9b4aa a59f94 5a332a 8f8a82 9aa0a3
9.6 1 b87c66 e9e7e3 7a3a1e e6e4de 9aa0a3 8f8a88 3.1
9.8 0 f1f0ec c99a2c 5e341c e4e2da 5a2a22 a5a3a0 3.1
12.6 0 f3f3f3 d5d3d0 3a2a26 d8d4cc 33282a b5a596 1.1
9.7 0 e9dcc6 d6c6ab 4a2a1c 5a4038 9aa0a3 cbbda2 3.1
9.7 2 f1f0f0 b9babb 7a3c22 a4b0a0 9aa0a3 c0a258 1.2
9.7 2 efedf0 d8d5d6 1f1a1c c9bfa4 9aa0a3 d9ac3c 1.1
9.8 0 f0ebe2 d2c8b6 b0822c 7f8a92 9aa0a3
12.6 1 b8745a 9a6450 5a2c22 f0eeea 4a2a26 cdc4b0 3.1
12.7 3 b0573f cbbd9a 2f2a26 cbbfa6 9aa0a3 b79a3c 2.9
13 2 ecd99c d9c68b 3b1d18 e4e0d6 9aa0a3 b7ae9a 0.9
9.4 2 ead38f e4cd8b 2e201c 6b3026 9aa0a3 cfc5ab 0.9
9.6 2 f0efec dcd9d2 5b3420 6a4c3a 6e4a32 a9674c 3.05
12.6 0 ebe6d8 8a4038 6a2a22 e4e0d6 8a3a26 8f8f92 0.8
12.6 0 e7dec9 d8cfb8 5e1f1e 6d2f36 9aa0a3 d9d1bd 3.1
9.6 2 efdf9f b9b2a2 4a1d16 9a5a44 9aa0a3 a8a296 0.8
9.5 0 f6f5f2 d9cda9 c7a673 c9a378 9aa0a3 cdbf9c 0.8
9.4 0 eceae4 8d8984 1d1a1b cfcac0 9aa0a3 b6ada0 0.9
9.6 0 f1f0ec b8b2a8 6a2e1c a8584a 9aa0a3 b4a894 0.8
12.9 1 a85c42 cfcac0 9a5a22 c9bb9c 9aa0a3 a9917c 0.8
12.9 1 b06a4e b9b5ab 8a4a22 c9bb9c 9aa0a3 a5a5a2 1.15
12.6 0 f3efe6 d6d0c4 3d4347 cbc6ba 2f3a48 8f9294 1
9 0 f5f4f0 aaa69c a86c2a 7a5442 9aa0a3 dcdad2 0.5
9 0 eff0f6 b9b4b0 5a1f24 cfd0d2 9aa0a3 d5d6dc 0.7
10 0 ded5bf cfc4a8 3e2a20 8d8a72 9aa0a3 c6bba0 0.8
6.5 0 eef0f0 a5593c 5a5a58 c9bfa4 b08a4e
9.7 2 e6cf9f 8f4a34 54241c 4d4a4a 4a3830 cdbfa2 1
6.4 0 efe5c9 ece6d6 e6e6e2 e2ded2 9aa0a3 d2bd92 1
8.9 2 eef0f3 d9dbde 4d2c1e 8a5a44 9aa0a3 c8932e 1.05
10.2 0 d9ceb2 c9bb98 4a3526 7c6a58 9aa0a3 cfc3a4 3.1
9.7 0 b5a78e a3957d d9d9d8 3f6a54 9aa0a3 8d8b88 0.9
12.6 2 e9dfda d6c8c2 1f1a1c cfc29c 9aa0a3 7a2630 0.9
9.7 0 f3f2f4 dcdade 4a3a34 4a4442 9aa0a3 a9a6aa 0.6
4.9 0 b9aa93 a5967f 5e341c c9bfa4 5f7f9c
12.6 2 f2f1ee c99a34 2c2a2a c9a45a 2a2a2c c99a34 1
9.7 0 a9a9a8 8f9090 3a3230 c0a47a 9aa0a3 8a8a88 0.8
12.6 2 e9d6a8 b7a98a 8a3a1e cc8038 9aa0a3 97928a 3.1
9.8 0 f3f3f2 a5825c 33241e 3a2a26 241e1e b0a08c 1
9.6 0 f2f2f0 a4835e 7a4724 4a2c20 9aa0a3 a98760 1
9.7 0 f3f2ef cfc9bf 8a5a34 c79a5c 9aa0a3 d9d5cd 3.1
15.6 1 cbb48c a7b4c4 3f4448 d08a34 9a6328 e6e0d2 3.1
12.5 1 c9ad7e b5a888 94602a 5e4a40 94602a ebe8e2 3.1
6.4 2 d9a066 c08c58 3a2a24 8a4c34 9aa0a3 c9c4ba 1
6.3 2 d9c690 b9a878 4a2c20 4d6a50 9aa0a3 8d8478 0.6
12.7 0 f4f4f4 a5a7a8 5a2c18 6a3a24 9aa0a3 9b9c9c 1
9.6 2 e3c793 c9ae7c 2a2020 3a423c 9aa0a3
9.7 0 efeef0 dddbdc 6a2a20 c9bb92 9aa0a3 6e5a4c 0.9
12.6 0 bdb9bc a9a5a8 5a2c20 cfc4a2 9aa0a3 a99e8c 1.1
12.6 0 f1f1f0 c6c6c4 5e341c c9bfa4 9aa0a3 9a9a95 1.1
9.6 0 d9ccb2 c9ba9c 5e341c c9bfa4 9aa0a3 cfcdc6 3
9.6 0 e9e9ee cfcfd6 5e341c c9bfa4 9aa0a3 a89a80 0.8
9.6 1 b9806a c9927b 5e341c 2f6b4a 9aa0a3 e4ddd0 3.1
12.6 0 d9cfc2 b9ae9f 3a2a26 c9bfa4 9aa0a3 b09a8a 1
9.8 2 e3d6bd cfc4ae 2f2826 b0a48e 4a1f1e 9a5648 3.1
6.9 0 eceaea a9a7a6 3a1f1c 8a3a2a 8a4a2c 3f3f4a 1
9.8 1 94694e 7f5a44 7a4a34 cfa060 9aa0a3 c0b7ac 1
9.7 0 ece5d6 8f8d90 3a221e c9964a 9aa0a3 a09a96 0.8
12.6 0 f4f3f0 c9c3b6 6a2e20 b98a4c 5a2a22
12.6 1 b5563e c9c3b8 777a7c d9b98a 4a2c26 a7a6a3 3.1
12.6 1 a94a3e 9a9a9a 17161a d9c08a 9aa0a3 8d8e92 3.1
12.7 2 f3f2ee c9962f 5e341c c9bfa4 9aa0a3 c9962f 0.7
9.6 0 f1f0ec b9b4aa 5a3018 c9bfa4 9aa0a3 9a9a95 0.8
9.6 0 f4f3ef 7c3a2a 5e341c c9bfa4 9aa0a3 6b4a33 0.5
9.7 0 e6d5b2 d6c39c 3a2c24 e2dccf 9aa0a3 b0ab9f 1.6
13.4 2 e2bd74 c89d50 5e341c c9bfa4 9aa0a3 b99a62 0.5
9.5 0 ebe6da d8d1c1 4a4a42 d3c9b2 9aa0a3 a08a70 0.95
9.4 2 edeae6 d6c27a 4a261f a08260 9aa0a3 dcc980 3.1
9.6 2 eddfb0 8f3a34 402632 d9d3c4 402632 a8926e 3.1
15.6 0 ecebe8 cfccc6 7a4a28 8a5648 6a6a6c d9d6d0 3.1
12.4 2 d98a63 e8e4da 4a1a1c e9e6df 9aa0a3 d6cfbd 3.1
9.8 0 f5f4f0 c9962f 5e341c c9bfa4 9aa0a3 8b8a86 3
9.6 1 cf9470 d9d2c6 4a2f22 d3a83c 9aa0a3 eceae6 3.1
9.6 10 f3f2ee d9d5ca 5e341c c9bfa4 9aa0a3 b08a5e 3.1
12.6 0 eee9da cdbf9c 5e341c 7a5a4c 5a2c28 cfc7b6 3.1
9.6 0 e3c9ae e8ddcc 6b3420 d8cdb2 7a4326 9b9285 3.05
12.7 1 b8704a d9d4c8 6a3820 c9a13e 9aa0a3
9.7 0 f5f6f8 e2e2e2 9a5f2b c9bfa4 9a5f2b b9b5ae 2.9
9.6 0 eceaea d6d4d2 5e341c c9bfa4 7e4a26 7d7470 3
9.6 0 f6f6f7 e4e2e0 7a431f c9bfa4 9aa0a3
9.6 0 f0eff0 dedcde 2c2a30 4a4850 9aa0a3
9.8 0 e6e2ea d2cdd6 33262c b08a8c 9aa0a3 7d7886 1.2
8.8 0 ecdfc4 d6c8a6 5a5450 cfd2c4 3a5a86 6a4c52 1
9.4 2 f0dfb0 9a3030 3a2624 d9d2bc 9aa0a3 d8cdbb 1
9.7 0 f4f4f6 d9b04c 5e341c d6a63c 9aa0a3 4a3440 3.1
9.7 0 f1efe9 cdc6b4 4a2a1e c08a5c 9aa0a3 dcd7c8 3.1
9.7 0 eeecea c98a3c 4a2a20 8a9a9c 9aa0a3 c0beba 0.8
9.8 0 eceaea b3a48c 3a1f1c 7a5444 9aa0a3 c0b094 3.1
9.7 0 e9e5df cfc9bf 3a2620 c08a70 d9982c b3ada2 0.6
12.6 1 a8644a cfc8ba 3a3234 e2ded4 5a5e68 d9cfb8 3.1
9.8 0 f3eeee dcd5d4 4a2020 9a6a5a 9aa0a3 d3c9c8 1.1
9.7 0 f0f0f0 8f9190 8a4422 9a5a40 9aa0a3 a3a5a4 3.1
12.6 0 ededec dddad6 8b8f92 e4e0d6 9aa0a3 b3b3b2 0.9
9.8 0 ece3cc d9cfb4 4a2c20 6a4a3c 9aa0a3
6.2 0 f1f0f0 e2e1e1 2f6aa8 c9bfa4 8b8f94
10.6 0 f3f2ed a9a79d 4a2a1a 7a4a30 9aa0a3 d3cfc5 3.1
9.5 0 f6f5f2 a39e94 4a2618 5d3626 9aa0a3 a5a097 1
9.9 1 b4604a e6e1d5 1f2c42 7a4a2e 9aa0a3 bdb6a6 0.7
9.7 1 a97c55 e6e4dd 5e341c c9bfa4 9aa0a3 ece9df 3.05
12.7 1 d2bf92 c9c2b0 2b2c2e d8cfb6 9aa0a3 c3beb2 3.1
12.5 2 f1ece4 cdb296 a8672a 9a5a2a 9aa0a3 d9c4a2 3.1
12.6 0 f0efec dcdad4 4a2a20 b99a4e 8f9296 cfccc4 3.1
9.7 3 b0694a a5674c 5e341c c9bfa4 7f8488 a8694c 3.1
12.6 0 f1efec 8c5a48 5e341c c9bfa4 9aa0a3 6e5046 3
12.4 0 f0efec bfb29c 3a2620 c69a52 d8d8d6
12.6 2 efcf9e b9692c 5e341c d29a3c 9aa0a3 6d5f5a 3.1
12.5 0 d9d5cf b9b3a9 5e341c c9bfa4 6b665f c1b8ab 3.1
9.8 0 dbe4f0 e9e9ea 6a1f1c a04a2c a4702a dccfb6 3.1
9.4 2 f2f2f3 d9d8d4 5a3a24 5a4436 9aa0a3 d9b34a 1
9.8 0 f3f3f3 a9a8a4 6a3a22 6a4a3c 9aa0a3 b5b0a8 0.9
9.7 0 f0ebda cbb88c a9782c 8a4c30 9aa0a3
12.6 0 efeae0 9f9b95 a4702c c79a4a 9aa0a3
12.6 0 f4f4f4 d2cec6 a9762c c08436 9aa0a3
9.8 0 f3f3f5 b3a498 b97a34 b06c30 9aa0a3 c4bab2 1
9.6 0 f2f2f4 d9d9da 5a2e1c d6d3d0 9aa0a3 8f8896 0.6
9.8 0 eee4cc d0c1a0 6a3a28 e2dccb 8d7558 c4b9a2 3.1
12.6 0 f2f1ee c9b08c 6a4a3a e0d6c2 9aa0a3 a9a299 3.1
9.6 0 f3f3f2 d8d6d0 4b2415 5a2f26 9aa0a3 a6a49e 0.8
9.6 2 e3aa62 d09650 5e341c 5a2f26 9aa0a3 a48f86 0.9
9.6 2 e3aa62 d09650 5e341c 5a2f26 9aa0a3 a48f86 0.6
9.7 1 a56a55 8f4634 5e341c c9bfa4 9aa0a3
9.6 0 bdb4a8 a89f93 2b2624 cfc6b6 9aa0a3 b3aa9d 3
9.8 0 e9e2e0 c9bfae 3a221a d8d3cb 9aa0a3 dcd7d2 3.1
9.5 0 d9cfc8 c2b6a8 9a5a1c d5cfc4 9aa0a3 cbc2b8 3.1
7.4 0 d9d7d6 c5c3c2 94641c b99a92 9aa0a3
9.7 0 f5f3ee cdbfa4 6b4327 7d573a 7a5030 cdb893 1
7.6 0 efe7cf c9bfa6 7a431f b9bcc0 9aa0a3 cbbb9a 0.8
7.8 0 e9e5dc d8d2c6 8f5a26 cfa95a 4a6180 b9b1a2 0.5
9.8 0 efe8d8 c9b48e 4a2c1c 9c7048 9aa0a3 cdbf9f 0.9
12 0 f5f5f6 c9c9cc 4a2a1c c9bfa4 9aa0a3 b9babd 0.7
9.8 2 8c4a3f ecebe8 b0732c e6e2da 9aa0a3 a4584c 3.1
9.9 0 f3f3f3 a5a5a6 5b2f1c 6b4638 9aa0a3 8f9194 1.1
12.6 2 efe0c0 c98f4e 3a2018 d2a79a 9aa0a3 e2d0aa 3.1
12.8 0 f4f3f0 cfc4ac 8a4d1c 8a5a38 94531f cbc4b2 1.1
9.8 0 efece4 c9c2b4 8a4f22 c08648 a8692a a9a6a0 0.9
9.6 0 efedec dddad6 4b2415 c9bfa4 241d1d
9.6 0 ddd8cc cbc4b6 2b1c17 c9bfa4 9aa0a3 b5aca0 0.9
9.2 0 e9e8e8 dddbd8 241c1c d6d4ce 9aa0a3 6d4b46 1
9.7 3 d6c9b2 cdb59c 5e341c c9bfa4 8a5227 cfae98 3.1
9.6 0 f3f1ee d6d0c8 2b1c17 c9bfa4 4d2724 5d4a48 0.5
9.3 0 f3f3f3 a9a39a 4a2018 6e4034 9aa0a3
9.4 0 e8e7e6 d2d0cc 2a2020 4d6a58 9aa0a3
9.7 2 ecd584 f4f1e6 5e341c a9aab2 4c2422 a9a39b 3.1
9.7 0 f0e5d2 7b4a3c 4b2a20 c9bfa4 9aa0a3 b49a86 2.5
9.6 0 f4f2f0 dcd8d2 5e341c c9bfa4 9aa0a3 bdb9b3 0.9
9.7 0 f5f3f2 8d8680 7a431f b98045 9aa0a3 b5b1ab 0.8
12.7 2 d9b892 b3a391 5e341c c08a52 9aa0a3 dcc99e 3
9.6 1 b39069 9d7c58 6b3417 c9bfa4 9aa0a3 c9c4b8 0.7
9.6 10 f1f0ec a98a66 4b2415 c9bfa4 9aa0a3 b08f6c 3.1
9.5 0 f3f2ef dad8d2 4d2016 9aa0a4 9aa0a3 5b626e 0.8
9.6 0 ecebea d8d6d2 4a201a d9d1bd 9aa0a3 c1bfba 0.7
9.5 0 efeeea dcd9d2 5e341c cfccc3 241d1d
10.4 0 e6dfd0 cfc6b3 4a2618 8d6d5c 9aa0a3 bdb5a5 0.8
9.6 0 f3edea d9d2ca 5a2418 d9d4c8 9aa0a3 c9cac6 1.2
9.9 2 edd6a2 dcc592 5e2a1c dcd8ce 9aa0a3
6 0 eeeef0 d9d9dc 5e341c c9bfa4 15181b
12.4 2 ecd79a ddc88a 5e341c e2ddd0 7a4a24
9.7 0 f2f0ee d9d5d0 7a4020 5a2c2a 9aa0a3 d2ccc6 1.1
9.6 0 f1f0f0 dcdad8 3a2620 c99a3c 2c1a1e dcc89c 0.8
9.8 2 efe6d6 cdb48e 4a2a1c 8f5f52 9aa0a3 d9b98c 3.1
9.7 0 dfdfdd 8d9096 6a2a1c d6d8dc 9aa0a3 777a78 3.1
9.7 0 f5f4ef c9bd9e 4d2618 a69a8a 9aa0a3 c9b78e 1
10 0 d5cdbd b8ac96 6e3d1f 8a5a34 9aa0a3 cbbfa9 3.1
9.8 0 ebdfc6 8a4a36 4a261b 6b3a2a 5a3022
9.6 0 e9dcc0 d5c39d 7a4a22 75545a 9aa0a3 c7b792 0.6
10.2 0 d8d4ca c9b78a 5e341c c9bfa4 54585e 6f7276 3.1
12.8 0 c9c4b9 b1aca2 5e341c e3e1da 9aa0a3 8f8e8c 3.1
10 1 a06f5a d6cfc4 5e341c c9bfa4 2f343c 8a8680 3.1
12.6 2 f3efe8 dcd6ca 4a3a30 c9bfa4 5a4a42 c07a4a 3.1
6.2 0 f2efe6 bdb7ab 7d5227 c9bfa4 9aa0a3 c9c4b8 0.5
6.4 2 d3bd80 8d8a84 2f2b29 c9bfa4 9aa0a3 6f6d6a 1
6.9 0 dcdcda 8b8d8e 1f1c1b c9bfa4 9aa0a3 9a9c9d 1.1
9.8 2 e0cb97 7b2f28 2a2322 c9bfa4 9aa0a3
9.3 0 f1f0ee a6a6a6 5b2c17 8a5a4c 9aa0a3 c5c4c0 0.7
9.1 0 e4d8d4 c9beb8 3a2620 8a5550 9aa0a3 b7aca6 0.7
6.5 2 dcc684 c98a3c 5e341c c9bfa4 7c7f82 a09a8c 0.9
9.7 2 efcf9f cf9c3e 5e2a18 b98a7e 9aa0a3 9b9a98 0.9
10 0 f1f0f0 d2a24a 3a2422 d8b25c 2c1d1e 8f8d8c 0.8
9.6 0 eeedea 9d9b97 3b2a22 c9bfa4 9aa0a3 d7d4ce 3.1
9.4 0 ead6ac cfc6b4 4a2a1b a98350 9aa0a3 b9b0a0 0.8
6.9 2 ecd9a2 c98f7c 5e341c c9bfa4 d7d7d4 3c3a3b 3.1
6.4 2 dcbd8c 8f8f90 7a4a22 3f3432 9aa0a3 9a9b9c 0.8
9.9 0 efe2cf 9c938a a5651f b06a24 9a5e22 8d8c8a 0.5
12.8 0 cfc0ab b3a694 35302f efeeea 4b4f52 a8abad 3.1
12.8 2 dfb184 cfa074 2f2a2a eceae6 9aa0a3 7f8a86 0.8
13 2 dcbb8c cfc3ab 4a3326 ece8df 9aa0a3 c9bba0 3.1
5 0 dcd8ce b9b2a4 5c5a56 c9bfa4 9aa0a3 b3ada0 0.7
9.4 3 a8624a c9b39a 4a3a34 6a5a50 9aa0a3 93a552 3
12.4 0 efece6 c9a48c 4a2f28 a9654e 3f2c2a
12.4 2 ecd2a4 d9c49c 3a3a3c e6e2d6 3c3d42
6.6 2 7d3436 d9d2ca 8a5226 ece9e0 e9e8e4 a9a6a0 0.9
9.5 0 cdb596 dad2c4 55504a e6e2d4 c9c9c6 a5a6a8 3.05
9.6 0 d3d1cd bdb9b3 4a4540 ecebe6 4c4d50 e2d9c4 3.1
6.7 2 c4dccb dfe6df d3d6d6 c89448 9aa0a3 58a89c 3.05
6.6 2 dea57c b9a48e 4a3a30 a9824e 4b4440
9.5 2 f1f2f2 a98a72 3c3a38 e9e7e0 56524e a98a70 3.05
9.6 0 c6c4bc b3b0a8 3a3c40 d39a4c 34383f
9.4 2 dcd9d0 c6c1b6 6a6a68 e6e3da 8c8e90 d3a05e 3.05
9.7 2 dfe29a 8a5a4a 5a3528 7a4a3c 9aa0a3 a08a78 0.9
10.2 0 eceae6 5a5654 3c3f44 5f86a8 e6e5e1 5f5b58 3.1
9.6 2 efeeea a8745a 4a2c20 5a3a2c b5b7b6 7d4a68 3.05
9.6 0 e6dfcf d3ccbc 4a4648 d9d7cf 9aa0a3 8f9492 1
12.7 1 b0614e e6ddcc 5e341c c9bfa4 9aa0a3 c9c4bb 3.1
12.7 0 d9d5cb a5765c 5e341c c9bfa4 9aa0a3 f1f1ee 3.1
6.4 0 f3f2ee c9c5ba 3a3a3c e2dcc6 9aa0a3 e2dfd6 0.9
6.2 0 efe9df 7f5442 9a6232 e4dfd3 9aa0a3 8a6246 1
6.4 2 e2ad84 d6d3c8 1f3528 7a5548 9aa0a3 c9b9a4 0.8
6.4 0 f4f3ef cf9c62 5a3626 d5cbbb 9aa0a3 dcd7cc 0.7
6.4 2 f4f3ef e4e0d6 5a3626 d9b98f 9aa0a3 b9835a 0.9
5 2 a5652f 6f4a2c 3a2a20 c9bfa4 9aa0a3
15.7 0 f3f1ea dfc9a0 4a4a4c b98a5a 3f5a54 a9adb0 1
6.1 0 ecebe6 77807c 2c3c3c d3a93c 2f4446 b9b8b2 0.5
6.4 2 eeebe2 b88a63 5e341c c9973d 9aa0a3 b98f6b 0.9
6.2 0 c8c394 c3c2be 4a4d4c c08a3e 9aa0a3 b9b6ae 1
6.5 2 d79a3f ebe8e0 3f423f eceae4 9aa0a3 dad5c9 1.2
6.6 0 f3f3f1 a5a4a0 2c2a2a 5a4238 4a342a 9fa09f 0.9
6.7 2 f1f0ea d79b3c 1f5235 e4e3dc 9aa0a3 c98f3d 0.95
9.7 0 eceded dcc06a 5e341c b98a4e 9aa0a3 54514f 3.1
6.7 2 ead9b8 d0a47c 3f4a44 d8d2c4 9aa0a3 c1782e 1
15.6 1 d3c09a d9d6cc 5a3018 b98a4e 2f4a38 d8d5cd 3.1
6.9 0 a9c4e4 ddd3cc 7a5430 b98040 6e4a2a d3cbc4 1
9.8 0 c9ab97 d8bfae 2b2a2c c08a48 9aa0a3 b9a08e 0.6
10 0 f1f3f4 d6b06a 4a3226 6a4a34 4a382c
13 10 ebe4d8 d9cdb8 5e341c b9a78c 8d8f90 c9a183 3.1
5.2 0 ece5d3 ddd4bf 3d2a22 5a4034 9aa0a3 b49d7c 0.9
9.4 0 e8e3d6 dcd5c4 3a2a24 7a3340 9aa0a3 a39c90 0.7
7.4 1 cdb184 d6d3ca 9c6f38 d6d6d2 9aa0a3 8b8f95 3.1
7.4 0 c6c0b2 cfc9bb 3a3f44 8d8a82 2f4444 a39d90 0.5
7.6 2 75393a e6e3dc 4a4b4c d8d8d4 74787c b0906a 1.1
6.8 0 e9e4da d9d3c7 4a4a50 8c8a86 9aa0a3 b99a80 0.8
6.9 2 dfab62 8a5a44 3f4446 cf963f 9aa0a3 8a7c6e 0.9
6.7 2 e3c67c 8f949c 4a4f52 c99a45 9aa0a3 d9b765 0.4
10 0 eeeef0 e4e2de 4a5050 b9854a 6a7672
12.6 0 d9c4a8 cdb798 4a4a4c e4e0d6 9aa0a3 7d5f4c 1.1
10 0 a9d2c2 ddd0b2 8a6a48 8d7f70 9aa0a3 cfc4b2 0.9
7.8 2 cf8f92 d8a3a5 4a4d50 eceae4 9aa0a3 66696b 1.1
7.2 2 58b9b4 58b9b4 6a4a40 7d5d50 9aa0a3 7a4a3a 0.8
15.6 0 d6d0c4 c6bfb1 4a4a4c e2dfd6 7a3528 b3aa9c 3.1
15.7 2 e3bd45 c9a23a 4a4a48 5f4a3c 4a4444 a8503c 0.9
15.8 0 aea79f 9e978f 3a3634 dfddd6 9aa0a3 b7ad9c 3.1
9.6 0 d8d4cb d3cfc5 2a2a2c e2e0da 9aa0a3 75777c 0.8
15.8 0 b9b3ac aaa49c 37322f e4e2dc 6f8494 e4e4e3 3.1
15.8 0 a9a29a 9b948b 33302e e4e2dc 5f4031 e6e4de 3.1
8 1 b77f69 efece4 3b2a22 c9bfa4 9aa0a3 a8a399 0.7
4.8 0 f1f2ee cfd2cc 4a4f4a c9bfa4 9aa0a3 8f928c 0.5
7 0 eeeeec d8d9d8 5e341c c9bfa4 9aa0a3 c6c8c8 0.8
3.7 0 d5d3cf cfcdc8 5e341c c9bfa4 b4b5b6
7.2 0 eceef2 e0e0e0 6a2f22 7a3a2a 4a4744 c3a78d 0.9
9.8 0 c4c5c9 b4b5b9 5e341c d4d5d8 c9cacb 9a9ba0 2.7
7.8 2 dcb183 eae4d8 5e341c c08c46 4a5055 d9cdb8 0.5
7 0 e9e7e1 d9d7d1 3c4046 55595f 4b4f55
3.5 0 eceef0 e2ddd2 5a3a2a c9bfa4 9aa0a3
7.2 2 5f93d6 a9d0e8 8a4a30 d0a052 9aa0a3 cfcac0 0.5
7.4 0 eef0f3 e6d09a 5a3018 e6e4de 9aa0a3 cfcac0 0.6`.split('\n').map(t=>{const [al,a,p,m,d,e,c,z,h]=t.split(' '),X=t=>hex('#'+t);return{lad:!!(a&1),vivo:!!(a&2),zp:a&4?1:a&8?3:0,alto:+al,pared:X(p),marco:X(m),mad:X(d).map(v=>Math.max(v,54)),per:X(e),coch:X(c).map(v=>Math.max(v,86)),z:z?[+h,X(z).map(v=>Math.max(v,h>1.6?112:66))]:null}});
export function casas(){
 let buf=new Uint8Array(1<<20),n=0;
 const pon=(...v)=>{if(n+4>buf.length){const b=new Uint8Array(buf.length*2);b.set(buf);buf=b}for(let i=0;i<4;i++)buf[n++]=Math.max(0,Math.min(255,Math.round(v[i])))};
 const col=(c,a)=>pon(...lin(c).map(v=>Math.sqrt(v)*255),a),est=new Map();
 // estilo de la finca, común a todos sus volúmenes. era: 0 antes de 1955, 1 hasta 1995, 2 después
 const estilo=(id,era,F)=>{let e=est.get(id);if(e)return e;
  const r=k=>azar(id*.731+k*3.17),pos=DON.filter(d=>Math.abs(d.alto-F*3.1-.3)<(F>3?4:1.7)&&!(d.lad&&era===0)),de=pos.length>20?pos:DON,suave=de.filter(d=>!d.vivo),d=(F>3||r(40)<.76?suave:de)[Math.floor(r(1)*(F>3||r(40)<.76?suave:de).length)],claro=Math.min(...d.pared)>205&&!d.lad;
  const cp=d.vivo?d.pared.map(v=>v*.74+.26*200):d.lad?d.pared.map(v=>v*.85+.15*190):d.pared;
  e={d,r,era,gasto:Math.min(1,[.45,.25,.05][era]*(.4+1.2*r(44))+(r(45)<.12?.35:0)),col:lin(cp),lateral:d.lad||!claro&&r(2)<.6?lin([236,233,226]):lin(cp),
   zoc:d.z||(r(3)<.5?[.55+.5*r(4),PIEDRAS[Math.floor(r(5)*4)]]:null),
   zt:d.zp||(d.z&&d.z[0]>1.6?(r(6)<.14?1:0):r(6)<.34?1:r(6)<.52?2:0), // zócalo: 0 liso, 1 placas de piedra, 2 azulejo, 3 ladrillo
   volada:r(7)<[.55,.45,.2][era],arcoP:r(8)<.18,arcoA:F<4&&era<2&&r(9)<.08,
   balcon:F<4?(r(10)<.3?2:r(10)<.72?1:0):r(10)<.45?1:r(10)<.75?2:0,balaustre:era>0&&r(11)<.09,corrido:r(12)<.11,
   abajo:r(13),arriba:r(14),wB:1.05+.3*r(15)+(era===2?.2:0),wV:(era?1.1:.95)+.35*r(16)+(F>3?.15:0),hG:1.45+.65*r(17),wG:1+.4*r(18),
   coch:r(20)<[.22,.42,.5][era],aire:r(21),toldo:r(22)<.07?TOLDOS[Math.floor(r(23)*3)]:null,tex:d.lad?1:0,
   // avisos: 1 imposta en el primer piso, 2 en todos, 4 cornisa, 16 pilastras, 32 bajante, 64 cables (8, azotea, se pone en cada pared)
   band:(r(24)<.72?1:0)|(F>2&&r(25)<.35?2:0)|(r(26)<.8?4:0)|(r(27)<.07?16:0)|(r(28)<.4?32:0)|(r(29)<.7?64:0)};
  est.set(id,e);return e};
 // tipos de hueco: 0 nada, 1 ventana, 2 puerta, 3 cochera, 4 escaparate, 5 puerta de balcón. Avisos: 1 arco, 2 marco, 4 reja pintada
 const reparte=(S,{L,F,k,tienda,sinBal},w0)=>{
  const r=j=>azar(w0*.613+j*2.39+L),H=[],atras=k===3,nU=Math.min(60,Math.max(1,Math.round(L/(2.9+S.arriba)))),nG=Math.min(60,Math.max(L>3.5&&!atras?2:1,Math.round(L/(2.8+.9*S.abajo))));
  const wg=L/nG,wu=L/nU,pd=k===1?Math.min(nG-1,Math.floor(r(1)*nG)):-1;let cd=-1;
  if(k===1&&S.coch&&wg>2.75&&nG>1){cd=pd+(r(2)<.5?-1:1);if(cd<0)cd=pd+1;if(cd>=nG)cd=pd-1}
  for(let c=0;c<nG;c++){const q=j=>r(10+c*7+j),o={t:0,c,fl:0,cx:(c+.5)*wg,hw:0,y0:0,y1:0,a:0,pe:0};H.push(o);
   if(c===pd)Object.assign(o,{t:2,hw:Math.min((nG===1&&L<3?1.05:1.2)/2+(S.era===0?.08:0),wg*.4),y1:2.4+.2*S.r(30),a:2|(S.arcoP?1:0)});
   else if(c===cd||(L>16&&k===1&&S.coch&&wg>2.75&&q(1)<.1))Object.assign(o,{t:3,hw:Math.min(1.25+.25*q(2),wg*.45),y1:2.55+.15*S.r(31),a:2});
   else if(tienda&&!atras&&wg>1.6)Object.assign(o,{t:4,hw:Math.min(1.5,wg*.41),y0:.3,y1:2.6,a:2});
   else if(q(3)>(atras?.55:k===1?.05:.14)&&wg>1.35){const ch=atras||q(4)<.13,h=ch?.7+.4*q(5):S.hG,y1=ch?2.35:2.5,vol=!ch&&S.volada;
    Object.assign(o,{t:1,hw:Math.min((ch?.6+.3*q(6):S.wG)/2,wg*.33),y0:y1-h,y1,a:(atras?0:2)|(vol?0:4),vol,pe:q(6)<.55?.2+.6*q(5):q(5)<.5?1:0})}}
  const dr=S.r(32)<.5?0:1;
  for(let fl=1;fl<F;fl++)for(let c=0;c<nU;c++){const q=j=>r(200+fl*61+c*7+j),o={t:0,c,fl,cx:(c+.5)*wu,hw:0,y0:0,y1:0,a:0,pe:0};H.push(o);
   if(wu<1.3||q(0)<(atras?.3:k===2?.1:.02))continue;
   const bal=!sinBal&&k===1&&wu>1.75&&(S.balcon===2||S.balcon===1&&(nU%2?Math.round(Math.abs(c-(nU-1)/2))%2===0:nU===2?c===dr:(c+dr)%2===0)),pe=q(1)<.7?.12+.75*q(2)*q(3):q(2)<.55?1:0;
   if(bal)Object.assign(o,{t:5,bal,hw:Math.min(S.wB/2,wu*.32),y0:.04,y1:2.25,a:2|(S.arcoA?1:0),pe:pe*.85});
   else{const ch=atras&&q(4)<.5;Object.assign(o,{t:1,hw:Math.min((ch?.65:S.wV)/2,wu*.36),y0:2.3-(ch?.8:1.38),y1:2.3,a:(atras?0:2)|(S.arcoA&&!atras?1:0),pe})}}
  return{H,nG,nU,wg,wu}};
 // escribe el reparto en la textura: cinco colores de la finca y dos valores por hueco
 const muro=(S,o,w0)=>{const R=reparte(S,o,w0),I=n/4,at=o.k===3,z=at?(S.r(41)<.45?[.4+.7*S.r(42),PIEDRAS[S.r(43)<.5?1:3]]:null):S.zoc;
  if(z)col(z[1],z[0]*60);else pon(0,0,0,0);
  col(S.d.marco,(at?0:S.band)|(o.plano?8:0));col(S.d.mad,255*S.gasto);col(S.d.per,(at?0:S.tex)|S.zt<<2);col(S.d.coch,S.r(34)*255);
  for(const h of R.H){pon(h.t*16+Math.floor(azar(w0+h.c*3.1+h.fl*17.7)*16),128,h.hw*100,h.pe*255);pon(h.y0*80,h.y1*80,h.a,0)}
  return{I,Q1:o.F+10*R.nG+640*R.nU,...R}};
 // balcones, rejas voladas, aparatos de aire y toldos, con piezas de pocos triángulos
 const relieve=({K,caja,V,S,R,p,q,L,by,id,k,F,H,plano,raso})=>{
  const hierro=HIERROS[S.r(47)<.72?0:S.r(47)<.84?1:S.r(47)<.93?2:3],dib=S.r(48)<.3?2:1,cierre=S.era>0&&F<5&&S.r(49)<.1,sinRemate=S.r(51)<.3;
  const ex=(q[0]-p[0])/L,ey=(q[1]-p[1])/L,X=(u,o)=>[p[0]+ex*u+ey*o,p[1]+ey*u-ex*o],z=[0,0,0],uno=[1,1,1];
  const cua=(A,B,C,D,c,m)=>{K.r.tri(A,B,C,c,m?[m[0],m[1],m[2]]:z);K.r.tri(A,C,D,c,m?[m[0],m[2],m[3]]:z)};
  const cj=(u,y0,y1,a,d,c,o=0)=>{const m=X(u,o+d/2);caja(K,m[0],m[1],y0,y1,ex,ey,a,d/2,c,0,'r')};
  const verja=(a,b,d,y0,y1)=>{const P=[X(a,0),X(a,d),X(b,d),X(b,0)];for(let j=0;j<3;j++){const A=P[j],B=P[j+1],l=j===1?b-a:d;cua(V(A,y0),V(B,y0),V(B,y1),V(A,y1),hierro,[[0,0,dib],[l,0,dib],[l,1,dib],[0,1,dib]])}};
  // balcón acristalado: antepecho y ventanal de aluminio en los tres lados
  const acristala=(a,b,y)=>{const P=[X(a,0),X(a,.5),X(b,.5),X(b,0)];for(let j=0;j<3;j++){const A=P[j],B=P[j+1],l=j===1?b-a:.5;cua(V(A,y),V(B,y),V(B,y+2.4),V(A,y+2.4),MARCOS[S.r(50)<.7?0:1],[[0,0,-4],[l,0,-4],[l,2.4,-4],[0,2.4,-4]])}cj((a+b)/2,y+2.4,y+2.5,(b-a)/2+.04,.54,BLA)};
  // moldura corrida: solo el frente y la cara de abajo, que son las que se ven desde la calle
  const moldura=(y0,y1,o,c)=>{const A=X(-.04,o),B=X(L+.04,o);cua(V(A,y0),V(B,y0),V(B,y1),V(A,y1),c);cua(V(X(-.04,0),y0),V(X(L+.04,0),y0),V(B,y0),V(A,y0),c)};
  if(k<3&&L>1.5){if(S.band&3){const c=lin(S.d.marco);for(let f=1;f<((S.band&2)?F:Math.min(F,2));f++)moldura(by+f*3.1-.2,by+f*3.1+.03,.05,c)}if(plano&&!sinRemate){const t=by+H+(raso?-.35:.85);moldura(t-.13,t,.09,BLA)}}
  const balcon=(a,b,y)=>{const m=(a+b)/2,s=(b-a)/2;cj(m,y-.14,y+.02,s,.5,BLA);if(cierre)return acristala(a,b,y);if(!S.balaustre)return verja(a,b,.48,y,y+1);
   for(let u=a+.08;u<b;u+=.24)cua(V(X(u-.045,.44),y),V(X(u+.045,.44),y),V(X(u+.045,.44),y+.86),V(X(u-.045,.44),y+.86),BLA);cj(m,y+.84,y+.96,s,.14,BLA,.37);for(const u of[a+.05,b-.05])cj(u,y,y+.9,.05,.4,BLA)};
  const f0=new Map();for(const h of R.H)if(h.bal)(f0.get(h.fl)||f0.set(h.fl,[]).get(h.fl)).push(h);
  for(const [fl,f] of f0){const y=by+fl*3.1;
   if(S.corrido&&fl===1&&f.length>1)balcon(Math.max(.1,f[0].cx-f[0].hw-.3),Math.min(L-.1,f[f.length-1].cx+f[0].hw+.3),y);
   else for(const h of f){const s=Math.min(h.hw+.26,R.wu*.46);balcon(h.cx-s,h.cx+s,y)}
   if(cierre)continue;
   // persiana enrollable echada por fuera de la baranda
   if(!S.toldo&&S.r(52)<.3)for(const h of f)if(azar(id*1.9+h.c*5+fl*3)<.55){const s=h.hw+.06,c=ESTERAS[Math.floor(S.r(53)*3)],b=y+.25+.5*azar(id+h.c+fl),A=X(h.cx-s,.06),B=X(h.cx+s,.06),E=X(h.cx-s,.53),G=X(h.cx+s,.53),w=2*s;cua(V(E,y+1.04),V(G,y+1.04),V(B,y+2.3),V(A,y+2.3),c,[[0,0,-3],[w,0,-3],[w,1.35,-3],[0,1.35,-3]]);cua(V(E,b),V(G,b),V(G,y+1.04),V(E,y+1.04),c,[[0,b-y-1.04,-3],[w,b-y-1.04,-3],[w,0,-3],[0,0,-3]])}
   if(S.toldo)for(const h of f)if(azar(id+h.c*7+fl)<.6){const s=h.hw+.2;cua(V(X(h.cx-s,.55),y+1.05),V(X(h.cx+s,.55),y+1.05),V(X(h.cx+s,.05),y+2.45),V(X(h.cx-s,.05),y+2.45),S.toldo)}}
  // macetas en balcones y rejas, umbral de piedra en las puertas y ropa tendida detrás
  const flor=(u,s,o,y,id)=>{const A=X(u-s,o),B=X(u+s,o),m=9*azar(id);cua(V(A,y),V(B,y),V(B,y+.52),V(A,y+.52),FLOR[Math.floor(azar(id+3)*3)],[[m,0,-2],[m+2*s,0,-2],[m+2*s,.52,-2],[m,.52,-2]])};
  if(S.r(44)<.27)for(const h of R.H){const i=id+h.c*5.3+h.fl*3.7;if(h.bal&&!cierre&&azar(i)<.65)flor(h.cx,Math.min(h.hw+.12,R.wu*.4),.4,by+h.fl*3.1+.03,i);else if(h.vol&&azar(i)<.5)flor(h.cx,h.hw,.1,by+h.y0-.05,i)}
  if(S.r(45)<.5)for(const h of R.H)if(h.t===2)cj(h.cx,by-.5,by+.07,h.hw+.16,.24,[.50,.48,.44]);
  if(k===3&&S.r(46)<.22)for(const h of R.H){if(!h.fl||!h.t||h.hw<.4||azar(id+h.c*2.9+h.fl)<.45)continue;const y=by+h.fl*3.1+h.y0-.12,a=h.cx-h.hw-.35;cj(h.cx,y,y+.015,h.hw+.4,.015,[.5,.5,.5],.3);
   for(let j=0;j<5;j++){const r=azar(id+j*1.7+h.c+h.fl*3),w=.2+.16*r,u=a+.05+j*(2*h.hw+.65)/5,l=.35+.5*azar(r*9);cua(V(X(u,.31),y-l),V(X(u+w,.32),y-l),V(X(u+w,.31),y),V(X(u,.31),y),ROPA[Math.floor(r*6)])}}
  for(const h of R.H)if(h.vol){const a=h.cx-h.hw-.1,b=h.cx+h.hw+.1,y0=by+h.y0-.06,y1=by+h.y1+.06;cj(h.cx,y0-.09,y0,h.hw+.14,.2,BLA);verja(a,b,.17,y0,y1);cj(h.cx,y1,y1+.05,h.hw+.12,.18,BLA)}
  if(S.aire<.42){let n=0;for(const h of R.H){if(!h.fl||!h.t||n>2||azar(id*1.3+h.c*5+h.fl*11+L)>.17)continue;
   const u=h.cx+R.wu/2-(h.c===R.nU-1?.5:0),y=by+h.fl*3.1+(h.bal?1.9:.25);if(u-h.cx-h.hw<.68||u>L-.45)continue;n++;cj(u,y,y+.56,.4,.28,BLA,.05);
   const A=X(u-.4,.335),B=X(u+.4,.335);cua(V(A,y),V(B,y),V(B,y+.56),V(A,y+.56),BLA,[[0,0,-1],[.8,0,-1],[.8,.56,-1],[0,.56,-1]])}}};
 // chimenea: remate de rasilla sobre cuatro apoyos. Antena: mástil y varillas; solo se ven de cerca, como los balcones
 const sombrerete=({K,caja,x,y,t,ex,ey,id})=>{caja(K,x,y,t,t+.16,ex,ey,.2,.13,[.05,.045,.04],0,'r');if(azar(id+8)<.6)caja(K,x,y,t+.16,t+.22,ex,ey,.36,.28,azar(id+9)<.5?BLA:[.42,.2,.12],0,'r');else caja(K,x,y,t+.16,t+.5,ex,ey,.09,.09,[.4,.4,.4],0,'r')};
 const antena=({K,V,x,y,t,id})=>{const a=2.2+.5*azar(id+10),c=Math.cos(a),s=Math.sin(a),h=1.9+1.1*azar(id+11),z=[0,0,0],G=[.22,.22,.23],P=(u,v,w)=>V([x+c*u-s*v,y+s*u+c*v],t+w),q=(A,B,C,D)=>{K.r.tri(A,B,C,G,z);K.r.tri(A,C,D,G,z)},e=.022;
  q(P(-e,0,-.2),P(e,0,-.2),P(e,0,h),P(-e,0,h));q(P(0,-e,-.2),P(0,e,-.2),P(0,e,h),P(0,-e,h));q(P(-.55,0,h-.12),P(.6,0,h-.12),P(.6,0,h-.085),P(-.55,0,h-.085));
  for(let i=0;i<6;i++){const u=-.5+i*.2,l=.34-.035*i;q(P(u-.012,-l,h-.1),P(u+.012,-l,h-.1),P(u+.012,l,h-.1),P(u-.012,l,h-.1))}};
 const textura=()=>{const h=Math.ceil(n/4/ANCHO),t=new T.DataTexture(buf.slice(0,ANCHO*h*4),ANCHO,h,T.RGBAFormat);t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t};
 return{estilo,muro,relieve,sombrerete,antena,textura}}
