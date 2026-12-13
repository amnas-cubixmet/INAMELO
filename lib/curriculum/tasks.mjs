// Learner prompts are separate from tutor scripts and scoring examples.
const choose = (prompt, options, answer, hint, pictures=false, audio='') =>
  ({prompt,options:options.split('|'),answer,hint,pictures,audio});
const oral = (prompt, picture='', hint='Point, act it out or try a shorter phrase.') => ({prompt,picture,hint});
const hear = (audio,options,answer) => choose('Listen and choose.',options,answer,'Listen again. Point in the order you hear.',true,audio);
const sound = (audio,answer) => choose('Do the words start alike?', 'Yes|No',answer,'Listen just to the beginning.',false,audio);
const scene = (picture,count,far,move=false) => ({
  ...oral(move?'Move the cup far away. Now describe it.':'Describe what you see. Say a whole sentence.',picture,'Count first. Look at the speaker and the distance.'),
  count,far,move,
});
const read = (target) => ({...oral('Read aloud when ready.','','Try each sound from left to right.'),target});
const vowel = word => choose('Find the vowel in '+word+'.',[...word].join('|'),word[1],'Think of a, e, i, o and u.');
const tasks = [
 [hear('Show me the cup.','ball|cup|book','cup'), oral('What is this?','pencil'),oral('A friend arrives. What can you say?'),
 choose('Which small letter matches A?', 'o|e|a','a','Think of the small letter in ant.'),sound('Sun. Soap.','Yes'),oral('What is this?','bag')],
 [choose('Which letter is a vowel?', 'A|M|T','A','Say the five vowel letters.'),choose('Which letter is a consonant?', 'E|B|O','B','Set the two vowel letters aside.'),
 sound('Ball. Book.','Yes'),hear('Which starts like sun? Soap or dog?','dog|soap','soap'),hear('Give me the pen.','book|bag|pen','pen'),hear('Which starts like mango? Moon or cup?','moon|cup','moon')],
 [oral('Listen to your tutor. Blend the sounds.','','Slide the sounds together.'),{...choose('Build the word you hear.','t|m|a','m a t','Say it slowly as you tap.'),word:'mat'},
 {...choose('Move one counter for each sound.','●','● ● ●','Say the word slowly.'),word:'sit',repeat:true},
 choose('Change the first letter of mat to s.', 'sit|sat|pat','sat','Keep the last two letters.'),choose('Which picture shows a cat?','mat|cat|dog','cat','Look for whiskers.',true),read('tap')],
 [vowel('pen'),vowel('cup'),hear('Pen.','pin|pen','pen'),choose('Complete p _ n for pen.','a|i|e','e','Listen to the middle.'),
 oral('Ask for a book politely.','book'),oral('Someone gives you this. What do you say?','ball')],
 [scene('apple',1,false),scene('apple',1,true),scene('book',1,false),choose('This is ___ umbrella.','a|an','an','Listen to the first sound of umbrella.'),scene('cup',1,true,true),scene('bag',1,false)],
 [scene('pencil',1,false),scene('pencil',1,true),scene('book',3,false),scene('box',2,true),choose('These ___ mangoes.','is|are','are','Is there one or more than one?'),scene('cup',4,true)],
 [oral('You meet a friend in the morning.'),oral('You need water.','water'),oral('Someone gives you a book.','book'),oral('Someone says thank you.'),oral('You are leaving for home.'),oral('You are going to bed.')],
 [read('mat'),read('sat sit'),hear('Touch the book.','cup|book|ball','book'),hear('Choose the cup, then the ball.','ball|book|cup','cup ball'),{...oral('Write a small letter from memory.'),draw:true},{...oral('Label this picture.','sun'),draw:true}],
 [oral('Who says good morning?'),oral('What is near Anu?'),oral('How many pencils are far away?'),scene('pencil',2,true),choose('Put the pictures in story order.','3|1|4|2','1 2 3 4','Think about how the morning began.'),scene('cup',2,false)],
 [hear('Show me the bag.','book|ball|blue-bag','blue-bag'),oral('What is this?','red-cup'),choose('Match M to its small letter.','n|m|w','m','Think of the first letter in moon.'),read('fresh'),scene('ball',2,true),oral('A friend gives you a pencil.','pencil')]
];
export const sessionTasks = tasks.flatMap((group,d)=>group.map((task,i)=>({
  id:'D'+String(d+1).padStart(2,'0')+'-P0'+(i+1),version:1,review:'draft',...task
})));
