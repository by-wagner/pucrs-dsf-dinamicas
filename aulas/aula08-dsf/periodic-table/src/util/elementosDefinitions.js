
const set = (arr) => new Set(arr);

const metaisAlcalinosArr = [3, 11, 19, 37, 55, 87];
const metaisAlcalinoTerrososArr = [4, 12, 20, 38, 56, 88];
const metaloidesArr = [5, 14, 32, 33, 51, 52, 84];
const metaisDeTransicaoArr = [
  21,22,23,24,25,26,27,28,29,30,
  39,40,41,42,43,44,45,46,47,48,
  57,58,59,60,61,62,63,64,65,66,
  72,73,74,75,76,77,78,79,80,
  89,90,91,92,93,94,95,96,97,98,
  104,105,106,107,108,109,110,111,112
];
const lantanideosArr = [57,58,59,60,61,62,63,64,65,66,67,68,69,70,71];
const actinideosArr = [
  89,90,91,92,93,94,95,96,97,98,
  99,100,101,102,103,104,105,106,107,108,109,110,111,112
];
const naoMetaisArr = [1,6,7,8,15,16,34];
const outrosMetaisArr = [13,31,49,50,81,82,83,113,114,115,116];
const halogeniosArr = [9,17,35,53,85,117];
const gasesNobresArr = [2,10,18,36,54,86,118];

const metaisAlcalinos = set(metaisAlcalinosArr);
const metaisAlcalinoTerrosos = set(metaisAlcalinoTerrososArr);
const metaloides = set(metaloidesArr);
const metaisDeTransicao = set(metaisDeTransicaoArr);
const lantanideos = set(lantanideosArr);
const actinideos = set(actinideosArr);
const naoMetais = set(naoMetaisArr);
const outrosMetais = set(outrosMetaisArr);
const halogenios = set(halogeniosArr);
const gasesNobres = set(gasesNobresArr);

export function getElementType(element){
  const n = element.atomicNumber;
  if(metaisAlcalinos.has(n)) return 'metais-alcalinos';
  if(metaisAlcalinoTerrosos.has(n)) return 'metais-alcalino-terrosos';
  if(metaloides.has(n)) return 'metaloides';
  if(metaisDeTransicao.has(n)) return 'metais-de-transicao';
  if(lantanideos.has(n)) return 'lantanideos';
  if(actinideos.has(n)) return 'actinideos';
  if(naoMetais.has(n)) return 'nao-metais';
  if(outrosMetais.has(n)) return 'outros-metais';
  if(halogenios.has(n)) return 'halogenios';
  if(gasesNobres.has(n)) return 'gases-nobres';
  return '';
}

export function generateElectronDistribution(atomicNumber){
  const parts = [];
  let remaining = atomicNumber;
  for(let shell=1; remaining>0; shell++){
    const max = 2 * Math.pow(shell,2);
    const used = Math.min(remaining, max);
    parts.push(`${shell}n${used}`);
    remaining -= used;
  }
  return parts.join(' ');
}

export function calculateLinusPaulingDiagram(atomicNumber){
  const shells = { K:0, L:0, M:0, N:0, O:0, P:0, Q:0 };
  let e = 0;
  while(e < atomicNumber){
    if(e < 2){ shells.K++; e++; }
    else if(e < 10){ shells.L++; e++; }
    else if(e < 28){ shells.M++; e++; }
    else if(e < 60){ shells.N++; e++; }
    else if(e < 92){ shells.O++; e++; }
    else if(e < 110){ shells.P++; e++; }
    else if(e < 118){ shells.Q++; e++; }
    else break;
  }
  return shells;
}
