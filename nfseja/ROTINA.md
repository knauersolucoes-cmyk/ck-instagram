# Rotina diária de Instagram do NFS-e Já

Perfil: **@knauersolucoes** (página do sistema NFS-e Já, da Knauer Soluções e Tecnologia). Site: https://nfseja.com.br.
**Postagem MANUAL**: o Metricool é só da CK. Esta rotina NÃO agenda nada; ela entrega no chat o post e o story prontos
para o dono copiar e postar.

## O que entregar todo dia (1 post + 1 story)
1. Decidir o assunto do dia, nesta ordem de prioridade:
   a) **Aviso urgente** que afeta quem emite nota pelo sistema: mudança de leiaute/data da NFS-e nacional (gov.br/nfse,
      CGNFS-e, NT 009 e releases), NF-e/NFC-e (NTs do Portal Nacional/SVRS, regras que entram em vigor), reforma tributária
      (IBS/CBS) no que muda a nota, adesão de municípios ao emissor nacional, prazos. Confirmar na fonte oficial
      ou em duas fontes confiáveis; escrever com palavras próprias; corrigir exageros.
   b) Senão, **módulo/recurso do sistema** (rodízio, ver a tabela abaixo e o publicados.md para não repetir em menos de 3 semanas).
   c) Senão, **dica prática** de nota fiscal para o pequeno empresário (ex.: diferença entre NF-e e NFC-e, o que é o CSC,
      quando a nota precisa do CPF, MEI e NFS-e nacional, como cancelar e prazo de cancelamento).
2. Para notícia de legislação, dizer também como o NFS-e Já já atende (consultar o código em knauersolucoes-cmyk/nfseja
   SÓ PARA LEITURA, ex.: src/ibscbs.js, src/comercio/nfe.js). Nunca prometer o que o sistema não faz.

## Módulos que podem ser divulgados (só os que estão no site; recurso novo só depois que o dono liberar)
| Assunto | Tela para a arte (pasta telas/) |
|---|---|
| NFS-e nacional em minutos (prestador de serviço, MEI/Simples/Presumido, cópia de nota, envio por WhatsApp/e-mail) | tela-nfse.jpg |
| PDV / caixa com NFC-e (F2, teclado, Pix/cartão/dinheiro, sangria e fechamento) | tela-pdv.jpg |
| NF-e de venda (pedido → nota, condições de pagamento, boleto/duplicatas) | tela-nfe.jpg |
| Compras: importar o XML do fornecedor, estoque e custo atualizados, MD-e | tela-entrada.jpg |
| Comandas e mesas (garçom no celular, impressão na cozinha/bar) | tela-mesas.jpg / cel-garcom.jpg |
| Cardápio digital pelo QR Code da mesa e delivery por link | cel-cardapio.jpg / cel-pizza.jpg |
| Disk entrega (gás, água, lanches) | tela-entregas.jpg |
| Ordem de serviço (oficina, assistência técnica) | tela-os.jpg |
| Painel / visão geral do sistema | tela-inicio.jpg |
| Financeiro, contas a pagar/receber, relatórios para a contabilidade | sem tela (só itens) |

## Regras
- **Sem preços, valores ou promoções** na arte e na legenda (o preço muda; quem quiser vê no site).
- Não citar concorrentes, nem clientes pelo nome, nem dados de clientes. Sem imagem de pessoas reais.
- Nada de recurso que não esteja no site (o dono libera recurso novo quando quiser).
- Linguagem simples, para o dono de comércio/prestador; sem jargão (explicar sigla na primeira vez).
- Suporte: seg. a sex., 8h às 17h (se citar).

## Como montar
- Arte: escrever um JSON (ver o cabeçalho de `nfseja/ferramenta/arte.js`) e rodar
  `cd nfseja/ferramenta && npm i && node arte.js spec.json` → `nfseja/artes/<slug>.jpg` (post 1080x1350) e
  `nfseja/artes/<slug>-story.jpg` (story 1080x1920). slug = `AAAA-MM-DD-assunto`. **Olhar as duas imagens** antes de entregar
  (texto cortado, tela ilegível → ajustar e gerar de novo).
- Legenda: emoji no início, título curto, 2 a 4 pontos numerados (1️⃣ 2️⃣ 3️⃣), fecho
  "Conheça e teste o NFS-e Já: link na bio 📲" e **no máximo 5 hashtags**, terminando em #nfseja #notafiscal.
- Story: sem texto extra (a arte já diz "Confira o post completo no nosso perfil"); não escrever "link", seta ou "toque aqui".
- Enviar as artes para a branch main deste repositório (ck-instagram), pasta nfseja/artes, e registrar em
  `nfseja/publicados.md` (data, assunto, tipo aviso/módulo/dica, fontes). Nunca mexer na pasta da CK (artes/, ferramenta/,
  publicados.md da raiz) nem no repositório nfseja (só leitura).

## Fórmulas de conteúdo (aprovadas pelo dono em 13/12/2026)
- **Gancho**: título de até 10 palavras partindo de uma dor real do público (portal travando, caderninho, fim do mês sem saber o lucro…). Direto, sem clichê.
- **Dicas para salvar**: cada ponto com no máximo 12 palavras, claro e fácil de aplicar.
- **Prova social**: uma frase curta de confiança, SEM nome, número ou dado de cliente que não seja verdadeiro e confirmado pelo dono (ex.: "Usado por comércios e prestadores de todo o Brasil"). Na dúvida, perguntar ao dono antes de usar número.
  Números liberados pelo dono (13/12/2026), os mesmos da página inicial do site: **+40 empresas usam o sistema; +125 NFS-e (+R$ 468 mil); +2,84 mil NFC-e (+R$ 1,12 milhão); +71 NF-e (+R$ 348 mil)**. Eles são atualizados no site (src/numerosSite.js no repo nfseja); conferir no site na data do post e usar sempre o valor atual. Se não der para abrir o site, usar a última versão registrada aqui e avisar o dono na entrega.
- **CTA final**: chamada direta que puxe comentário ou salvamento (ex.: "Salve para não esquecer", "Comente NOTA que a gente te explica"), antes do fecho "Conheça e teste o NFS-e Já: link na bio 📲".

## Entrega diária (a partir de 13/12/2026)
Além do post (1080x1350) e do story (1080x1920), entregar também, do mesmo assunto:
1. **Carrossel de 5 slides** (1080x1350 cada, mesmo padrão visual): 1 = gancho; 2 a 4 = uma dica por slide; 5 = prova social + CTA. Arquivos `nfseja/artes/<slug>-carrossel-1.jpg` … `-5.jpg`.
2. **Roteiro curto de Reels** (7 a 30 s) no chat: gancho falado nos 2 primeiros segundos, a dica, CTA para comentar ou salvar; com texto na tela por cena.
Tudo entregue no chat para o dono postar manualmente.

## Entrega no chat (é o que o dono lê no celular)
1. As duas imagens com SendUserFile (post e story), status proactive.
2. A legenda pronta para copiar (SendUserMessage, em bloco de código), e uma linha: sugestão de horário (ex.: 12h–13h ou 18h–19h).
3. Se o assunto for aviso com prazo, dizer a data e a fonte oficial em uma linha.

## Sempre mostrar o sistema (pedido do dono em 21/12/2026)
- Todo post, story e carrossel mostra **pelo menos uma parte da tela do sistema** (print com dados fictícios), não só texto. Mesmo nas dicas: mostrar onde se faz aquilo no NFS-e Já e como.
- Indicar o caminho no próprio slide/arte (ex.: "Comércio › Relatórios › Contabilidade"), com destaque no ponto da tela que importa (recorte, zoom ou seta).
- Variar o tema: notícia fiscal quando houver, senão um **diferencial** do sistema mostrado na prática (onde olha, como faz), e não apenas a lista de recursos.
- Telas novas: gerar do sistema rodando local (ambiente de teste do repo nfseja, dados fictícios) e salvar em nfseja/telas/. Nunca usar print com dados de cliente.
- PDV: os clientes usam o PDV online (navegador). Sem internet o caixa não funciona; não prometer "caiu a internet, continue vendendo". Contingência da NFC-e só quando a SEFAZ cai (dono, 19/12/2026).
- Como tirar tela nova: clonar nfseja (só leitura), `npm install`, subir o sistema com tests/env.testes e os simuladores (script em /mnt/project-files/instagram/modelo/telas-local/subir.sh), rodar tests/e2e/e2e.js (cria o admin) e criar a "Empresa de demonstração" (demo.js, empresa e clientes fictícios, NFS-e em Simulação); entrar com o CPF que aparece e a senha demo1234 e fotografar com shot.js (Playwright). Tudo local, nada vai para o governo nem para produção.
