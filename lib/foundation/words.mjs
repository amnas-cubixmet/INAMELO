// Authored examples in A–Z order. Keep each translation specific to its example sentence.
const rows = `
Apple|ആപ്പിൾ|I eat an apple.
Ant|ഉറുമ്പ്|An ant is on the leaf.
Aeroplane|വിമാനം|An aeroplane is in the sky.
Ambulance|ആംബുലൻസ്|The ambulance takes a patient to the hospital.
Arrow|അമ്പടയാളം|The arrow points to the door.
Astronaut|ബഹിരാകാശയാത്രികൻ|The astronaut wears a suit.
Ball|പന്ത്|Roll the ball to me.
Banana|വാഴപ്പഴം|I peel a banana.
Book|പുസ്തകം|I read a book.
Bus|ബസ്|We wait for the bus.
Butterfly|ചിത്രശലഭം|The butterfly lands on a flower.
Cat|പൂച്ച|The cat sits on a mat.
Car|കാർ|The car stops at the gate.
Cup|കപ്പ്|I drink from a cup.
Cow|പശു|The cow eats grass.
Coconut|തേങ്ങ|A coconut fell from the tree.
Dog|നായ|The dog runs to me.
Door|വാതിൽ|Please close the door.
Duck|താറാവ്|The duck swims in the pond.
Drum|ചെണ്ട|We beat the drum.
Dolphin|ഡോൾഫിൻ|A dolphin jumps out of the water.
Egg|മുട്ട|I boil an egg.
Elephant|ആന|The elephant has a long trunk.
Eagle|പരുന്ത്|An eagle flies over the hill.
Engine|എഞ്ചിൻ|The engine makes the car move.
Envelope|കവർ|Put the letter in the envelope.
Fish|മീൻ|A fish swims in the pond.
Fan|ഫാൻ|The fan keeps me cool.
Flower|പൂവ്|A flower grows by the gate.
Frog|തവള|The frog jumps onto a rock.
Fork|ഫോർക്ക്|I eat with a fork.
Goat|ആട്|A goat stands near the fence.
Grapes|മുന്തിരി|I wash the grapes.
Gate|ഗേറ്റ്|Open the gate, please.
Gift|സമ്മാനം|This gift is for you.
Garden|തോട്ടം|We walk in the garden.
Hat|തൊപ്പി|I wear a hat in the sun.
Hen|കോഴി|The hen is by the shed.
Horse|കുതിര|A horse runs across the field.
House|വീട്|Our house has a red door.
Hand|കൈ|Raise your hand.
Ice|മഞ്ഞുകട്ടി|The ice melts in the glass.
Ink|മഷി|The pen has blue ink.
Insect|പ്രാണി|An insect crawls on the wall.
Igloo|മഞ്ഞുകുടിൽ|An igloo is made of blocks of snow.
Island|ദ്വീപ്|Water surrounds the island.
Jam|ജാം|I put jam on my bread.
Jar|ഭരണി|The jar has a lid.
Jeep|ജീപ്പ്|The jeep climbs the hill.
Juice|പഴച്ചാർ|I pour mango juice into a glass.
Jacket|ജാക്കറ്റ്|I wear a jacket on a cold day.
Kite|പട്ടം|The kite flies in the wind.
Key|താക്കോൽ|I open the door with a key.
King|രാജാവ്|The king wears a crown.
Kitten|പൂച്ചക്കുട്ടി|The kitten sleeps in a basket.
Kettle|കെറ്റിൽ|Water boils in the kettle.
Lion|സിംഹം|The lion rests in the shade.
Leaf|ഇല|A leaf falls from the tree.
Lamp|വിളക്ക്|Turn on the lamp.
Lemon|നാരങ്ങ|The lemon tastes sour.
Ladder|ഏണി|The ladder leans against the wall.
Mango|മാങ്ങ|I like a ripe mango.
Moon|ചന്ദ്രൻ|We see the moon at night.
Monkey|കുരങ്ങ്|The monkey climbs a tree.
Milk|പാൽ|I pour milk into a cup.
Mountain|പർവതം|A cloud covers the mountain.
Nest|കൂട്|The bird builds a nest.
Net|വല|I hold the net by its handle.
Nose|മൂക്ക്|I smell a flower with my nose.
Nut|അണ്ടിപ്പരിപ്പ്|The nut has a hard shell.
Nail|ആണി|An adult taps the nail with a hammer.
Orange|ഓറഞ്ച്|I peel an orange.
Owl|മൂങ്ങ|The owl sits high in the tree.
Ox|കാള|The ox stands in the field.
Onion|സവാള|An adult cuts the onion.
Octopus|നീരാളി|An octopus has eight arms.
Pen|പേന|I write with a pen.
Pear|പിയർ പഴം|The pear is sweet.
Pig|പന്നി|The pig walks near the fence.
Pot|പാത്രം|The pot is on the stove.
Papaya|പപ്പായ|The papaya is ripe.
Queen|രാജ്ഞി|The queen waves to the crowd.
Quilt|തുന്നിച്ചേർത്ത പുതപ്പ്|The quilt keeps me warm.
Quail|കാടപ്പക്ഷി|A quail walks through the grass.
Queue|വരി|We stand in a queue at the gate.
Question|ചോദ്യം|I ask a question.
Rabbit|മുയൽ|The rabbit hops over the grass.
Rain|മഴ|The rain falls on the roof.
Rose|റോസാപ്പൂവ്|A red rose grows in the garden.
Ring|മോതിരം|She wears a ring.
Rope|കയർ|We tie the bag with a rope.
Sun|സൂര്യൻ|The sun shines in the sky.
Soap|സോപ്പ്|Wash your hands with soap.
Ship|കപ്പൽ|A ship sails across the sea.
Sock|സോക്സ്|I put on a sock.
Star|നക്ഷത്രം|We see a star at night.
Tree|മരം|A bird sits in the tree.
Tiger|കടുവ|The tiger has stripes.
Table|മേശ|Set the cup on the table.
Train|തീവണ്ടി|The train stops at the station.
Tomato|തക്കാളി|A tomato grows on the plant.
Umbrella|കുട|I open my umbrella in the rain.
Uncle|അമ്മാവൻ|My uncle comes to visit.
Uniform|യൂണിഫോം|I put on my school uniform.
Up|മുകളിലേക്ക്|Look up at the sky.
Under|താഴെ|The cat is under the table.
Van|വാൻ|The van stops by the shop.
Vase|പൂപ്പാത്രം|I put flowers in the vase.
Violin|വയലിൻ|She plays the violin.
Vest|കുപ്പായം|He wears a vest over his shirt.
Village|ഗ്രാമം|My aunt lives in a village.
Water|വെള്ളം|Drink some water.
Window|ജനൽ|Light comes through the window.
Whale|തിമിംഗലം|A whale swims in the sea.
Watch|കൈഘടികാരം|My watch shows the time.
Wheel|ചക്രം|The wheel turns as the cart moves.
Xylophone|സൈലോഫോൺ|I tap the xylophone with a stick.
X-ray|എക്സ്-റേ|The doctor looks at the X-ray.
Box|പെട്ടി|Put the toy in the box.
Fox|കുറുക്കൻ|The fox runs into the woods.
Six|ആറ്|I have six crayons.
Yak|യാക്|A yak has a thick coat.
Yarn|നൂൽ|She rolls the yarn into a ball.
Yellow|മഞ്ഞ|The banana is yellow.
Yolk|മുട്ടയുടെ മഞ്ഞക്കരു|The yolk is the yellow part of an egg.
Yo-yo|യോ-യോ|I make the yo-yo go up and down.
Zebra|സീബ്ര|The zebra has black and white stripes.
Zoo|മൃഗശാല|We see a giraffe at the zoo.
Zip|സിപ്പ്|Close the zip on your bag.
Zero|പൂജ്യം|There are zero apples in the bowl.
Zigzag|വളഞ്ഞുപുളഞ്ഞ വര|Draw a zigzag line.
`.trim();

const counts = [6, ...Array(25).fill(5)];
export const alphabetVocabulary = counts.map((count, index) => {
  const letter = String.fromCharCode(65 + index);
  const start = index === 0 ? 0 : 6 + (index - 1) * 5;
  return {
    letter,
    words: rows.split('\n').slice(start, start + count).map(row => {
      const [word, malayalam, sentence] = row.split('|');
      let phonics = `Find the letter ${letter} at the beginning. Listen to the whole word before naming its first sound.`;
      if (letter === 'X') {
        phonics = word === 'Xylophone' ? 'Initial X represents /z/ in xylophone.' :
          word === 'X-ray' ? 'X-ray starts with the spoken letter name X.' : 'Final X represents the two sounds /k/ then /s/.';
      }
      return { word, malayalam, sentence, phonics };
    }),
  };
});
