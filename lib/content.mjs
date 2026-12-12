// Original draft vocabulary. No entry is academically approved.
const groups = [
'Apple Ant Arrow Animal Ambulance','Ball Banana Book Bus Butterfly','Cat Car Cup Cow Cake','Dog Door Duck Drum Dolphin','Egg Elephant Elbow Engine Envelope','Fish Fan Flower Frog Fork','Goat Grapes Gate Gift Garden','Hat Hen Horse House Hand','Ink Insect Igloo Island Ice','Jam Jar Jeep Juice Jacket','Kite Key King Kitten Kettle','Lion Leaf Lamp Lemon Ladder','Mango Moon Monkey Milk Mountain','Nest Net Nose Nut Nail','Orange Owl Ox Onion Octopus','Pen Pear Pig Pot Papaya','Queen Quilt Quail Queue Question','Rabbit Rain Rose Ring Rope','Sun Soap Ship Sock Star','Tree Tiger Table Train Tomato','Umbrella Uncle Uniform Up Under','Van Vase Violin Vest Village','Water Window Whale Watch Wheel','Box Fox Six Mix Wax','Yak Yarn Yolk Yacht Yo-yo','Zebra Zoo Zip Zero Zigzag'];
export const alphabet=groups.map((words,i)=>({letter:String.fromCharCode(65+i),words:words.split(' '),review:'draft'}));
export const cvc = [
{word:'cat',sounds:['k','æ','t']},{word:'dog',sounds:['d','ɒ','ɡ']},{word:'sun',sounds:['s','ʌ','n']},{word:'pen',sounds:['p','e','n']},{word:'pig',sounds:['p','ɪ','ɡ']},{word:'cup',sounds:['k','ʌ','p']}];
export const categories = [
{label:'Fruits',words:['apple','banana','mango','coconut','jackfruit','papaya','guava','orange','pear','grapes']},
{label:'Animals',words:['cat','dog','cow','goat','elephant','rabbit','tiger','lion','monkey','horse']},
{label:'Everyday objects',words:['book','cup','umbrella','school bag','water bottle','lunch box','chair','table','pencil','raincoat']}];
export function choices(index){return [index,(index+7)%26,(index+15)%26].sort((a,b)=>a-b)}
export function isCorrect(expected,actual){return expected.trim().toLowerCase()===actual.trim().toLowerCase()}
