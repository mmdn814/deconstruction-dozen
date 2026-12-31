// 葡语（巴西）变位的回归测试：node scripts/pt-conjugate-test.mjs（四个人称：eu、você/ele/ela、nós、vocês/eles/elas）
import { conjugate } from '../src/lib/ptConjugate.js';
const T = [
  ['falar', 'pres', 'falo fala falamos falam'], ['falar', 'pret', 'falei falou falamos falaram'],
  ['comer', 'pres', 'como come comemos comem'], ['comer', 'pret', 'comi comeu comemos comeram'],
  ['abrir', 'pres', 'abro abre abrimos abrem'], ['abrir', 'pret', 'abri abriu abrimos abriram'],
  ['ser', 'pres', 'sou é somos são'], ['ir', 'pret', 'fui foi fomos foram'], ['estar', 'pret', 'estive esteve estivemos estiveram'],
  ['ter', 'pres', 'tenho tem temos têm'], ['ter', 'pret', 'tive teve tivemos tiveram'],
  ['fazer', 'pres', 'faço faz fazemos fazem'], ['fazer', 'pret', 'fiz fez fizemos fizeram'],
  ['dizer', 'pret', 'disse disse dissemos disseram'], ['trazer', 'pret', 'trouxe trouxe trouxemos trouxeram'],
  ['poder', 'pret', 'pude pôde pudemos puderam'], ['querer', 'pres', 'quero quer queremos querem'],
  ['saber', 'pres', 'sei sabe sabemos sabem'], ['pôr', 'pres', 'ponho põe pomos põem'], ['pôr', 'pret', 'pus pôs pusemos puseram'],
  ['propor', 'pres', 'proponho propõe propomos propõem'], ['supor', 'pret', 'supus supôs supusemos supuseram'],
  ['conter', 'pres', 'contenho contém contemos contêm'], ['manter', 'pret', 'mantive manteve mantivemos mantiveram'],
  ['ver', 'pres', 'vejo vê vemos veem'], ['vir', 'pret', 'vim veio viemos vieram'], ['dar', 'pret', 'dei deu demos deram'],
  ['ler', 'pres', 'leio lê lemos leem'], ['ouvir', 'pres', 'ouço ouve ouvimos ouvem'], ['ouvir', 'pret', 'ouvi ouviu ouvimos ouviram'],
  ['pedir', 'pres', 'peço pede pedimos pedem'], ['perder', 'pres', 'perco perde perdemos perdem'], ['perder', 'pret', 'perdi perdeu perdemos perderam'],
  ['dormir', 'pres', 'durmo dorme dormimos dormem'], ['subir', 'pres', 'subo sobe subimos sobem'], ['fugir', 'pres', 'fujo foge fugimos fogem'],
  ['sentir', 'pres', 'sinto sente sentimos sentem'], ['preferir', 'pres', 'prefiro prefere preferimos preferem'], ['vestir', 'pres', 'visto veste vestimos vestem'],
  ['seguir', 'pres', 'sigo segue seguimos seguem'], ['conseguir', 'pres', 'consigo consegue conseguimos conseguem'],
  ['conhecer', 'pres', 'conheço conhece conhecemos conhecem'], ['descer', 'pres', 'desço desce descemos descem'],
  ['proteger', 'pres', 'protejo protege protegemos protegem'], ['dirigir', 'pres', 'dirijo dirige dirigimos dirigem'], ['corrigir', 'pres', 'corrijo corrige corrigimos corrigem'],
  ['ficar', 'pret', 'fiquei ficou ficamos ficaram'], ['pagar', 'pret', 'paguei pagou pagamos pagaram'], ['começar', 'pret', 'comecei começou começamos começaram'],
  ['sair', 'pres', 'saio sai saímos saem'], ['sair', 'pret', 'saí saiu saímos saíram'], ['cair', 'pret', 'caí caiu caímos caíram'],
  ['construir', 'pres', 'construo constrói construímos constroem'], ['construir', 'pret', 'construí construiu construímos construíram'],
  ['incluir', 'pres', 'incluo inclui incluímos incluem'], ['passear', 'pres', 'passeio passeia passeamos passeiam'], ['passear', 'pret', 'passeei passeou passeamos passearam'],
  ['odiar', 'pres', 'odeio odeia odiamos odeiam'], ['engolir', 'pres', 'engulo engole engolimos engolem'], ['sacudir', 'pres', 'sacudo sacode sacudimos sacodem'],
  ['despedir', 'pres', 'despeço despede despedimos despedem'], ['rir', 'pres', 'rio ri rimos riem'], ['caber', 'pres', 'caibo cabe cabemos cabem'],
  ['levantar-se', 'pres', 'me_levanto se_levanta nos_levantamos se_levantam'], ['sentar-se', 'pret', 'me_sentei se_sentou nos_sentamos se_sentaram'],
  ['pôr a mesa', 'pres', 'ponho_a_mesa põe_a_mesa pomos_a_mesa põem_a_mesa'], ['dar de comer', 'pret', 'dei_de_comer deu_de_comer demos_de_comer deram_de_comer'],
  ['parecer-se com', 'pres', 'me_pareço_com se_parece_com nos_parecemos_com se_parecem_com'], ['ir embora', 'pres', 'vou_embora vai_embora vamos_embora vão_embora'],
  ['pôr (roupa)', 'pret', 'pus pôs pusemos puseram'], ['convir', 'pres', 'convenho convém convimos convêm'], ['proibir', 'pres', 'proíbo proíbe proibimos proíbem'], ['reunir', 'pres', 'reúno reúne reunimos reúnem']
];
let n = 0, bad = 0;
for (const [v, t, forms] of T) forms.split(' ').forEach((f, p) => { n++; const want = f.replace(/_/g, ' '); const got = conjugate(v, t, p); if (got !== want) { bad++; console.log('✗', v, t, p, 'got', got, 'want', want); } });
console.log(n, 'forms checked,', bad, 'wrong');
