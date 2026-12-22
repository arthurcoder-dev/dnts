import hashlib,json,math,random,struct,wave,unicodedata,re
from PIL import Image
random.seed(3301)
def norm(s):
    s=unicodedata.normalize('NFD',s);s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return re.sub(r'[^A-Z0-9]','',s.upper())
def h(salt,a): return hashlib.sha256((salt+norm(a)).encode()).hexdigest()
def vig(t,k,d=1):
    o=[];i=0
    for c in t:
        if c.isalpha():
            s=(ord(k[i%len(k)])-65)*d;o.append(chr((ord(c)-65+s)%26+65));i+=1
        else:o.append(c)
    return ''.join(o)
import base64
# P1 base64
p1=base64.b64encode(b"IT IS NOT THE SIGNAL. IT IS WHAT HIDES THE SIGNAL. NAME IT.").decode()
# P2 morse wav
M={'L':'.-..','A':'.-','N':'-.','T':'-','E':'.','R':'.-.'}
sr=8000;fr=[];u=0.09
def tone(d,on):
    n=int(sr*d);return [int(9000*math.sin(2*math.pi*620*i/sr)) if on else 0 for i in range(n)]
for ch in "LANTERN":
    for s in M[ch]: fr+=tone(u*(3 if s=='-' else 1),1)+tone(u,0)
    fr+=tone(u*4,0)
w=wave.open('site/assets/p02_transmission.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr)
w.writeframes(b''.join(struct.pack('<h',x) for x in fr));w.close()
# P3 LSB png (red channel, row-major, 32-bit length header)
msg=b"KEY=VESPER";bits=[]
for b in struct.pack('>I',len(msg))+msg: bits+=[(b>>(7-i))&1 for i in range(8)]
im=Image.new('RGB',(256,256));px=im.load()
for y in range(256):
    for x in range(256):
        v=int(90+60*math.sin(x/17)*math.cos(y/23))+random.randint(-12,12);px[x,y]=(v,v+5,v-5)
for i,b in enumerate(bits):
    x,y=i%256,i//256;r,g,bl=px[x,y];px[x,y]=((r&~1)|b,g,bl)
im.save('site/assets/p03_observation.png')
# P4 vigenere
ct=vig("THE ARCHIVE WAS NEVER A PLACE. THE ARCHIVE WAS A LINE. FOLLOW IT NORTH TO THE MERIDIAN",'VESPER')
# P5 moby dick
ans={1:"NOISE",2:"LANTERN",3:"VESPER",4:"MERIDIAN",5:"LOOMINGS"}
salts={k:hashlib.sha256(f"s{k}-dnts".encode()).hexdigest()[:12] for k in ans}
P=[
 dict(id=1,title="0x01",body=[p1],files=[],hints=["A sequência tem um alfabeto restrito e termina com um sinal de igual.","É Base64. Qualquer decodificador público serve.","A frase decodificada pede um nome. Pense no oposto de sinal."]),
 dict(id=2,title="0x02",body=["Recebido às 03:14. Sem texto. Só pulsos."],files=["assets/p02_transmission.wav"],hints=["Há apenas dois comprimentos de som.","Pulsos curtos e longos: Morse. Um espectrograma ajuda a ver.","São sete letras. A resposta é um objeto que se carrega à noite."]),
 dict(id=3,title="0x03",body=["Uma fotografia de campo. O sensor registrou mais do que a cena."],files=["assets/p03_observation.png"],hints=["Olhar não basta. Os bytes importam.","Esteganografia LSB. Ferramentas públicas como Stegsolve ou zsteg servem; examine o canal vermelho.","A mensagem tem formato CHAVE=VALOR. A resposta é o valor."]),
 dict(id=4,title="0x04",body=[ct,"A chave está com você."],files=[],hints=["Letras trocadas, pontuação e espaços intactos.","Vigenère. A chave veio da fase anterior.","A última palavra do texto claro é a senha."]),
 dict(id=5,title="0x05",body=["Primeira frase: um pedido de apresentação a um marinheiro.","Procure o texto integral, em domínio público.","A resposta é o título do capítulo 1, em uma palavra."],files=[],hints=["Um romance sobre uma baleia branca.","Projeto Gutenberg tem o texto. Veja o índice.","Título do capítulo 1 de Moby-Dick."]),
]
exec(open('tools/extra.py').read());P+=EXTRA;ans.update(EANS)
salts.update({k:hashlib.sha256(f's{k}-dnts'.encode()).hexdigest()[:12] for k in EANS})
for p in P: p['salt']=salts[p['id']];p['hash']=h(salts[p['id']],ans[p['id']])
open('site/js/data.js','w').write("window.PHASES="+json.dumps(P,ensure_ascii=False,indent=1)+";")
open('PRIVATE_ANSWER_KEY/KEY.md','w').write("""# GABARITO (privado, nunca publicar)
1 NOISE: Base64 -> 'IT IS NOT THE SIGNAL. IT IS WHAT HIDES THE SIGNAL. NAME IT.'
2 LANTERN: Morse em WAV (620 Hz, unidade 90 ms). Decodificado: LANTERN.
3 VESPER: LSB do canal vermelho, ordem linha a linha, cabecalho de 32 bits (tamanho) + 'KEY=VESPER'. Verificado por tools/verify.py.
4 MERIDIAN: Vigenere chave VESPER (da fase 3). Ultima palavra do texto claro.
5 LOOMINGS: Moby-Dick (Gutenberg), capitulo 1. NAO verificado na web nesta sessao: confirmar a URL e o indice antes de publicar.
Fases 11-25: nao implementadas.
"""+KEYX)
