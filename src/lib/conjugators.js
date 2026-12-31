// 有动词变位练习的语言：西语、葡语（巴西）、德语。每个模块提供 conjugate、canConjugate、conjTable、PERSONS、TENSES、CONJ_INTRO。
import * as es from './esConjugate.js';
import * as pt from './ptConjugate.js';
import * as de from './deConjugate.js';

export const CONJUGATORS = { es, pt, de };
