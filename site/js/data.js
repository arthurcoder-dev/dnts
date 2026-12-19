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
 }
];