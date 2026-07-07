## objetivo

Construa um plano de implementação para uma aplicação de escritório contábil de acordo com as seguintes especificações que seguem nesse documento.

## arquitetura

- ionic
- react
- mobile first

## layout

- menus lista de itens
- usar cores pastéis

## funcionalidades backend - arquivos principais - pasta externa

pjla_contabil_backend
  - serve.ts
  - prisma/schema.prisma

## endpoints

**Empresa**
  - GET /api/empresa
  - GET /api/empresa/:id
  - POST /api/empresa
  - PUT /api/empresa/:id
  - DELETE /api/empresa/:id

**Tomador**
  - GET /api/tomador
  - GET /api/tomador/:id
  - POST /api/tomador
  - PUT /api/tomador/:id
  - DELETE /api/tomador/:id

**Trava Contábil**
  - GET /api/empresa/:id/trava_contabil
  - GET /api/trava_contabil/:id
  - GET /api/empresa/:id/trava_contabil/is_novo_exercicio
  - GET /api/empresa/:id/trava_contabil/status
  - POST /api/empresa/:id/trava_contabil/new_exercicio_automatico
  - POST /api/trava_contabil
  - PUT /api/trava_contabil/:id
  - DELETE /api/trava_contabil/:id

**Nota Fiscal** 
  - GET /api/nota_fiscal
  - GET /api/empresa/:id/nota_fiscal
  - GET /api/tomador/:id/nota_fiscal
  - GET /api/empresa/:id/tomador/:id/nota_fiscal
  - GET /api/nota_fiscal/:id 
  - POST /api/nota_fiscal
  - PUT /api/nota_fiscal/:id
  - DELETE /api/nota_fiscal/:id
  - POST /api/nota_fiscal/:id/generate_xml
  - POSt /api/nota_fiscal/:id/assinar

**Plano Contas Referencial**
  - GET /api/plano_contas_referencial
  - GET /api/plano_contas_referencial/:id 
  - POST /api/plano_contas_referencial
  - PUT /api/plano_contas_referencial/:id
  - DELETE /api/plano_contas_referencial/:id

**Plano de Contas**
  - GET /api/plano_contas
  - GET /api/empresa/:id/plano_contas
  - GET /api/plano_contas/:id
  - POST /api/plano_contas
  - PUT /api/plano_contas/:id
  - DELETE /api/plano_contas/:id
  - POST /api/empresa/:id/copy_plano_contas_referencial

**Lançamento**
  - GET /api/lancamento
  - GET /api/lancamento/:id
  - GET /api/empresa/:id/lancamento/:data
  - GET /api/empresa/:id/lancamento
  - GET /api/lancamento/:id/itens
  - GET /api/lancamento/:id/itens/:idLancamentoItem  
  - POST /api/lancamento
  - PUT /api/lancamento/:id
  - PUT /api/lancamento/:id/itens/:idLancamentoItem
  - DELETE /api/lancamento/:id    
  - DELETE /api/lancamento/:id/itens/:idLancamentoItem 

## Verificação

- Após implementar, validar com `npm run build`

- NÃO REALIZAR TESTES COM CYPRESS — testes E2E

## construção

### geral

todas as telas de cada fase devem ter, a partir da
listagem um botão 'VOLTAR PARA HOME' 

### Implementação

[X] fase 01 - Tela Principal

A tela principal é construida com o componente Lista
onde cada item da lista é uma tela separada navegável:

- Cadastro de Empresas
- Escolher Empresa
- Cadastro do Tomador
- Trava Contábil
- Cadastro de Nota Fiscal
- Plano Contas Referencial
- Plano de Contas
- Lançamento

Criar rotas para cada uma das subtelas

[X] fase 02 - Empresa

a tela de menu da empresa deve ser uma listagem como uma datatable com os campos : id, cnpj e nome.

Incluir um botão flutuante com '+' para abrir o formulário
de cadastro de empresas. No Formulário haverá ao final 2 botões: Salvar e Cancelar.

Se não houver dados na lista, uma mensagem "Não há empresas cadastradas" deve aparecer.

Para cada item da lista 3 ações ficam sempre disponíveis:
alterar, excluir e detalhar.

Se o usuário clicar em alterar o formulario de cadastro abrirá
com os dados da empresa, e o botão Salvar e Cancelar. Esse
último cancela a operação e volta a tela anterior.

Se o usuário clicar em detalhar o formulário abrirá apenas com dados para leitura e o botão 'Voltar' ao final da tela.

Se o usuário clicar em excluir: uma mensagem de confirmação deve aparecer perguntando se o usuário deseja realmente excluir aquela empresa. Caso positivo a empresa deve ser removida pelo endpoints associado.

Os campos do formulário são:
- CNPJ
- NOME
- UF
- MUNICIPIO
- DATA INICIO  - colocar um componente Calendário  
- DATA FIM  - colocar um componente Calendário  

Regras implementadas:
- Listagem em formato de tabela com colunas id, cnpj e nome.
- Lista vazia mostra a mensagem "Não há empresas cadastradas".
- Formulário de novo/edição exibe data em máscara DD/MM/AAAA.
- Ao salvar, as datas são convertidas para formato ISO compatível com o backend.
- Feedback de sucesso e erro deve ser exibido após criar, editar ou excluir.
- Edição e criação usam botões Salvar e Cancelar; detalhe usa botão Voltar.
- A exclusão é confirmada antes de chamar DELETE /api/empresa/:id.

Os endpoints para construção dessa funcionalidade estão descritos na seção endpoints acima.



[X] fase 03 - Tomador

A tela de tomador deve replicar o padrão da tela de empresas: listagem em formato de datatable com os campos mais relevantes (id, cpf/cnpj, nome).

- Incluir um botão flutuante com '+' para abrir o formulário de cadastro de tomadores. No formulário haverá ao final 2 botões: Salvar e Cancelar.
- Se não houver dados na lista, deve aparecer a mensagem "Não há tomadores cadastrados".
- Para cada item da lista 3 ações ficam sempre disponíveis: alterar, excluir e detalhar.
- Alterar: abrir o formulário com os dados do tomador e os botões Salvar e Cancelar; Cancelar retorna à tela anterior.
- Detalhar: abrir visão somente leitura com botão 'Voltar' no final.
- Excluir: solicitar confirmação; em caso afirmativo remover usando o endpoint correspondente (`DELETE /api/tomador/:id`).

Regras implementadas:
- Listagem em formato de tabela com colunas id, cnpj e nome.
- O campo do modelo é `cnpj` — não existe `cpfCnpj` para Tomador.
- Lista vazia mostra a mensagem "Não há tomadores cadastrados".
- Formulário de novo/edição envia payloads com `cnpj` e `nome`.
- Feedback de sucesso e erro deve ser exibido após criar, editar ou excluir.
- Edição e criação usam botões Salvar e Cancelar; detalhe usa botão Voltar.
- A exclusão é confirmada antes de chamar DELETE /api/tomador/:id.

[X] fase 04 A - Escolher Empresa

Será criado uma tela de modal para selecionar a empresa padrão

**Regras**

- Ao entrar na tela de selecionar empresa, se não houver empresas cadastradas, uma mensagem deve aparecer dizendo que não há empresas e que volte ao menu principal para cadastrar.
- A tela será uma entrada por ID para o campo:
'ID Empresa' com um input e um botão pesquisar.
- Se clicar no botão pesquisar com o input preenchido
o sistema vai pesquisar se existe aquela empresa cadastrada.
- Se a empresa existir os dados do detalhe da empresa aparecem
abaixo da entrada da pesquisa, de forma readonly.
- Um botão centralizado horizontalmente abaixo do detalhe da
empresa chamado 'Confirmar' com outro 'Cancelar'. O Cancelar é um botão background amarelo e o Confirmar background azul ambos
padrão do sistema.
- Se houver confirmação, a empresa selecionada será gravada em variável global/sessão a ser usada em outros momentos da aplicação
- Ao Cancelar, volta para a tela anterior se alterações.
- Os dados do CNPJ e Nome devem ficar exibidos acima da listagem do menu em HOME, com letras brancas, sendo o nome em negrito. Ambos alinhados a direita.
- Nas telas que necessitarem da informação da empresa
será apresentado campo readonly, Ex:
'EMPRESA: NOME_EMPRESA' 
antes de apresentar os outros campos para conferência visual.  

[X] fase 04 B - Escolher Tomador

Essa tela de modal será criada para seleção do Tomador padrão
para a tela que estiver sendo executada no momento 
e que necessitar desse dado.


**Regras**

- Ela será construída aos moldes da 'fase 04 A' Com as devidas
alterações e cuidados, para apontar para o Tomador.
- Não será necessário colocar os dados escolhidos
em HOME
- Será chamado dentro de outras telas, mesmo já tendo
sido preenchida a primeira vez em alguma tela
- Nas telas que necessitarem da informação de tomador
será apresentado campo readonly, Ex:
'TOMADOR: NOME_TOMADOR' 
antes de apresentar os outros campos para conferência visual.
- Se alguma das informações da tela chamadora tiver também
a EMPRESA, a informação da EMPRESA será disponibilizada primeiro, seguida do TOMADOR, conforme regra anterior, para
conferência visual do usuário.

[X] fase 05 - Trava Contábil

Criar uma tela para CRUD de 'Trava contábil' conforme menu principal em HOME.

**Campos**
ano       INPUT   aceitar números
mes       INPUT   aceitar números
isClosed  botão de seleção - valores: TRUE ou FALSE, valor default FALSE 

**Regras**
- Vai ser criado uma nova tela aos moldes de Empresa conforme os campos acima e a seção 'endpoints'.

- Ao iniciar o programa deve verificar se o mês ou ano mudaram em relação ao 
última trava de cada empresa, ou seja, se o exercício mudou. Se isso ocorreu
deve usar o endpoint '/new_exercicio_automatico' para inserir o novo exercício 
para cada empresa. Uma mensagem na tela inicial deve ser mostrada : "Novo exercicio
cadastrado" toda vez que essa rotina for efetuada e registrar com sucesso um novo exercício.

- Dentro da tela de trava contábil 2 botões devem ficar acima da listagem :
"Fechar Exercício Corrente" e "Abrir Exercício Corrente" que devem usar os 
endpoints específicos para cada um deles, realizando a ação indicada.
Ao executá-los a mensagem : "Exercício Fechado" ou "Exercício Aberto" deve aparecer
dentro da tela de trava contábil

- Se houver erros decorrente das operações de CRUD dentro do endpoint deve aparecer 
também na tela da trava contábil.

[X] fase 06 - Nota Fiscal

**Campos**
  numero        Int
  chave         String?
  xml           String
  xmlAssinado   String?
  protocolo     String?
  status        String
  referencia    String
  valorTotal    Decimal? @db.Decimal(14, 2)
  dataEmissao   DateTime? @db.Date
  tomadorId     Int? @map("tomador_id")  // empresa tomadora do serviço
  empresaId     Int? @map("empresa_id")  // empresa prestadora do serviço
  
**Regras**
- Em Home, abaixo do Item 'Nota Fiscal', colocar o item:
  - Assinar Nota Fiscal

- Para essa tela de nota fiscal é obrigatório a empresa já estar definida, 
caso contrário volta para HOME e coloque a mensagem de erro na tela 
`Empresa obrigatório`.

- Para essa tela é obrigatório selecionar o tomador, se este não estiver definido
abrir a modal de seleção da `fase 04 B`, caso o tomador não seja selecionado 
volta para HOME e uma mensagem de erro aparece na tela `Tomador obrigatório` .

- Tanto a Empresa quanto o Tomador devem aparecer acima da tela de cadastro da Nota Fiscal
ambos alinhados a direita, primeiro a Empresa e abaixo o Tomador, conforme o exemplo abaixo:
```
Empresa:                        CNPJ - NOME_EMPRESA
Tomador:                        CNPJ - NOME_TOMADOR 
```  
- colocar as informações acima em 2 painéis separados um do outro, e também 
o fundo deve ser uma cor escura padrão desse tipo de campo.

- Essa tela deve ser criada aos moldes da tela Empresa conforme os **Campos** acima e a os endpoints 
da **Nota Fiscal** na seção `endpoints`.


[X] fase 07 - Plano de Contas Referencial

**Campos** 
model PlanoContasReferencial {
  id                     Int       @id
  codigo                 String
  nome                   String
  tipo                   String?
  natureza               String?
  nivel                  Int?
  grupo                  String?
  dreGrupo               String?  @map("dre_grupo")
  fluxoCaixaTipo         String?  @map("fluxo_caixa_tipo")
  createdAt              DateTime @default(now()) @map("created_at")
  excludedAt             DateTime? @map("excluded_at")
  parentId               Int? @map("parent_id")

}

**Regras** 

- Criar a tela de 'Plano de Contas Referencial' - CRUD - aos moldes da tela 'Empresa' 
seguindo os campos na seção **Campos** obtidos pela leitura parcial do 'schema.prisma' 
do backend.

- Deve ser implementado usando os `endpoints` da sub-seção **Plano Contas Referencial**

- perceba que para a operação exclusão deve ser logica

[X] fase 08 - Plano de Contas

**Campos** 
model PlanoContas {
  id                          Int      @id @default(autoincrement())
  empresaId                   Int?     @map("empresa_id")
  planoContasReferencialId    Int?     @map("plano_contas_referencial_id")
  codigo                      String
  descricao                   String
  tipo                        String?
  natureza                    String?
  nivel                       Int?
  grupo                       String?
  subgrupo                    String?
  dreGrupo                    String?  @map("dre_grupo")
  fluxoCaixaTipo              String?  @map("fluxo_caixa_tipo")
  createdAt                   DateTime @default(now()) @map("created_at")
  excluidoAt                  DateTime? @map("excluido_at")

  @@map("plano_contas")
}

**Regras** 

- Criar a tela de 'Plano de Contas' - CRUD - aos moldes da tela 'Empresa' 
seguindo os campos na seção **Campos** obtidos pela leitura do 'schema.prisma' 
do backend.

- perceba que para a operação exclusão deve ser logica

- Deve ser implementado usando os `endpoints` da sub-seção **Plano Contas**

- Dentro da tela de Empresa, se a empresa for nova, deve haver um botão 
que será visivel apenas se for uma nova empresa, que dispara o endpoint
`POST /api/empresa/:id/copy_plano_contas_referencial`
Colocar na linha da listagem da empresa, usando um icone característico para 
'copiar, plano, ou editar'. Após copiado o plano, uma mensagem aparece na tela da 
empresa : 'Plano referencial copiado com sucesso'. E o botão 'Copiar Plano' fica invisível.  
 

[ ] fase 09 - Lançamento 




