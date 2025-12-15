const fs = require('fs');
const vm = require('vm');

const src = fs.readFileSync('script.js','utf8');
const m = src.match(/const questions\s*=\s*(\[[\s\S]*?\]);/m);
if(!m){
  console.error('Could not extract questions array');
  process.exit(1);
}
const arrSrc = m[1];
// Evaluate the array in a safe VM
const sandbox = {};
vm.createContext(sandbox);
sandbox.module = {};
const script = new vm.Script('module.exports = ' + arrSrc + ';');
const questions = script.runInContext(sandbox);

console.log('Loaded questions:', questions.length);

function scoreForSelections(selections){
  const total = questions.length;
  const score = selections.reduce((acc, sel, i) => acc + (sel === questions[i].answer ? 1 : 0), 0);
  const pct = Math.round((score/total)*100);
  return {score, total, pct};
}

// 1) All correct
const allCorrect = questions.map(q => q.answer);
console.log('\n1) All correct run:');
console.log(scoreForSelections(allCorrect));

// 2) All first-option (0) selection
const allZero = questions.map(_ => 0);
console.log('\n2) All option A (index 0) run:');
console.log(scoreForSelections(allZero));

// 3) Random selection
const rand = questions.map(q => Math.floor(Math.random()*4));
console.log('\n3) Random selections run:');
console.log(scoreForSelections(rand));

// 4) First 10 correct, rest wrong (select first wrong option for each)
const mixed = questions.map((q,i)=> i<10 ? q.answer : (q.answer===0?1:0));
console.log('\n4) First 10 correct, rest wrong run:');
console.log(scoreForSelections(mixed));

console.log('\nDone.');