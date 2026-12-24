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
    "Objetivo": ["Goal", "Objetivo"], "O que fiz": ["What I did", "Qué hice"], "Resultado": ["Result", "Resultado"],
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
      "F1 Strategy Lakehouse": ["Lakehouse with real Formula 1 races: DuckDB and dbt, a lap-time model, a pit stop simulator and a Streamlit dashboard.", "20 real races from 2026"],
      "Pipeline Observability API": ["FastAPI service that reads dbt artifacts and tells whether today's data can be trusted, with auditing and privacy by design (LGPD).", "A traffic light that explains why"],
      "Data Warehouse no Databricks": ["Landing → Bronze → Silver → Gold pipeline with Delta Live Tables, Structured Streaming and Unity Catalog Volumes.", "Landing → Bronze → Silver → Gold", "Data Warehouse on Databricks"],
      "CNPJ Lakehouse": ["Lakehouse on Brazil's open company registry (CNPJ): ~60 million companies and ~100 GB, handling skew and a messy layout.", "Skew, small files and incremental loads"],
      "CVM Fundos no BigQuery": ["Lakehouse of Brazilian investment funds (CVM) on BigQuery (raw / staging / marts) with dbt, Airflow and CI, stored procedures with SCD2 history and quality audit, a cost report and a Power BI layer.", "Procedures, SCD2 and measured cost", "CVM Funds on BigQuery"],
      "Bank Lakehouse no Snowflake": ["Banking lakehouse on Snowflake with Snowpipe, dbt, Airflow and Terraform, personal-data masking (LGPD), a Streamlit dashboard and a loan-default risk model evaluated without leakage.", "Snowpipe, LGPD and ML", "Bank Lakehouse on Snowflake"],
      "Shark Lakehouse": ["Lakehouse of open shark occurrence records (OBIS and GBIF) on Apache Iceberg, with data quarantine, cross-source deduplication, a spatially validated model and a Streamlit dashboard.", "Iceberg, time travel and quality", "Shark Lakehouse"],
      "Fabric Combustíveis Lakehouse": ["Lakehouse of Brazilian fuel prices (ANP open data) on PySpark and Delta, designed for Microsoft Fabric and validated locally, with SCD2, quality tests and a Streamlit dashboard.", "Designed for Microsoft Fabric", "Fabric Fuel Prices Lakehouse"],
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
      "F1 Strategy Lakehouse": ["Lakehouse con carreras reales de Fórmula 1: DuckDB y dbt, modelo de tiempo por vuelta, simulador de pit stop y dashboard en Streamlit.", "20 carreras reales de 2026"],
      "Pipeline Observability API": ["API en FastAPI que lee los artefactos de dbt e indica si los datos de hoy son confiables, con auditoría y privacidad desde el diseño (LGPD).", "Un semáforo que explica el motivo"],
      "Data Warehouse no Databricks": ["Pipeline Landing → Bronze → Silver → Gold con Delta Live Tables, Structured Streaming y Volumes de Unity Catalog.", "Landing → Bronze → Silver → Gold", "Data Warehouse en Databricks"],
      "CNPJ Lakehouse": ["Lakehouse sobre los datos abiertos de empresas de Brasil (CNPJ): ~60 millones de empresas y ~100 GB, manejando skew y un layout desordenado.", "Skew, small files y carga incremental"],
      "CVM Fundos no BigQuery": ["Lakehouse de fondos de inversión de Brasil (CVM) en BigQuery (raw / staging / marts) con dbt, Airflow y CI, stored procedures con historial SCD2 y auditoría de calidad, informe de costo y capa Power BI.", "Procedures, SCD2 y costo medido", "Fondos CVM en BigQuery"],
      "Bank Lakehouse no Snowflake": ["Lakehouse bancario en Snowflake con Snowpipe, dbt, Airflow y Terraform, enmascaramiento de datos personales (LGPD), dashboard en Streamlit y modelo de riesgo de impago evaluado sin fuga de datos.", "Snowpipe, LGPD y ML", "Bank Lakehouse en Snowflake"],
      "Shark Lakehouse": ["Lakehouse de registros abiertos de tiburones (OBIS y GBIF) en Apache Iceberg, con cuarentena de datos, deduplicación entre fuentes, modelo con validación espacial y panel en Streamlit.", "Iceberg, time travel y calidad", "Shark Lakehouse"],
      "Fabric Combustíveis Lakehouse": ["Lakehouse de precios de combustibles de Brasil (datos abiertos de la ANP) en PySpark y Delta, diseñado para Microsoft Fabric y validado localmente, con SCD2, pruebas de calidad y panel en Streamlit.", "Diseñado para Microsoft Fabric", "Fabric Combustibles Lakehouse"],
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
  // ---------- Projetos: objetivo, o que fiz e resultado ----------
  const ENTREGAS = {
    en: {
      "F1 Strategy Lakehouse": ["Use real Formula 1 data to test whether a model can point to the best moment for a pit stop.", "Layered pipeline with DuckDB and dbt, a lap-time model, a pit stop simulator and a Streamlit dashboard.", "Ran on all 20 races of 2026 (23,626 laps). The model tied with linear regression, and that result is documented. 57 tests."],
      "Pipeline Observability API": ["Tell the on-call engineer, quickly, whether today's data can be trusted.", "FastAPI service that reads dbt results and returns a traffic light with the reason, with auditing and personal-data protection (LGPD).", "153 tests, including proof that internal SQL and personal data never leave through the API. Not yet deployed to a real cluster."],
      "Data Warehouse no Databricks": ["Build a sales data warehouse the way companies do, from ingestion to analytics tables.", "Landing, Bronze, Silver and Gold layers on Databricks, with Delta Live Tables, streaming and Unity Catalog.", "Dimensional model (facts and dimensions) ready for BI, using simulated sales data."],
      "CNPJ Lakehouse": ["Process Brazil's public company registry (~60 million companies, ~100 GB) without taking hours or redoing everything every month.", "Spark and Delta pipeline with skew handling, file compaction, hash-based incremental loads and a quarantine for invalid records.", "66 tests on synthetic data in the registry's format. The full 100 GB load has not been run yet."],
      "CVM Fundos no BigQuery": ["Organize Brazil's public investment fund data (CVM) for return analysis.", "BigQuery pipeline with dbt, Airflow and Terraform, change history (SCD2), quality audits and a cost report.", "139 tests; returns for 250 series were recomputed by hand with zero differences. Validated on synthetic data, not yet on a real GCP account."],
      "Bank Lakehouse no Snowflake": ["Bring banking data to analytics in near real time while protecting personal data under LGPD.", "Snowpipe, dbt and Airflow on Snowflake, role-based masking, a Streamlit dashboard and a loan-default risk model.", "Logic validated on 1,056,320 real transactions. A test showed that, without a safety window, 50,000 transactions vanished with no error. 148 tests."],
      "Shark Lakehouse": ["Combine open shark records from two scientific sources and know which data can be trusted.", "Apache Iceberg lakehouse with 11 quality rules, a quarantine that keeps the reason, cross-source deduplication and a Streamlit dashboard.", "Of 2,365 real records, 44 were rejected and 488 were duplicates; 1,833 reliable records remain. 79 tests."],
      "Fabric Combustíveis Lakehouse": ["Track fuel prices in Brazil with ANP open data and know which prices deserve suspicion.", "Bronze, silver and gold layers in PySpark and Delta, gas station brand history (SCD2), quality tests, a Streamlit dashboard and a Direct Lake model defined for Fabric.", "1.6 million real prices loaded, and running it again changes no rows. 52 tests. Validated locally, not yet run in a Fabric workspace."],
      "Olist Analytics Pipeline": ["Turn ~100k real marketplace orders into sales, delivery and payment metrics.", "DuckDB and dbt pipeline (fact and dimensions) and a Streamlit dashboard filtered by period, state and category.", "dbt tests caught 789 duplicated reviews in the original data."],
      "CDC Lakehouse": ["Send every change in the production database to analytics in real time, without duplicating data.", "Change data capture from Postgres with Debezium, Kafka and Spark writing to Delta Lake, plus dbt and Metabase.", "Replaying events does not duplicate rows, and a new database column reaches Delta without restarting services."],
      "Streaming de dados financeiros": ["Track stock quotes in real time.", "Yahoo Finance quotes published to Kafka and processed with Spark Structured Streaming into GCS and BigQuery.", "Configurable portfolio and data written continuously to the cloud, with the whole stack in Docker."],
      "Sentinela": ["Catch data that passes through the pipeline but is wrong, like volume dropping 70% or a column turning null.", "Platform that monitors quality targets (SLOs), compares against seasonal patterns, uses dbt lineage to size the impact and suggests the cause.", "Each incident is opened, diagnosed and closed automatically, with time to recovery (MTTR) measured."],
      "Data Quality Platform": ["Keep faulty e-commerce data from reaching reports.", "ELT pipeline with Airflow, dbt and Postgres, with checks for nulls, duplicates, value ranges and orphan keys.", "Checks across several layers, an observability dashboard and the whole environment in Docker."],
      "Logistics Data Contracts": ["Stop a field that changes type from silently breaking a pipeline.", "Data contracts in the ODCS industry standard, validated automatically on every push in CI.", "The build fails when data breaks the contract; tests prove it with a deliberately broken dataset."],
      "AWS Lakehouse com Terraform": ["Create an AWS data lake that can be rebuilt from scratch with one command.", "S3, Glue, IAM and Secrets Manager in Terraform, with bronze, silver and gold layers and the final layer on Databricks.", "All infrastructure versioned as code, with least privilege for Glue and attention to cost."],
      "Cripto ELT": ["Build a reliable hourly pipeline for cryptocurrency market data.", "Airflow, dbt, Postgres and an S3 data lake, with a contract at the API boundary and tests that block the load.", "Re-running does not duplicate data, and the pipeline alerts when data is more than 6 hours old."],
      "Fraud MLOps Platform": ["Put a fraud detection model into operation, not just a notebook.", "MLflow to version the model, a FastAPI service that recommends approve, review or block, drift monitoring and CI/CD.", "Base model with 94% accuracy served through an API, with 9 integration tests."],
      "Pipeline Doctor": ["Cut the repetitive work of investigating pipeline failures.", "When an Airflow task fails, the pipeline anonymizes the error, asks an LLM for the cause and fix, and logs the incident.", "Diagnosis in a validated format, personal data removed before it leaves, and 19 tests with no network dependency."],
      "RAG local": ["Answer questions about your own documents without sending anything to paid APIs.", "100% local RAG with ChromaDB and Ollama, hybrid search and a hallucination check, exposed through an API.", "4 real bugs documented and fixed, such as an accent that broke the search."],
    },
    es: {
      "F1 Strategy Lakehouse": ["Usar datos reales de Fórmula 1 para probar si un modelo puede indicar el mejor momento para entrar a boxes.", "Pipeline en capas con DuckDB y dbt, modelo de tiempo por vuelta, simulador de pit stop y panel en Streamlit.", "Corrió con las 20 carreras de 2026 (23.626 vueltas). El modelo empató con la regresión lineal y el resultado está documentado. 57 tests."],
      "Pipeline Observability API": ["Responder rápido, a quien está de guardia, si los datos de hoy son confiables.", "API en FastAPI que lee los resultados de dbt y devuelve un semáforo con el motivo, con auditoría y protección de datos personales (LGPD).", "153 tests, incluida la prueba de que el SQL interno y los datos personales no salen por la API. Aún sin deploy en un clúster real."],
      "Data Warehouse no Databricks": ["Montar un data warehouse de ventas como se hace en una empresa, de la ingesta a las tablas de análisis.", "Capas Landing, Bronze, Silver y Gold en Databricks, con Delta Live Tables, streaming y Unity Catalog.", "Modelo dimensional (hechos y dimensiones) listo para BI, con datos de ventas simulados."],
      "CNPJ Lakehouse": ["Procesar la base pública de empresas de Brasil (~60 millones de empresas, ~100 GB) sin tardar horas ni rehacer todo cada mes.", "Pipeline en Spark y Delta con manejo de skew, compactación de archivos, carga incremental por hash y cuarentena de registros inválidos.", "66 tests con datos sintéticos en el formato oficial. La carga completa de los 100 GB aún no se ejecutó."],
      "CVM Fundos no BigQuery": ["Organizar los datos públicos de fondos de inversión de Brasil (CVM) para analizar rentabilidad.", "Pipeline en BigQuery con dbt, Airflow y Terraform, historial de cambios (SCD2), auditoría de calidad e informe de costo.", "139 tests; la rentabilidad de 250 series se recalculó a mano sin ninguna diferencia. Validado con datos sintéticos, aún sin cuenta GCP real."],
      "Bank Lakehouse no Snowflake": ["Llevar datos bancarios al análisis casi en tiempo real, protegiendo los datos personales según la LGPD.", "Snowpipe, dbt y Airflow en Snowflake, enmascaramiento por rol, panel en Streamlit y modelo de riesgo de impago.", "Lógica validada con 1.056.320 transacciones reales. Un test mostró que, sin la ventana de seguridad, 50.000 transacciones desaparecían sin error. 148 tests."],
      "Shark Lakehouse": ["Unir registros abiertos de tiburones de dos fuentes científicas y saber en qué datos se puede confiar.", "Lakehouse en Apache Iceberg con 11 reglas de calidad, cuarentena con el motivo, deduplicación entre fuentes y panel en Streamlit.", "De 2.365 registros reales, 44 fueron rechazados y 488 eran duplicados; quedaron 1.833 confiables. 79 tests."],
      "Fabric Combustíveis Lakehouse": ["Seguir los precios de combustibles en Brasil con datos abiertos de la ANP y saber qué precios merecen desconfianza.", "Capas bronze, silver y gold en PySpark y Delta, historial de marca de las estaciones (SCD2), pruebas de calidad, panel en Streamlit y modelo Direct Lake definido para Fabric.", "1,6 millones de precios reales cargados, y volver a ejecutarlo no altera ninguna fila. 52 tests. Validado localmente, aún no ejecutado en un workspace de Fabric."],
      "Olist Analytics Pipeline": ["Convertir ~100 mil pedidos reales de un marketplace en indicadores de ventas, entrega y pago.", "Pipeline con DuckDB y dbt (hechos y dimensiones) y dashboard en Streamlit con filtros por período, estado y categoría.", "Los tests de dbt detectaron 789 reseñas duplicadas en los datos originales."],
      "CDC Lakehouse": ["Llevar cada cambio de la base de producción al entorno de análisis en tiempo real, sin duplicar datos.", "Captura de cambios de Postgres con Debezium, Kafka y Spark escribiendo en Delta Lake, con dbt y Metabase.", "Reprocesar eventos no duplica filas, y una columna nueva en la base llega a Delta sin reiniciar servicios."],
      "Streaming de dados financeiros": ["Seguir cotizaciones de la bolsa en tiempo real.", "Cotizaciones de Yahoo Finance publicadas en Kafka y procesadas con Spark Structured Streaming hasta GCS y BigQuery.", "Cartera configurable y datos grabados de forma continua en la nube, con toda la infraestructura en Docker."],
      "Sentinela": ["Detectar cuando un dato pasa por el pipeline pero está mal, como un volumen que cayó 70% o una columna que quedó nula.", "Plataforma que monitorea metas de calidad (SLOs), compara con el patrón estacional, usa el lineage de dbt para medir el alcance y sugiere la causa.", "Cada incidente se abre, se diagnostica y se cierra solo, con el tiempo de recuperación (MTTR) medido."],
      "Data Quality Platform": ["Evitar que datos de e-commerce con errores lleguen a los informes.", "Pipeline ELT con Airflow, dbt y Postgres, con controles de nulos, duplicados, rangos de valores y claves huérfanas.", "Controles en varias capas, panel de observabilidad y todo el entorno en Docker."],
      "Logistics Data Contracts": ["Evitar que un campo que cambia de tipo rompa un pipeline en silencio.", "Contratos de datos en el estándar de mercado ODCS, validados automáticamente en cada push en el CI.", "El build falla cuando los datos rompen el contrato; los tests lo prueban con un conjunto de datos roto a propósito."],
      "AWS Lakehouse com Terraform": ["Crear un data lake en AWS que se pueda recrear desde cero con un comando.", "S3, Glue, IAM y Secrets Manager en Terraform, con capas bronze, silver y gold y la capa final en Databricks.", "Toda la infraestructura versionada como código, con permisos mínimos para Glue y atención al costo."],
      "Cripto ELT": ["Montar un pipeline confiable de datos del mercado de criptomonedas, actualizado cada hora.", "Airflow, dbt, Postgres y data lake en S3, con contrato en la entrada de la API y tests que bloquean la carga.", "Volver a ejecutar no duplica datos, y el pipeline alerta cuando la información pasa de 6 horas sin actualizarse."],
      "Fraud MLOps Platform": ["Poner un modelo de detección de fraude en operación, no solo en un notebook.", "MLflow para versionar el modelo, API en FastAPI que recomienda aprobar, revisar o bloquear, monitoreo de drift y CI/CD.", "Modelo base con 94% de exactitud servido por API, con 9 tests de integración."],
      "Pipeline Doctor": ["Reducir el trabajo repetitivo de investigar fallas de pipeline.", "Cuando una task de Airflow falla, el pipeline anonimiza el error, le pide a un LLM la causa y la corrección, y registra el incidente.", "Diagnóstico en formato validado, datos personales eliminados antes de salir y 19 tests que no dependen de la red."],
      "RAG local": ["Responder preguntas sobre documentos propios sin enviar nada a APIs de pago.", "RAG 100% local con ChromaDB y Ollama, búsqueda híbrida y verificador de alucinaciones, expuesto por API.", "4 bugs reales documentados y corregidos, como un acento que rompía la búsqueda."],
    },
  };
  const traduzirProjetos = (lingua) => DADOS.projetos.map((p) => {
    const [descricao, destaque, titulo] = PROJETOS[lingua][p.titulo] || [];
    const [objetivo, fiz, resultado] = ENTREGAS[lingua][p.titulo] || [];
    return { ...p, titulo: titulo || p.titulo, descricao: descricao || p.descricao,
      objetivo: objetivo || p.objetivo, fiz: fiz || p.fiz, resultado: resultado || p.resultado,
      destaque: destaque || p.destaque, categoria: CATEGORIAS[lingua][p.categoria] || p.categoria };
  });

  // ---------- Dados traduzidos (mesma forma de dados.js) ----------
  const TRADUCOES = {
    en: {
      titulo: "Data Engineer",
      frasesDigitadas: ["Data Engineer", "Analytics Engineer", "pipeline builder"],
      fato: "5+ years of experience with data, 3+ with Databricks, dbt and Spark",
      resumo:
        "Data Engineer with over 5 years of experience with data: 2.5 of independent study and research and over 3 in data engineering, with Databricks, dbt, Spark and Airflow, " +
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
        { valor: 5, sufixo: "+", rotulo: "Years of experience with data" },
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
          local: "CSkinStore · Balneário Camboriú, SC, Brazil · Remote",
          itens: [
            "Cut analytical report generation time by 60% at an e-commerce business with ~4,000 orders/day.",
            "Star Schema Data Warehouse with dbt and Medallion Architecture (Bronze → Gold): 20+ models, automated tests, reusable macros and Data Contracts validated in CI/CD.",
            "Refactored 20+ SQL queries and tuned Delta tables on Databricks (OPTIMIZE and Z-ORDER), taking runs from minutes to seconds.",
            "Batch and streaming pipelines with Spark/PySpark and Kafka, orchestrated with Databricks Workflows, Airflow and Azure Data Factory, with raw data in Azure Blob Storage and infrastructure in Terraform.",
            "Governance with Unity Catalog (access control, cataloging and lineage) and privacy (LGPD) by design; 5 Power BI dashboards with advanced DAX.",
          ],
        },
        {
          titulo: "Data Engineer (Freelance)",
          periodo: "Jan 2026 – Jun 2026",
          local: "Roda Gigante Produção · Brasília, DF, Brazil · On-site",
          itens: [
            "Built about 5 dbt models integrating corporate data for analytics, in a multicloud environment (GCP and AWS) with Databricks.",
            "BigQuery with stored procedures to cut query time and orchestration on Cloud Composer (Airflow); S3 data lake with Glue Data Catalog.",
            "Maintained batch and streaming pipelines on Databricks with Spark and Kafka, with infrastructure provisioned through Terraform.",
            "Data quality validation and monitoring with Data Contracts and dbt tests in CI/CD; supported governance with Unity Catalog and Power BI dashboards.",
          ],
        },
        {
          titulo: "Data Engineer (personal projects)",
          periodo: "Jan 2023 – present",
          local: "Independent · Remote · github.com/ArthurTheWorld",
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
      fato: "5+ años de experiencia con datos, 3+ con Databricks, dbt y Spark",
      resumo:
        "Ingeniero de Datos con más de 5 años de experiencia con datos: 2,5 de estudio e investigación independiente y más de 3 en ingeniería de datos, con Databricks, dbt, Spark y Airflow, " +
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
        { valor: 5, sufixo: "+", rotulo: "Años de experiencia con datos" },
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
          local: "CSkinStore · Balneário Camboriú, SC, Brasil · Remoto",
          itens: [
            "Reduje en un 60% el tiempo de generación de reportes analíticos en un e-commerce con ~4 mil pedidos/día.",
            "Data Warehouse en Star Schema con dbt y Arquitectura Medallion (Bronze → Gold), con 20+ modelos, tests automatizados, macros reutilizables y Data Contracts validados en CI/CD.",
            "Refactoricé 20+ queries SQL e hice tuning de tablas Delta en Databricks (OPTIMIZE y Z-ORDER), llevando ejecuciones de minutos a segundos.",
            "Pipelines batch y streaming con Spark/PySpark y Kafka, orquestados con Databricks Workflows, Airflow y Azure Data Factory, con datos crudos en Azure Blob Storage e infraestructura en Terraform.",
            "Gobernanza con Unity Catalog (control de acceso, catalogación y lineage) y privacidad (LGPD) desde el diseño; 5 dashboards en Power BI con DAX avanzado.",
          ],
        },
        {
          titulo: "Ingeniero de Datos (Freelance)",
          periodo: "ene 2026 – jun 2026",
          local: "Roda Gigante Produção · Brasília, DF, Brasil · Presencial",
          itens: [
            "Desarrollé cerca de 5 modelos dbt que integran información corporativa para consumo analítico, en un entorno multicloud (GCP y AWS) con Databricks.",
            "BigQuery con stored procedures para reducir el tiempo de consulta y orquestación en Cloud Composer (Airflow); data lake en S3 con Glue Data Catalog.",
            "Mantuve pipelines batch y streaming en Databricks con Spark y Kafka, con infraestructura aprovisionada con Terraform.",
            "Rutinas de validación y monitoreo de calidad con Data Contracts y tests de dbt en CI/CD; apoyo a la gobernanza con Unity Catalog y a dashboards en Power BI.",
          ],
        },
        {
          titulo: "Ingeniero de Datos (proyectos propios)",
          periodo: "ene 2023 – actual",
          local: "Independiente · Remoto · github.com/ArthurTheWorld",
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
