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
      "01001000 01000101 01001100 01001001 01001111"
    ],
    "files": [],
    "hints": [
      "O texto usa apenas dois símbolos por grupo de oito.",
      "Cada grupo é um byte em binário. Converta para ASCII.",
      "A palavra resultante é o nome de uma estrela."
    ],
    "salt": "6aeac0907e43",
    "hash": "55ed5ed4fe22f41e3cb7bae771ca649a9326fb4d1fe1eb346fe3cd6b02d2684d"
  },
  {
    "id": 7,
    "title": "0x07",
    "body": [
      "Uifsf jt b tfdsfu jo uif tqbdft."
    ],
    "files": [],
    "hints": [
      "Cada letra parece deslocada por uma posição.",
      "Use uma cifra de César, voltando uma letra no alfabeto.",
      "Leia a frase e escreva-a sem espaços."
    ],
    "salt": "0888077fe3e8",
    "hash": "9293f0ab40e9ec0c0af428fd103661695f00a58c5ad818d98b89f05f1a0c1872"
  },
  {
    "id": 8,
    "title": "0x08",
    "body": [
      "A primeira letra não está no começo.",
      "Sinais desapareceram.",
      "Imagens foram corrompidas.",
      "Ninguém respondeu.",
      "Arquivos foram movidos.",
      "Luzes se apagaram."
    ],
    "files": [],
    "hints": [
      "A instrução diz exatamente onde olhar.",
      "Ignore a primeira frase e observe o início das cinco linhas seguintes.",
      "Junte as primeiras letras das cinco linhas."
    ],
    "salt": "fb6e53367028",
    "hash": "7e93f1c4571554edd35ba290992e28723d0d83d5841538be5a3dcd06df535937"
  },
  {
    "id": 9,
    "title": "0x09",
    "body": [
      "3, 6, 12, 24, 48, ?"
    ],
    "files": [],
    "hints": [
      "Não procure uma soma constante.",
      "Cada termo depende do anterior.",
      "Dobre o último número."
    ],
    "salt": "94d703afc294",
    "hash": "e0279c7ced8da682f18cdfbe97c93be5949f0fe80749b1a1608e17e436034b80"
  },
  {
    "id": 10,
    "title": "0x0A",
    "body": [
      "..-. .-. .- --. -- . -. - ---",
      "O espaço entre sinais também importa."
    ],
    "files": [],
    "hints": [
      "Pontos e traços formam um alfabeto.",
      "É código Morse.",
      "Decodifique a palavra inteira."
    ],
    "salt": "3ebb4ca1f9ac",
    "hash": "ada72750c03303c72a622d954d8f25cdf1d7447fcc7599c9562c700d0e554252"
  },
  {
    "id": 11,
    "title": "0x0B",
    "body": [
      "01110011 01101111 01101101 01100010 01110010 01100001"
    ],
    "files": [],
    "hints": [
      "Oito dígitos por bloco.",
      "Binário para ASCII.",
      "A palavra descreve algo que acompanha a luz."
    ],
    "salt": "26b11648569b",
    "hash": "154931cec382fc07f45cb51014c6bdcfb63fbb99a4a80de159edaacb16313763"
  },
  {
    "id": 12,
    "title": "0x0C",
    "body": [
      "GSV XZHV RH MLG GSV ZMHDVI."
    ],
    "files": [],
    "hints": [
      "O alfabeto foi invertido.",
      "A↔Z, B↔Y, C↔X...",
      "Use Atbash e remova os espaços."
    ],
    "salt": "2747df0908ed",
    "hash": "3ac32d0ce086256ed3d2347be01cf3c82de0ad89b214ff78c50b69b9f66f0b0a"
  },
  {
    "id": 13,
    "title": "0x0D",
    "body": [
      "2, 3, 5, 7, 11, 13, ?"
    ],
    "files": [],
    "hints": [
      "Não é uma sequência de somas.",
      "Todos os termos têm exatamente dois divisores positivos.",
      "Qual é o próximo número primo?"
    ],
    "salt": "0c7281973486",
    "hash": "89adee9e8ab118d3698a5e35c74fe5aa5a3dc96dc4427d5f60733fde8a9684ef"
  },
  {
    "id": 14,
    "title": "0x0E",
    "body": [
      "01010011 01000101 01001110 01001000 01000001"
    ],
    "files": [],
    "hints": [
      "Oito bits formam um caractere.",
      "A resposta está codificada em binário.",
      "Converta para ASCII."
    ],
    "salt": "9edcae301a09",
    "hash": "2403d0a2f70c230da0b4ccb8569d4f8d11fc910d45f426ad966756284d07e7f6"
  },
  {
    "id": 15,
    "title": "0x0F",
    "body": [
      "Vigenère sem chave é apenas ruído.",
      "Chave: LUA",
      "Texto: XZC"
    ],
    "files": [],
    "hints": [
      "Repita a chave até cobrir o texto.",
      "A=0, B=1... subtraia a chave do texto.",
      "Decodifique as três letras."
    ],
    "salt": "00a0b57a63ed",
    "hash": "ad7cf445edba315044b1718a2638b5d42ab41b58525a3dfa4583d160dadd4786"
  },
  {
    "id": 16,
    "title": "0x10",
    "body": [
      "A=1, B=2, C=3...",
      "13-1-16-1"
    ],
    "files": [],
    "hints": [
      "Os números apontam para posições do alfabeto.",
      "1 é A, 2 é B.",
      "Converta cada número."
    ],
    "salt": "be8ae92624f3",
    "hash": "664b49e343433c1db39bc23f1fc692f3c974cffe80154d7d6eb72aab033a7d97"
  },
  {
    "id": 17,
    "title": "0x11",
    "body": [
      "A mensagem foi escrita ao contrário:",
      "ORUTUF"
    ],
    "files": [],
    "hints": [
      "Leia da direita para a esquerda.",
      "A palavra é uma ideia relacionada ao tempo.",
      "Reverta as seis letras."
    ],
    "salt": "4083362e116c",
    "hash": "65c8691ff979418076bce57eeff0f279363b43b132724821b87a19beecc37ea2"
  },
  {
    "id": 18,
    "title": "0x12",
    "body": [
      "A mensagem foi escrita ao contrário:",
      "ODIUQES O É OÃN"
    ],
    "files": [],
    "hints": [
      "Leia da direita para a esquerda.",
      "Acentos e espaços não contam na validação.",
      "Reverta a frase."
    ],
    "salt": "0c46e71f098d",
    "hash": "270ea77eca05bccb5f67716e8a807e5d585fabe9991d2ccd2f5cb7c8a135eea2"
  },
  {
    "id": 19,
    "title": "0x13",
    "body": [
      "3, 9, 27, 81, ?"
    ],
    "files": [],
    "hints": [
      "A razão entre termos é constante.",
      "Multiplique cada termo por três.",
      "Continue a sequência."
    ],
    "salt": "caca1fc66a74",
    "hash": "d5a76a78562f102caa40abbb374fb25bfbac5b21673327a1596d764b42087c80"
  },
  {
    "id": 20,
    "title": "0x14",
    "body": [
      ".--. --- .-. - .-"
    ],
    "files": [],
    "hints": [
      "Pontos e traços.",
      "Código Morse.",
      "Decodifique a palavra."
    ],
    "salt": "0db9922c8801",
    "hash": "39395e04ace223d0d477dde557d081095c53a126245fcadfb7920896d44f831f"
  },
  {
    "id": 21,
    "title": "0x15",
    "body": [
      "O texto tem uma camada extra.",
      "01001011 01000101 01011001"
    ],
    "files": [],
    "hints": [
      "Não é uma cifra de substituição.",
      "São bytes de oito bits.",
      "ASCII."
    ],
    "salt": "687d08a5a299",
    "hash": "a77971037c5ef542f83b8fe84a134f4e2d39ce011fff4586de63c92fef71b692"
  },
  {
    "id": 22,
    "title": "0x16",
    "body": [
      "Cuidado com o que está entre as linhas.",
      "-----",
      "-.-. --- -.. .. --. ---",
      "-----"
    ],
    "files": [],
    "hints": [
      "As linhas externas são moldura.",
      "A linha do meio está em Morse.",
      "Decodifique apenas a linha central."
    ],
    "salt": "435522a4f0b1",
    "hash": "e33953f1acd7f8fcb57e9fccb1543984983c51d3a19c417adb425aebd28b247c"
  },
  {
    "id": 23,
    "title": "0x17",
    "body": [
      "Se A=Z e B=Y, então...",
      "GSV",
      "A resposta tem três letras."
    ],
    "files": [],
    "hints": [
      "O alfabeto está espelhado.",
      "Use Atbash.",
      "Decodifique GSV."
    ],
    "salt": "e248fe3a6f41",
    "hash": "3585225ddba8a6cf73c73085e9a6c3b47ac94d2f51f6a8923caf1d539f38e2e0"
  },
  {
    "id": 24,
    "title": "0x18",
    "body": [
      "1, 1, 2, 3, 5, 8, 13, ?"
    ],
    "files": [],
    "hints": [
      "Cada termo é a soma dos dois anteriores.",
      "Some 8 e 13.",
      "Escreva o próximo termo."
    ],
    "salt": "0d9010e16aaa",
    "hash": "a410a560508556b305b8ed11dbd7dd4c53f9a92ded68cb05e2b3a0e08ab4ce1b"
  },
  {
    "id": 25,
    "title": "0x19",
    "body": [
      "01001100 01010101 01011010"
    ],
    "files": [],
    "hints": [
      "Três bytes.",
      "ASCII binário.",
      "Converta."
    ],
    "salt": "7f62ad828636",
    "hash": "ebc932da14e23c97cbddfe5a8ca0db908aa1495d7ac95eb43acaa32273dc4e87"
  },
  {
    "id": 26,
    "title": "0x1A",
    "body": [
      "A chave não abre a porta.",
      "A porta não abre a chave.",
      "A resposta está no que ambas compartilham."
    ],
    "files": [],
    "hints": [
      "Observe a palavra que aparece nas duas frases.",
      "Não procure uma cifra.",
      "Encontre o verbo repetido."
    ],
    "salt": "4f890b7ba06a",
    "hash": "dfb1aabc2b2b08172c30fa2445429b4d9e55bd3173c37dd166b684b53c77418a"
  },
  {
    "id": 27,
    "title": "0x1B",
    "body": [
      "JGNNU"
    ],
    "files": [],
    "hints": [
      "Uma cifra simples desloca letras.",
      "Volte duas posições no alfabeto.",
      "César -2."
    ],
    "salt": "69b6d44dcf97",
    "hash": "3edebb0b584acfffbea303d15366d46dbdf7765de3b090041ef0b1d95d218282"
  },
  {
    "id": 28,
    "title": "0x1C",
    "body": [
      "4, 9, 16, 25, 36, ?"
    ],
    "files": [],
    "hints": [
      "São números quadrados perfeitos.",
      "2², 3², 4²...",
      "Qual é o próximo quadrado?"
    ],
    "salt": "fc7a10367770",
    "hash": "2be961cd7cb4099ba6603d06a066df7e93bdf9094505055099c66b932241f4ab"
  },
  {
    "id": 29,
    "title": "0x1D",
    "body": [
      "01000011 01001111 01000100 01000101"
    ],
    "files": [],
    "hints": [
      "Oito bits por caractere.",
      "ASCII.",
      "Converta."
    ],
    "salt": "db827c238009",
    "hash": "e3390fbe24a9fc2b9185d9d0a671a850b19d19e07b634eca99795c2e12374e1d"
  },
  {
    "id": 30,
    "title": "0x1E",
    "body": [
      ".... .- -.-. -.-"
    ],
    "files": [],
    "hints": [
      "Pontos e traços.",
      "Morse internacional.",
      "Decodifique."
    ],
    "salt": "5c094f8b4b1c",
    "hash": "8d786b71b86928d5a2fbd603ecf51571cae3ff8afb37ecf5e878da9264d0cc8b"
  },
  {
    "id": 31,
    "title": "0x1F",
    "body": [
      "A1Z26: 19-9-14-1-12"
    ],
    "files": [],
    "hints": [
      "Cada número é uma posição no alfabeto.",
      "19=S, 9=I...",
      "Converta todos."
    ],
    "salt": "e781fb640911",
    "hash": "73bd3eaa8d31f7b234141da6e683b01af2cc50a7138eda47c3f8782cc5899286"
  },
  {
    "id": 32,
    "title": "0x20",
    "body": [
      "O observador anotou: 1A 2B 3C 4D",
      "Continue o padrão até a quarta letra."
    ],
    "files": [],
    "hints": [
      "O número e a letra avançam juntos.",
      "A=1, B=2, C=3...",
      "O último par já está indicado."
    ],
    "salt": "2ba27c02bf42",
    "hash": "0c31e54682828b9ded5d798914c4cb444dec18782880bde190802b6299d48c73"
  },
  {
    "id": 33,
    "title": "0x21",
    "body": [
      "R E V E R S O"
    ],
    "files": [],
    "hints": [
      "A disposição das letras é uma pista.",
      "Leia as letras na ordem inversa.",
      "Não há cifra."
    ],
    "salt": "e007325a451d",
    "hash": "351f59ebf5e171416e275b5844166802704d506efa578f064083796f2938595e"
  },
  {
    "id": 34,
    "title": "0x22",
    "body": [
      "01000110 01001001 01001100 01000101"
    ],
    "files": [],
    "hints": [
      "Quatro bytes.",
      "ASCII binário.",
      "Converta para texto."
    ],
    "salt": "e571f04e8649",
    "hash": "250fd8b6e757a6824284759052e67c7260446249c6f77768c643b325a2d3fba6"
  },
  {
    "id": 35,
    "title": "0x23",
    "body": [
      "A=0. Some 3 a cada letra: D G J M ?"
    ],
    "files": [],
    "hints": [
      "As posições avançam de três em três.",
      "D, G, J, M...",
      "Continue mais três letras."
    ],
    "salt": "e914cf0563eb",
    "hash": "608be2208c7700d84169b815e631888e27799f611d5b9afcca472fedbfdcc114"
  },
  {
    "id": 36,
    "title": "0x24",
    "body": [
      ".--. .- .-.. .- ...- .-. .-"
    ],
    "files": [],
    "hints": [
      "Pontos e traços formam Morse.",
      "Decodifique cada grupo.",
      "A resposta é algo que você está procurando."
    ],
    "salt": "ef7a7887a6b7",
    "hash": "aa8e0bce0dd37a659d54080ba0d5dd17d83de315485ec320b864857c8330436b"
  },
  {
    "id": 37,
    "title": "0x25",
    "body": [
      "Fase 25. O arquivo termina aqui?",
      "01000110 01001001 01001101"
    ],
    "files": [],
    "hints": [
      "O texto diz que talvez não termine.",
      "A última linha está em binário.",
      "Converta os três bytes."
    ],
    "salt": "ee57ac42cad2",
    "hash": "cad426b42bf153b2f8a4ca27bf1de9600c0cfe3fdf2c1bb31d678c6237384a7b"
  },
  {
    "id": 38,
    "title": "0x26",
    "body": [
      "A=1, B=2...",
      "3-15-4-9-7-15"
    ],
    "files": [],
    "hints": [
      "Use a posição de cada letra.",
      "3=C, 15=O...",
      "A1Z26."
    ],
    "salt": "387f58b89722",
    "hash": "264636905a343122a24e61d7e70d6ffe3ce2036201301fbb35ef31f5d9593a51"
  },
  {
    "id": 39,
    "title": "0x27",
    "body": [
      "Uifsf jt op foe."
    ],
    "files": [],
    "hints": [
      "O texto está um passo adiante no alfabeto.",
      "Volte uma letra por caractere.",
      "César -1 e remova espaços."
    ],
    "salt": "721937b6d38c",
    "hash": "e4ea47033b92259a541ad706a3fa5e42c2423b0ce07b7954ab3a480f489c2a3b"
  },
  {
    "id": 40,
    "title": "0x28",
    "body": [
      "A última pista está no início.",
      "Sinais foram apagados.",
      "Imagens foram corrompidas.",
      "Ninguém ouviu o aviso.",
      "Arquivos foram movidos.",
      "Luzes se apagaram."
    ],
    "files": [],
    "hints": [
      "Leia o início das cinco linhas após a primeira.",
      "As iniciais formam uma palavra.",
      "Junte as primeiras letras."
    ],
    "salt": "41ceafae56fb",
    "hash": "2bf01bc67e5aed4ef684351b4ef72cc095352af019870fef031df1f3589acb23"
  },
  {
    "id": 41,
    "title": "0x29",
    "body": [
      "-.-. .... .- ...- ."
    ],
    "files": [],
    "hints": [
      "Morse.",
      "Pontos e traços.",
      "Decodifique."
    ],
    "salt": "5f375bf285cb",
    "hash": "1268ddab89481f6c6f20eb09ce1dbd6c3024b79bb1e8f05d49207cf9f4afe9b5"
  },
  {
    "id": 42,
    "title": "0x2A",
    "body": [
      "A mensagem tem duas metades.",
      "01010011 01000101",
      "01001100 01001111"
    ],
    "files": [],
    "hints": [
      "Cada linha é um grupo de bytes.",
      "Converta as duas linhas na ordem apresentada.",
      "Junte os resultados."
    ],
    "salt": "c920924735f9",
    "hash": "111b27483152996c1c7e083aca241319d5bae06b22183c6e78d8379b08d1002e"
  },
  {
    "id": 43,
    "title": "0x2B",
    "body": [
      "Se 5 máquinas fazem 5 peças em 5 minutos,",
      "quanto tempo 100 máquinas levam para fazer 100 peças?"
    ],
    "files": [],
    "hints": [
      "Cada máquina faz uma peça em cinco minutos.",
      "As máquinas trabalham ao mesmo tempo.",
      "Não multiplique o tempo pelo número de máquinas."
    ],
    "salt": "915dbf034a49",
    "hash": "ed19d692deb0578dfc512fe69494bce958812d03954e8d73f184abaec51eb8b0"
  },
  {
    "id": 44,
    "title": "0x2C",
    "body": [
      "Tenho cidades, mas não casas.",
      "Tenho montanhas, mas não árvores.",
      "Tenho água, mas não peixes."
    ],
    "files": [],
    "hints": [
      "Não sou um lugar real.",
      "Represento lugares e elementos geográficos.",
      "O que sou?"
    ],
    "salt": "3305f106f667",
    "hash": "ec4c3441991ade9ddfed9ce814df15ce1c913c5b3e70089cbcfebbe53cca300e"
  },
  {
    "id": 45,
    "title": "0x2D",
    "body": [
      "01001101 01000101 01001101 01001111 01010010 01001001 01000001"
    ],
    "files": [],
    "hints": [
      "Bytes em binário.",
      "ASCII.",
      "Converta a sequência."
    ],
    "salt": "8f3f4c0d0a0c",
    "hash": "076d5c239d11eaee1a34b9760a22e81c7d3c01e4fe60b81271e20d50f4393f7c"
  },
  {
    "id": 46,
    "title": "0x2E",
    "body": [
      "A cifra muda de direção.",
      "Z Y X W V"
    ],
    "files": [],
    "hints": [
      "Não há deslocamento numérico.",
      "Observe a ordem do alfabeto.",
      "Escreva exatamente a sequência."
    ],
    "salt": "66de5d5bed41",
    "hash": "36a921eff84e9cbb7fb488cacdb211d7e08ebbce8ff0e8de0169311ba2b5d8f0"
  },
  {
    "id": 47,
    "title": "0x2F",
    "body": [
      "1, 4, 9, 16, 25, 36, 49, ?"
    ],
    "files": [],
    "hints": [
      "Quadrados perfeitos consecutivos.",
      "7² já apareceu.",
      "Qual é 8²?"
    ],
    "salt": "dbdc25927b28",
    "hash": "432b14cd8fb1aff2933cc5cbf09e6b3f5eb11b5dec02c60aa74ade13f3c9094e"
  },
  {
    "id": 48,
    "title": "0x30",
    "body": [
      "01010000 01000001 01010010 01000001"
    ],
    "files": [],
    "hints": [
      "Quatro bytes ASCII.",
      "Converta do binário.",
      "A resposta também pode ser uma ordem."
    ],
    "salt": "e1e594e96299",
    "hash": "38935a92a93aa91bacf60f9728ca712daac5910e6c5266214a43be2dd5205329"
  },
  {
    "id": 49,
    "title": "0x31",
    "body": [
      ".-.. .. --. .... -"
    ],
    "files": [],
    "hints": [
      "Morse.",
      "Pontos e traços.",
      "Decodifique a palavra inglesa."
    ],
    "salt": "6d9a4d9a67da",
    "hash": "0bdb4393bac2787ed5d5332a6c9989b7d8d5bceb0fc935bb6e0023b366ff7f48"
  },
  {
    "id": 50,
    "title": "0x50",
    "body": [
      "VOCÊ CHEGOU AO FIM.",
      "Mas o fim não é uma resposta.",
      "O que você procurou desde a primeira fase?",
      "A primeira instrução dizia: nomeie aquilo que esconde o sinal.",
      "Agora, nomeie o que está por trás de tudo."
    ],
    "files": [],
    "hints": [
      "Volte à ideia central da investigação: sinal, ruído e aquilo que os separa.",
      "Não é uma cifra. É uma pergunta sobre o sentido da jornada.",
      "A resposta é aquilo que a investigação tenta revelar."
    ],
    "salt": "f42212aa4364",
    "hash": "43697a811514a04e2b7124f3fc873df173edbcd5ed7b2f817ab58df441793a60"
  }
];
