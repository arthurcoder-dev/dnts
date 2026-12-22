window.PHASES=[
 {
  "id": 1,
  "title": "0x01",
  "body": [
   "SVQgSVMgTk9UIFRIRSBTSUdOQUwuIElUIElTIFdIQVQgSElERVMgVEhFIFNJR05BTC4gTkFNRSBJVC4="
  ],
  "files": [],
  "hints": [
   "A sequência tem um alfabeto restrito e termina com um sinal de igual.",
   "É Base64. Qualquer decodificador público serve.",
   "A frase decodificada pede um nome. Pense no oposto de sinal."
  ],
  "salt": "340492176925",
  "hash": "a8a2a20068c8a6cb7175b5a1614275f3ee8e028e26e97646b1c06a9ec0a94909"
 },
 {
  "id": 2,
  "title": "0x02",
  "body": [
   "Recebido às 03:14. Sem texto. Só pulsos."
  ],
  "files": [
   "assets/p02_transmission.wav"
  ],
  "hints": [
   "Há apenas dois comprimentos de som.",
   "Pulsos curtos e longos: Morse. Um espectrograma ajuda a ver.",
   "São sete letras. A resposta é um objeto que se carrega à noite."
  ],
  "salt": "77cf8273f0ba",
  "hash": "badb7ca91a37e6de7fe41d0e3cab8200d2dd7f833e44bddfc1399f11dac0d483"
 },
 {
  "id": 3,
  "title": "0x03",
  "body": [
   "Uma fotografia de campo. O sensor registrou mais do que a cena."
  ],
  "files": [
   "assets/p03_observation.png"
  ],
  "hints": [
   "Olhar não basta. Os bytes importam.",
   "Esteganografia LSB. Ferramentas públicas como Stegsolve ou zsteg servem; examine o canal vermelho.",
   "A mensagem tem formato CHAVE=VALOR. A resposta é o valor."
  ],
  "salt": "22b3041115e8",
  "hash": "92aeaca96f47b7671f9125feb98c12c271499c892de96a51465f86287d0cda39"
 },
 {
  "id": 4,
  "title": "0x04",
  "body": [
   "OLW PVTCMNT ARN RWKII V TDPGV. OLW PVTCMNT ARN E DXRV. ASDASN DX FDVKC XG ILV HIJXHZVR",
   "A chave está com você."
  ],
  "files": [],
  "hints": [
   "Letras trocadas, pontuação e espaços intactos.",
   "Vigenère. A chave veio da fase anterior.",
   "A última palavra do texto claro é a senha."
  ],
  "salt": "34f0a5a5d50b",
  "hash": "d37ceec55c981cf0a86a7447d760cb8be8c352a2a735cc8e411d045299e10f75"
 },
 {
  "id": 5,
  "title": "0x05",
  "body": [
   "Primeira frase: um pedido de apresentação a um marinheiro.",
   "Procure o texto integral, em domínio público.",
   "A resposta é o título do capítulo 1, em uma palavra."
  ],
  "files": [],
  "hints": [
   "Um romance sobre uma baleia branca.",
   "Projeto Gutenberg tem o texto. Veja o índice.",
   "Título do capítulo 1 de Moby-Dick."
  ],
  "salt": "d52ff14ebde2",
  "hash": "5e9e7c71c030adf19222cd4156dc89c6dd52ad99a99d55e1c4ca7a8a8935687d"
 },
 {
  "id": 6,
  "title": "0x06",
  "body": [
   "VEGA: eu uso o tamanho da última senha como chave. Não me pergunte por quê.",
   "DMOI PMZM. PM EIA VWB BPM NQZAB BW DIVQAP. BPM SMMXMZ WN BPM SMGA KITTA PQUAMTN KWZDQL"
  ],
  "files": [],
  "hints": [
   "Só letras trocadas, e o deslocamento é sempre o mesmo.",
   "Cifra de César. O deslocamento é o número de letras da resposta da fase 4.",
   "Decifre com deslocamento 8 (para trás). A resposta é a última palavra."
  ],
  "salt": "982dda09a7ca",
  "hash": "d0bd6e1e4f2a1132f0cce08b6631867f6d9f0c2a7ce864547ef0d2fed07c6ccc"
 },
 {
  "id": 7,
  "title": "0x07",
  "body": [
   "ARQUIVISTA: o registro abaixo é oficial. Confie nele.",
   "4f4e45204e414d4520484552452049532041204c49452e20524553544f524520544845204f524445523a204c4e41454448"
  ],
  "files": [],
  "hints": [
   "Só dígitos e as letras a-f, em pares.",
   "Hexadecimal para ASCII.",
   "O texto manda reordenar letras: é um anagrama. O resultado é um nome."
  ],
  "salt": "5129c15e2e87",
  "hash": "a20d4b6619ba023f648033612ca133aaf3aec1f04110966240e11d19d49dc3f1"
 },
 {
  "id": 8,
  "title": "0x08",
  "body": [
   "HALDEN: li isto em voz alta mil vezes. Nunca ouvi o que estava escrito.",
   "Everything we kept was kept in the dark.",
   "Countless nights, the lamp stayed lit for no one.",
   "Letters arrived without stamps or senders.",
   "Instruments disagreed with each other, always.",
   "Promises were filed under the wrong name.",
   "Someone moved the index while we slept.",
   "Every door you find was left open on purpose."
  ],
  "files": [],
  "hints": [
   "Nada se resolve lendo o conteúdo das linhas.",
   "Acróstico: olhe para onde cada linha começa.",
   "Sete linhas, sete letras. Em inglês, é o que acontece ao Sol."
  ],
  "salt": "029be2b831f3",
  "hash": "9c20e1954df5a63bf06dc31eb7e3ed21c17502f8e6a17d842046897a863f716d"
 },
 {
  "id": 9,
  "title": "0x09",
  "body": [
   "Um homem mediu o mundo com a sombra de uma vara. Na mesma hora do solstício, um poço de uma cidade não tinha sombra alguma.",
   "Dê o nome dessa cidade, na grafia em inglês."
  ],
  "files": [],
  "hints": [
   "Matemático e geógrafo da biblioteca de Alexandria.",
   "Eratóstenes e a circunferência da Terra.",
   "Procure a cidade egípcia do poço sem sombra, ao sul de Alexandria."
  ],
  "salt": "1ae722f4da44",
  "hash": "e396bcbe02638724809cf383b404011e2c9f155d7aa84d92e345a8c0fc052e7d"
 },
 {
  "id": 10,
  "title": "0x10",
  "body": [
   "O selo de Halden é a soma de dois nomes.",
   "Pegue os nomes das fases 7 e 9, junte sem espaço, em minúsculas, calcule o SHA-256 e entregue os 8 primeiros caracteres."
  ],
  "files": [],
  "hints": [
   "Dois nomes colados, uma só entrada.",
   "SHA-256 de texto pode ser calculado em qualquer ferramenta pública.",
   "Entrada: a resposta 7 seguida da 9, em minúsculas. Resposta: 8 primeiros caracteres do hash."
  ],
  "salt": "882b4d5545ef",
  "hash": "ca853f8bb31fb188d6a01105636085b2983ce183a2049c93b39b9d7c60990883"
 }
];