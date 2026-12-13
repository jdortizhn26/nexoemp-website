/* ════════════════════════════════════════════════════════════════
   Nexo Empresarial — Índice de Análisis & Noticias
   ────────────────────────────────────────────────────────────────
   FUENTE ÚNICA de la lista de artículos. Para publicar uno nuevo:

   1. Agrega una entrada AL INICIO del arreglo de abajo (el más
      reciente va primero). El campo "slug" será el nombre del
      archivo HTML, en minúsculas y con guiones.
   2. Corre:  node scripts/nuevo-articulo.mjs
      (genera la página desde la plantilla, la portada OG, los
      bloques SEO y la entrada en sitemap.xml).
   3. Redacta el cuerpo en analisis/<slug>.html reemplazando lo
      que quedó entre [[corchetes]].

   Detalle completo en analisis/README.md. Tanto la portada
   (últimos 3) como el hub /analisis se generan automáticamente
   desde este arreglo.

   Categorías sugeridas: "Análisis legal", "Fiscal / SAR",
   "Decretos", "Contable", "Noticias", "Guía".

   ── CAMPOS ──────────────────────────────────────────────────────
   Obligatorios: slug · title · category · date · author · excerpt
   SEO (también obligatorios; los usa scripts/bloques-seo.mjs):
     metaTitle  Título para <title>/Open Graph. DEBE ser distinto
                del title (que es el H1) — sin el sufijo de marca,
                que lo agrega el generador.
     intent     Intención de búsqueda que resuelve el artículo.
                Se muestra arriba del TL;DR y orienta la redacción.
     cluster    Grupo temático para el interlinkeado automático
                ("fiscal", "formalizacion", "contable", "laboral").
     tldr       3–4 conclusiones en una frase cada una (key takeaways).
     faq        3+ preguntas frecuentes {q, a}; alimentan el bloque
                visible y el schema FAQPage de la página.
   Opcionales:
     updated    Fecha AAAA-MM-DD de la última revisión de fondo del
                artículo; sale como dateModified en el schema.
     relacionados
                Lista de slugs que van primero en "Seguir leyendo",
                antes de la regla automática por cluster. Sirve para
                dar enlaces a artículos que la regla deja sin ninguno.
                El chequeo de CI falla si un slug no existe.
   ════════════════════════════════════════════════════════════════ */
window.NEXO_ARTICLES = [
  {
    slug: "reformas-lavado-de-activos-decreto-321-2026",
    title: "Reformas antilavado en Honduras: qué cambia con el Decreto 321-2026 para empresas, profesionales y activos virtuales",
    metaTitle: "Decreto 321-2026: reformas a la Ley contra el Lavado de Activos",
    category: "Decretos",
    date: "2026-12-13",
    author: "Dirección profesional",
    cluster: "formalizacion",
    relacionados: [
      "constituir-sociedad-honduras-ruta-formalizacion",
      "contador-externo-o-departamento-contable",
      "comerciante-individual-vs-sociedad",
    ],
    intent: "Saber si su negocio o su profesión queda obligado por las reformas antilavado vigentes desde el 8 de diciembre de 2026, qué obligaciones y multas trae y qué cambia para los activos virtuales.",
    excerpt: "El Decreto 321-2026 reforma la Ley Especial contra el Lavado de Activos y la ley de las APNFD, vigente desde el 8 de diciembre de 2026. Le explicamos quién queda obligado, qué debe tener en orden, cuánto pueden ser las multas y cómo se regularán los proveedores de activos virtuales.",
    tldr: [
      "El Decreto 321-2026, publicado en La Gaceta 37,315 el 8 de diciembre de 2026 y vigente desde ese día (artículo 12), no es una ley nueva: reforma la Ley Especial contra el Lavado de Activos, la Ley de APNFD, la Ley sobre Privación Definitiva del Dominio y un artículo de la Ley del Sistema Financiero.",
      "Abogados, notarios y contadores públicos son APNFD solo cuando preparan o realizan para sus clientes operaciones de compraventa de inmuebles, administración de dinero o activos, creación o compraventa de sociedades y servicios societarios como domicilio o socio nominal; la sola colegiación no obliga a registrarse ante la CNBS.",
      "Las APNFD deben registrarse una vez ante la CNBS, actualizar el registro cada año, tener un programa de cumplimiento proporcional a su tamaño y conservar los registros cinco años; la multa llega hasta 50 salarios mínimos promedio por infracción.",
      "Crea el Registro de Proveedores de Servicios de Activos Virtuales (REPSAV) a cargo de la CNBS para las personas jurídicas que intercambian, transfieren o custodian activos virtuales para terceros, con plazos de adecuación antes de poder sancionar."
    ],
    faq: [
      {
        q: "¿El Decreto 321-2026 es una nueva ley contra el lavado de activos?",
        a: "No. Reforma la Ley Especial contra el Lavado de Activos (Decreto 144-2014), la Ley para la Regulación de Actividades y Profesiones No Financieras Designadas (Decreto 131-2014), la Ley sobre Privación Definitiva del Dominio de Bienes de Origen Ilícito (Decreto 27-2010) y el artículo 127 de la Ley del Sistema Financiero. Las leyes anteriores siguen vigentes con su nuevo texto."
      },
      {
        q: "¿Desde cuándo rigen las reformas antilavado de 2026?",
        a: "Desde el 8 de diciembre de 2026, día en que se publicaron en La Gaceta número 37,315. El artículo 12 del Decreto 321-2026 dispone que entra en vigencia a partir de su publicación."
      },
      {
        q: "¿Un contador o un abogado tiene que registrarse como APNFD ante la CNBS?",
        a: "Solo si prepara o realiza para sus clientes alguna de las operaciones que enumera el artículo 3 de la Ley de APNFD, como la compraventa de inmuebles, la administración de dinero o activos o la creación y compraventa de sociedades. El artículo 11 aclara que la sola colegiación o el exequátur no obligan a inscribirse si no se ejerce una actividad cubierta."
      },
      {
        q: "¿Cuánto es la multa para una APNFD que incumple?",
        a: "Hasta 50 salarios mínimos promedio vigentes por cada infracción acreditada, según su gravedad y el tamaño y los recursos del obligado (artículo 25 de la Ley de APNFD). Para faltas leves caben medidas correctivas o amonestación, y la CNBS debe emitir el reglamento de sanciones antes de imponerlas."
      },
      {
        q: "¿Qué cambia para las criptomonedas en Honduras?",
        a: "Las personas jurídicas que intercambian, transfieren o custodian activos virtuales para terceros pasan a ser Proveedores de Servicios de Activos Virtuales (PSAV), supervisados por la CNBS, y deben inscribirse en el nuevo registro REPSAV. La CNBS tiene hasta cuatro meses para habilitarlo y, desde que lo anuncie, los operadores existentes tienen tres meses para inscribirse sin ser sancionados por falta de registro antes de ese plazo."
      },
      {
        q: "¿Puede un banco cerrarme la cuenta solo porque una autoridad pidió información?",
        a: "No. El nuevo artículo 6-A prohíbe limitar, restringir, rechazar o terminar una relación únicamente por un requerimiento de autoridad competente, y el artículo 27 lo prohíbe por el solo hecho de haber enviado un reporte de operación sospechosa. La decisión debe basarse en un análisis de riesgo individual y documentado."
      }
    ]
  },
  {
    slug: "recibo-por-honorarios-oficina-virtual-sar",
    title: "Recibo por honorarios en Honduras: desde el 6 de enero de 2027 solo se emite en la Oficina Virtual del SAR",
    metaTitle: "Recibo por honorarios en la Oficina Virtual del SAR: obligatorio en 2027",
    category: "Fiscal / SAR",
    date: "2026-12-13",
    author: "Dirección profesional",
    cluster: "fiscal",
    relacionados: [
      "acuerdo-739-2026-reforma-regimen-facturacion",
      "facturacion-conforme-sar-honduras",
      "que-es-el-rtn-y-como-obtenerlo-sar",
    ],
    intent: "Saber desde cuándo debe emitir sus recibos por honorarios en la Oficina Virtual del SAR, si todavía puede usar los recibos impresos y qué hacer con los que le sobren.",
    excerpt: "El Acuerdo 739-2026 obliga a emitir los recibos por honorarios profesionales solo en la Oficina Virtual del SAR. Desde el 6 de enero de 2027 los talonarios de imprenta dejan de servir, aunque su CAI siga vigente, y los que sobren se notifican hasta el 12 de febrero.",
    tldr: [
      "El Acuerdo 739-2026, publicado en La Gaceta 37,314 el 7 de diciembre de 2026, obliga a emitir los Recibos por Honorarios Profesionales y las Constancias de Donación exclusivamente en la Oficina Virtual del SAR (artículos 47 y 53-A del Reglamento del Régimen de Facturación).",
      "El acuerdo entra en vigor a los 30 días calendario de su publicación; el SAR comunicó a los contribuyentes que la obligación rige desde el 6 de enero de 2027.",
      "Desde esa fecha los recibos de imprenta no se pueden usar, aunque no haya llegado su fecha límite de emisión ni se haya agotado el rango autorizado (artículo 76).",
      "Los recibos impresos que le sobren se notifican como no utilizados dentro de los primeros 10 días hábiles de febrero de 2027: a más tardar el viernes 12 de febrero."
    ],
    faq: [
      {
        q: "¿Desde cuándo es obligatorio emitir el recibo por honorarios en la Oficina Virtual del SAR?",
        a: "Desde el 6 de enero de 2027. El Acuerdo 739-2026 se publicó en La Gaceta el 7 de diciembre de 2026 y entra en vigor dentro de los 30 días calendario siguientes (artículo 4); el SAR fijó esa fecha en su comunicación a los contribuyentes."
      },
      {
        q: "¿Puedo seguir usando mis recibos por honorarios impresos si el CAI sigue vigente?",
        a: "No. Según el artículo 76 del Reglamento del Régimen de Facturación, reformado por el Acuerdo 739-2026, desde que es obligatorio emitir por la Oficina Virtual no se pueden usar documentos de otra modalidad, aunque no se haya alcanzado la fecha límite de emisión ni finalizado el rango autorizado."
      },
      {
        q: "¿Qué hago con los recibos por honorarios impresos que no usé?",
        a: "Debe notificar su no utilización al SAR dentro de los primeros 10 días hábiles del mes siguiente a la entrada en vigor de la obligación (artículo 76). El SAR indicó que la notificación se hace en la Oficina Virtual y que el plazo vence el 12 de febrero de 2027."
      },
      {
        q: "¿Cómo se anula un recibo por honorarios emitido en la Oficina Virtual?",
        a: "Desde la misma plataforma del SAR, en la interfaz de administración de documentos que esta disponga (artículo 41). Ya no se escribe la leyenda ANULADA sobre un papel, como se hace con los documentos impresos."
      },
      {
        q: "¿Tengo que imprimir original y copia del recibo emitido en la Oficina Virtual?",
        a: "No. El artículo 5 del Reglamento exige original y copia para los comprobantes impresos, pero aclara que esa obligación no aplica a los documentos fiscales emitidos por la Oficina Virtual."
      }
    ]
  },
  {
    slug: "acuerdo-739-2026-reforma-regimen-facturacion",
    title: "Acuerdo 739-2026: qué cambia en el régimen de facturación de Honduras y qué todavía no es obligatorio",
    metaTitle: "Reforma al Reglamento de Facturación: el Acuerdo 739-2026 explicado",
    category: "Decretos",
    date: "2026-12-13",
    author: "Dirección profesional",
    cluster: "fiscal",
    relacionados: [
      "recibo-por-honorarios-oficina-virtual-sar",
      "factura-electronica-honduras-que-viene",
      "facturacion-conforme-sar-honduras",
    ],
    intent: "Entender qué reforma el Acuerdo 739-2026 al Reglamento del Régimen de Facturación, qué cambia desde enero de 2027 y qué parte de la facturación electrónica todavía espera otros acuerdos.",
    excerpt: "El Acuerdo 739-2026 reforma el Reglamento del Régimen de Facturación: lleva los recibos por honorarios a la Oficina Virtual, ajusta la factura prevalorada y fija las reglas de la factura electrónica. Le explicamos qué rige desde enero de 2027 y qué todavía no es obligatorio.",
    tldr: [
      "El Acuerdo 739-2026 de la Secretaría de Finanzas, del 11 de noviembre de 2026 y publicado en La Gaceta 37,314 el 7 de diciembre de 2026, reforma el Reglamento del Régimen de Facturación (Acuerdo 481-2017) y entra en vigor a los 30 días calendario de su publicación.",
      "Lo que aplica de inmediato: los recibos por honorarios y las constancias de donación pasan a emitirse solo en la Oficina Virtual del SAR, y el promotor de un evento debe avisar al SAR con al menos 10 días hábiles de anticipación.",
      "El acuerdo define la factura electrónica: firma electrónica avanzada, código CAEE, representación gráfica, transmisión al SAR en un máximo de 24 horas y Prestadores de Servicios de Emisión.",
      "La factura electrónica todavía no es obligatoria: el SAR tiene que emitir otro acuerdo con la obligación y uno más con los protocolos técnicos (artículos 57 y 58); mientras tanto se sigue facturando con CAI."
    ],
    faq: [
      {
        q: "¿Qué es el Acuerdo 739-2026?",
        a: "Es la reforma al Reglamento del Régimen de Facturación, Otros Documentos Fiscales y Registro Fiscal de Imprentas (Acuerdo 481-2017). Lo emitió la Secretaría de Finanzas el 11 de noviembre de 2026 y se publicó en La Gaceta número 37,314 el 7 de diciembre de 2026."
      },
      {
        q: "¿Desde cuándo rige el Acuerdo 739-2026?",
        a: "Su artículo 4 dice que entra en vigor dentro de los 30 días calendario siguientes a su publicación en La Gaceta, que fue el 7 de diciembre de 2026. El SAR comunicó el 6 de enero de 2027 como fecha de inicio de la emisión de recibos por honorarios en la Oficina Virtual."
      },
      {
        q: "¿Con el Acuerdo 739-2026 ya es obligatoria la factura electrónica?",
        a: "No. El acuerdo regula cómo funcionará, pero el artículo 57 exige que el SAR apruebe otro acuerdo que establezca la obligación de emitir documentos fiscales electrónicos, y el artículo 58 deja para un acuerdo aparte los protocolos técnicos: formato JSON, catálogos, firma y generación del CAEE. Mientras no existan, se sigue facturando con CAI por imprenta o autoimpresor."
      },
      {
        q: "¿Qué es un Prestador de Servicios de Emisión?",
        a: "Es la persona natural o jurídica que ofrece su sistema a otros obligados tributarios para que emitan y transmitan sus documentos fiscales electrónicos. Debe inscribir su actividad ante el SAR y superar sus pruebas tecnológicas, pero no sustituye al obligado tributario: este sigue siendo el responsable ante el SAR (artículos 4, 54 y 54-A)."
      },
      {
        q: "¿Cuándo es válida una factura electrónica?",
        a: "Solo cuando el SAR la recibió y la procesó. Los artículos 39 y 54 lo establecen así, y la validez se consulta con el Código de Autorización de Emisión Electrónica (CAEE) en el validador del SAR."
      }
    ]
  },
  {
    slug: "amnistia-tributaria-honduras-decreto-226-2026",
    title: "Amnistía 2026 en Honduras: qué perdona el Decreto 226-2026 y cómo acogerse antes del 31 de diciembre",
    metaTitle: "Amnistía tributaria Honduras 2026: Decreto 226-2026 hasta el 31 de diciembre",
    category: "Decretos",
    date: "2026-11-30",
    author: "Dirección profesional",
    cluster: "fiscal",
    relacionados: [
      "multas-comunes-sar-como-evitarlas",
      "impuestos-empresa-honduras-isv-isr-retenciones",
      "obligaciones-laborales-empleador-honduras",
    ],
    intent: "Saber si puede acogerse a la amnistía vigente en Honduras, qué le perdona y qué tiene que pagar antes del 31 de diciembre de 2026.",
    excerpt: "El Decreto 226-2026 perdona hasta el 31 de diciembre de 2026 las multas, recargos e intereses de deudas con el SAR, el IHSS, las municipalidades, el Instituto de la Propiedad, el servicio de agua y la ENEE. La deuda principal sí se paga. Le explicamos quién califica y qué hacer.",
    tldr: [
      "El Decreto 226-2026, publicado en La Gaceta 37,284 el 2 de noviembre de 2026, concede hasta el 31 de diciembre de 2026 seis amnistías: tributaria (SAR), IHSS, municipal, vehicular, agua potable y energía eléctrica.",
      "Se perdonan las multas, los recargos y los intereses; el impuesto, la cotización o el consumo adeudado se tiene que pagar o, donde el decreto lo permite, documentar en un convenio o plan de pago.",
      "Ante el SAR cubre las obligaciones materiales y formales incumplidas hasta el 31 de diciembre de 2025: declaraciones no presentadas e impuestos pagados tarde, en parte o no pagados.",
      "Quien no pague los tributos pendientes en el plazo y el monto que correspondan no obtiene el beneficio y responde por lo adeudado (Art. 1)."
    ],
    faq: [
      {
        q: "¿Hasta cuándo está vigente la amnistía tributaria en Honduras?",
        a: "Hasta el 31 de diciembre de 2026. El Decreto 226-2026 se publicó en el Diario Oficial La Gaceta número 37,284 el 2 de noviembre de 2026 y entró en vigencia ese mismo día, según su artículo 8."
      },
      {
        q: "¿La amnistía del SAR perdona el impuesto?",
        a: "No. Exonera las multas, los recargos y los intereses, pero para ser beneficiario hay que pagar los tributos pendientes en el plazo, tiempo y monto que correspondan según el tipo de impuesto o la ley aplicable (Art. 1 del Decreto 226-2026)."
      },
      {
        q: "¿Qué deudas con el SAR cubre la amnistía?",
        a: "Las obligaciones materiales, como el pago de impuestos, y las formales, como presentar declaraciones, incumplidas hasta el 31 de diciembre de 2025. También cubre a quien cumplió pero pagó tarde, en parte o dejó pendiente el pago y fue sancionado con multas, recargos e intereses."
      },
      {
        q: "¿Puedo hacer un arreglo de pago con el IHSS bajo la amnistía?",
        a: "Sí. El patrono en mora debe pagar la deuda principal o documentarla y garantizarla hasta el 31 de diciembre de 2026; las condiciones y los plazos de pago los establece el IHSS en su reglamentación (Art. 2)."
      },
      {
        q: "¿La amnistía municipal aplica en todas las municipalidades?",
        a: "Sí. El artículo 3 la concede en todas las municipalidades del país: perdona multas, recargos, intereses y sobretasas por mora en tributos, tasas y contribuciones municipales, también a quien ya tiene un plan de pago, y amplía en 30 días el descuento por pronto pago."
      }
    ]
  },
  {
    slug: "reglamento-interno-de-trabajo-honduras",
    title: "Reglamento interno de trabajo en Honduras: quién debe tenerlo, qué incluye y cómo se aprueba",
    metaTitle: "Reglamento interno de trabajo en Honduras: quién lo necesita",
    category: "Laboral",
    date: "2026-11-30",
    author: "Dirección profesional",
    cluster: "laboral",
    relacionados: [
      "contrato-de-trabajo-honduras-tipos-requisitos",
      "jornada-de-trabajo-horas-extras-honduras",
      "obligaciones-laborales-empleador-honduras",
    ],
    intent: "Saber si su empresa está obligada a tener reglamento interno de trabajo, qué debe contener, cómo se aprueba y qué sanciones permite.",
    excerpt: "El Código del Trabajo lo exige desde más de 5 trabajadores permanentes en un comercio. Quién está obligado, qué debe incluir y qué sanciones permite.",
    tldr: [
      "Está obligado a tener reglamento de trabajo el patrono que ocupe más de 5 trabajadores permanentes en una empresa comercial, más de 10 en una industrial o mixta y más de 20 en una agrícola, ganadera o forestal (art. 88 del Código del Trabajo).",
      "El reglamento lo aprueba la Secretaría de Trabajo y Seguridad Social después de oír a los trabajadores, y lo mismo vale para cada reforma (art. 89).",
      "El patrono no puede imponer sanciones que no estén previstas en el reglamento, el contrato, el pacto o la convención colectiva (art. 94), ni descontar multas del salario (art. 92).",
      "La suspensión sin goce de salario no puede pasar de 8 días ni aplicarse sin oír antes al trabajador (art. 92, numeral 9)."
    ],
    faq: [
      {
        q: "¿Desde cuántos trabajadores es obligatorio el reglamento interno de trabajo en Honduras?",
        a: "Según el artículo 88 del Código del Trabajo, cuando el patrono ocupa más de cinco trabajadores permanentes en una empresa comercial, más de diez en una industrial, más de veinte en una agrícola, ganadera o forestal, y más de diez en una empresa mixta."
      },
      {
        q: "¿Puedo descontarle una multa del salario a un trabajador que llega tarde?",
        a: "No. El artículo 92, numeral 9, del Código del Trabajo prohíbe descontar suma alguna del salario en concepto de multa. Las sanciones posibles son las previstas en el reglamento o en el contrato, y la suspensión sin goce de salario no puede pasar de ocho días ni aplicarse sin oír antes al trabajador."
      },
      {
        q: "¿Quién aprueba el reglamento interno de trabajo?",
        a: "La Secretaría de Trabajo y Seguridad Social, que antes de aprobarlo debe oír a los interesados por medio de los representantes que designen. La misma regla se aplica a cada modificación o derogatoria del reglamento (art. 89)."
      },
      {
        q: "¿El reglamento forma parte del contrato de cada trabajador?",
        a: "Sí. El artículo 90 dispone que el reglamento hace parte del contrato individual de cada trabajador del establecimiento, salvo estipulación en contrario, que solo puede ser favorable al trabajador."
      }
    ]
  },
  {
    slug: "contrato-de-trabajo-honduras-tipos-requisitos",
    title: "Contrato de trabajo en Honduras: cuándo debe ser escrito, tipos y período de prueba",
    metaTitle: "Contrato de trabajo en Honduras: requisitos, tipos y prueba",
    category: "Laboral",
    date: "2026-11-30",
    author: "Dirección profesional",
    cluster: "laboral",
    relacionados: [
      "reglamento-interno-de-trabajo-honduras",
      "jornada-de-trabajo-horas-extras-honduras",
      "prestaciones-laborales-fin-de-contrato-honduras",
    ],
    intent: "Saber cuándo un contrato de trabajo debe constar por escrito, qué debe contener, cuándo vale un plazo fijo y cómo funciona el período de prueba.",
    excerpt: "Cuándo debe ser escrito, qué debe decir, cuándo vale un plazo fijo y cómo funciona el período de prueba de hasta 60 días, según el Código del Trabajo.",
    tldr: [
      "Hay contrato de trabajo cuando concurren trabajo personal, subordinación y salario, sin importar el nombre que se le dé (art. 20 del Código del Trabajo).",
      "Debe constar por escrito, salvo en el servicio doméstico, los trabajos accidentales de hasta 60 días, ciertas obras de poco valor y las labores agrícolas o ganaderas (arts. 36 y 39). Si falta el papel, el contrato sigue valiendo.",
      "El plazo fijo y la obra determinada son la excepción: en labores permanentes, el contrato se tiene por tiempo indefinido si la causa subsiste al vencer (art. 47).",
      "El período de prueba no puede pasar de 60 días y debe pactarse por escrito; durante él cualquiera de las partes puede terminar el contrato sin responsabilidad (arts. 49, 50 y 52)."
    ],
    faq: [
      {
        q: "¿Es válido un contrato de trabajo verbal en Honduras?",
        a: "Sí, en los casos del artículo 39 del Código del Trabajo: servicio doméstico, trabajos accidentales o temporales de hasta 60 días, obra determinada de valor no mayor de L 200.00 con plazo de entrega de hasta 60 días, y labores agrícolas o ganaderas que no sean de empresas industriales o comerciales. En los demás casos debe ser escrito, aunque la falta del documento no invalida el contrato (art. 36)."
      },
      {
        q: "¿Puedo renovar contratos de tres meses una y otra vez?",
        a: "En labores permanentes de la empresa, no sin riesgo: si al vencer el contrato subsisten la causa que le dio origen o la materia del trabajo, se considera celebrado por tiempo indefinido aunque diga lo contrario (art. 47). Además, si el trabajador sigue laborando sin oposición del patrono, el contrato se prorroga tácitamente (art. 48)."
      },
      {
        q: "¿Qué pasa si el período de prueba no quedó por escrito?",
        a: "El artículo 50 exige que el período de prueba se estipule por escrito; si no se hizo, los servicios se rigen por las normas generales del contrato de trabajo, es decir, no hay período de prueba. La excepción es el servicio doméstico, donde se presume como prueba los primeros 15 días."
      },
      {
        q: "¿El trabajador en período de prueba tiene prestaciones?",
        a: "Sí. Según el artículo 52, goza de todas las prestaciones excepto el preaviso y la indemnización por despido, y el período de prueba es remunerado (art. 49)."
      }
    ]
  },
  {
    slug: "jornada-de-trabajo-horas-extras-honduras",
    title: "Jornada de trabajo y horas extras en Honduras: límites legales y cómo se pagan",
    metaTitle: "Horas extras en Honduras: jornada máxima y cómo se pagan",
    category: "Laboral",
    date: "2026-11-30",
    author: "Dirección profesional",
    cluster: "laboral",
    relacionados: [
      "contrato-de-trabajo-honduras-tipos-requisitos",
      "reglamento-interno-de-trabajo-honduras",
      "calcular-sueldo-neto-honduras",
    ],
    intent: "Conocer la jornada máxima legal en Honduras, cuánto se paga cada tipo de hora extra y qué límites tiene el trabajo extraordinario.",
    excerpt: "Jornada diurna de 8 horas y 44 semanales, nocturna de 6 y mixta de 7; recargos de 25 %, 50 % y 75 % y tope de 12 horas diarias, según el Código del Trabajo.",
    tldr: [
      "La jornada diurna no puede pasar de 8 horas diarias y 44 semanales, pagadas como 48; la nocturna, de 6 horas y 36 semanales; y la mixta, de 7 horas y 42 semanales (arts. 321 y 322 del Código del Trabajo).",
      "La hora extra se paga con 25 % de recargo si es diurna, 50 % si es nocturna y 75 % si prolonga una jornada nocturna (art. 330).",
      "La jornada ordinaria más la extraordinaria no puede pasar de 12 horas al día, salvo siniestro o riesgo inminente (art. 332), y nadie puede hacer horas extras más de 4 veces por semana (art. 333).",
      "Las horas extras se registran en la planilla separadas del trabajo ordinario (art. 335), y el trabajo en el día de descanso o en feriado se paga doble (art. 340)."
    ],
    faq: [
      {
        q: "¿Cuánto se paga una hora extra en Honduras?",
        a: "Según el artículo 330 del Código del Trabajo, con un recargo del 25 % sobre el salario de la jornada diurna si se trabaja en período diurno, del 50 % sobre ese mismo salario si se trabaja en período nocturno, y del 75 % sobre el salario de la jornada nocturna cuando la hora extra prolonga una jornada nocturna."
      },
      {
        q: "¿Cuántas horas extras puede trabajar una persona al día?",
        a: "La jornada extraordinaria, sumada a la ordinaria, no puede exceder de 12 horas diarias, salvo siniestro o riesgo inminente (art. 332). Además, el patrono no puede permitir horas extras a un mismo trabajador más de cuatro veces por semana, y en trabajos peligrosos o insalubres no se permiten (art. 333)."
      },
      {
        q: "¿Los gerentes y el personal de confianza cobran horas extras?",
        a: "Quienes desempeñan cargos de dirección, de confianza o de manejo están excluidos de la jornada máxima legal (art. 325), pero no pueden ser obligados a permanecer más de 12 horas diarias y tienen derecho a un descanso mínimo de hora y media dentro de la jornada. Los vigilantes y celadores no se consideran empleados de confianza, según la interpretación del Decreto 21 de 1963."
      },
      {
        q: "¿Se pagan las horas extras usadas para corregir un error propio?",
        a: "No. El artículo 331 dispone que no se remuneran las horas extraordinarias que el trabajador ocupe en subsanar errores imputables solo a él, cometidos durante la jornada ordinaria."
      }
    ]
  },
  {
    slug: "cuanto-se-paga-de-isr-en-honduras",
    title: "¿Cuánto se paga de ISR en Honduras? Así funciona el impuesto sobre la renta",
    metaTitle: "Cuánto se paga de ISR en Honduras: tabla 2026 y cálculo",
    category: "Fiscal / SAR",
    date: "2026-11-10",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "fiscal",
    relacionados: [
      "impuestos-empresa-honduras-isv-isr-retenciones",
      "gastos-deducibles-isr-honduras",
      "cierre-fiscal-honduras-7-puntos-clave",
    ],
    intent: "Saber cuánto impuesto sobre la renta paga una persona en Honduras y cómo se calcula.",
    excerpt: "El ISR de una persona natural no se paga sobre todo lo que gana: hay un tramo exento y una escala del 15 %, 20 % y 25 %. Le mostramos la tabla 2026 del SAR, dos ejemplos de cálculo y cuándo se declara.",
    tldr: [
      "El ISR de las personas naturales es progresivo: hay un tramo exento y, sobre el excedente, tasas que suben por tramos (15 %, 20 % y 25 %).",
      "Nadie paga la tasa más alta sobre todo su ingreso: cada tasa se aplica solo a la porción que cae dentro de su tramo.",
      "Para 2026, según la tabla del SAR, la renta neta gravable anual está exenta hasta L 228,324.32, que equivale a un salario de hasta L 22,360.36 al mes.",
      "Al asalariado el patrono le retiene el ISR cada mes; la declaración anual se presenta entre el 1 de enero y el 30 de abril del año siguiente (Art. 28 de la Ley del ISR), salvo para el asalariado de una sola fuente a quien se le retuvo todo el impuesto y para quien no supera el monto exento."
    ],
    faq: [
      {
        q: "¿Cuánto se paga de impuesto sobre la renta en Honduras?",
        a: "Depende de cuánto se gane al año. El ISR de personas naturales es progresivo: existe un tramo exento sobre el que no se paga nada y, sobre lo que excede, se aplican tasas crecientes por tramos (15 %, 20 % y 25 %). Para 2026 está exenta la renta neta gravable de hasta L 228,324.32 al año; paga 15 % la porción hasta L 348,154.10, 20 % la porción hasta L 809,660.75 y 25 % lo que exceda. Los tramos se actualizan cada año con la inflación."
      },
      {
        q: "Si mi sueldo entra en el tramo del 25 %, ¿pago 25 % de todo?",
        a: "No. La escala es progresiva, no de todo o nada: el tramo exento sigue sin pagar, la porción que cae en el primer tramo gravado paga su tasa, y así sucesivamente. Solo la parte del ingreso que supera el umbral del último tramo paga la tasa más alta."
      },
      {
        q: "¿Un empleado asalariado tiene que presentar declaración de ISR?",
        a: "No siempre. La Ley del ISR (Art. 28) fija la declaración anual entre el 1 de enero y el 30 de abril del año siguiente, o el siguiente día hábil, pero exceptúa al asalariado que tiene una sola fuente de ingresos y a quien el patrono le retuvo durante el año todo el impuesto, y también a la persona cuyos ingresos brutos no superan el monto exento de la escala. Si además del salario tiene otros ingresos o más de un patrono, la retención suele quedar corta y debe declarar para ajustar la diferencia. Lo retenido se acredita contra el impuesto del año."
      },
      {
        q: "¿El ISR de una empresa se calcula igual que el de una persona?",
        a: "No. Las sociedades no usan la escala progresiva: tributan a una tasa fija sobre la renta neta gravable, más la aportación solidaria sobre el excedente que fija la ley. La lógica de deducciones y de pagos a cuenta también es distinta."
      }
    ]
  },
  {
    slug: "calcular-sueldo-neto-honduras",
    title: "Del sueldo bruto al neto en Honduras: qué se descuenta y por qué",
    metaTitle: "Cómo calcular el sueldo neto en Honduras: IHSS, RAP e ISR",
    category: "Laboral",
    date: "2026-11-10",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "laboral",
    intent: "Entender qué descuentos convierten el sueldo bruto pactado en el neto que recibe el trabajador.",
    excerpt: "IHSS, RAP y retención del ISR explican casi toda la diferencia entre lo que se pactó y lo que llega a la cuenta. Le mostramos el orden del cálculo y qué paga el patrono aparte.",
    tldr: [
      "Del sueldo bruto salen tres descuentos de ley al trabajador: su cuota del IHSS, su aporte al RAP y la retención del ISR.",
      "El IHSS y el RAP se calculan sobre bases con techo de cotización, así que un aumento de sueldo no siempre aumenta el descuento en la misma proporción.",
      "La retención del ISR se calcula sobre el salario anual menos las deducciones de ley, la principal de L 40,000 al año sin comprobante (L 80,000 para mayores de 65 años; Art. 13 a de la Ley del ISR), y con la tabla vigente.",
      "Aparte de lo que descuenta, el patrono paga su propia cuota patronal de IHSS y RAP y, cuando está obligado, el aporte al INFOP: ese es el costo real del puesto."
    ],
    faq: [
      {
        q: "¿Qué descuentos de ley se le hacen a un salario en Honduras?",
        a: "Al trabajador se le descuenta su cuota del IHSS (seguridad social), su aporte al RAP y la retención del Impuesto Sobre la Renta cuando su salario supera el mínimo exento. Cualquier otro descuento —préstamos, cooperativa, embargos— requiere base legal o autorización del trabajador."
      },
      {
        q: "¿Por qué mi descuento del IHSS no sube cuando me aumentan el sueldo?",
        a: "Porque el IHSS cotiza sobre un salario base con techo: a partir de cierto monto, el descuento deja de crecer aunque el sueldo siga subiendo. Ese techo lo actualiza el IHSS periódicamente, así que conviene verificar el vigente."
      },
      {
        q: "¿El patrono paga algo además de lo que me descuenta?",
        a: "Sí, y suele ser más de lo que la gente imagina. Además de enterar lo retenido al trabajador, el patrono paga su cuota patronal del IHSS y del RAP y, cuando está obligado, el aporte al INFOP. Por eso el costo de un puesto siempre es mayor que el sueldo bruto pactado."
      }
    ]
  },
  {
    slug: "decimo-tercero-y-decimo-cuarto-honduras",
    title: "Décimo tercer y décimo cuarto mes en Honduras: cómo se calculan y cuándo se pagan",
    metaTitle: "Décimo tercero y décimo cuarto en Honduras: cálculo y fechas",
    category: "Laboral",
    date: "2026-11-10",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "laboral",
    intent: "Calcular correctamente el décimo tercer y el décimo cuarto mes de salario y saber cuándo corresponde pagarlos.",
    excerpt: "Son dos pagos distintos, con fechas distintas, y ambos se prorratean cuando el trabajador no completó el período que cubre cada uno. La confusión entre ellos es una de las causas más frecuentes de reclamo.",
    tldr: [
      "Son dos prestaciones separadas: el décimo tercer mes se paga a fin de año y el décimo cuarto a mitad de año.",
      "Cada uno equivale a un mes de salario cuando el trabajador completó el período correspondiente.",
      "Si entró o salió a mitad del período, se paga la parte proporcional al tiempo efectivamente trabajado.",
      "No son un bono voluntario: el décimo tercer mes es el aguinaldo de ley y el décimo cuarto es una prestación aparte; los dos son obligatorios y su falta de pago genera reclamos."
    ],
    faq: [
      {
        q: "¿Cuál es la diferencia entre el décimo tercer y el décimo cuarto mes?",
        a: "Son dos prestaciones independientes que se pagan en momentos distintos del año: el décimo tercer mes corresponde al cierre del año y el décimo cuarto a mitad de año. Cada uno se calcula por separado y ninguno reemplaza al otro."
      },
      {
        q: "¿Cómo se calcula el décimo si el empleado no trabajó todo el año?",
        a: "Se paga la parte proporcional al tiempo efectivamente trabajado dentro del período que cubre esa prestación. La proporción se calcula sobre el salario que corresponde según la regla de cálculo aplicable, así que conviene documentar bien las fechas de ingreso y salida."
      },
      {
        q: "¿Se le puede descontar el décimo a un empleado que renunció?",
        a: "No. La parte proporcional ya devengada es un derecho adquirido y debe pagarse en la liquidación, con independencia de si el trabajador renunció o fue despedido. Retenerla es una de las causas más frecuentes de reclamo laboral."
      }
    ]
  },
  {
    slug: "prestaciones-laborales-fin-de-contrato-honduras",
    title: "Qué se le paga a un empleado cuando termina su contrato en Honduras",
    metaTitle: "Prestaciones laborales en Honduras: qué se paga al salir",
    category: "Laboral",
    date: "2026-11-10",
    author: "Dirección profesional",
    cluster: "laboral",
    intent: "Distinguir qué conceptos se pagan siempre al terminar una relación laboral y cuáles dependen de la causa de la salida.",
    excerpt: "Hay conceptos que se pagan siempre y otros que dependen de por qué terminó la relación. Confundirlos es el origen de la mayoría de las demandas laborales contra las MIPYME.",
    tldr: [
      "Los derechos adquiridos —vacaciones y décimos proporcionales, salario pendiente— se pagan siempre, sin importar quién terminó la relación.",
      "El preaviso y el auxilio de cesantía proceden cuando el despido no tiene causa justificada, con una excepción: quien renuncia tras 15 años o más de servicio continuo recibe el 35 % de la cesantía (Art. 120, literal g, del Código del Trabajo).",
      "Una renuncia no borra los derechos ya devengados; solo cambia si corresponden o no los conceptos indemnizatorios.",
      "El cálculo depende de la antigüedad y del salario base, y ahí es donde nacen la mayoría de los reclamos: documentar fechas y pagos es la mejor defensa."
    ],
    faq: [
      {
        q: "¿Qué se le paga a un empleado que renuncia en Honduras?",
        a: "Los derechos ya devengados: el salario pendiente, las vacaciones proporcionales y la parte proporcional de los décimos. Los conceptos indemnizatorios propios del despido sin causa justificada, como el preaviso y el auxilio de cesantía, no proceden por el solo hecho de renunciar, con una excepción: quien renuncia después de 15 años o más de trabajo continuo tiene derecho al 35 % del auxilio de cesantía que le correspondería (Art. 120, literal g, del Código del Trabajo)."
      },
      {
        q: "¿Qué diferencia hay entre preaviso y auxilio de cesantía?",
        a: "El preaviso compensa la falta de aviso anticipado de la terminación; el auxilio de cesantía compensa el tiempo de servicio acumulado. Son conceptos distintos, con reglas de cálculo distintas, y ambos dependen de la antigüedad del trabajador."
      },
      {
        q: "¿Puedo pagar la liquidación en cuotas?",
        a: "El pago de la liquidación tiene plazos y formalidades que conviene respetar; los acuerdos de pago deben documentarse con cuidado y no pueden usarse para renunciar a derechos irrenunciables. Antes de proponer un arreglo, revise el caso con un asesor: un acuerdo mal documentado no protege al empleador."
      }
    ]
  },
  {
    slug: "gastos-deducibles-isr-honduras",
    title: "Qué gastos puede deducir su empresa del ISR en Honduras",
    metaTitle: "Gastos deducibles del ISR en Honduras: requisitos y errores",
    category: "Fiscal / SAR",
    date: "2026-11-10",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "fiscal",
    relacionados: [
      "cierre-fiscal-honduras-7-puntos-clave",
      "impuestos-empresa-honduras-isv-isr-retenciones",
    ],
    intent: "Saber qué gastos reducen legalmente el impuesto de una empresa y qué requisitos debe cumplir cada comprobante.",
    excerpt: "No todo lo que la empresa paga reduce el impuesto. Un gasto es deducible cuando es necesario para generar la renta, está documentado y está registrado; si falla cualquiera de los tres, se cae.",
    tldr: [
      "Un gasto es deducible cuando cumple tres condiciones a la vez: es necesario para generar la renta, está documentado con un comprobante válido y está registrado en la contabilidad.",
      "El comprobante debe ser un documento fiscal autorizado, emitido a nombre y con el RTN de la empresa: la factura a nombre del socio no sirve.",
      "Los gastos personales del dueño o de su familia no son deducibles aunque los pague la empresa: no son necesarios para generar la renta (Art. 11) y la ley excluye los gastos personales del contribuyente y su familia (Art. 12, literal c, de la Ley del ISR).",
      "Una multa difícilmente es un gasto necesario para generar la renta, y si la empresa debía retener y no retuvo, responde solidariamente por ese impuesto (Art. 51 de la Ley del ISR)."
    ],
    faq: [
      {
        q: "¿Qué requisitos debe cumplir un gasto para ser deducible en Honduras?",
        a: "Debe ser necesario para generar o mantener la renta gravable, estar respaldado por un documento fiscal válido emitido a nombre y con el RTN de la empresa, y estar registrado en la contabilidad en el período correspondiente. Si falla cualquiera de esos tres elementos, el gasto es objetable en una revisión."
      },
      {
        q: "¿Puedo deducir una factura que está a mi nombre y no al de la empresa?",
        a: "No. Si la empresa es una sociedad, es una persona distinta de sus socios: el comprobante debe estar emitido a nombre y con el RTN de la sociedad. Facturar a título personal lo del negocio es uno de los errores que más ajustes genera."
      },
      {
        q: "¿Las multas del SAR se pueden deducir como gasto?",
        a: "No cuente con ello. La ley admite como deducibles los gastos ordinarios y necesarios para generar la renta (Art. 11 de la Ley del ISR), y una multa por incumplir una obligación difícilmente cumple esa condición. Lo prudente es tratarla como un costo que la empresa absorbe completo y confirmar el criterio con su contador."
      }
    ]
  },
  {
    slug: "comerciante-individual-vs-sociedad",
    title: "Comerciante individual o sociedad mercantil: cuál conviene en Honduras",
    metaTitle: "¿Comerciante individual o sociedad? Qué conviene en Honduras",
    category: "Guía",
    date: "2026-07-01",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "formalizacion",
    intent: "Entender qué figura jurídica conviene para un negocio en Honduras antes de formalizarlo.",
    excerpt: "Guía práctica para dueños de MIPYME en Honduras: diferencias entre comerciante individual y sociedad mercantil, riesgo patrimonial, impuestos y cuándo dar el salto.",
    tldr: [
      "Como comerciante individual responde por las deudas del negocio con todo su patrimonio personal; en una sociedad, la responsabilidad se limita en principio al capital que cada socio se comprometió a aportar.",
      "La sociedad mercantil crea una persona jurídica nueva, con RTN y patrimonio propios, separada de sus socios.",
      "La limitación de responsabilidad no es absoluta: las garantías personales, las deudas tributarias y el fraude pueden alcanzar su patrimonio.",
      "El comerciante individual es más barato y simple para arrancar; la sociedad conviene cuando hay socios, activos que proteger o intención de crecer, y también puede ser una opción para quien emprende solo."
    ],
    faq: [
      {
        q: "¿Qué diferencia hay entre un comerciante individual y una sociedad mercantil en Honduras?",
        a: "El comerciante individual es una persona natural que ejerce el comercio a su nombre: el negocio y la persona son la misma entidad ante la ley y ante el fisco. La sociedad mercantil (S. de R.L. o S.A.) crea una persona jurídica nueva, con su propio patrimonio y su propio RTN, distinta de sus dueños."
      },
      {
        q: "¿Una sociedad protege mi casa y mis bienes personales?",
        a: "En principio sí: en una sociedad de responsabilidad limitada o anónima la responsabilidad de cada socio se limita al capital que se comprometió a aportar, incluida la parte que aún no haya pagado. Pero no es un escudo absoluto: las garantías personales que firme ante un banco, las deudas tributarias y ciertas conductas de fraude o mala fe pueden alcanzar su patrimonio personal."
      },
      {
        q: "¿Cuándo conviene pasar de comerciante individual a sociedad?",
        a: "Cuando el negocio acumula activos o deudas que no quiere arriesgar a título personal, cuando entran socios, cuando necesita contratar con empresas o con el Estado que exigen persona jurídica, o cuando el volumen justifica la contabilidad formal y la planificación fiscal que permite una sociedad."
      }
    ]
  },
  {
    slug: "obligaciones-laborales-empleador-honduras",
    title: "Obligaciones laborales del empleador en Honduras: el costo real de contratar en regla",
    metaTitle: "Cuánto cuesta un empleado en Honduras: IHSS, RAP e INFOP",
    category: "Laboral",
    date: "2026-06-27",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "laboral",
    intent: "Saber qué debe pagar y registrar un empleador hondureño por cada trabajador contratado.",
    excerpt: "IHSS, RAP, INFOP, retención del ISR y prestaciones básicas: una guía clara para que su MIPYME contrate en regla y calcule el costo verdadero de cada empleado.",
    tldr: [
      "Antes de pagar el primer salario, la empresa debe inscribirse como patrono ante el IHSS y el RAP, y también ante el INFOP cuando alcance el número de trabajadores que exige la ley; además, debe dar de alta a cada trabajador desde su primer día.",
      "El IHSS y el RAP son aportes compartidos entre patrono y empleado; el INFOP es exclusivamente patronal.",
      "El empleador también retiene el ISR del trabajador cuando su salario anual supera el monto exento.",
      "El costo real de un puesto es el salario más las cuotas patronales y las prestaciones: presupuestar solo el sueldo es el error más caro."
    ],
    faq: [
      {
        q: "¿Ante qué instituciones debe inscribirse un empleador en Honduras?",
        a: "Ante el IHSS (seguridad social) y el RAP (Régimen de Aportaciones Privadas) y, cuando la empresa alcance el número de trabajadores que exige la ley, ante el INFOP (formación profesional), además de cumplir con las obligaciones tributarias ante el SAR como agente de retención del ISR de sus trabajadores."
      },
      {
        q: "¿Cuánto cuesta realmente contratar a un empleado?",
        a: "El costo va más allá del salario: incluye la cuota patronal del IHSS y del RAP (con los aportes que corren solo por cuenta del patrono), el aporte al INFOP cuando corresponda y las prestaciones laborales que fija la ley. Por eso conviene calcular el costo total del puesto antes de ofrecer un sueldo, no después."
      },
      {
        q: "¿Qué pasa si registro tarde a un trabajador ante el IHSS?",
        a: "Registrar tarde genera contingencias y posibles recargos, y deja al trabajador sin cobertura durante ese período. La afiliación debe hacerse al momento del ingreso, no cuando la empresa se acomode."
      }
    ]
  },
  {
    slug: "multas-comunes-sar-como-evitarlas",
    title: "Multas más comunes del SAR y cómo evitarlas en su MIPYME",
    metaTitle: "Multas del SAR en Honduras: las 4 más comunes y cómo evitarlas",
    category: "Fiscal / SAR",
    date: "2026-06-25",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "fiscal",
    relacionados: [
      "facturacion-conforme-sar-honduras",
      "cierre-fiscal-honduras-7-puntos-clave",
      "impuestos-empresa-honduras-isv-isr-retenciones",
    ],
    intent: "Identificar por qué sanciona el SAR a una MIPYME y qué rutina previene cada multa.",
    excerpt: "Las sanciones del SAR rara vez llegan por sorpresa: casi siempre nacen de descuidos evitables. Le explicamos las cuatro más frecuentes y cómo blindar su negocio.",
    tldr: [
      "Casi todas las sanciones del SAR se originan en fechas incumplidas o en documentos vencidos, no en cálculos complejos.",
      "Declarar fuera de plazo es la causa más común; en muchos casos hay que presentar aunque el mes no haya tenido operaciones.",
      "Retener y no enterar es la falta que el SAR trata con mayor severidad: el dinero retenido no es capital de trabajo.",
      "Un calendario fiscal con recordatorios anticipados y una revisión mensual previenen la enorme mayoría de las multas."
    ],
    faq: [
      {
        q: "¿Cuál es la multa más frecuente del SAR?",
        a: "Presentar las declaraciones fuera de plazo. Aplica a prácticamente toda obligación periódica —ISV mensual, retenciones, declaración anual del ISR— y los recargos e intereses moratorios crecen mientras más tiempo pase."
      },
      {
        q: "Si mi negocio no tuvo ventas en el mes, ¿igual debo declarar?",
        a: "En muchos casos sí, aun en cero, según el régimen en el que esté inscrito. Omitir la declaración porque «no hubo ventas» es un error frecuente que termina en multa. Confirme con su contador si su obligación exige declarar sin movimiento."
      },
      {
        q: "¿Qué pasa si retengo impuestos y no los entero al SAR?",
        a: "Es una de las faltas sancionadas con mayor severidad, porque implica haber administrado dinero público. La prevención es de disciplina financiera: separe lo retenido en cuanto lo retiene y trátelo como intocable hasta enterarlo dentro del plazo."
      },
      {
        q: "¿Puedo seguir facturando con un CAI vencido?",
        a: "No. El CAI tiene una fecha límite de emisión y un rango de numeración autorizados; emitir fuera de esa autorización invalida el documento y expone al negocio a sanciones. Renueve la autorización antes de agotar el rango o la fecha."
      }
    ]
  },
  {
    slug: "libros-contables-obligatorios-honduras",
    title: "Libros contables obligatorios en Honduras: qué exige la ley y por qué lo protegen",
    metaTitle: "Libros contables obligatorios en Honduras: qué exige la ley",
    category: "Contable",
    date: "2026-06-23",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "contable",
    relacionados: [
      "cierre-fiscal-honduras-7-puntos-clave",
    ],
    intent: "Saber qué libros y registros contables debe llevar una empresa hondureña y por qué.",
    excerpt: "Los libros y registros contables no son un trámite: son la memoria legal de su empresa. Le explicamos para qué sirven, qué pide la ley a grandes rasgos y cómo llevarlos bien blinda al dueño.",
    tldr: [
      "En Honduras todo comerciante, persona natural o sociedad, debe llevar contabilidad (Decreto 189-2004 y Art. 64 del Código Tributario): si tiene empresa formal, llevar libros no es opcional.",
      "Los registros que típicamente se esperan son el Libro Diario, el Libro Mayor, el de Inventarios y Balances, los libros de actas y los registros fiscales del ISV.",
      "Los libros son la voz de su empresa ante el fisco, un banco o un juez: completos hablan a su favor, incompletos se interpretan en su contra.",
      "Además de cumplir, una contabilidad bien llevada sustenta deducciones, habilita crédito bancario y demuestra el valor de la empresa."
    ],
    faq: [
      {
        q: "¿Qué libros contables son obligatorios en Honduras?",
        a: "A grandes rasgos, el Libro Diario (registro cronológico), el Libro Mayor (agrupado por cuenta), el Libro de Inventarios y Balances, los libros de actas en el caso de sociedades y los registros fiscales del ISV según el régimen. El detalle exacto depende del tipo de empresa y su régimen."
      },
      {
        q: "¿Una hoja de cálculo cuenta como contabilidad formal?",
        a: "No por sí sola. Los libros contables son la versión oficial de la vida económica del negocio y deben llevarse de forma ordenada y sustentada con la documentación de respaldo. Una hoja improvisada, sin respaldo ni continuidad, no cumple ese papel."
      },
      {
        q: "¿Cuánto tiempo debo conservar las facturas y comprobantes?",
        a: "El Código Tributario obliga a conservar los libros contables y la documentación de respaldo —facturas, comprobantes, contratos— durante cinco años si usted está inscrito en el RTN, y siete años en los demás casos, ordenados y a disposición del SAR. No descarte ningún documento antes de que venza ese plazo."
      },
      {
        q: "¿Quién autoriza los libros contables en Honduras?",
        a: "Los libros contables los autoriza la municipalidad del domicilio de la empresa. Si los registros contables y los libros de ventas y de compras se llevan por medio de computadora, además hay que solicitar ante el SAR la autorización para llevarlos en sistema computarizado. El contador lleva los libros y puede gestionar esos trámites, pero no los autoriza."
      }
    ]
  },
  {
    slug: "como-leer-estados-financieros",
    title: "Cómo leer sus estados financieros: guía para dueños de negocio",
    metaTitle: "Cómo leer estados financieros: balance, resultados y flujo",
    category: "Financiero",
    date: "2026-06-17",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "contable",
    intent: "Interpretar los reportes contables que recibe el dueño de un negocio, sin tecnicismos.",
    excerpt: "Aprenda a interpretar el balance general, el estado de resultados y el flujo de efectivo sin tecnicismos, y descubra qué mirar en cada uno para tomar mejores decisiones.",
    tldr: [
      "El balance general es la foto del negocio en una fecha: activos, pasivos y patrimonio, siempre en equilibrio (Activos = Pasivos + Patrimonio).",
      "El estado de resultados cubre un período y responde si hubo utilidad: vender mucho no significa ganar mucho.",
      "El flujo de efectivo muestra el dinero que realmente entra y sale, y es el reporte más ignorado y más decisivo.",
      "La señal de liquidez más simple: comparar los activos corrientes contra los pasivos de corto plazo."
    ],
    faq: [
      {
        q: "¿Cuál es la diferencia entre el balance general y el estado de resultados?",
        a: "El balance general es una fotografía en una fecha específica: qué posee, qué debe y cuál es su patrimonio en libros. El estado de resultados cubre un período (mes, trimestre, año) y muestra si en ese lapso el negocio dio utilidad o pérdida."
      },
      {
        q: "¿Por qué mi negocio vende bien pero no tengo efectivo?",
        a: "Porque la utilidad y el efectivo no son lo mismo. Las ventas a crédito se registran como ingreso aunque el dinero no haya entrado, y el inventario o los pagos de deuda consumen caja sin aparecer como gasto. Por eso el estado de flujo de efectivo es el que explica esa diferencia."
      },
      {
        q: "¿Cómo sé si mi empresa tiene liquidez?",
        a: "Compare los activos corrientes —efectivo, cuentas por cobrar, inventario— contra los pasivos de corto plazo. Si lo que puede convertir en efectivo pronto supera con holgura lo que tiene que pagar pronto, hay liquidez; si no, hay una señal de alerta."
      }
    ]
  },
  {
    slug: "factura-electronica-honduras-que-viene",
    title: "Factura electrónica en Honduras: qué viene y cómo preparar su MIPYME",
    metaTitle: "Factura electrónica en Honduras: cómo prepararse desde hoy",
    category: "Fiscal / SAR",
    date: "2026-06-13",
    updated: "2026-12-13",
    author: "Dirección profesional",
    cluster: "fiscal",
    relacionados: [
      "acuerdo-739-2026-reforma-regimen-facturacion",
      "facturacion-conforme-sar-honduras",
    ],
    intent: "Anticipar el cambio hacia la facturación electrónica y saber qué ordenar desde ahora.",
    excerpt: "El régimen de facturación en Honduras avanza hacia lo electrónico. Le explicamos qué significa para su MIPYME y cómo ordenar su facturación desde hoy.",
    tldr: [
      "La tendencia regional —y hondureña— es clara: menos papel, más control en línea y trazabilidad de cada documento emitido.",
      "La factura electrónica no es solo un archivo digital: cambia la forma de registrar, numerar y reportar las ventas.",
      "Los cimientos no cambian: CAI vigente, rangos autorizados y numeración continua sin huecos.",
      "Quien hoy factura ordenado ya tiene medio camino andado; prepararse temprano cuesta menos que correr a última hora."
    ],
    faq: [
      {
        q: "¿Ya es obligatoria la factura electrónica en Honduras?",
        a: "Todavía no. El Acuerdo 739-2026, publicado en La Gaceta el 7 de diciembre de 2026, reformó el Reglamento del Régimen de Facturación y fijó las reglas de la factura electrónica, pero la obligación llegará por otro acuerdo del SAR, que podrá aplicarla por grupos y con pilotos (artículo 57), y los protocolos técnicos por uno más (artículo 58). Mientras tanto se sigue facturando con CAI por imprenta o autoimpresor. La excepción son los recibos por honorarios y las constancias de donación, que desde el 6 de enero de 2027 se emiten solo en la Oficina Virtual del SAR."
      },
      {
        q: "¿Qué gana una MIPYME al pasar a facturación electrónica?",
        a: "Menos papel y archivo físico, menos errores de numeración porque el sistema controla los rangos, reportes de ventas listos para la contabilidad y las declaraciones, y mejor imagen ante clientes y proveedores."
      },
      {
        q: "¿Qué debo ordenar hoy para estar listo?",
        a: "Mantener el CAI vigente, respetar los rangos autorizados, conservar una numeración continua sin saltos ni duplicados, y migrar de talonarios manuales a un sistema de facturación conforme. Esos hábitos sirven bajo cualquier esquema futuro."
      }
    ]
  },
  {
    slug: "impuestos-empresa-honduras-isv-isr-retenciones",
    title: "Impuestos de una empresa en Honduras: ISV, ISR y retenciones explicados",
    metaTitle: "Impuestos de una empresa en Honduras: ISV, ISR y retenciones",
    category: "Fiscal / SAR",
    date: "2026-06-20",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "fiscal",
    intent: "Conocer qué impuestos paga una empresa hondureña y con qué lógica se calcula cada uno.",
    excerpt: "El mapa básico de la carga tributaria de una empresa en Honduras: ISV, ISR, aportación solidaria, impuesto al activo neto, pagos a cuenta y retenciones — en lenguaje claro.",
    tldr: [
      "El ISV es el impuesto al consumo (15% general y 18% para bebidas alcohólicas, tabaco y boletos aéreos en clase ejecutiva o primera): lo cobra al cliente y lo administra para el Estado, no es ingreso suyo.",
      "El ISR grava la utilidad —25% sobre la renta neta gravable de las sociedades— más la aportación solidaria del 5% sobre la renta neta gravable que exceda de L 1,000,000.",
      "Los pagos a cuenta anticipan el ISR en tres cuotas durante el año, y el impuesto al activo neto (1% sobre el activo total neto que exceda de L 3,000,000) funciona como un piso contra el que se acredita el ISR.",
      "Cuando su empresa está obligada a retener y no lo hace, responde solidariamente por ese impuesto; si retuvo y no enteró, la responsabilidad ante el SAR es solo suya."
    ],
    faq: [
      {
        q: "¿Cuánto es el ISV en Honduras?",
        a: "La tasa general del Impuesto Sobre Ventas es del 15%, con una tasa mayor del 18% para bebidas alcohólicas, cigarrillos y productos de tabaco, y boletos aéreos en clase ejecutiva o primera clase. La empresa lo cobra al cliente en cada venta gravada y lo entera al SAR, restando el ISV pagado en sus compras como crédito fiscal."
      },
      {
        q: "¿Cuál es la tasa del ISR para una sociedad?",
        a: "Para las sociedades, la tasa es del 25% sobre la renta neta gravable, y adicionalmente aplica una aportación solidaria del 5% sobre la renta neta gravable que exceda de L 1,000,000, que funciona como sobretasa del ISR. La declaración es anual y se anticipa con pagos a cuenta."
      },
      {
        q: "¿Qué son los pagos a cuenta?",
        a: "Son anticipos del ISR que fija la ley: tres cuotas, cada una equivalente a la cuarta parte del impuesto del año anterior, que vencen el 30 de junio, el 30 de septiembre y el 31 de diciembre. Se acreditan contra la declaración anual, que se presenta a más tardar el 30 de abril del año siguiente; ignorarlos genera recargos."
      },
      {
        q: "¿Por qué dos empresas que facturan igual pagan impuestos distintos?",
        a: "Porque la carga depende de cómo esté estructurada cada empresa y de qué gastos pueda deducir legalmente. Ahí está la diferencia entre pagar de más por desorden y optimizar dentro de la ley: no es evadir, es planificar."
      }
    ]
  },
  {
    slug: "que-es-el-rtn-y-como-obtenerlo-sar",
    title: "Qué es el RTN y cómo obtenerlo ante el SAR",
    metaTitle: "Cómo sacar el RTN en Honduras: requisitos y pasos",
    category: "Guía",
    date: "2026-06-10",
    updated: "2026-11-27",
    author: "Dirección profesional",
    cluster: "formalizacion",
    relacionados: [
      "facturacion-conforme-sar-honduras",
    ],
    intent: "Obtener el Registro Tributario Nacional y entender qué obligaciones activa tenerlo.",
    excerpt: "El primer documento fiscal que necesita cualquier persona o empresa para operar formalmente en Honduras. Qué es, para qué sirve y cómo se obtiene.",
    tldr: [
      "El RTN es el número de identificación tributaria que asigna el SAR: la identidad fiscal con la que se declara, se paga y se factura.",
      "El RTN de una sociedad es propio y distinto al de sus socios; mezclarlos genera desorden fiscal y riesgo.",
      "En una sociedad el RTN es un eslabón de la ruta de formalización: primero la inscripción en el Registro Público Mercantil, después la solicitud del RTN ante el SAR y luego la autorización para facturar.",
      "Al iniciar operaciones con el RTN hay que presentar la declaración de inicio de actividades dentro de 40 días calendario y, según el régimen, declarar aunque no haya movimiento."
    ],
    faq: [
      {
        q: "¿Qué es el RTN y para qué sirve?",
        a: "El Registro Tributario Nacional es el número de identificación tributaria que asigna el Servicio de Administración de Rentas. Sirve para emitir facturas y documentos fiscales autorizados, presentar declaraciones y pagar impuestos, abrir cuentas bancarias empresariales, contratar con el Estado y realizar trámites en instituciones públicas."
      },
      {
        q: "¿Puedo usar mi RTN personal para facturar lo de mi empresa?",
        a: "No conviene. Una sociedad mercantil tiene un RTN propio, distinto al de sus socios, que se solicita ante el SAR una vez inscrita en el Registro Público Mercantil. Facturar lo del negocio a título personal mezcla dos identidades fiscales separadas y genera desorden y riesgos."
      },
      {
        q: "¿Mi RTN es el mismo número de mi identidad?",
        a: "Casi. El RTN de una persona natural tiene 14 dígitos: los 13 de su tarjeta de identidad más uno que le asigna el SAR."
      },
      {
        q: "¿Se puede sacar el RTN en línea?",
        a: "A noviembre de 2026, la emisión en línea está suspendida temporalmente. Por internet solo se puede hacer la preinscripción; el trámite se completa en una oficina del SAR. La primera emisión no tiene costo."
      },
      {
        q: "¿Otra persona puede sacar el RTN por mí?",
        a: "Sí. Aunque es un trámite personal, puede hacerlo un tercero con una carta poder firmada por usted y autenticada por notario. Es la vía para quien no tiene tiempo o no puede presentarse en una oficina del SAR. Si está fuera de Honduras, puede otorgar el poder en su país y enviarlo apostillado."
      },
      {
        q: "¿Qué pasa si tengo RTN pero mi negocio no está operando?",
        a: "Las obligaciones nacen cuando empieza a operar: desde ahí debe presentar la declaración jurada de inicio de actividades dentro de los 40 días calendario y, según su régimen, declaraciones periódicas aunque no haya movimiento. Si dejó de operar, debe declarar el cese de actividades dentro de los 60 días calendario; mientras no lo haga, un RTN «olvidado» acumula omisiones y multas."
      }
    ]
  },
  {
    slug: "facturacion-conforme-sar-honduras",
    title: "Facturación conforme al SAR: qué debe tener una factura legal en Honduras",
    metaTitle: "Factura legal en Honduras: requisitos del SAR y errores comunes",
    category: "Fiscal / SAR",
    date: "2026-06-02",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "fiscal",
    intent: "Verificar que las facturas del negocio cumplan los requisitos del SAR antes de emitirlas.",
    excerpt: "CAI, RTN, rango de numeración y fecha límite: los elementos que hacen válida una factura — y los errores que más rápido generan multas del SAR.",
    tldr: [
      "Una factura válida lleva, entre otros requisitos, nombre, RTN y dirección del emisor, la palabra «Factura», CAI vigente, rango y correlativo de 16 dígitos autorizados, fecha límite de emisión y fecha de emisión, datos del cliente cuando corresponde e ISV separado por tasa.",
      "El CAI y el rango no son adorno: son lo que hace que el documento exista para el SAR.",
      "Los errores más caros son el CAI vencido, emitir fuera de rango, repetir correlativos y no desglosar el ISV.",
      "Una factura correcta protege dos veces: a usted frente al SAR y a su cliente, que la necesita para deducir su gasto."
    ],
    faq: [
      {
        q: "¿Qué datos debe llevar una factura en Honduras?",
        a: "Entre otros requisitos, el nombre, RTN y dirección del emisor, la palabra «Factura», el CAI vigente, el rango autorizado y el número correlativo de 16 dígitos, la fecha límite de emisión, la fecha de emisión, los datos del cliente (nombre y RTN cuando necesita la factura para su crédito fiscal o su gasto) y el detalle de lo vendido con los valores exentos, exonerados y gravados y el ISV separados por tasa."
      },
      {
        q: "¿Un recibo o un ticket sirve como factura?",
        a: "No, si no es un documento fiscal autorizado. Entregar comprobantes que no cumplen los requisitos del SAR es uno de los errores frecuentes: el documento no es válido para el fisco ni le sirve al cliente para deducir su gasto."
      },
      {
        q: "¿Qué pasa si emito una factura fuera del rango autorizado?",
        a: "El documento queda inválido. Emitir sin autorización vigente, fuera del rango o después de la fecha límite invalida el comprobante y expone al negocio a sanciones. Por eso conviene renovar la autorización antes de agotar el rango."
      }
    ]
  },
  {
    slug: "constituir-sociedad-honduras-ruta-formalizacion",
    title: "Constituir una sociedad en Honduras: la ruta completa de formalización",
    metaTitle: "Cómo abrir una empresa en Honduras: pasos en orden",
    category: "Guía",
    date: "2026-05-28",
    updated: "2026-11-30",
    author: "Dirección profesional",
    cluster: "formalizacion",
    intent: "Conocer el orden correcto de los trámites para constituir y formalizar una empresa en Honduras.",
    excerpt: "Del pacto social a la operación legal: el orden correcto de inscripciones ante el Instituto de la Propiedad, el SAR, la municipalidad, la autoridad del rubro, IHSS, RAP e INFOP — y los errores que más cuestan después.",
    tldr: [
      "El acto de constitución (por lo general, la escritura ante notario) es el punto de partida, no la meta: la sociedad opera con plena regularidad cuando se inscribe en el Registro Mercantil del Instituto de la Propiedad.",
      "El orden importa: inscripción en el Registro Público Mercantil, solicitud del RTN ante el SAR, autorización de facturación, permiso de operación municipal, licencias especiales según el rubro (como la sanitaria de la ARSA) e inscripciones laborales ante el IHSS, el RAP y el INFOP.",
      "Las decisiones del pacto social —tipo de sociedad, capital, facultades— son caras de cambiar después: conviene diseñarlas pensando en el crecimiento.",
      "Las obligaciones laborales corren desde la primera contratación, no cuando la empresa se acomode."
    ],
    faq: [
      {
        q: "¿Cuáles son los pasos para constituir una sociedad en Honduras?",
        a: "En orden: constitución de la sociedad (por lo general, escritura pública ante notario) e inscripción en el Registro Público Mercantil del Instituto de la Propiedad; solicitud del RTN ante el SAR; autorización de facturación; permiso de operación municipal; licencias especiales según el rubro, como la licencia sanitaria de la ARSA, que puede tramitarse en paralelo al permiso municipal; e inscripciones laborales ante el IHSS y el RAP antes de contratar al primer trabajador, y ante el INFOP cuando corresponda por el número de trabajadores."
      },
      {
        q: "¿Mi empresa ya existe cuando el abogado me entrega la escritura?",
        a: "No del todo. La escritura define el tipo societario, el capital, los socios y la administración, pero mientras la sociedad no está inscrita en el Registro Mercantil opera de forma irregular, y quienes contratan en su nombre pueden responder personalmente frente a terceros. Por eso conviene inscribirla cuanto antes."
      },
      {
        q: "¿Qué pasa si me salto un paso de la formalización?",
        a: "Cada paso depende del anterior: sin inscripción mercantil no hay RTN de la sociedad, y sin RTN no hay autorización para facturar. Saltarse o desordenar pasos genera multas, bloquea operaciones y expone al dueño justo cuando el negocio empieza a crecer."
      }
    ]
  },
  {
    slug: "contador-externo-o-departamento-contable",
    title: "¿Contador externo o departamento contable? Qué le conviene a su empresa",
    metaTitle: "Contador externo o interno: cuál conviene a su empresa",
    category: "Contable",
    date: "2026-05-20",
    updated: "2026-11-21",
    author: "Dirección profesional",
    cluster: "contable",
    intent: "Decidir entre tercerizar la contabilidad o montar un equipo contable interno.",
    excerpt: "Costos, control y escala: cuándo conviene tercerizar la contabilidad, cuándo montar un equipo interno y por qué el modelo híbrido suele ganar.",
    tldr: [
      "El contador externo conviene cuando el volumen no justifica un salario de tiempo completo y se quiere pagar por resultado, con respaldo de equipo.",
      "El departamento interno tiene sentido con alto volumen diario, necesidad de información en tiempo real y tamaño para absorber salarios y supervisión.",
      "El costo de lo interno no es solo el salario: son cargas laborales, prestaciones, espacio, software, supervisión y la dependencia de una sola persona.",
      "La pregunta correcta no es «cuál», sino qué quiere que haga la contabilidad; el modelo híbrido suele dar el mejor punto."
    ],
    faq: [
      {
        q: "¿Cuándo conviene tercerizar la contabilidad?",
        a: "Cuando la operación es pequeña o mediana y no justifica un salario de tiempo completo, cuando se prefiere pagar por resultado en lugar de por presencia, y cuando se valora tener detrás un equipo con visión fiscal y legal en lugar de depender de una sola persona."
      },
      {
        q: "¿Es más barato tener un contador de planta?",
        a: "No necesariamente. Al salario hay que sumarle cargas laborales (IHSS, RAP y, según el tamaño de su planilla, INFOP), prestaciones, espacio, software, supervisión y el riesgo de depender de una sola persona que puede renunciar o enfermarse. Muchas veces el «empleado barato» resulta más caro que la firma."
      },
      {
        q: "¿En qué consiste el modelo híbrido?",
        a: "Personal interno para la captura diaria —facturación, caja, planilla— y una firma externa que dirige, revisa, arma los estados financieros y aporta la visión fiscal y estratégica. Es donde un buen sistema de información multiplica el valor de ambas partes."
      }
    ]
  },
  {
    slug: "cierre-fiscal-honduras-7-puntos-clave",
    title: "Cierre fiscal en Honduras: 7 puntos que revisar antes de cerrar el período",
    metaTitle: "Cierre fiscal en Honduras: checklist antes de cerrar el período",
    category: "Fiscal / SAR",
    date: "2026-04-15",
    author: "Dirección profesional",
    cluster: "fiscal",
    intent: "Revisar la contabilidad antes del cierre del ejercicio para evitar ajustes y observaciones del SAR.",
    excerpt: "El cierre no empieza en diciembre. Una revisión ordenada de conciliaciones, gastos no deducibles, retenciones e inventarios evita ajustes, multas y sorpresas frente al SAR.",
    tldr: [
      "Un cierre ordenado se construye durante todo el ejercicio, no en las últimas semanas.",
      "Conciliaciones bancarias al día, gastos deducibles separados de los que no lo son y retenciones enteradas son los tres pilares de la revisión.",
      "El inventario físico cotejado contra libros es lo que más distorsiona el costo de venta y la utilidad gravable.",
      "Activos fijos bien capitalizados y cuentas por cobrar y pagar depuradas evitan ajustes en una fiscalización."
    ],
    faq: [
      {
        q: "¿Cuándo debo empezar a preparar el cierre fiscal?",
        a: "Durante todo el ejercicio. El cierre no es un evento de diciembre: conciliar mes a mes, documentar gastos y enterar retenciones a tiempo es lo que evita que el cierre se convierta en una urgencia de último momento."
      },
      {
        q: "¿Qué gastos no son deducibles?",
        a: "No todo lo que la empresa paga reduce el impuesto. Los gastos personales mezclados con los del negocio, los comprobantes que no cumplen requisitos y los pagos sin documento de respaldo no son deducibles, y registrarlos como tales genera un ajuste casi seguro."
      },
      {
        q: "¿Por qué es tan importante el inventario en el cierre?",
        a: "Porque es uno de los rubros que más distorsiona el resultado. Un conteo físico al cierre, cotejado contra el saldo contable, revela mermas, faltantes y errores de registro que afectan directamente el costo de venta y la utilidad gravable."
      }
    ]
  }
];
