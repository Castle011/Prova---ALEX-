import { InspectionCategory } from './types';

export const INITIAL_CATEGORIES: InspectionCategory[] = [
  {
    id: 'motor',
    title: 'Motor & Sistemas Auxiliares',
    icon: 'Engine',
    items: [
      { id: 'oil_lvl', label: 'Nível e Viscosidade do Óleo (Vareta)', status: 'pending', notes: '' },
      { id: 'oil_leaks', label: 'Estanqueidade (Vazamentos Superiores/Inferiores)', status: 'pending', notes: '' },
      { id: 'coolant', label: 'Sistema de Arrefecimento (Nível/Aditivo/Estanqueidade)', status: 'pending', notes: '' },
      { id: 'belts', label: 'Correia Poly-V e Tensores (Ruído/Trincas)', status: 'pending', notes: '' },
      { id: 'air_filter', label: 'Elemento Filtrante de Ar (Saturação)', status: 'pending', notes: '' },
      { id: 'mounts', label: 'Coxins de Motor e Câmbio (Vibração)', status: 'pending', notes: '' },
    ]
  },
  {
    id: 'brakes',
    title: 'Sistema de Freios',
    icon: 'Disc',
    items: [
      { id: 'pads_front', label: 'Espessura Pastilhas Dianteiras (<3mm Crítico)', status: 'pending', notes: '' },
      { id: 'discs_front', label: 'Discos Dianteiros (Rebarba/Empenamento)', status: 'pending', notes: '' },
      { id: 'fluid', label: 'Fluido de Freio (Teste de Umidade/Ponto de Ebulição)', status: 'pending', notes: '' },
      { id: 'hoses', label: 'Flexíveis e Tubulações (Ressecamento/Vazamento)', status: 'pending', notes: '' },
      { id: 'rear_system', label: 'Sistema Traseiro (Lonas/Tambor ou Pastilhas/Disco)', status: 'pending', notes: '' },
    ]
  },
  {
    id: 'suspension',
    title: 'Suspensão & Direção',
    icon: 'Activity',
    items: [
      { id: 'shocks', label: 'Amortecedores (Vazamento/Eficiência)', status: 'pending', notes: '' },
      { id: 'bushings', label: 'Buchas de Bandeja e Barra Estabilizadora', status: 'pending', notes: '' },
      { id: 'tie_rods', label: 'Terminais de Direção e Axiais (Folgas)', status: 'pending', notes: '' },
      { id: 'cv_joints', label: 'Juntas Homocinéticas e Coifas', status: 'pending', notes: '' },
    ]
  },
  {
    id: 'eletronics',
    title: 'Elétrica & Diagnóstico',
    icon: 'Zap',
    items: [
      { id: 'battery', label: 'Bateria (Teste CCA e SOH)', status: 'pending', notes: '' },
      { id: 'alternator', label: 'Alternador (Tensão de Carga c/ Carga)', status: 'pending', notes: '' },
      { id: 'lights', label: 'Iluminação Externa e Sinalização', status: 'pending', notes: '' },
      { id: 'obd', label: 'Varredura DTC (Códigos de Falha OBD-II)', status: 'pending', notes: '' },
    ]
  },
  {
    id: 'tires',
    title: 'Rodagem & Pneus',
    icon: 'Circle',
    items: [
      { id: 'twi_front', label: 'Pneus Dianteiros (TWI/Desgaste Irregular)', status: 'pending', notes: '' },
      { id: 'twi_rear', label: 'Pneus Traseiros (TWI/Desgaste Irregular)', status: 'pending', notes: '' },
      { id: 'pressure', label: 'Calibragem (Incluindo Estepe)', status: 'pending', notes: '' },
      { id: 'wheels', label: 'Rodas (Amassados/Trincas)', status: 'pending', notes: '' },
    ]
  }
];