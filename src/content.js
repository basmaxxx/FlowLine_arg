// Todo el texto editable del sitio que no está directamente en App.jsx

export const PHONE = '5491141459797'
export const PHONE_LABEL = '+54 9 11 4145-9797'
export const EMAIL = 'flow.line.arg@gmail.com'
export const INSTAGRAM = 'https://www.instagram.com/flowline_arg/'

export const whatsapp = (message) =>
  `https://wa.me/${PHONE}${message ? `?text=${encodeURIComponent(message)}` : ''}`

// Ejemplos ilustrativos: no son casos de clientes
export const FLOWS = [
  {
    id: 'consulta',
    tab: 'Una consulta de noche',
    steps: [
      { time: '23:47', title: 'Entra un mensaje', kind: 'in', body: 'Hola, ¿hacen envíos a Rosario?' },
      { time: '23:47', title: 'Se responde en el momento', kind: 'out', body: '¡Hola! Sí, enviamos a todo el país. ¿Qué producto buscás?' },
      { time: '23:49', title: 'El lead queda registrado', kind: 'data', rows: [['Nombre', 'Carla'], ['Zona', 'Rosario'], ['Canal', 'WhatsApp']] },
      { time: '08:30', title: 'Tu equipo sabe a quién llamar', kind: 'note', body: 'Carla espera una cotización.' },
    ],
  },
  {
    id: 'factura',
    tab: 'Una factura de proveedor',
    steps: [
      { time: '10:12', title: 'Llega por mail', kind: 'in', body: 'Factura A 0003-00018452.pdf' },
      { time: '10:12', title: 'Se leen los datos', kind: 'data', rows: [['Proveedor', 'Papelera Sur'], ['Importe', '$ 184.500'], ['Vence', '15/01']] },
      { time: '10:13', title: 'Se carga en tu sistema', kind: 'out', body: 'Comprobante registrado, sin tipear nada.' },
      { time: '10:13', title: 'Si algo no cierra, te avisa', kind: 'note', body: 'El importe coincide con la orden de compra.' },
    ],
  },
  {
    id: 'reporte',
    tab: 'El reporte del lunes',
    steps: [
      { time: '07:00', title: 'Se juntan los datos', kind: 'in', body: 'Ventas, cobros y stock de la semana.' },
      { time: '07:01', title: 'Se cruzan entre sistemas', kind: 'data', rows: [['Ventas', 'Planilla'], ['Cobros', 'Banco'], ['Stock', 'Sistema']] },
      { time: '07:02', title: 'Se arma el reporte', kind: 'out', body: 'Mismo formato todas las semanas.' },
      { time: '07:05', title: 'Llega antes que vos', kind: 'note', body: 'En tu mail, listo para la reunión.' },
    ],
  },
]

export const SERVICES = [
  ['Seguimiento de leads', 'Cada consulta se registra, se responde y se sigue, venga del canal que venga.'],
  ['Carga de datos', 'Facturas, pedidos y formularios pasan a tu sistema sin copiar y pegar.'],
  ['Reportes automáticos', 'Los números que mirás siempre, armados y enviados a la hora que digas.'],
  ['Integración de sistemas', 'Tus planillas, tu mail, WhatsApp y tu gestión, hablando entre sí.'],
  ['Flujos de trabajo', 'Avisos, aprobaciones y tareas que avanzan sin que nadie las persiga.'],
  ['Control contable y operativo', 'Información trazable, para saber qué pasó, cuándo y por qué.'],
]

export const PROCESS = [
  ['Encontramos el nudo', 'Analizamos tus tareas manuales e identificamos qué conviene automatizar primero, por impacto en la operación.'],
  ['Tiramos del hilo', 'Desarrollamos e implementamos una solución a medida, pensada para cómo trabaja tu negocio.'],
  ['Lo mantenemos fluyendo', 'Corregimos errores y ajustamos el sistema cuando cambian tus necesidades.'],
]

export const TOPICS = [
  'leads sin responder', 'carga de datos', 'reportes', 'facturas',
  'sistemas que no se hablan', 'tareas repetitivas',
]
