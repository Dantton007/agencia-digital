export const modules = [
 {id:'crm',number:'01',title:'CRM',subtitle:'GESTÃO DE CLIENTES',description:'Dados da empresa, comportamento do usuário e oportunidades comerciais.'},
 {id:'copy',number:'02',title:'Copy & Story',subtitle:'PRODUÇÃO CRIATIVA',description:'Textos, narrativas, gatilhos e prompts para campanhas.'},
 {id:'media',number:'03',title:'Criação de Mídia',subtitle:'DESIGN E PRODUÇÃO',description:'Briefings de imagens e vídeos para canais digitais.'},
 {id:'campaigns',number:'04',title:'Gestor de Campanhas',subtitle:'MARKETING E PERFORMANCE',description:'Planejamento orgânico e pago, canais e indicadores.'},
 {id:'audit',number:'05',title:'Auditor',subtitle:'ÉTICA E CONFORMIDADE',description:'Diretrizes, LGPD, pareceres, alertas e aceites.'}
] as const
export type ModuleId=typeof modules[number]['id']
