// Configuración del salón. WhatsApp debe incluir código de país y solo dígitos.
const CONFIG = { whatsapp: "", instagram: "https://www.instagram.com/xiara.dermoestetica/", tiktok: "https://www.tiktok.com/@xiara_dermoestetica", facebook: "https://www.facebook.com/search/top?q=XIARA%20studio%20dermoestetica", horario: "Horario de atención por confirmar" };
const CATS = [
 {id:'faciales',name:'Tratamientos faciales',img:'faciales',desc:'Cuidado facial personalizado',items:[
 ['Facial express',50,'Limpieza facial sin aparatología estética.'],['Facial profundo',80,'Limpieza y cuidado de la textura de la piel.'],['Hydrafacial',100,'Limpieza e hidratación facial.'],['Facial anti-acné',100],['Facial anti-age',100],['Facial Hollywood Peel',150],['Facial despigmentante',150],['Facial con PDRN de salmón',150],['Dermaplaning',100],['Dermapen',150],['Plasma rico en plaquetas',150],['Vitamina C',150,'Incluye facial express.'],['Cóctel de vida',180],['Cóctel anti-age',220]]},
 {id:'laser',name:'Láser IPL',img:'laser',desc:'Tratamientos con luz pulsada',items:[['Depilación definitiva',300,'5 sesiones',true],['Acné y secuelas',300,'4 sesiones',true],['Pigmentación',300,'4 sesiones',true],['Anti-age IPL',300,'4 sesiones',true],['Rosácea',300,'4 sesiones',true]]},
 {id:'spa',name:'Spa & bienestar',img:'spa',desc:'Un momento solo para ti',items:[['Masajes cuerpo completo',80,'Relajación con piedras calientes.'],['Head Spa',150,'Experiencia de bienestar y cuidado personalizado.']]},
 {id:'corporal',name:'Tratamientos corporales',img:'corporal',desc:'Tratamientos y paquetes',items:[['Ondas rusas',20],['Lipoláser',20],['Carboxiterapia',20],['Ultracavitación',20],['Radiofrecuencia',20],['Vacumterapia',20]]},
 {id:'pestanas',name:'Extensiones de pestañas',img:'pestanas',desc:'Realza tu mirada',items:[['Clásicas',60,'Acabado natural.'],['Efecto rímel',70],['Híbridas',80],['Efecto aura',80],['Efecto anime',80],['Efecto hawaiana',80],['Volumen 3D · 4D · 5D',100]]},
 {id:'micropigmentacion',name:'Color permanente',img:'micropigmentacion',desc:'Detalles que definen tu estilo',items:[['Microblading',150],['Microshading',300],['Efecto polvo',200],['Delineado de párpados',150],['Hydralips',50]]},
 {id:'cejas',name:'Cejas & lifting',img:'cejas',desc:'Diseño personalizado',items:[['Depilación de cejas',20,'Incluye visagismo.'],['Laminado de cejas',35,'Incluye depilación.'],['Pigmentación de cejas',35,'Incluye depilación y visagismo.'],['Diseño de cejas',50,'Visagismo, depilación, laminado, pigmentación y depilación de bozo.'],['Lifting de pestañas',50],['Lifting coreano',80]]},
 {id:'manos',name:'Manos & pies',img:'manos',desc:'Acabados cuidados y elegantes',items:[['Gelish',40,'Esmaltado semipermanente.',true],['Rubber',50,'Base fortalecedora.',true],['Builder Gel',50,'Gel constructor.',true],['Soft Gel',50,'Extensiones de gel.',true],['Pedicura gel',50,'Limpieza, exfoliación, hidratación y color.',true]]},
 {id:'cabello',name:'Peluquería',img:'cabello',desc:'Color, cuidado y estilo',items:[['Tinte completo',80,'',true],['Retoque de raíz',50,'',true],['Baño de color',50,'',true],['Botox orgánico BAOR',100,'',true],['Keratina BAOR',100,'',true],['Tratamiento de células madre',100,'',true],['Alisado K3 BAOR',150,'',true],['Laceado japonés',250,'',true]]}
];
const PACKS=[
 {id:'pack-1',name:'Carboxiterapia + Radiofrecuencia',price:180,img:'paquete1',desc:'Paquete de 10 sesiones'},
 {id:'pack-2',name:'Vacumterapia + Ondas rusas',price:200,img:'paquete2',desc:'Paquete de 10 sesiones'},
 {id:'pack-3',name:'Ondas rusas + Lipoláser + Carboxiterapia + Radiofrecuencia + Ultracavitación',price:300,img:'paquete3',desc:'Paquete de 10 sesiones'}
];
