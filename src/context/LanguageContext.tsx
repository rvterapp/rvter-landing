import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'es' | 'en';

export interface StepTranslation {
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  badge: string;
  highlight: string;
  you: string;
  rvter: string;
  payment: string;
}

export interface PillarTranslation {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bulletPoints: string[];
  statLabel: string;
  statValue: string;
}

export interface FaqTranslation {
  category: 'general' | 'pagos' | 'seguridad' | 'conductores' | 'maquinaria';
  question: string;
  answer: string;
}

export interface Translations {
  navbar: {
    announcement: string;
    howItWorks: string;
    security: string;
    faq: string;
    explore: string;
    closeMenu: string;
    openMenu: string;
  };
  hero: {
    titlePrefix: string;
    titleHighlight: string;
    subtitlePart1: string;
    subtitleHighlight: string;
    badgeServiceOrder: string;
    badgeCoverage: string;
    phoneAlt: string;
    // Left Cards
    left1Title: string;
    left1Badge: string;
    left1Desc: string;
    left2Title: string;
    left2Badge: string;
    left2Desc: string;
    left3Title: string;
    left3Badge: string;
    left3Desc: string;
    // Right Cards
    right1Title: string;
    right1Badge: string;
    right1Desc: string;
    right2Title: string;
    right2Badge: string;
    right2Desc: string;
    right3Title: string;
    right3Badge: string;
    right3Desc: string;
  };
  roles: {
    badge: string;
    title: string;
    desc: string;
    userTab: string;
    driverTab: string;
    userSteps: StepTranslation[];
    driverSteps: StepTranslation[];
  };
  security: {
    badge: string;
    title: string;
    desc: string;
    pillars: PillarTranslation[];
  };
  faq: {
    badge: string;
    title: string;
    desc: string;
    catAll: string;
    catGeneral: string;
    catPayments: string;
    catSecurity: string;
    catDrivers: string;
    catMachinery: string;
    items: FaqTranslation[];
  };
  footer: {
    desc: string;
    slogan: string;
    navTitle: string;
    legalTitle: string;
    terms: string;
    privacy: string;
    rights: string;
  };
}

const translationsData: Record<Language, Translations> = {
  es: {
    navbar: {
      announcement: 'CARGAS PROTEGIDAS, PAGOS SEGUROS Y RUTAS LLENAS',
      howItWorks: 'Cómo Funciona',
      security: 'Seguridad & Ubicación',
      faq: 'Preguntas Frecuentes',
      explore: 'Descargar',
      closeMenu: 'Cerrar Menú',
      openMenu: 'Abrir Menú',
    },
    hero: {
      titlePrefix: 'El Control De Tu Carga',
      titleHighlight: 'Paso a Paso',
      subtitlePart1: 'El marketplace donde dueños de carga conectan con transportistas y maquinaria en Venezuela, con activación por Orden de Servicio y la meta de',
      subtitleHighlight: 'Cero Retornos Vacíos',
      badgeServiceOrder: 'Gestión de Orden de Servicio',
      badgeCoverage: 'Cobertura Nacional',
      phoneAlt: 'App RVTER - Seguimiento del viaje y Orden de Servicio activa hasta la entrega',
      left1Title: 'Orden de Servicio Pagada',
      left1Badge: 'Ahora',
      left1Desc: 'Orden de Servicio confirmada antes de cargar. El transportista sale con su liquidación asegurada al entregar.',
      left2Title: 'Ruta: Barquisimeto → Caracas',
      left2Badge: 'En Ruta',
      left2Desc: 'Ubicación registrada al llegar al destino.',
      left3Title: 'Regla de Seguridad',
      left3Badge: 'Estricta',
      left3Desc: 'El transportista nunca va a buscar la carga sin una Orden de Servicio pagada.',
      right1Title: 'Jumbo CAT 320D Contratado',
      right1Badge: 'Maquinaria',
      right1Desc: 'Cotización por horómetro directo con el propietario.',
      right2Title: 'Sin Señal, Sin Problema',
      right2Badge: 'Activo',
      right2Desc: 'Tu solicitud de flete se guarda y se envía al recuperar la conexión.',
      right3Title: 'Retorno Vacío Evitado',
      right3Badge: 'Objetivo',
      right3Desc: 'Viaje de regreso enlazado con carga agrícola hacia origen.',
    },
    roles: {
      badge: 'Flujo Operativo Paso a Paso',
      title: '¿Cómo funciona el servicio de fletes y maquinaria?',
      desc: 'Un marketplace directo: publica requerimientos de fletes o contrata maquinaria pesada directamente con sus propietarios verificados.',
      userTab: 'Dueño de Carga o Contratante',
      driverTab: 'Transportista o Dueño de Maquinaria',
      userSteps: [
        {
          number: '01',
          title: 'Publica tu carga o maquinaria',
          shortDesc: 'Indica origen, destino y tipo de carga, o el equipo que necesitas.',
          fullDesc: 'Define tu necesidad: flete terrestre (agropecuario, mercancía general, graneles) o alquiler de maquinaria. Cotiza directamente con propietarios verificados y estima una tarifa de referencia con la Brújula de Costos.',
          badge: 'Tu solicitud',
          highlight: 'Marketplace directo con propietarios y Brújula de Costos',
          you: 'Describes tu carga o el equipo que necesitas, y su ubicación.',
          rvter: 'Publica tu solicitud para transportistas y propietarios verificados.',
          payment: 'Todavía no se paga nada: el pago se hace al acordar el servicio.'
        },
        {
          number: '02',
          title: 'Negocia ofertas',
          shortDesc: 'Los transportistas envían cotizaciones y puedes contraofertar.',
          fullDesc: 'Revisa la reputación del transportista (1 a 5 estrellas), su historial de viajes, el modelo de vehículo y las placas verificadas. Acepta la tarifa o envía una contraoferta para cerrar el flete. Al aceptar, adjuntas la guía de movilización de tu carga para que el transportista la revise.',
          badge: 'Ofertas y contraofertas',
          highlight: 'Comparación de ofertas y contraoferta directa',
          you: 'Comparas perfiles, aceptas una tarifa y adjuntas la guía de movilización.',
          rvter: 'Muestra la reputación de cada oferta y pasa tu guía al transportista para su revisión.',
          payment: 'Aún sin pago: el monto queda fijado al aceptar la oferta.'
        },
        {
          number: '03',
          title: 'Activa tu Orden de Servicio',
          shortDesc: 'Pagas la Orden de Servicio antes de iniciar para activar la unidad.',
          fullDesc: 'Pagas tu Orden de Servicio por Pago Móvil o transferencia bancaria antes de iniciar el traslado. La liquidación comercial al transportista solo se procesa cuando tú confirmas la entrega con tu código en destino. El transportista acude a buscar la carga únicamente cuando la Orden de Servicio está pagada.',
          badge: 'Activación de Orden',
          highlight: 'El transportista busca la carga con la Orden de Servicio pagada',
          you: 'Pagas la Orden de Servicio acordada por Pago Móvil o transferencia.',
          rvter: 'Confirma tu Orden de Servicio y habilita al transportista para cargar.',
          payment: 'La liquidación al transportista se procesa al confirmar la entrega.'
        },
        {
          number: '04',
          title: 'Espera la entrega',
          shortDesc: 'El transportista viaja y avisa su llegada al destino.',
          fullDesc: 'El transportista hace el viaje. Al llegar al destino, la app registra su ubicación y tu pantalla muestra que está validando la entrega.',
          badge: 'Llegada al destino',
          highlight: 'Ubicación registrada al llegar al destino',
          you: 'Esperas la entrega en el destino acordado.',
          rvter: 'Registra la ubicación del transportista al llegar.',
          payment: 'Tu Orden de Servicio permanece activa durante todo el viaje.'
        },
        {
          number: '05',
          title: 'Confirma con tu código',
          shortDesc: 'Entrega el código en destino para dar por recibida la carga.',
          fullDesc: 'Al recibir la carga a satisfacción o certificar la faena, entregas el código de entrega al transportista. Con ese código autorizas a RVTER a liquidar la Orden de Servicio al transportista.',
          badge: 'Código de entrega',
          highlight: 'Tú autorizas la liquidación con tu código',
          you: 'Verificas la carga o la faena y entregas el código de entrega.',
          rvter: 'Valida tu código y procesa la liquidación al transportista.',
          payment: 'Se liquida el servicio; el plazo de acreditación depende del banco.'
        }
      ],
      driverSteps: [
        {
          number: '01',
          title: 'Regístrate y verifica tu unidad',
          shortDesc: 'Sube tu cédula, licencia, RIF y los documentos de tu camión o equipo.',
          fullDesc: 'Verificamos la titularidad de tu unidad o maquinaria y tus documentos para mostrar el sello de verificado en tu perfil. Los dueños de maquinaria pueden publicar sus equipos para recibir solicitudes directas.',
          badge: 'Verificación digital',
          highlight: 'Perfil verificado de choferes, unidades y maquinaria',
          you: 'Subes tus documentos personales y los de tu unidad o equipo.',
          rvter: 'Revisa la titularidad y marca tu perfil como verificado.',
          payment: 'Registras tu cuenta bancaria para recibir los pagos.'
        },
        {
          number: '02',
          title: 'Encuentra cargas y trabajos',
          shortDesc: 'Recibe solicitudes de clientes y envía tus ofertas.',
          fullDesc: 'Accede a los fletes y requerimientos de obra publicados. Si eres transportista, puedes registrar tu ruta de regreso para buscar carga hacia tu origen y reducir los viajes vacíos. Si eres dueño de maquinaria, el marketplace te conecta con contratistas que necesitan tus equipos en su zona.',
          badge: 'Cargas y faenas',
          highlight: 'Filtros por unidad o maquinaria y contacto directo con clientes',
          you: 'Eliges las solicitudes que se ajustan a tu unidad y envías tu oferta.',
          rvter: 'Muestra las solicitudes publicadas y te conecta con el cliente.',
          payment: 'Aún sin pago: se confirma cuando el cliente acepta tu oferta.'
        },
        {
          number: '03',
          title: 'Sal a cargar con Orden de Servicio pagada',
          shortDesc: 'Vas al origen cuando la Orden de Servicio ya está pagada en RVTER.',
          fullDesc: 'Antes de mover tu unidad, verás que el cliente ya pagó la Orden de Servicio en RVTER. Solo vas a buscar la carga con la orden confirmada. Con tu PIN de Cabina temporal accedes a tu hoja de ruta.',
          badge: 'Orden pagada',
          highlight: 'Sales a cargar con la Orden de Servicio pagada y confirmada',
          you: 'Esperas la confirmación de la Orden de Servicio antes de ir al origen.',
          rvter: 'Confirma la Orden de Servicio pagada y te da acceso a la hoja de ruta con tu PIN de Cabina.',
          payment: 'La Orden de Servicio ya está pagada; recibes tu liquidación al confirmarse la entrega.'
        },
        {
          number: '04',
          title: 'Revisa la guía y conduce',
          shortDesc: 'Audita la guía del usuario y conduce al destino.',
          fullDesc: 'Antes de ir al origen, revisas la guía de movilización que subió el usuario y la apruebas o la rechazas. Luego conduces; al llegar al destino, la app registra tu ubicación.',
          badge: 'Guía y llegada',
          highlight: 'Revisión de la guía y ubicación al llegar',
          you: 'Revisas la guía, conduces y registras tu llegada.',
          rvter: 'Guarda la guía junto a la orden y registra tu ubicación al llegar.',
          payment: 'Tu Orden de Servicio permanece activa mientras viajas.'
        },
        {
          number: '05',
          title: 'Cobra con el código de entrega',
          shortDesc: 'El receptor te da el código en destino: con él autoriza tu liquidación.',
          fullDesc: 'Al descargar en destino o finalizar la faena, el receptor o contratante te entrega el código de confirmación. Al ingresarlo en la app se valida la entrega y RVTER liquida el pago a tu cuenta bancaria.',
          badge: 'Liquidación por código',
          highlight: 'Liquidación autorizada por el cliente con su código',
          you: 'Ingresas en la app el código que te entrega el receptor.',
          rvter: 'Valida el código del cliente y procesa tu liquidación.',
          payment: 'Se acredita en tu cuenta bancaria registrada.'
        }
      ]
    },
    security: {
      badge: 'Infraestructura Tecnológica & Seguridad',
      title: 'Tecnología robusta diseñada para las carreteras de Venezuela',
      desc: 'Gestión de Orden de Servicio, ubicación al llegar al destino y revisión de guías de movilización.',
      pillars: [
        {
          id: 'orden',
          title: 'Orden de Servicio y doble validación',
          subtitle: 'El transportista busca la carga cuando la Orden de Servicio está pagada y activa.',
          description: 'Cada contratación en el marketplace se respalda con una Orden de Servicio pagada antes de iniciar la operación, cuya liquidación al transportista se procesa cuando el cliente confirma la entrega con su Código de Entrega. Se aplican dos niveles de validación operativa: PIN de Cabina en carretera y Código de Entrega en destino.',
          bulletPoints: [
            'Orden de Servicio pagada: el transportista solo acude a cargar con la orden confirmada.',
            'Sin Orden de Servicio activa no se inicia el viaje.',
            'PIN de Cabina: acceso del chofer a su hoja de ruta.',
            'Código de Entrega en Destino: con él, el cliente confirma la entrega y autoriza la liquidación.'
          ],
          statLabel: 'Gestión',
          statValue: 'Orden'
        },
        {
          id: 'gps',
          title: 'Ubicación al llegar y envío sin señal',
          subtitle: 'La app registra tu ubicación al llegar al destino y guarda tus solicitudes cuando no hay señal.',
          description: 'Al llegar al destino, la app lee la ubicación real del teléfono y la registra; rechaza las ubicaciones simuladas. Si no hay señal al publicar una solicitud, la guarda en el teléfono y la envía cuando vuelve la conexión.',
          bulletPoints: [
            'Ubicación del teléfono registrada al llegar al destino.',
            'Se rechazan las ubicaciones simuladas por aplicaciones de GPS falso.',
            'Las solicitudes hechas sin señal se guardan y se envían al reconectar.',
            'El seguimiento continuo del viaje está en desarrollo.'
          ],
          statLabel: 'Ubicación',
          statValue: 'Al llegar'
        },
        {
          id: 'guias',
          title: 'Guías de movilización',
          subtitle: 'Carga y revisión de la Guía Única de Movilización del flete.',
          description: 'RVTER permite adjuntar la Guía Única de Movilización a la orden de flete para que sea revisada antes de salir al origen, y guarda una copia digital vinculada a la orden.',
          bulletPoints: [
            'Carga del documento o del código QR de la guía.',
            'Revisión, aprobación o rechazo antes de salir al origen.',
            'Copia digital vinculada a la orden de flete como respaldo.',
            'Motivo registrado cuando el documento se rechaza.'
          ],
          statLabel: 'Revisión',
          statValue: 'Guías'
        }
      ]
    },
    faq: {
      badge: 'Resolución de Dudas',
      title: 'Preguntas Frecuentes',
      desc: 'Todo lo que necesitas saber sobre Órdenes de Servicio, contratación de maquinaria y seguridad vial en RVTER.',
      catAll: 'Todas',
      catGeneral: 'General',
      catPayments: 'Órdenes y Pagos',
      catSecurity: 'Seguridad y Ubicación',
      catDrivers: 'Transportistas',
      catMachinery: 'Maquinaria',
      items: [
        {
          category: 'general',
          question: '¿Qué es RVTER y en qué se diferencia de un flete tradicional?',
          answer: 'RVTER es el marketplace tecnológico que conecta directamente a dueños de carga con transportistas y operadores de maquinaria verificados en toda Venezuela. A diferencia del mercado informal, RVTER opera con Gestión de Orden de Servicio, registro de ubicación al llegar y revisión de documentos.'
        },
        {
          category: 'maquinaria',
          question: '¿Cómo funciona el marketplace de maquinaria pesada en RVTER?',
          answer: 'RVTER no posee ni arrienda maquinaria propia; funciona como un marketplace tecnológico donde dueños y empresas de maquinaria pesada verificadas publican sus equipos disponibles (Jumbos, Retroexcavadoras, Payloaders, Motoniveladoras, Vibrocompactadores y Grúas). Como cliente o contratista, puedes contactar y cotizar directamente con los propietarios por Jornada (8 horas) o por Horómetro, pactar si incluye operador y combustible, coordinar el traslado en camión Lowboy y activar el contrato mediante una Orden de Servicio con liquidación por jornada validada.'
        },
        {
          category: 'maquinaria',
          question: '¿Cómo pueden los dueños de maquinaria publicar sus equipos en RVTER?',
          answer: 'Los propietarios o empresas contratistas registran sus unidades en la plataforma subiendo los documentos de propiedad y ficha técnica. Una vez verificados, sus equipos se publican en el marketplace geolocalizado, permitiéndoles recibir solicitudes de trabajo directamente de empresas agrícolas, industriales y de construcción sin comisionistas informales.'
        },
        {
          category: 'pagos',
          question: '¿Cuándo se paga la Orden de Servicio y cuándo acude el transportista a buscar la carga?',
          answer: 'La Orden de Servicio se paga antes de comenzar el viaje para activar la unidad. Al acordar un flete o servicio de maquinaria, el usuario paga la Orden de Servicio mediante Pago Móvil o transferencia bancaria. Únicamente cuando la Orden de Servicio figura pagada y confirmada, el transportista acude a buscar la carga e inicia el viaje. Una vez que el receptor certifica la entrega conforme en destino o la culminación de la jornada mediante el código de entrega, RVTER procesa la liquidación al transportista.'
        },
        {
          category: 'seguridad',
          question: '¿Cuál es la diferencia entre el PIN de Cabina y el Código de Entrega en Destino?',
          answer: 'El PIN de Cabina es un código temporal que el transportista o dueño de unidad genera para que el chofer acceda de inmediato al Modo Cabina en carretera sin compartir credenciales. El Código de Entrega en Destino es el código que el receptor entrega al chofer al verificar la carga; al ingresarlo en la app, se valida la descarga y se cumple la orden de liberación que dio el cliente.'
        },
        {
          category: 'conductores',
          question: '¿Cómo funciona el sistema de ofertas y contraofertas?',
          answer: 'Cuando un usuario publica un flete con un precio propuesto, los transportistas verificados pueden postularse aceptando esa tarifa o enviando una contraoferta directa. El usuario evalúa el perfil, el camión y la contraoferta para adjudicar el viaje.'
        },
        {
          category: 'conductores',
          question: '¿Cómo me ayuda RVTER a evitar retornos vacíos?',
          answer: 'La meta de RVTER es reducir los retornos vacíos. La plataforma permite a los transportistas registrar su ruta de regreso para ver las cargas disponibles hacia su origen o ciudades intermedias, cuando las haya.'
        },
        {
          category: 'seguridad',
          question: '¿Qué ocurre si se pierde la señal celular durante el viaje?',
          answer: 'Si publicas una solicitud sin señal, la app la guarda en el teléfono y la envía cuando vuelve la conexión. El registro de ubicación se hace al llegar al destino.'
        },
        {
          category: 'seguridad',
          question: '¿Cómo se manejan las Guías Únicas de Movilización?',
          answer: 'Al publicar una carga, el usuario puede adjuntar su Guía Única de Movilización. Un usuario de la plataforma la revisa en la app y la aprueba o rechaza antes de salir al origen; la copia digital queda vinculada a la orden de flete.'
        },
        {
          category: 'conductores',
          question: '¿Qué requisitos necesito para registrarme como transportista o maquinaria?',
          answer: 'Solo necesitas tu documento de identidad (Cédula/RIF), Licencia de Conducir (5ta grado para carga pesada), Certificado Médico Vial vigente y el Título de Propiedad o carnet de circulación del vehículo (o autorización legal si no eres el propietario directo). La verificación se realiza de forma digital.'
        }
      ]
    },
    footer: {
      slogan: 'CARGAS PROTEGIDAS, PAGOS SEGUROS Y RUTAS LLENAS.',
      desc: 'Marketplace tecnológico de transporte de carga y alquiler de maquinaria pesada en Venezuela, con Gestión de Orden de Servicio y registro de ubicación al llegar.',
      navTitle: 'Navegación',
      legalTitle: 'Legal y Transparencia',
      terms: 'Términos y Condiciones',
      privacy: 'Política de Privacidad',
      rights: 'Todos los derechos reservados.'
    }
  },
  en: {
    navbar: {
      announcement: 'PROTECTED CARGO, SECURE PAYMENTS AND FULL ROUTES',
      howItWorks: 'How It Works',
      security: 'Security & Location',
      faq: 'FAQ',
      explore: 'Download',
      closeMenu: 'Close Menu',
      openMenu: 'Open Menu',
    },
    hero: {
      titlePrefix: 'Step-by-Step Control',
      titleHighlight: 'Of Your Cargo',
      subtitlePart1: 'The marketplace connecting cargo owners with verified carriers and heavy machinery in Venezuela, with Service Order activation and the goal of',
      subtitleHighlight: 'Zero Empty Returns',
      badgeServiceOrder: 'Service Order Management',
      badgeCoverage: 'National Coverage',
      phoneAlt: 'RVTER app - Trip tracking and active Service Order until delivery',
      left1Title: 'Paid Service Order',
      left1Badge: 'Now',
      left1Desc: 'Service Order confirmed before loading. Driver departs with payout settled upon delivery.',
      left2Title: 'Route: Barquisimeto → Caracas',
      left2Badge: 'En Route',
      left2Desc: 'Location recorded on arrival at the destination.',
      left3Title: 'Security Rule',
      left3Badge: 'Strict',
      left3Desc: 'The carrier never picks up cargo without a paid Service Order.',
      right1Title: 'CAT 320D Excavator Hired',
      right1Badge: 'Machinery',
      right1Desc: 'Direct hour-meter quoting directly with the verified owner.',
      right2Title: 'No Signal, No Problem',
      right2Badge: 'Active',
      right2Desc: 'Your freight request is saved and sent when the connection returns.',
      right3Title: 'Empty Return Prevented',
      right3Badge: 'Goal',
      right3Desc: 'Return haul matched with agricultural freight back to origin.',
    },
    roles: {
      badge: 'Step-by-Step Operational Flow',
      title: 'How does freight and machinery rental work?',
      desc: 'A direct marketplace: post freight requests or hire heavy equipment directly from verified owners.',
      userTab: 'Cargo Owner & Contractor',
      driverTab: 'Carrier & Machinery Owner',
      userSteps: [
        {
          number: '01',
          title: 'Post your cargo or machinery',
          shortDesc: 'Specify origin, destination and cargo type, or the equipment you need.',
          fullDesc: 'Define your requirement: ground freight (agricultural, general merchandise, bulk) or heavy equipment rental. Quote directly with verified owners and estimate a reference rate with the Cost Compass.',
          badge: 'Your request',
          highlight: 'Direct marketplace with equipment owners and Cost Compass',
          you: 'You describe your cargo or the equipment you need, and where.',
          rvter: 'Publishes your request to verified carriers and owners.',
          payment: 'Nothing is paid yet: payment is made when you agree on the service.'
        },
        {
          number: '02',
          title: 'Negotiate offers',
          shortDesc: 'Carriers send quotes and you can counter-offer.',
          fullDesc: 'Review the carrier reputation (1 to 5 stars), trip history, vehicle model and verified license plates. Accept the rate or send a counter-offer to book the load. When you accept, you attach the mobilization guide of your cargo for the carrier to review.',
          badge: 'Offers and counter-offers',
          highlight: 'Offer comparison and direct counter-offers',
          you: 'You compare profiles, accept a rate and attach the mobilization guide.',
          rvter: 'Shows the reputation behind each offer and passes your guide to the carrier for review.',
          payment: 'Still no payment: the amount is fixed when you accept an offer.'
        },
        {
          number: '03',
          title: 'Activate your Service Order',
          shortDesc: 'You pay the Service Order before the trip to dispatch the unit.',
          fullDesc: 'Pay your Service Order via Mobile Payment or bank transfer before the trip starts. Commercial settlement to the carrier is processed only once you confirm delivery with your destination code. The carrier heads to pickup once the Service Order is confirmed.',
          badge: 'Service Order activation',
          highlight: 'The carrier picks up the cargo with a confirmed Service Order',
          you: 'You pay the agreed Service Order via Mobile Payment or bank transfer.',
          rvter: 'Confirms your Service Order and clears the carrier to load.',
          payment: 'Carrier settlement is processed once you confirm delivery.'
        },
        {
          number: '04',
          title: 'Wait for delivery',
          shortDesc: 'The carrier travels and reports arrival at the destination.',
          fullDesc: 'The carrier makes the trip. On arrival the app records the carrier location and your screen shows that delivery is being validated.',
          badge: 'Arrival at destination',
          highlight: 'Location recorded on arrival',
          you: 'You wait for delivery at the agreed destination.',
          rvter: 'Records the carrier location on arrival.',
          payment: 'Your Service Order remains active throughout the trip.'
        },
        {
          number: '05',
          title: 'Confirm with your code',
          shortDesc: 'Share the code at destination to confirm receipt.',
          fullDesc: 'Once the cargo is received in good condition or the shift is certified, you give the delivery code to the carrier. With that code you authorize RVTER to settle the Service Order to the carrier.',
          badge: 'Delivery code',
          highlight: 'You authorize settlement with your code',
          you: 'You verify the cargo or the job and give the delivery code.',
          rvter: 'Validates your code and processes carrier settlement.',
          payment: 'Settlement is sent to the carrier; bank clearing times apply.'
        }
      ],
      driverSteps: [
        {
          number: '01',
          title: 'Register and verify your unit',
          shortDesc: 'Upload your ID, license, tax ID (RIF) and your vehicle or equipment documents.',
          fullDesc: 'We verify the ownership of your vehicle or machinery and your documents so your profile shows the verified badge. Equipment owners can list their machines to receive direct requests.',
          badge: 'Digital verification',
          highlight: 'Verified profile for drivers, trucks and machinery',
          you: 'You upload your personal documents and those of your unit or equipment.',
          rvter: 'Reviews ownership and marks your profile as verified.',
          payment: 'You register your bank account to receive payments.'
        },
        {
          number: '02',
          title: 'Find loads and jobs',
          shortDesc: 'Receive client requests and send your offers.',
          fullDesc: 'Access the published freight and job requests. Carriers can register their return route to look for loads heading back to origin and reduce empty trips. Machinery owners are connected with contractors who need their equipment nearby.',
          badge: 'Loads and jobs',
          highlight: 'Filters by equipment and direct contact with clients',
          you: 'You pick the requests that fit your unit and send your offer.',
          rvter: 'Shows published requests and connects you with the client.',
          payment: 'Still no payment: it is confirmed when the client accepts your offer.'
        },
        {
          number: '03',
          title: 'Head out with a paid Service Order',
          shortDesc: 'You go to pickup once the Service Order is paid on RVTER.',
          fullDesc: 'Before moving your unit you will see that the client has paid the Service Order on RVTER. You only head to pick up the cargo once the order is confirmed. Your temporary Cabin PIN gives you access to your route sheet.',
          badge: 'Service Order paid',
          highlight: 'You head out with a confirmed, paid Service Order',
          you: 'You wait for Service Order confirmation before going to pickup.',
          rvter: 'Confirms the paid Service Order and gives you the route sheet with your Cabin PIN.',
          payment: 'The Service Order is paid upfront; your settlement is processed upon confirmed delivery.'
        },
        {
          number: '04',
          title: 'Review the guide and drive',
          shortDesc: 'Audit the user guide and drive to the destination.',
          fullDesc: 'Before heading to pickup you review the mobilization guide the user uploaded and approve or reject it. Then you drive; on arrival the app records your location.',
          badge: 'Guide and arrival',
          highlight: 'Guide review and location on arrival',
          you: 'You review the guide, drive and record your arrival.',
          rvter: 'Stores the guide with the order and records your location on arrival.',
          payment: 'Your Service Order stays active while you travel.'
        },
        {
          number: '05',
          title: 'Get paid with the delivery code',
          shortDesc: 'The receiver gives you the code at destination: it authorizes your settlement.',
          fullDesc: 'On unloading at destination or finishing the shift, the receiver or client gives you the confirmation code. When you enter it in the app, delivery is verified and RVTER settles payment to your bank account.',
          badge: 'Settlement by code',
          highlight: 'Settlement authorized by the client with their code',
          you: 'You enter in the app the code the receiver gives you.',
          rvter: 'Validates the client code and settles your payment.',
          payment: 'Credited to your registered bank account.'
        }
      ]
    },
    security: {
      badge: 'Technology Infrastructure & Security',
      title: 'Resilient technology built for Venezuelan roads',
      desc: 'Service Order Management, location on arrival at destination, and review of mobilization guides.',
      pillars: [
        {
          id: 'orden',
          title: 'Service Order and dual validation',
          subtitle: 'The carrier picks up the cargo once the Service Order is paid and active.',
          description: 'Every booking on the marketplace is backed by a Service Order paid before the operation begins, with carrier settlement processed once the client confirms delivery using the Delivery Code. Two operational validation levels apply: Cabin PIN on the road and Delivery Code at destination.',
          bulletPoints: [
            'Paid Service Order: the carrier goes to load only once the order is confirmed.',
            'No active Service Order, no trip.',
            'Cabin PIN: driver access to the route sheet.',
            'Destination Delivery Code: with it, the client confirms delivery and authorizes settlement.'
          ],
          statLabel: 'Management',
          statValue: 'Order'
        },
        {
          id: 'gps',
          title: 'Arrival location and sending without signal',
          subtitle: 'The app records your location on arrival and saves your requests when there is no signal.',
          description: 'On arrival at the destination the app reads the real location of the phone and records it; simulated locations are rejected. If there is no signal when posting a request, it is saved on the phone and sent when the connection returns.',
          bulletPoints: [
            'Phone location recorded on arrival at the destination.',
            'Locations simulated by fake-GPS apps are rejected.',
            'Requests made without signal are saved and sent on reconnect.',
            'Continuous trip tracking is under development.'
          ],
          statLabel: 'Location',
          statValue: 'On arrival'
        },
        {
          id: 'guias',
          title: 'Mobilization guides',
          subtitle: 'Upload and review of the Single Mobilization Guide for the freight.',
          description: 'RVTER lets you attach the Single Mobilization Guide to the freight order so it is reviewed before leaving for pickup, and stores a digital copy linked to the order.',
          bulletPoints: [
            'Upload of the guide document or QR code.',
            'Review, approval or rejection before leaving for pickup.',
            'Digital copy linked to the freight order as backup.',
            'Reason recorded when the document is rejected.'
          ],
          statLabel: 'Review',
          statValue: 'Guides'
        }
      ]
    },
    faq: {
      badge: 'Frequently Asked Questions',
      title: 'Common Questions',
      desc: 'Everything you need to know about Service Orders, equipment rental, and highway security on RVTER.',
      catAll: 'All',
      catGeneral: 'General',
      catPayments: 'Orders & Payments',
      catSecurity: 'Security & Location',
      catDrivers: 'Carriers',
      catMachinery: 'Heavy Machinery',
      items: [
        {
          category: 'general',
          question: 'What is RVTER and how does it differ from traditional freight?',
          answer: 'RVTER is the digital marketplace connecting cargo owners directly with verified carriers and heavy machinery operators across Venezuela. Unlike informal middlemen, RVTER operates with Service Order Management, location recording on arrival, and document review.'
        },
        {
          category: 'maquinaria',
          question: 'How does the heavy machinery marketplace work on RVTER?',
          answer: 'RVTER does not own or rent its own machines; it functions as a digital marketplace where verified equipment owners list available units (Excavators, Backhoes, Wheel Loaders, Motor Graders, Compactors, and Cranes). As a client, you quote directly with owners per 8-hour shift or per hour-meter, agree on operator and fuel inclusion, arrange lowboy transport, and activate the contract via a Service Order settled per validated shift.'
        },
        {
          category: 'maquinaria',
          question: 'How can machinery owners list their equipment on RVTER?',
          answer: 'Owners and contractor firms register their fleet by submitting ownership documents and technical specifications. Once verified, their equipment appears in the localized marketplace, enabling direct booking from agricultural, industrial, and construction clients without informal brokers.'
        },
        {
          category: 'pagos',
          question: 'When is the Service Order paid, and when does the carrier head to pick up the load?',
          answer: 'The Service Order is paid before the trip begins to activate the unit. When booking freight or machinery, the user pays the Service Order via Mobile Payment or bank transfer. Only once the Service Order is confirmed and paid does the carrier drive to load. Once delivery is certified with the delivery code, RVTER processes settlement to the carrier.'
        },
        {
          category: 'seguridad',
          question: 'What is the difference between the Cabin PIN and Destination Delivery PIN?',
          answer: 'The Cabin PIN is a temporary access code generated for the driver to use Cabin Mode on the highway without sharing personal login credentials. The Destination Delivery PIN is provided by the consignee upon inspecting the delivered cargo; entering it validates delivery and carries out the release order given by the client.'
        },
        {
          category: 'conductores',
          question: 'How does the bidding and counter-offer system work?',
          answer: 'When a shipper posts a freight request with a proposed rate, verified carriers can apply accepting that rate or submitting a counter-offer. The shipper reviews profiles, truck specifications, and counter-offers to book the trip.'
        },
        {
          category: 'conductores',
          question: 'How does RVTER help carriers avoid empty return trips?',
          answer: 'RVTER aims to reduce empty returns. The platform lets carriers declare their return route to see available freight heading back to origin or intermediate cities, when there is any.'
        },
        {
          category: 'seguridad',
          question: 'What happens if cellular signal is lost during transit?',
          answer: 'If you post a request without signal, the app saves it on the phone and sends it when the connection returns. Location is recorded on arrival at the destination.'
        },
        {
          category: 'seguridad',
          question: 'How are official Mobilization Guides handled?',
          answer: 'When posting freight, shippers can attach their official Mobilization Guide. A platform user reviews it in-app and approves or rejects it before leaving for pickup; the digital copy stays linked to the freight order.'
        },
        {
          category: 'conductores',
          question: 'What requirements are needed to sign up as a carrier or machine operator?',
          answer: 'You only need valid national identification, a heavy vehicle driver license, valid medical certificate, and vehicle or equipment title registration. Verification is done digitally.'
        }
      ]
    },
    footer: {
      slogan: 'PROTECTED CARGO, SECURE PAYMENTS AND FULL ROUTES.',
      desc: 'A freight transportation and heavy machinery marketplace in Venezuela, with Service Order Management and location recording on arrival.',
      navTitle: 'Navigation',
      legalTitle: 'Legal & Compliance',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      rights: 'All rights reserved.'
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('rvter_lang');
    return saved === 'en' ? 'en' : 'es';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('rvter_lang', lang);
    document.documentElement.lang = lang;
  };

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translationsData[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
