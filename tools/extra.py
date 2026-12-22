# fases 6-10 + narrativa. Executado por build.py (usa norm, h, ans, P, hashlib)
def caesar(t,k): return ''.join(chr((ord(c)-65+k)%26+65) if c.isalpha() else c for c in t)
a6="CORVID";a7="HALDEN";a8="ECLIPSE";a9="SYENE"
a10=hashlib.sha256((a7+a9).lower().encode()).hexdigest()[:8].upper()
t6="VEGA AQUI. NAO FUI A PRIMEIRA A TENTAR. O GUARDIAO DAS CHAVES CHAMA A SI MESMO "+a6
t6=t6.replace("NAO","NAO")
c6=caesar("VEGA HERE. HE WAS NOT THE FIRST TO VANISH. THE KEEPER OF THE KEYS CALLS HIMSELF "+a6,8)
hx="".join(f"{ord(c):02x}" for c in "ONE NAME HERE IS A LIE. RESTORE THE ORDER: LNAEDH")
ac=["Everything we kept was kept in the dark.","Countless nights, the lamp stayed lit for no one.","Letters arrived without stamps or senders.","Instruments disagreed with each other, always.","Promises were filed under the wrong name.","Someone moved the index while we slept.","Every door you find was left open on purpose."]
EXTRA=[
 dict(id=6,title="0x06",body=["VEGA: eu uso o tamanho da última senha como chave. Não me pergunte por quê.",c6],files=[],hints=["Só letras trocadas, e o deslocamento é sempre o mesmo.","Cifra de César. O deslocamento é o número de letras da resposta da fase 4.","Decifre com deslocamento 8 (para trás). A resposta é a última palavra."]),
 dict(id=7,title="0x07",body=["ARQUIVISTA: o registro abaixo é oficial. Confie nele.",hx],files=[],hints=["Só dígitos e as letras a-f, em pares.","Hexadecimal para ASCII.","O texto manda reordenar letras: é um anagrama. O resultado é um nome."]),
 dict(id=8,title="0x08",body=["HALDEN: li isto em voz alta mil vezes. Nunca ouvi o que estava escrito."]+ac,files=[],hints=["Nada se resolve lendo o conteúdo das linhas.","Acróstico: olhe para onde cada linha começa.","Sete linhas, sete letras. Em inglês, é o que acontece ao Sol."]),
 dict(id=9,title="0x09",body=["Um homem mediu o mundo com a sombra de uma vara. Na mesma hora do solstício, um poço de uma cidade não tinha sombra alguma.","Dê o nome dessa cidade, na grafia em inglês."],files=[],hints=["Matemático e geógrafo da biblioteca de Alexandria.","Eratóstenes e a circunferência da Terra.","Procure a cidade egípcia do poço sem sombra, ao sul de Alexandria."]),
 dict(id=10,title="0x10",body=["O selo de Halden é a soma de dois nomes.","Pegue os nomes das fases 7 e 9, junte sem espaço, em minúsculas, calcule o SHA-256 e entregue os 8 primeiros caracteres."],files=[],hints=["Dois nomes colados, uma só entrada.","SHA-256 de texto pode ser calculado em qualquer ferramenta pública.","Entrada: a resposta 7 seguida da 9, em minúsculas. Resposta: 8 primeiros caracteres do hash."]),
]
EANS={6:a6,7:a7,8:a8,9:a9,10:a10}
KEYX="""
6 CORVID: Cesar (deslocamento 8 = letras de MERIDIAN) sobre 'VEGA HERE... CALLS HIMSELF CORVID'.
7 HALDEN: hex->ASCII 'ONE NAME HERE IS A LIE. RESTORE THE ORDER: LNAEDH' (anagrama de HALDEN).
8 ECLIPSE: acrostico das 7 linhas (E C L I P S E).
9 SYENE: Eratostenes, poco de Siene/Assuan. Fonte nao verificada na web nesta sessao.
10 """+a10+""": 8 primeiros hex maiusculos de SHA-256('haldensyene').
Narrativa: Instituto Meridiano. VEGA ajuda (e erra). ARQUIVISTA mente. HALDEN, desaparecido, e quem deixou o rastro.
"""
