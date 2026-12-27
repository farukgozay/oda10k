// Türkçe soruları: yanlışı bulma, cümle ilişkisi ve paragraf.
import { createRng } from '../core/rng.js';
import { CLEAN_SENTENCES, EXPRESSION_WRONG, PLAIN_SENTENCES, RELATIONS, SPELLING_WRONG } from './facts/turkish.js';
import { PARAGRAPHS } from './facts/paragraphs.js';

const nth = (list, name, n) => createRng(`${name}:${Math.floor(n / list.length)}`).shuffle(list)[n % list.length];

function question(topic, diff, q, choices, why, r) {
  const opts = r.shuffle(choices);
  return { exam: 'TYT', topic, diff, q, opts, ans: opts.indexOf(choices[0]), why };
}

const findWrong = (topic, list, stem) => ({
  exam: 'TYT', topic,
  at(n) {
    const r = createRng(`${topic}#${n}`);
    const [sentence, why] = nth(list, topic, n);
    return question(topic, 2, stem, [sentence, ...r.shuffle(CLEAN_SENTENCES).slice(0, 4)], why, r);
  },
});

const RELATION_ITEMS = RELATIONS.flatMap(([name, sentences]) => sentences.map((sentence) => ({ name, sentence })));
const relation = {
  exam: 'TYT', topic: 'tr.anlam',
  at(n) {
    const r = createRng(`tr.anlam#${n}`);
    const { name, sentence } = nth(RELATION_ITEMS, 'tr.anlam', n);
    // Nesnel cümle, öteki ilişkilerin çoğunda da bulunabileceği için o soruda çeldirici yalnız öznel cümlelerdir.
    const rest = name === 'nesnel bir yargı' ? [] : r.shuffle(RELATIONS.filter(([other]) => other !== name)).slice(0, 2).map(([, list]) => r.pick(list));
    const wrong = [...rest, ...r.shuffle(PLAIN_SENTENCES)].slice(0, 4);
    return question('tr.anlam', 2, `Aşağıdaki cümlelerin hangisinde ${name} vardır?`, [sentence, ...wrong], `“${sentence}” cümlesinde ${name} var.`, r);
  },
};

const paragraph = {
  exam: 'TYT', topic: 'tr.paragraf',
  at(n) {
    const [topic, q, choices, why] = nth(PARAGRAPHS, 'tr.paragraf', n);
    const made = question(topic, 3, q, choices, why, createRng(`tr.paragraf#${n}`));
    if (!choices.includes('IV')) return made;
    const opts = [...choices].sort((a, b) => ['I', 'II', 'III', 'IV', 'V'].indexOf(a) - ['I', 'II', 'III', 'IV', 'V'].indexOf(b));
    return { ...made, opts, ans: opts.indexOf(choices[0]) };
  },
};

export const TURKISH = [
  paragraph,
  findWrong('tr.yazim', SPELLING_WRONG, 'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?'),
  relation,
  findWrong('tr.dil', EXPRESSION_WRONG, 'Aşağıdaki cümlelerin hangisinde anlatım bozukluğu vardır?'),
];
