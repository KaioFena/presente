# Site de 1 ano de namoro — scrapbook

Um site estático, responsivo e sem música, feito com HTML, CSS e JavaScript. A data de início já está configurada como **17/12/2025**.

## 1. Abrir no computador

1. Extraia o arquivo ZIP.
2. Abra a pasta `site_1_ano_scrapbook`.
3. Dê dois cliques em `index.html` para abrir no navegador.

Não precisa instalar nada para visualizar.

## 2. Personalizar o texto

Abra `index.html` no Visual Studio Code ou em outro editor.
Procure os textos de exemplo e substitua pelas suas próprias lembranças e palavras. É especialmente importante personalizar a seção **“Uma cartinha”** para que ela tenha a sua voz.

## 3. Colocar as fotos

Coloque cópias das fotos (de preferência JPG ou PNG) na pasta `assets/fotos` e use estes nomes:

- `foto-capa.png` — foto principal da abertura
- `foto-01.jpg` — lembrança do começo
- `foto-02.jpg` — momento favorito 1
- `foto-03.jpg` — momento favorito 2
- `foto-04.jpg` — momento favorito 3
- `foto-05.jpg` — foto da seção sobre a distância

Se suas imagens forem PNG, altere também o final `.jpg` no `src` correspondente em `index.html`.
Use fotos que ambos estejam confortáveis em compartilhar. Evite imagens íntimas ou informações pessoais.

## 4. Mudar a data

A data aparece no texto da página e no arquivo `script.js`. A contagem de dias usa a data `17/12/2025`. Se quiser mudar, edite:
`new Date(2025, 11, 17)`
Lembre-se: em JavaScript, janeiro é 0, então dezembro é 11.

## 5. Publicar gratuitamente com GitHub Pages

1. Crie uma conta em https://github.com/.
2. Clique em **New repository** e dê um nome, por exemplo `nosso-primeiro-ano`.
3. Deixe o repositório **Public** e crie-o.
4. Na página do repositório, escolha **Add file → Upload files**.
5. Envie os arquivos e pastas que estão dentro desta pasta (não envie apenas o ZIP). Faça o commit.
6. Abra **Settings → Pages**.
7. Em **Build and deployment**, escolha **Deploy from a branch**.
8. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
9. Aguarde a publicação. O endereço aparecerá na própria seção Pages, geralmente no formato `https://SEU-USUARIO.github.io/nosso-primeiro-ano/`.

Pode levar alguns minutos para o primeiro deploy. Se alterar o site depois, envie os arquivos atualizados ao mesmo repositório.

## Observações

- O site não tem música nem rastreamento.
- O link do GitHub Pages é público para quem o encontrar; não coloque dados sensíveis.
- As fontes externas podem precisar de internet. Se estiver offline, o navegador usa fontes alternativas.
- As fotos são carregadas localmente da pasta `assets/fotos`.
