// 德语名词格变化的回归测试：node scripts/de-case-test.mjs（四个格：第一格、第四格、第三格、第二格）
import { decline } from '../src/lib/deCase.js';
const T = [
  ['der Tisch', true, 'der_Tisch den_Tisch dem_Tisch des_Tisches'], ['der Tisch', false, 'ein_Tisch einen_Tisch einem_Tisch eines_Tisches'],
  ['die Lampe', true, 'die_Lampe die_Lampe der_Lampe der_Lampe'], ['die Lampe', false, 'eine_Lampe eine_Lampe einer_Lampe einer_Lampe'],
  ['das Buch', true, 'das_Buch das_Buch dem_Buch des_Buches'], ['das Buch', false, 'ein_Buch ein_Buch einem_Buch eines_Buches'],
  ['der Student', true, 'der_Student den_Studenten dem_Studenten des_Studenten'], ['der Junge', true, 'der_Junge den_Jungen dem_Jungen des_Jungen'],
  ['der Herr', true, 'der_Herr den_Herrn dem_Herrn des_Herrn'], ['der Nachbar', true, 'der_Nachbar den_Nachbarn dem_Nachbarn des_Nachbarn'],
  ['der Name', true, 'der_Name den_Namen dem_Namen des_Namens'], ['das Herz', true, 'das_Herz das_Herz dem_Herzen des_Herzens'],
  ['der Computer', true, 'der_Computer den_Computer dem_Computer des_Computers'], ['das Auto', true, 'das_Auto das_Auto dem_Auto des_Autos'],
  ['das Haus', true, 'das_Haus das_Haus dem_Haus des_Hauses'], ['der Bus', true, 'der_Bus den_Bus dem_Bus des_Busses'],
  ['das Ergebnis', true, 'das_Ergebnis das_Ergebnis dem_Ergebnis des_Ergebnisses'], ['der Kaffee', true, 'der_Kaffee den_Kaffee dem_Kaffee des_Kaffees'],
  ['der Käse', true, 'der_Käse den_Käse dem_Käse des_Käses'], ['der Tourismus', true, 'der_Tourismus den_Tourismus dem_Tourismus des_Tourismus'],
  ['der Job', true, 'der_Job den_Job dem_Job des_Jobs'], ['das Museum', true, 'das_Museum das_Museum dem_Museum des_Museums'],
  ['das Mädchen', true, 'das_Mädchen das_Mädchen dem_Mädchen des_Mädchens'], ['der Fuß', true, 'der_Fuß den_Fuß dem_Fuß des_Fußes'],
  ['der Platz (Stadt)', true, 'der_Platz den_Platz dem_Platz des_Platzes'], ['der Kunde', false, 'ein_Kunde einen_Kunden einem_Kunden eines_Kunden'],
  ['das Café', true, 'das_Café das_Café dem_Café des_Cafés'], ['der Bahnhof', true, 'der_Bahnhof den_Bahnhof dem_Bahnhof des_Bahnhofs'], ['der Vorname', true, 'der_Vorname den_Vornamen dem_Vornamen des_Vornamens'], ['der Milchshake', true, 'der_Milchshake den_Milchshake dem_Milchshake des_Milchshakes'], ['der Kürbis', true, 'der_Kürbis den_Kürbis dem_Kürbis des_Kürbisses'], ['der Chef', true, 'der_Chef den_Chef dem_Chef des_Chefs'], ['der Krake', true, 'der_Krake den_Kraken dem_Kraken des_Kraken'], ['der Geschäftskunde', true, 'der_Geschäftskunde den_Geschäftskunden dem_Geschäftskunden des_Geschäftskunden']
];
let n = 0, bad = 0;
for (const [w, d, forms] of T) forms.split(' ').forEach((f, c) => { n++; const want = f.replace(/_/g, ' '); const got = decline(w, c, d); if (got !== want) { bad++; console.log('✗', w, d, c, 'got', got, 'want', want); } });
console.log(n, 'forms checked,', bad, 'wrong');
