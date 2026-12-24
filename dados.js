// =====================================================================
//  SEUS DADOS — edite só este arquivo para personalizar o portfólio.
//  Salve e recarregue a página para ver as mudanças.
// =====================================================================

const DADOS = {
  nome: "Luiz Arthur",
  iniciais: "LA",                 // aparece no lugar da foto
  foto: "",                       // ex.: "img/foto.jpg" (deixe vazio para usar as iniciais)
  titulo: "Engenheiro de Dados",
  frasesDigitadas: ["Engenheiro de Dados", "Analytics Engineer", "construtor de pipelines"],
  fato: "5+ anos de experiência com dados, 3+ com Databricks, dbt e Spark", // linha fixa no topo da página

  resumo:
    "Engenheiro de Dados com mais de 5 anos de experiência com dados: 2,5 de estudo e pesquisa independente e mais de 3 em engenharia de dados, com Databricks, dbt, Spark e Airflow, " +
    "atuando do dado bruto ao dashboard. Trabalho com Data Warehousing, Lakehouse e " +
    "Arquitetura Medallion em AWS, GCP e Azure, priorizando performance, qualidade e governança.",
  destaque:
    "Reduzi em 60% o tempo de geração de relatórios analíticos em uma operação de e-commerce " +
    "com cerca de 4 mil pedidos por dia. Sem pipelines confiáveis, relatórios viram retrabalho " +
    "e decisões atrasam — é esse problema que eu resolvo.",

  info: [
    { rotulo: "Localização", valor: "Brasil" },
    { rotulo: "Email", valor: "luizarthur1831@gmail.com" },
    { rotulo: "Formação", valor: "Análise e Desenvolvimento de Sistemas" },
    { rotulo: "Certificação", valor: "Databricks Fundamentals" },
    { rotulo: "Idiomas", valor: "Português (nativo), Inglês (avançado/fluente)" },
    { rotulo: "Foco", valor: "Engenharia de Dados, Lakehouse & Cloud" },
  ],

  redes: {
    github: "https://github.com/ArthurTheWorld",
    linkedin: "https://www.linkedin.com/in/luiz-arthur-/",
    email: "luizarthur1831@gmail.com",
    instagram: "",                // deixe vazio para esconder
  },

  numeros: [
    { valor: 5, sufixo: "+", rotulo: "Anos de experiência com dados" },
    { valor: 60, sufixo: "%", rotulo: "Menos tempo para gerar relatórios" },
    { valor: 20, sufixo: "+", rotulo: "Modelos dbt em produção" },
    { valor: 4, sufixo: " mil", rotulo: "Pedidos/dia processados" },
  ],

  // Níveis sugeridos a partir do currículo — ajuste como achar justo
  habilidades: [
    { nome: "Python & SQL", nivel: 90 },
    { nome: "Apache Spark, PySpark & Databricks", nivel: 90 },
    { nome: "dbt & Modelagem dimensional", nivel: 90 },
    { nome: "Airflow & Orquestração (Workflows, Data Factory)", nivel: 80 },
    { nome: "Cloud (AWS, Azure, GCP) & Snowflake", nivel: 80 },
    { nome: "Power BI & DAX", nivel: 80 },
    { nome: "Kafka & Streaming", nivel: 70 },
    { nome: "Terraform, Docker & CI/CD", nivel: 70 },
  ],

  // Página principal: o caminho do dado no topo (tudo do currículo)
  pipeline: [
    { nome: "Data Factory", papel: "Pipelines diários", logo: "azure" },
    { nome: "Bronze", papel: "Dado bruto", logo: "databricks" },
    { nome: "Silver", papel: "Dado tratado", logo: "databricks" },
    { nome: "Gold", papel: "20+ modelos dbt", logo: "dbt" },
    { nome: "Power BI", papel: "5 dashboards", logo: "power-bi" },
  ],

  // Página principal: competências por área. logo = arquivo em assets/icons; icone = Bootstrap Icons
  competencias: [
    { area: "Linguagens e processamento", itens: [
      { nome: "Python", logo: "python" }, { nome: "SQL", icone: "bi-database" },
      { nome: "Spark e PySpark", logo: "spark" }, { nome: "Databricks", logo: "databricks" },
    ] },
    { area: "Modelagem e BI", itens: [
      { nome: "dbt", logo: "dbt" }, { nome: "Modelagem dimensional", icone: "bi-diagram-3" },
      { nome: "Power BI e DAX", logo: "power-bi" },
    ] },
    { area: "Orquestração e streaming", itens: [
      { nome: "Airflow", logo: "airflow" }, { nome: "Databricks Workflows", logo: "databricks" },
      { nome: "Data Factory", logo: "azure" }, { nome: "Kafka", logo: "kafka" },
    ] },
    { area: "Cloud e infraestrutura", itens: [
      { nome: "AWS", logo: "aws" }, { nome: "Azure", logo: "azure" }, { nome: "GCP", logo: "google-cloud" },
      { nome: "Snowflake", logo: "snowflake" }, { nome: "Terraform", logo: "terraform" },
      { nome: "Docker", logo: "docker" }, { nome: "CI/CD", icone: "bi-arrow-repeat" },
    ] },
  ],

  formacao: [
    { titulo: "Análise e Desenvolvimento de Sistemas", periodo: "2023 – 2026", local: "Grupo Projeção", texto: "" },
    { titulo: "Databricks Fundamentals Accreditation", periodo: "Certificação", local: "Databricks", texto: "" },
  ],

  experiencias: [
    {
      titulo: "Engenheiro de Dados",
      periodo: "ago 2023 – atual",
      local: "CSkinStore · Balneário Camboriú, SC · Remoto",
      itens: [
        "Reduzi em 60% o tempo de geração de relatórios analíticos em um e-commerce com ~4 mil pedidos/dia.",
        "Data Warehouse em Star Schema com dbt e Arquitetura Medallion (Bronze → Gold), com 20+ modelos, testes automatizados, macros reutilizáveis e Data Contracts validados em CI/CD.",
        "Refatorei 20+ queries SQL e fiz tuning de tabelas Delta no Databricks (OPTIMIZE e Z-ORDER), levando execuções de minutos para segundos.",
        "Pipelines batch e streaming com Spark/PySpark e Kafka, orquestrados com Databricks Workflows, Airflow e Azure Data Factory, com dados brutos no Azure Blob Storage e infraestrutura em Terraform.",
        "Governança com Unity Catalog (controle de acesso, catalogação e lineage) e LGPD desde o desenho; 5 dashboards em Power BI com DAX avançado.",
      ],
    },
    {
      titulo: "Engenheiro de Dados (Freelancer)",
      periodo: "jan 2026 – jun 2026",
      local: "Roda Gigante Produção · Brasília, DF · Presencial",
      itens: [
        "Desenvolvi cerca de 5 modelos dbt que integram informações corporativas para consumo analítico, em ambiente multicloud (GCP e AWS) com Databricks.",
        "BigQuery com stored procedures para reduzir o tempo de consulta e orquestração no Cloud Composer (Airflow); Data Lake em S3 com Glue Data Catalog.",
        "Mantive pipelines batch e streaming no Databricks com Spark e Kafka, com infraestrutura provisionada via Terraform.",
        "Rotinas de validação e monitoramento de qualidade com Data Contracts e testes dbt em CI/CD; apoio à governança via Unity Catalog e a dashboards em Power BI.",
      ],
    },
    {
      titulo: "Engenheiro de Dados (projetos autorais)",
      periodo: "jan 2023 – atual",
      local: "Independente · Remoto · github.com/ArthurTheWorld",
      itens: [
        "Projetos públicos que reproduzem arquiteturas de dados corporativas modernas: Data Warehouse, Lakehouse, streaming, IaC e MLOps.",
      ],
    },
  ],

  // categoria: precisa bater com um dos nomes em "categorias"
  // link: cole o endereço do repositório de cada projeto no GitHub
  categorias: ["Lakehouse & DW", "Streaming & CDC", "Qualidade de Dados", "Cloud & ELT", "MLOps & IA"],
  projetos: [
    { titulo: "F1 Strategy Lakehouse", descricao: "Lakehouse com corridas reais de Fórmula 1: DuckDB e dbt, modelo de tempo de volta, simulador de pit stop e dashboard Streamlit.", objetivo: "Usar dados reais de Fórmula 1 para testar se um modelo consegue indicar a melhor hora de parar nos boxes.", fiz: "Pipeline em camadas com DuckDB e dbt, modelo de tempo de volta, simulador de pit stop e painel em Streamlit.", resultado: "Rodou com as 20 corridas de 2026 (23.626 voltas). O modelo empatou com a regressão linear, e o resultado está documentado. 57 testes.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/f1-strategy-lakehouse", imagem: "", destaque: "20 corridas reais de 2026", ferramentas: ["duckdb","dbt","streamlit"] },
    { titulo: "Pipeline Observability API", descricao: "API em FastAPI que lê os artefatos do dbt e diz se os dados de hoje estão confiáveis, com auditoria e LGPD por desenho.", objetivo: "Responder rápido, para quem está de plantão, se os dados de hoje são confiáveis.", fiz: "API em FastAPI que lê os resultados do dbt e devolve um semáforo com o motivo, com auditoria e proteção de dados pessoais (LGPD).", resultado: "153 testes, incluindo a prova de que SQL interno e dados pessoais não saem pela API. Ainda sem deploy em cluster real.", categoria: "Qualidade de Dados", link: "https://github.com/ArthurTheWorld/pipeline-observability-api", imagem: "", destaque: "Semáforo que explica o motivo", ferramentas: ["fastapi","dbt"] },
    { titulo: "Data Warehouse no Databricks", descricao: "Pipeline Landing → Bronze → Silver → Gold com Delta Live Tables, Structured Streaming e Volumes do Unity Catalog.", objetivo: "Montar um data warehouse de vendas como se faz em empresa, da ingestão até as tabelas de análise.", fiz: "Camadas Landing, Bronze, Silver e Gold no Databricks, com Delta Live Tables, streaming e Unity Catalog.", resultado: "Modelo dimensional (fatos e dimensões) pronto para BI, com dados de vendas simulados.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/Projeto-Data_Warehouse_Databricks", imagem: "", destaque: "Landing → Bronze → Silver → Gold", ferramentas: ["databricks","spark"] },
    { titulo: "CNPJ Lakehouse", descricao: "Lakehouse sobre os dados abertos de CNPJ da Receita: ~60 milhões de empresas e ~100 GB, tratando skew e layout sujo.", objetivo: "Processar a base pública de empresas da Receita (~60 milhões de empresas, ~100 GB) sem levar horas e sem refazer tudo todo mês.", fiz: "Pipeline em Spark e Delta com tratamento de skew, compactação de arquivos, carga incremental por hash e quarentena de registros inválidos.", resultado: "66 testes com dados sintéticos no formato da Receita. A carga completa dos 100 GB ainda não foi executada.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/cnpj-lakehouse", imagem: "", destaque: "Skew, small files e carga incremental", ferramentas: ["spark","dbt","duckdb"] },
    { titulo: "CVM Fundos no BigQuery", descricao: "Lakehouse de fundos da CVM no BigQuery (raw / staging / marts) com dbt, Airflow e CI, stored procedures com histórico SCD2 e auditoria de qualidade, relatório de custo e camada Power BI.", objetivo: "Organizar os dados públicos de fundos de investimento da CVM para análise de rentabilidade.", fiz: "Pipeline no BigQuery com dbt, Airflow e Terraform, histórico de mudanças (SCD2), auditoria de qualidade e relatório de custo.", resultado: "139 testes; a rentabilidade de 250 séries foi recalculada à mão sem nenhuma divergência. Validado com dados sintéticos, ainda sem conta GCP real.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/cvm-bigquery-lakehouse", imagem: "", destaque: "Procedures, SCD2 e custo medido", ferramentas: ["bigquery","dbt","airflow"] },
    { titulo: "Bank Lakehouse no Snowflake", descricao: "Lakehouse bancário no Snowflake com Snowpipe, dbt, Airflow e Terraform, masking de dados pessoais (LGPD), dashboard Streamlit e modelo de risco de calote avaliado sem vazamento.", objetivo: "Levar dados bancários para análise quase em tempo real, protegendo dados pessoais conforme a LGPD.", fiz: "Snowpipe, dbt e Airflow no Snowflake, mascaramento por papel, painel em Streamlit e modelo de risco de calote.", resultado: "Lógica validada com 1.056.320 transações reais. Um teste mostrou que, sem a janela de segurança, 50.000 transações sumiam sem erro. 148 testes.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/bank-snowflake-lakehouse", imagem: "", destaque: "Snowpipe, LGPD e ML", ferramentas: ["snowflake","dbt","airflow"] },
    { titulo: "Olist Analytics Pipeline", descricao: "Pipeline analítico com DuckDB, dbt e Streamlit sobre ~100 mil pedidos reais de e-commerce.", objetivo: "Transformar ~100 mil pedidos reais de um marketplace em indicadores de vendas, entrega e pagamento.", fiz: "Pipeline com DuckDB e dbt (fato e dimensões) e dashboard em Streamlit com filtros por período, estado e categoria.", resultado: "Os testes do dbt pegaram 789 avaliações duplicadas nos dados originais.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/olist-analytics-pipeline", imagem: "", destaque: "~100 mil pedidos reais", ferramentas: ["duckdb","dbt","streamlit"] },
    { titulo: "Shark Lakehouse", descricao: "Lakehouse de registros abertos de tubarões (OBIS e GBIF) em Apache Iceberg, com quarentena de dados, deduplicação entre fontes, modelo com validação espacial e painel em Streamlit.", objetivo: "Juntar registros abertos de tubarões de duas fontes científicas e saber em quais dados dá para confiar.", fiz: "Lakehouse em Apache Iceberg com 11 regras de qualidade, quarentena com o motivo, deduplicação entre fontes e painel em Streamlit.", resultado: "De 2.365 registros reais, 44 foram barrados e 488 eram duplicatas; ficaram 1.833 confiáveis. 79 testes.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/shark-lakehouse", imagem: "", destaque: "Iceberg, time travel e qualidade", ferramentas: ["duckdb","streamlit"] },
    { titulo: "Fabric Combustíveis Lakehouse", descricao: "Lakehouse com os preços de combustíveis da ANP em PySpark e Delta, projetado para o Microsoft Fabric e validado localmente, com SCD2, testes de qualidade e painel em Streamlit.", objetivo: "Acompanhar os preços de combustíveis no Brasil com dados abertos da ANP e saber quais preços merecem desconfiança.", fiz: "Camadas bronze, silver e gold em PySpark e Delta, histórico de bandeira dos postos (SCD2), testes de qualidade, painel em Streamlit e modelo Direct Lake definido para o Fabric.", resultado: "1,6 milhão de preços reais carregados, e rodar de novo não altera nenhuma linha. 52 testes. Validado localmente, ainda não executado em um workspace do Fabric.", categoria: "Lakehouse & DW", link: "https://github.com/ArthurTheWorld/fabric-combustiveis-lakehouse", imagem: "", destaque: "Projetado para Microsoft Fabric", ferramentas: ["spark","streamlit","docker"] },
    { titulo: "CDC Lakehouse", descricao: "CDC de ponta a ponta: Postgres → Debezium → Kafka → Spark → Delta Lake, com MERGE idempotente e evolução de schema.", objetivo: "Levar cada alteração do banco de produção para o ambiente de análise em tempo real, sem duplicar dados.", fiz: "Captura de mudanças do Postgres com Debezium, Kafka e Spark gravando em Delta Lake, com dbt e Metabase.", resultado: "Reprocessar eventos não duplica linhas, e uma coluna nova no banco chega ao Delta sem reiniciar serviços.", categoria: "Streaming & CDC", link: "https://github.com/ArthurTheWorld/cdc-lakehouse", imagem: "", destaque: "MERGE idempotente", ferramentas: ["postgres","kafka","spark"] },
    { titulo: "Streaming de dados financeiros", descricao: "Cotações via Yahoo Finance publicadas no Kafka e consumidas com Spark Structured Streaming até GCS/BigQuery.", objetivo: "Acompanhar cotações da bolsa em tempo real.", fiz: "Cotações do Yahoo Finance publicadas no Kafka e processadas com Spark Structured Streaming até GCS e BigQuery.", resultado: "Carteira configurável e dados gravados continuamente na nuvem, com toda a infraestrutura em Docker.", categoria: "Streaming & CDC", link: "https://github.com/ArthurTheWorld/Projeto3-StreamingDados", imagem: "", destaque: "Cotações em streaming", ferramentas: ["kafka","spark","bigquery"] },
    { titulo: "Sentinela", descricao: "Plataforma de confiabilidade de dados: SLOs, baseline sazonal, blast radius via dbt, diagnóstico assistido e MTTR.", objetivo: "Descobrir quando um dado passa pelo pipeline mas está errado, como um volume que caiu 70% ou uma coluna que virou nula.", fiz: "Plataforma que monitora metas de qualidade (SLOs), compara com o padrão sazonal, usa o lineage do dbt para medir o alcance do problema e sugere a causa.", resultado: "Cada incidente é aberto, diagnosticado e encerrado sozinho, com o tempo de recuperação (MTTR) medido.", categoria: "Qualidade de Dados", link: "https://github.com/ArthurTheWorld/sentinela", imagem: "", destaque: "SLOs, blast radius e MTTR", ferramentas: ["dbt"] },
    { titulo: "Data Quality Platform", descricao: "Pipeline ELT de e-commerce com validação de qualidade em múltiplas camadas, transformações SQL e observabilidade.", objetivo: "Impedir que dados de e-commerce com erro cheguem aos relatórios.", fiz: "Pipeline ELT com Airflow, dbt e Postgres, com checagens de nulos, duplicidade, faixa de valores e chaves órfãs.", resultado: "Checagens em várias camadas, painel de observabilidade e ambiente inteiro em Docker.", categoria: "Qualidade de Dados", link: "https://github.com/ArthurTheWorld/DataQualityPlatform", imagem: "", destaque: "Qualidade em múltiplas camadas", ferramentas: ["airflow","dbt","postgres","docker"] },
    { titulo: "Logistics Data Contracts", descricao: "Contratos de dados no padrão ODCS validados no CI/CD: o build falha se os dados quebrarem o contrato.", objetivo: "Evitar que um campo que muda de tipo quebre um pipeline em silêncio.", fiz: "Contratos de dados no padrão de mercado ODCS, validados automaticamente a cada push no CI.", resultado: "O build falha quando os dados quebram o contrato; os testes provam isso com um conjunto de dados quebrado de propósito.", categoria: "Qualidade de Dados", link: "https://github.com/ArthurTheWorld/logistics-data-contracts", imagem: "", destaque: "O build falha se o contrato quebrar", ferramentas: ["duckdb","github-actions"] },
    { titulo: "AWS Lakehouse com Terraform", descricao: "Data Lake na AWS (S3, Glue e IAM) provisionado como código.", objetivo: "Criar um data lake na AWS que possa ser recriado do zero com um comando.", fiz: "S3, Glue, IAM e Secrets Manager em Terraform, com camadas bronze, silver e gold e a camada final no Databricks.", resultado: "Infraestrutura toda versionada como código, com permissão mínima para o Glue e atenção ao custo.", categoria: "Cloud & ELT", link: "https://github.com/ArthurTheWorld/AwsLakehouseIac", imagem: "", destaque: "Infraestrutura como código", ferramentas: ["aws","terraform"] },
    { titulo: "Cripto ELT", descricao: "ELT de criptomoedas com Airflow, dbt, Postgres e data lake S3, com idempotência e contratos de dados.", objetivo: "Montar um pipeline confiável de dados do mercado de criptomoedas, atualizado de hora em hora.", fiz: "Airflow, dbt, Postgres e data lake S3, com contrato na entrada da API e testes que bloqueiam a carga.", resultado: "Rodar de novo não duplica dados, e o pipeline alerta quando a informação passa de 6 horas sem atualizar.", categoria: "Cloud & ELT", link: "https://github.com/ArthurTheWorld/cripto-elt", imagem: "", destaque: "Idempotência e contratos de dados", ferramentas: ["airflow","dbt","postgres"] },
    { titulo: "Fraud MLOps Platform", descricao: "Detecção de fraude com MLflow, API em FastAPI, monitoramento de drift e CI/CD.", objetivo: "Colocar um modelo de detecção de fraude em operação, não só no notebook.", fiz: "MLflow para versionar o modelo, API em FastAPI que recomenda aprovar, revisar ou bloquear, monitoramento de drift e CI/CD.", resultado: "Modelo base com 94% de acurácia servido por API, com 9 testes de integração.", categoria: "MLOps & IA", link: "https://github.com/ArthurTheWorld/fraud-mlops-platform", imagem: "", destaque: "Monitoramento de drift", ferramentas: ["mlflow","fastapi"] },
    { titulo: "Pipeline Doctor", descricao: "Diagnóstico de falhas no Airflow com LLM, MongoDB e dashboard de auditoria em Streamlit.", objetivo: "Reduzir o trabalho repetitivo de investigar falhas de pipeline.", fiz: "Quando uma task do Airflow falha, o pipeline anonimiza o erro, pede a um LLM a causa e a correção, e registra o incidente.", resultado: "Diagnóstico em formato validado, dados pessoais removidos antes de sair e 19 testes que não dependem de rede.", categoria: "MLOps & IA", link: "https://github.com/ArthurTheWorld/pipeline-doctor", imagem: "", destaque: "Diagnóstico de falhas com LLM", ferramentas: ["airflow","mongodb","streamlit"] },
    { titulo: "RAG local", descricao: "Assistente RAG com Ollama rodando 100% local.", objetivo: "Responder perguntas sobre documentos próprios sem enviar nada para APIs pagas.", fiz: "RAG 100% local com ChromaDB e Ollama, busca híbrida e verificador de alucinação, exposto por API.", resultado: "4 bugs reais documentados e corrigidos, como um acento que quebrava a busca.", categoria: "MLOps & IA", link: "https://github.com/ArthurTheWorld/rag-ollama", imagem: "", destaque: "100% local", ferramentas: ["ollama"] },
  ],

  // ícones: veja os nomes em https://icons.getbootstrap.com
  servicos: [
    { icone: "bi-diagram-3", titulo: "Pipelines de dados", texto: "Ingestão e orquestração batch e streaming com Airflow, Databricks e Data Factory." },
    { icone: "bi-database", titulo: "Data Warehouse & Lakehouse", texto: "Modelagem dimensional com dbt e Arquitetura Medallion, com testes e governança." },
    { icone: "bi-speedometer2", titulo: "Performance & custos", texto: "Tuning de SQL e tabelas Delta para consultas mais rápidas e baratas." },
    { icone: "bi-bar-chart-line", titulo: "Dashboards em Power BI", texto: "KPIs financeiros, operacionais e comerciais com DAX avançado." },
    { icone: "bi-cloud", titulo: "Cloud & Infraestrutura", texto: "AWS, Azure e GCP com Terraform, Docker e CI/CD." },
  ],

  // Formulário de contato: crie um formulário grátis em https://formspree.io
  // e cole o endereço aqui (ex.: "https://formspree.io/f/abcdwxyz").
  // Se ficar vazio, o botão abre o app de email do visitante.
  formspree: "",
};
