// =====================================================================
//  IDIOMA — versões em inglês e espanhol do portfólio e o botão PT / EN / ES.
//  Carregue depois de dados.js e antes de script.js.
//
//  Escolha do idioma, em ordem: ?lang=pt|en|es no endereço, a última escolha
//  do visitante e, por fim, o idioma do navegador (português → PT,
//  espanhol → ES, qualquer outro → EN).
//  Links diretos: https://arthurtheworld.github.io/?lang=en  ·  /?lang=es
//
//  Ao editar dados.js, atualize aqui também. O que não tiver tradução
//  aparece em português.
// =====================================================================

(function () {
  const IDIOMAS = ["pt", "en", "es"];
  const parametro = new URLSearchParams(location.search).get("lang");
  let salvo = null;
  try { salvo = localStorage.getItem("idioma"); } catch {}
  const prefixo = (navigator.language || "pt").toLowerCase().slice(0, 2);
  const navegador = prefixo === "pt" ? "pt" : prefixo === "es" ? "es" : "en";
  const IDIOMA = IDIOMAS.includes(parametro) ? parametro : IDIOMAS.includes(salvo) ? salvo : navegador;
  window.IDIOMA = IDIOMA;

  // ---------- Textos fixos da página (index.html e script.js): português → [inglês, espanhol] ----------
  const TEXTOS = {
    "Início": ["Home", "Inicio"], "Perfil": ["Profile", "Perfil"], "Competências": ["Skills", "Habilidades"],
    "Histórico": ["Background", "Trayectoria"], "Projetos": ["Projects", "Proyectos"],
    "Serviços": ["Services", "Servicios"], "Contato": ["Contact", "Contacto"],
    "Ver projetos": ["View projects", "Ver proyectos"],
    "Perfil profissional": ["Professional profile", "Perfil profesional"],
    "Competências técnicas": ["Technical skills", "Habilidades técnicas"],
    "Formação": ["Education", "Formación"], "Experiência": ["Experience", "Experiencia"],
    "Projetos em destaque": ["Featured projects", "Proyectos destacados"],
    "Enviar mensagem": ["Send message", "Enviar mensaje"],
    "Nomes e logos de produtos pertencem aos seus donos.": ["Product names and logos belong to their owners.", "Los nombres y logos de productos pertenecen a sus dueños."],
    "> acesso_concedido": ["> access_granted", "> acceso_concedido"],
    "> nome": ["> name", "> nombre"], "> assunto": ["> subject", "> asunto"], "> mensagem": ["> message", "> mensaje"],
    "Abrir menu": ["Open menu", "Abrir menú"], "Fechar menu": ["Close menu", "Cerrar menú"],
    "Caminho do dado: da ingestão aos dashboards": ["Data path: from ingestion to dashboards", "Camino del dato: de la ingesta a los dashboards"],
    "Todos": ["All", "Todos"], "Ver projeto": ["View project", "Ver proyecto"],
    "Ver todos os {n} projetos": ["View all {n} projects", "Ver los {n} proyectos"],
    "Localização": ["Location", "Ubicación"],
    "Enviando…": ["Sending…", "Enviando…"],
    "Mensagem enviada. Obrigado!": ["Message sent. Thank you!", "Mensaje enviado. ¡Gracias!"],
    "Não foi possível enviar. Tente pelo email.": ["Could not send. Please try by email.", "No se pudo enviar. Inténtalo por email."],
    "> iniciando sistema..........OK": ["> booting system............OK", "> iniciando sistema..........OK"],
    "> carregando pipelines.......OK": ["> loading pipelines..........OK", "> cargando pipelines.........OK"],
    "> conectando ao lakehouse....OK": ["> connecting to lakehouse....OK", "> conectando al lakehouse....OK"],
    "> verificando credenciais....OK": ["> checking credentials.......OK", "> verificando credenciales...OK"],
    "> bem-vindo,": ["> welcome,", "> bienvenido,"],
    "Idioma": ["Language", "Idioma"],
  };
  const coluna = IDIOMA === "en" ? 0 : IDIOMA === "es" ? 1 : -1;
  // Traduz um texto fixo; em português (ou sem tradução) devolve o próprio texto
  const tr = (s) => (coluna >= 0 && TEXTOS[s]?.[coluna]) || s;
  window.tr = tr;

  // ---------- Projetos: título em português → [descrição, destaque, título traduzido] ----------
  const CATEGORIAS = {
    en: { "Qualidade de Dados": "Data Quality", "MLOps & IA": "MLOps & AI" },
    es: { "Qualidade de Dados": "Calidad de Datos", "MLOps & IA": "MLOps & IA" },
  };
  const PROJETOS = {
    en: {
      "F1 Strategy Lakehouse": ["Lakehouse with real Formula 1 races: DuckDB and dbt, a lap-time model, a pit stop simulator and a Streamlit dashboard.", "6 real races from 2024"],
      "Pipeline Observability API": ["FastAPI service that reads dbt artifacts and tells whether today's data can be trusted, with auditing and privacy by design (LGPD).", "A traffic light that explains why"],
      "Data Warehouse no Databricks": ["Landing → Bronze → Silver → Gold pipeline with Delta Live Tables, Structured Streaming and Unity Catalog Volumes.", "Landing → Bronze → Silver → Gold", "Data Warehouse on Databricks"],
      "CNPJ Lakehouse": ["Lakehouse on Brazil's open company registry (CNPJ): ~60 million companies and ~100 GB, handling skew and a messy layout.", "~60 million companies · ~100 GB"],
      "CVM Fundos no BigQuery": ["Lakehouse of Brazilian investment funds (CVM) on BigQuery (raw / staging / marts) with dbt, Airflow and CI, stored procedures with SCD2 history and quality audit, a cost report and a Power BI layer.", "Procedures, SCD2 and measured cost", "CVM Funds on BigQuery"],
      "Bank Lakehouse no Snowflake": ["Banking lakehouse on Snowflake with Snowpipe, dbt, Airflow and Terraform, personal-data masking (LGPD), a Streamlit dashboard and a loan-default risk model evaluated without leakage.", "Snowpipe, LGPD and ML", "Bank Lakehouse on Snowflake"],
      "Shark Lakehouse": ["Lakehouse of open shark occurrence records (OBIS and GBIF) on Apache Iceberg, with data quarantine, cross-source deduplication, a spatially validated model and a Streamlit dashboard.", "Iceberg, time travel and quality", "Shark Lakehouse"],
      "Olist Analytics Pipeline": ["Analytics pipeline with DuckDB, dbt and Streamlit over ~100k real e-commerce orders.", "~100k real orders"],
      "CDC Lakehouse": ["End-to-end CDC: Postgres → Debezium → Kafka → Spark → Delta Lake, with idempotent MERGE and schema evolution.", "Idempotent MERGE"],
      "Streaming de dados financeiros": ["Stock quotes from Yahoo Finance published to Kafka and consumed with Spark Structured Streaming into GCS/BigQuery.", "Streaming quotes", "Financial data streaming"],
      "Sentinela": ["Data reliability platform: SLOs, seasonal baselines, blast radius via dbt, assisted diagnosis and MTTR.", "SLOs, blast radius and MTTR"],
      "Data Quality Platform": ["E-commerce ELT pipeline with multi-layer quality checks, SQL transformations and observability.", "Multi-layer quality checks"],
      "Logistics Data Contracts": ["ODCS data contracts validated in CI/CD: the build fails if the data breaks the contract.", "The build fails if the contract breaks"],
      "AWS Lakehouse com Terraform": ["Data lake on AWS (S3, Glue and IAM) provisioned as code.", "Infrastructure as code", "AWS Lakehouse with Terraform"],
      "Cripto ELT": ["Cryptocurrency ELT with Airflow, dbt, Postgres and an S3 data lake, with idempotency and data contracts.", "Idempotency and data contracts", "Crypto ELT"],
      "Fraud MLOps Platform": ["Fraud detection with MLflow, a FastAPI service, drift monitoring and CI/CD.", "Drift monitoring"],
      "Pipeline Doctor": ["LLM-assisted diagnosis of Airflow failures, with MongoDB and a Streamlit audit dashboard.", "Failure diagnosis with an LLM"],
      "RAG local": ["RAG assistant with Ollama running 100% locally.", "100% local", "Local RAG"],
    },
    es: {
      "F1 Strategy Lakehouse": ["Lakehouse con carreras reales de Fórmula 1: DuckDB y dbt, modelo de tiempo por vuelta, simulador de pit stop y dashboard en Streamlit.", "6 carreras reales de 2024"],
      "Pipeline Observability API": ["API en FastAPI que lee los artefactos de dbt e indica si los datos de hoy son confiables, con auditoría y privacidad desde el diseño (LGPD).", "Un semáforo que explica el motivo"],
      "Data Warehouse no Databricks": ["Pipeline Landing → Bronze → Silver → Gold con Delta Live Tables, Structured Streaming y Volumes de Unity Catalog.", "Landing → Bronze → Silver → Gold", "Data Warehouse en Databricks"],
      "CNPJ Lakehouse": ["Lakehouse sobre los datos abiertos de empresas de Brasil (CNPJ): ~60 millones de empresas y ~100 GB, manejando skew y un layout desordenado.", "~60 millones de empresas · ~100 GB"],
      "CVM Fundos no BigQuery": ["Lakehouse de fondos de inversión de Brasil (CVM) en BigQuery (raw / staging / marts) con dbt, Airflow y CI, stored procedures con historial SCD2 y auditoría de calidad, informe de costo y capa Power BI.", "Procedures, SCD2 y costo medido", "Fondos CVM en BigQuery"],
      "Bank Lakehouse no Snowflake": ["Lakehouse bancario en Snowflake con Snowpipe, dbt, Airflow y Terraform, enmascaramiento de datos personales (LGPD), dashboard en Streamlit y modelo de riesgo de impago evaluado sin fuga de datos.", "Snowpipe, LGPD y ML", "Bank Lakehouse en Snowflake"],
      "Shark Lakehouse": ["Lakehouse de registros abiertos de tiburones (OBIS y GBIF) en Apache Iceberg, con cuarentena de datos, deduplicación entre fuentes, modelo con validación espacial y panel en Streamlit.", "Iceberg, time travel y calidad", "Shark Lakehouse"],
      "Olist Analytics Pipeline": ["Pipeline analítico con DuckDB, dbt y Streamlit sobre ~100 mil pedidos reales de e-commerce.", "~100 mil pedidos reales"],
      "CDC Lakehouse": ["CDC de punta a punta: Postgres → Debezium → Kafka → Spark → Delta Lake, con MERGE idempotente y evolución de esquema.", "MERGE idempotente"],
      "Streaming de dados financeiros": ["Cotizaciones de Yahoo Finance publicadas en Kafka y consumidas con Spark Structured Streaming hasta GCS/BigQuery.", "Cotizaciones en streaming", "Streaming de datos financieros"],
      "Sentinela": ["Plataforma de confiabilidad de datos: SLOs, baseline estacional, blast radius vía dbt, diagnóstico asistido y MTTR.", "SLOs, blast radius y MTTR"],
      "Data Quality Platform": ["Pipeline ELT de e-commerce con validación de calidad en múltiples capas, transformaciones SQL y observabilidad.", "Calidad en múltiples capas"],
      "Logistics Data Contracts": ["Contratos de datos en el estándar ODCS validados en CI/CD: el build falla si los datos rompen el contrato.", "El build falla si se rompe el contrato"],
      "AWS Lakehouse com Terraform": ["Data lake en AWS (S3, Glue e IAM) aprovisionado como código.", "Infraestructura como código", "AWS Lakehouse con Terraform"],
      "Cripto ELT": ["ELT de criptomonedas con Airflow, dbt, Postgres y data lake en S3, con idempotencia y contratos de datos.", "Idempotencia y contratos de datos"],
      "Fraud MLOps Platform": ["Detección de fraude con MLflow, API en FastAPI, monitoreo de drift y CI/CD.", "Monitoreo de drift"],
      "Pipeline Doctor": ["Diagnóstico de fallas en Airflow con LLM, MongoDB y un dashboard de auditoría en Streamlit.", "Diagnóstico de fallas con LLM"],
      "RAG local": ["Asistente RAG con Ollama ejecutándose 100% en local.", "100% local"],
    },
  };
  const traduzirProjetos = (lingua) => DADOS.projetos.map((p) => {
    const [descricao, destaque, titulo] = PROJETOS[lingua][p.titulo] || [];
    return { ...p, titulo: titulo || p.titulo, descricao: descricao || p.descricao,
      destaque: destaque || p.destaque, categoria: CATEGORIAS[lingua][p.categoria] || p.categoria };
  });

  // ---------- Dados traduzidos (mesma forma de dados.js) ----------
  const TRADUCOES = {
    en: {
      titulo: "Data Engineer",
      frasesDigitadas: ["Data Engineer", "Analytics Engineer", "pipeline builder"],
      fato: "Data engineering: 3+ years with Databricks, dbt and Spark",
      resumo:
        "Data Engineer with 3 years of experience in Databricks, dbt, Spark and Airflow, " +
        "working from raw data all the way to the dashboard. I build Data Warehouses, Lakehouses and " +
        "Medallion Architectures on AWS, GCP and Azure, with a focus on performance, quality and governance.",
      destaque:
        "I cut analytical report generation time by 60% at an e-commerce operation handling " +
        "around 4,000 orders a day. Without reliable pipelines, reports turn into rework " +
        "and decisions get delayed — that is the problem I solve.",
      info: [
        { rotulo: "Location", valor: "Brazil" },
        { rotulo: "Email", valor: DADOS.redes.email },
        { rotulo: "Education", valor: "Systems Analysis and Development" },
        { rotulo: "Certification", valor: "Databricks Fundamentals" },
        { rotulo: "Languages", valor: "Portuguese (native), English (advanced/fluent)" },
        { rotulo: "Focus", valor: "Data Engineering, Lakehouse & Cloud" },
      ],
      numeros: [
        { valor: 3, sufixo: "+", rotulo: "Years in data engineering" },
        { valor: 60, sufixo: "%", rotulo: "Less time to generate reports" },
        { valor: 20, sufixo: "+", rotulo: "dbt models in production" },
        { valor: 4, sufixo: "k", rotulo: "Orders/day processed" },
      ],
      habilidades: [
        { nome: "Python & SQL", nivel: 90 },
        { nome: "Apache Spark, PySpark & Databricks", nivel: 90 },
        { nome: "dbt & Dimensional modeling", nivel: 90 },
        { nome: "Airflow & Orchestration (Workflows, Data Factory)", nivel: 80 },
        { nome: "Cloud (AWS, Azure, GCP) & Snowflake", nivel: 80 },
        { nome: "Power BI & DAX", nivel: 80 },
        { nome: "Kafka & Streaming", nivel: 70 },
        { nome: "Terraform, Docker & CI/CD", nivel: 70 },
      ],
      pipeline: [
        { nome: "Data Factory", papel: "Daily pipelines", logo: "azure" },
        { nome: "Bronze", papel: "Raw data", logo: "databricks" },
        { nome: "Silver", papel: "Cleaned data", logo: "databricks" },
        { nome: "Gold", papel: "20+ dbt models", logo: "dbt" },
        { nome: "Power BI", papel: "5 dashboards", logo: "power-bi" },
      ],
      competencias: [
        { area: "Languages and processing", itens: [
          { nome: "Python", logo: "python" }, { nome: "SQL", icone: "bi-database" },
          { nome: "Spark and PySpark", logo: "spark" }, { nome: "Databricks", logo: "databricks" },
        ] },
        { area: "Modeling and BI", itens: [
          { nome: "dbt", logo: "dbt" }, { nome: "Dimensional modeling", icone: "bi-diagram-3" },
          { nome: "Power BI and DAX", logo: "power-bi" },
        ] },
        { area: "Orchestration and streaming", itens: [
          { nome: "Airflow", logo: "airflow" }, { nome: "Databricks Workflows", logo: "databricks" },
          { nome: "Data Factory", logo: "azure" }, { nome: "Kafka", logo: "kafka" },
        ] },
        { area: "Cloud and infrastructure", itens: [
          { nome: "AWS", logo: "aws" }, { nome: "Azure", logo: "azure" }, { nome: "GCP", logo: "google-cloud" },
          { nome: "Snowflake", logo: "snowflake" }, { nome: "Terraform", logo: "terraform" },
          { nome: "Docker", logo: "docker" }, { nome: "CI/CD", icone: "bi-arrow-repeat" },
        ] },
      ],
      formacao: [
        { titulo: "Systems Analysis and Development", periodo: "2023 – 2026", local: "Grupo Projeção", texto: "" },
        { titulo: "Databricks Fundamentals Accreditation", periodo: "Certification", local: "Databricks", texto: "" },
      ],
      experiencias: [
        {
          titulo: "Data Engineer",
          periodo: "Aug 2023 – present",
          local: "CSkinStore · Balneário Camboriú, SC, Brazil",
          itens: [
            "Cut report generation time by 60% at an e-commerce business with ~4,000 orders/day.",
            "Star Schema Data Warehouse with dbt and Medallion Architecture (Bronze → Gold): 20+ models, automated tests and reusable macros.",
            "Refactored 20+ SQL queries and tuned Delta tables on Databricks, taking runs from minutes to seconds.",
            "Daily pipelines with Databricks Workflows and Azure Data Factory, with proactive alerts to meet SLAs.",
            "Governance with Unity Catalog (access control, cataloging and lineage) and 5 Power BI dashboards with advanced DAX.",
          ],
        },
        {
          titulo: "Data Engineer",
          periodo: "Jan 2026 – Jun 2026",
          local: "Roda Gigante Produção · Brasília, DF, Brazil",
          itens: [
            "Built about 5 dbt models integrating corporate data for analytics.",
            "Maintained Databricks pipelines and implemented data quality validation and monitoring routines.",
            "Supported governance with Unity Catalog and the build of Power BI dashboards.",
          ],
        },
        {
          titulo: "Independent Data Developer",
          periodo: "Jan 2023 – present",
          local: "Personal projects · github.com/ArthurTheWorld",
          itens: [
            "Public projects that reproduce modern enterprise data architectures: Data Warehouse, Lakehouse, streaming, IaC and MLOps.",
          ],
        },
      ],
      servicos: [
        { icone: "bi-diagram-3", titulo: "Data pipelines", texto: "Batch and streaming ingestion and orchestration with Airflow, Databricks and Data Factory." },
        { icone: "bi-database", titulo: "Data Warehouse & Lakehouse", texto: "Dimensional modeling with dbt and Medallion Architecture, with tests and governance." },
        { icone: "bi-speedometer2", titulo: "Performance & cost", texto: "SQL and Delta table tuning for faster, cheaper queries." },
        { icone: "bi-bar-chart-line", titulo: "Power BI dashboards", texto: "Financial, operational and sales KPIs with advanced DAX." },
        { icone: "bi-cloud", titulo: "Cloud & Infrastructure", texto: "AWS, Azure and GCP with Terraform, Docker and CI/CD." },
      ],
    },

    es: {
      titulo: "Ingeniero de Datos",
      frasesDigitadas: ["Ingeniero de Datos", "Analytics Engineer", "constructor de pipelines"],
      fato: "Ingeniería de datos: 3+ años con Databricks, dbt y Spark",
      resumo:
        "Ingeniero de Datos con 3 años de experiencia en Databricks, dbt, Spark y Airflow, " +
        "trabajando desde el dato crudo hasta el dashboard. Construyo Data Warehouses, Lakehouses y " +
        "Arquitecturas Medallion en AWS, GCP y Azure, priorizando rendimiento, calidad y gobernanza.",
      destaque:
        "Reduje en un 60% el tiempo de generación de reportes analíticos en una operación de e-commerce " +
        "con cerca de 4 mil pedidos por día. Sin pipelines confiables, los reportes se vuelven retrabajo " +
        "y las decisiones se atrasan — ese es el problema que resuelvo.",
      info: [
        { rotulo: "Ubicación", valor: "Brasil" },
        { rotulo: "Email", valor: DADOS.redes.email },
        { rotulo: "Formación", valor: "Análisis y Desarrollo de Sistemas" },
        { rotulo: "Certificación", valor: "Databricks Fundamentals" },
        { rotulo: "Idiomas", valor: "Portugués (nativo), Inglés (avanzado/fluido)" },
        { rotulo: "Enfoque", valor: "Ingeniería de Datos, Lakehouse & Cloud" },
      ],
      numeros: [
        { valor: 3, sufixo: "+", rotulo: "Años en ingeniería de datos" },
        { valor: 60, sufixo: "%", rotulo: "Menos tiempo para generar reportes" },
        { valor: 20, sufixo: "+", rotulo: "Modelos dbt en producción" },
        { valor: 4, sufixo: " mil", rotulo: "Pedidos/día procesados" },
      ],
      habilidades: [
        { nome: "Python & SQL", nivel: 90 },
        { nome: "Apache Spark, PySpark & Databricks", nivel: 90 },
        { nome: "dbt & Modelado dimensional", nivel: 90 },
        { nome: "Airflow & Orquestación (Workflows, Data Factory)", nivel: 80 },
        { nome: "Cloud (AWS, Azure, GCP) & Snowflake", nivel: 80 },
        { nome: "Power BI & DAX", nivel: 80 },
        { nome: "Kafka & Streaming", nivel: 70 },
        { nome: "Terraform, Docker & CI/CD", nivel: 70 },
      ],
      pipeline: [
        { nome: "Data Factory", papel: "Pipelines diarios", logo: "azure" },
        { nome: "Bronze", papel: "Dato crudo", logo: "databricks" },
        { nome: "Silver", papel: "Dato tratado", logo: "databricks" },
        { nome: "Gold", papel: "20+ modelos dbt", logo: "dbt" },
        { nome: "Power BI", papel: "5 dashboards", logo: "power-bi" },
      ],
      competencias: [
        { area: "Lenguajes y procesamiento", itens: [
          { nome: "Python", logo: "python" }, { nome: "SQL", icone: "bi-database" },
          { nome: "Spark y PySpark", logo: "spark" }, { nome: "Databricks", logo: "databricks" },
        ] },
        { area: "Modelado y BI", itens: [
          { nome: "dbt", logo: "dbt" }, { nome: "Modelado dimensional", icone: "bi-diagram-3" },
          { nome: "Power BI y DAX", logo: "power-bi" },
        ] },
        { area: "Orquestación y streaming", itens: [
          { nome: "Airflow", logo: "airflow" }, { nome: "Databricks Workflows", logo: "databricks" },
          { nome: "Data Factory", logo: "azure" }, { nome: "Kafka", logo: "kafka" },
        ] },
        { area: "Cloud e infraestructura", itens: [
          { nome: "AWS", logo: "aws" }, { nome: "Azure", logo: "azure" }, { nome: "GCP", logo: "google-cloud" },
          { nome: "Snowflake", logo: "snowflake" }, { nome: "Terraform", logo: "terraform" },
          { nome: "Docker", logo: "docker" }, { nome: "CI/CD", icone: "bi-arrow-repeat" },
        ] },
      ],
      formacao: [
        { titulo: "Análisis y Desarrollo de Sistemas", periodo: "2023 – 2026", local: "Grupo Projeção", texto: "" },
        { titulo: "Databricks Fundamentals Accreditation", periodo: "Certificación", local: "Databricks", texto: "" },
      ],
      experiencias: [
        {
          titulo: "Ingeniero de Datos",
          periodo: "ago 2023 – actual",
          local: "CSkinStore · Balneário Camboriú, SC, Brasil",
          itens: [
            "Reduje en un 60% el tiempo de generación de reportes en un e-commerce con ~4 mil pedidos/día.",
            "Data Warehouse en Star Schema con dbt y Arquitectura Medallion (Bronze → Gold), con 20+ modelos, tests automatizados y macros reutilizables.",
            "Refactoricé 20+ queries SQL e hice tuning de tablas Delta en Databricks, llevando ejecuciones de minutos a segundos.",
            "Pipelines diarios con Databricks Workflows y Azure Data Factory, con alertas proactivas para garantizar los SLAs.",
            "Gobernanza con Unity Catalog (control de acceso, catalogación y lineage) y 5 dashboards en Power BI con DAX avanzado.",
          ],
        },
        {
          titulo: "Ingeniero de Datos",
          periodo: "ene 2026 – jun 2026",
          local: "Roda Gigante Produção · Brasília, DF, Brasil",
          itens: [
            "Desarrollé cerca de 5 modelos dbt integrando información corporativa para consumo analítico.",
            "Mantuve pipelines en Databricks e implementé rutinas de validación y monitoreo de calidad de datos.",
            "Apoyé la gobernanza con Unity Catalog y la construcción de dashboards en Power BI.",
          ],
        },
        {
          titulo: "Desarrollador de Datos Independiente",
          periodo: "ene 2023 – actual",
          local: "Proyectos propios · github.com/ArthurTheWorld",
          itens: [
            "Proyectos públicos que reproducen arquitecturas de datos corporativas modernas: Data Warehouse, Lakehouse, streaming, IaC y MLOps.",
          ],
        },
      ],
      servicos: [
        { icone: "bi-diagram-3", titulo: "Pipelines de datos", texto: "Ingesta y orquestación batch y streaming con Airflow, Databricks y Data Factory." },
        { icone: "bi-database", titulo: "Data Warehouse & Lakehouse", texto: "Modelado dimensional con dbt y Arquitectura Medallion, con tests y gobernanza." },
        { icone: "bi-speedometer2", titulo: "Rendimiento & costos", texto: "Tuning de SQL y tablas Delta para consultas más rápidas y baratas." },
        { icone: "bi-bar-chart-line", titulo: "Dashboards en Power BI", texto: "KPIs financieros, operativos y comerciales con DAX avanzado." },
        { icone: "bi-cloud", titulo: "Cloud & Infraestructura", texto: "AWS, Azure y GCP con Terraform, Docker y CI/CD." },
      ],
    },
  };

  if (IDIOMA !== "pt") {
    const t = TRADUCOES[IDIOMA];
    Object.assign(DADOS, t, {
      categorias: DADOS.categorias.map((c) => CATEGORIAS[IDIOMA][c] || c),
      projetos: traduzirProjetos(IDIOMA),
    });
    document.documentElement.lang = IDIOMA;
    const descricao = document.querySelector('meta[name="description"]');
    if (descricao) descricao.content = IDIOMA === "en" ? `${DADOS.nome}'s portfolio — ${t.titulo}` : `Portafolio de ${DADOS.nome} — ${t.titulo}`;

    // Troca os textos fixos do HTML (rótulos, placeholders e descrições para leitores de tela)
    const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = andar.nextNode(); n; n = andar.nextNode()) {
      const s = n.nodeValue.trim();
      if (s && tr(s) !== s) n.nodeValue = n.nodeValue.replace(s, tr(s));
    }
    document.querySelectorAll("[placeholder], [aria-label]").forEach((el) => {
      ["placeholder", "aria-label"].forEach((a) => {
        const v = el.getAttribute(a);
        if (v && tr(v) !== v) el.setAttribute(a, tr(v));
      });
    });
  }

  // ---------- Botão PT / EN / ES ----------
  const botao = document.createElement("div");
  botao.className = "idioma";
  botao.setAttribute("role", "group");
  botao.setAttribute("aria-label", tr("Idioma"));
  botao.innerHTML = [["pt", "PT", "Português"], ["en", "EN", "English"], ["es", "ES", "Español"]]
    .map(([cod, rotulo, nome]) => `<button type="button" lang="${cod}" data-idioma="${cod}" aria-pressed="${cod === IDIOMA}" title="${nome}"><span aria-hidden="true">${rotulo}</span><span class="so-leitor">${nome}</span></button>`)
    .join("");
  botao.addEventListener("click", (e) => {
    const escolhido = e.target.closest("button")?.dataset.idioma;
    if (!escolhido || escolhido === IDIOMA) return;
    try { localStorage.setItem("idioma", escolhido); } catch {}
    // O endereço guarda o idioma (dá para compartilhar o link); o reload mantém a rolagem
    const url = new URL(location.href);
    if (escolhido === "pt") url.searchParams.delete("lang"); else url.searchParams.set("lang", escolhido);
    history.replaceState(null, "", url);
    location.reload();
  });
  document.body.appendChild(botao);
})();
