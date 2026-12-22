# GABARITO (privado, nunca publicar)
1 NOISE: Base64 -> 'IT IS NOT THE SIGNAL. IT IS WHAT HIDES THE SIGNAL. NAME IT.'
2 LANTERN: Morse em WAV (620 Hz, unidade 90 ms). Decodificado: LANTERN.
3 VESPER: LSB do canal vermelho, ordem linha a linha, cabecalho de 32 bits (tamanho) + 'KEY=VESPER'. Verificado por tools/verify.py.
4 MERIDIAN: Vigenere chave VESPER (da fase 3). Ultima palavra do texto claro.
5 LOOMINGS: Moby-Dick (Gutenberg), capitulo 1. NAO verificado na web nesta sessao: confirmar a URL e o indice antes de publicar.
Fases 11-25: nao implementadas.

6 CORVID: Cesar (deslocamento 8 = letras de MERIDIAN) sobre 'VEGA HERE... CALLS HIMSELF CORVID'.
7 HALDEN: hex->ASCII 'ONE NAME HERE IS A LIE. RESTORE THE ORDER: LNAEDH' (anagrama de HALDEN).
8 ECLIPSE: acrostico das 7 linhas (E C L I P S E).
9 SYENE: Eratostenes, poco de Siene/Assuan. Fonte nao verificada na web nesta sessao.
10 3C12080D: 8 primeiros hex maiusculos de SHA-256('haldensyene').
Narrativa: Instituto Meridiano. VEGA ajuda (e erra). ARQUIVISTA mente. HALDEN, desaparecido, e quem deixou o rastro.
