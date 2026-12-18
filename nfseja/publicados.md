# Publicados no Instagram (@knauersolucoes) — NFS-e Já

| Data | Tipo | Assunto | Fontes |
|---|---|---|---|
| 01/12/2026 | aviso | NFS-e nacional muda de formato (NT 009) em 07/12 — adiada de 01/12 | gov.br/nfse (CGNFS-e, comunicado do Release 2, 25/11/2026) |
| 02/12/2026 | módulo | PDV / caixa com NFC-e (venda pelo teclado, Pix/cartão/dinheiro, sangria e fechamento) | código nfseja (src/comercio/caixa.js, src/rotas/comercio_pdv.js) |
| 03/12/2026 | aviso | Fim da NF-e de saída referenciando NFC-e em 14/12/2026 (Ajuste SINIEF 29/2026); sistema já não faz isso — CPF/CNPJ no caixa ou NF-e direto pelo pedido | Legisweb, Inventti, Nota Gateway, Jornal Contábil, reformatributaria.com (set/2026); código nfseja (src/comercio/nfe.js, caixa.js, pedidos.js) |
| 04/12/2026 | aviso | Reforma tributária: em 1º/01/2027 a CBS passa a ser cobrada e substitui PIS/Cofins; IBS em teste; NFS-e Já já emite no padrão novo | Agência Gov (nov/2026), Jornal Contábil |
| 05/12/2026 | módulo | Comandas e mesas + cardápio digital QR (garçom no celular, consumo da mesa no caixa, NFC-e no fechamento) | telas cel-garcom.jpg e cel-cardapio.jpg |
| 06/12/2026 | módulo | Compras: NF-e de compra buscada pelo CNPJ (MD-e) e importação do XML para estoque, custo e contas a pagar | código nfseja (src/mde/index.js, src/novidades.js); tela-entrada.jpg |
| 07/12/2026 | módulo | Ordem de serviço (oficina/assistência: defeito, laudo, peças, serviços, técnico, fotos; no fechamento baixa do estoque, NF-e das peças e NFS-e dos serviços) | código nfseja (src/comercio/os.js, src/novidades.js); tela-os.jpg |
| 08/12/2026 | módulo | NFS-e nacional sem portal travando (copiar nota anterior, PDF e XML por e-mail para o cliente com link de consulta) | código nfseja (src/rotas/empresa.js: /notas/:id/copiar e envio por e-mail); tela-nfse.jpg |
| 09/12/2026 | módulo | Disk entrega sem caderninho (pedido por telefone impresso para o entregador, saiu/entregue, acerto do entregador no caixa) | código nfseja (src/comercio/entregas.js); tela-entregas.jpg |
| 10/12/2026 | módulo | Do orçamento à NF-e (orçamento → pedido reserva estoque → Gerar NF-e; cancelamento e carta de correção) | código nfseja (src/comercio/pedidos.js, nfe.js, src/novidades.js); tela-nfe.jpg |
| 11/12/2026 | módulo | Financeiro: fim do mês sem planilha (contas a pagar/receber automáticas das compras e vendas a prazo, caixa e bancos, relatório de receitas e despesas) | código nfseja (src/comercio/financeiro.js, src/novidades.js) |
| 12/12/2026 | dica | NF-e ou NFC-e: qual emitir? (NFC-e no balcão para consumidor final no estado; NF-e para empresa, atacado, outro estado; o sistema emite as duas) | conhecimento geral; código nfseja (src/comercio/nfe.js, caixa.js, pedidos.js) |
| 13/12/2026 | dica | Errou a nota? Prazos: NFC-e 30 min, NF-e 24 h, carta de correção 30 dias, depois devolução; sistema mostra o prazo (post, story, carrossel 5 slides, roteiro de Reels) | código nfseja (src/comercio/nfe.js prazoCancelamento, src/server.js prazoCancel) |
| 14/12/2026 | módulo | Delivery pelo link (cliente pede pelo cardápio no celular com taxa do bairro, loja aceita/recusa, imprime e acompanha; aviso no WhatsApp com o módulo) — post, story, carrossel, Reels | código nfseja (src/comercio/delivery.js) |
| 15/12/2026 | dica | MEI: quando emitir nota (CNPJ obrigatória; pessoa física se pedir; NFS-e do MEI pelo emissor nacional em qualquer cidade) — post, story, carrossel, Reels | site nfseja (views/site/municipios.ejs); regras gerais do MEI |
| 16/12/2026 | módulo | Painel do sistema (vendas do dia, faturamento do mês, caixa/bancos, a receber/a pagar com vencidos, alerta de estoque mínimo) — post, story, carrossel, Reels | tela-inicio.jpg |
| 17/12/2026 | dica | Fechamento do mês para a contabilidade (guardar XML 5 anos, mandar canceladas/inutilizadas, pacote do mês automático por e-mail no dia escolhido, mês sem nota também avisa) — post, story, carrossel, Reels | código nfseja (src/comercio/contabil.js, src/nfseContab.js); site inicio.ejs "Envio do mês para a contabilidade" |
| 18/12/2026 | dica | Confira antes de emitir a NFS-e (CNPJ do tomador com consulta automática, competência = mês do serviço, código de tributação nacional cadastrado no serviço) — post, story, carrossel, Reels | código nfseja (public/app.js /api/cnpj, views/empresa/emitir.ejs, servicos.ejs) |
