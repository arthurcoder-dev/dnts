# DO NOT TRUST THE SIGNAL

Site estático. Publique SOMENTE a pasta `site/`. Nunca publique `PRIVATE_ANSWER_KEY/` nem `tools/`.

Estado: 50 fases implementadas.

As fases 1–5 mantêm o conteúdo original. As fases 6–50 foram adicionadas com enigmas de lógica, padrões, Morse, binário, ASCII, Atbash, César e A1Z26.

Para regenerar/verificar os recursos originais: `pip install pillow numpy && python3 tools/build.py && python3 tools/verify.py` (execute na raiz do projeto).

Aviso: respostas são validadas no navegador por hash SHA-256 com sal. Isso dificulta a leitura direta, mas não resiste a força bruta de respostas curtas. Para segurança real, mova a validação para um backend.
