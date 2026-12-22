# DO NOT TRUST THE SIGNAL
Site estático. Publique SOMENTE a pasta `site/`. Nunca publique `PRIVATE_ANSWER_KEY/` nem `tools/`.
Regenerar: `pip install pillow numpy && python3 tools/build.py && python3 tools/verify.py` (execute na raiz do projeto).
Aviso: respostas são validadas no navegador por hash SHA-256 com sal. Isso impede a leitura direta, mas não resiste a força bruta de respostas curtas. Para segurança real, mova a validação para um backend.
Estado: fases 1 a 10 de 25.
