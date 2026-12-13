export const extraGreetings = [
 ['I’m good.','എനിക്ക് സുഖമാണ്.','morning'], ['I’m happy.','എനിക്ക് സന്തോഷമാണ്.','morning'],
 ['Thank you very much.','വളരെ നന്ദി.','afternoon'], ['May I come in?','ഞാൻ അകത്തേക്ക് വരട്ടേ?','teacher'],
 ['Can you help me?','എന്നെ സഹായിക്കാമോ?','help'], ['Yes, please.','അതെ, ദയവായി.','water'],
 ['No, thank you.','വേണ്ട, നന്ദി.','offer'], ['Bye!','വിട!','farewell'],
 ['See you later.','പിന്നെ കാണാം.','farewell'], ['Have a nice day.','നല്ലൊരു ദിവസം ആശംസിക്കുന്നു.','leaving'],
 ['Welcome.','സ്വാഗതം.','relatives'], ['Take care.','ശ്രദ്ധിക്കണേ.','farewell'],
].map(([text,malayalam,scene]) => ({ text,malayalam,scene }));

const scenarios = [
 ['friend','Meeting a friend','meeting','Say hello and make room for your friend to join.','കൂട്ടുകാരനെ കണ്ടപ്പോൾ സംസാരിക്കുക.','Hi, Ravi!','Hi, Anu!','Come and sit next to me.'],
 ['teacher','Arriving at class','classroom','Ask to enter, then greet your teacher.','ക്ലാസിൽ വരാൻ അനുവാദം ചോദിക്കുക.','May I come in?','Yes, come in.','Good morning!'],
 ['relatives','Visiting relatives','meeting','Welcome a visitor and offer a place to sit.','അതിഥിയെ സ്വാഗതം ചെയ്യുക.','Welcome to our home.','Thank you for inviting me.','Please sit here.'],
 ['help','Asking for help','classroom','Ask for help with a real object, then thank the helper.','സഹായം ചോദിച്ച് നന്ദി പറയുക.','Can you help me?','Of course. What do you need?','Please help me open this box.'],
 ['gift','Receiving a gift','meeting','Thank the person who gives you a gift.','സമ്മാനം കിട്ടുമ്പോൾ നന്ദി പറയുക.','This is for you.','Thank you very much.','You’re welcome.'],
 ['water','Requesting water','afternoon','Offer water, then practise accepting politely.','വെള്ളം ചോദിക്കുകയും നന്ദി പറയുകയും ചെയ്യുക.','Would you like some water?','Yes, please.','Here is your water.'],
 ['apology','Saying sorry','evening','Imagine you stepped on someone’s foot. Say sorry.','തെറ്റ് പറ്റിയാൽ ക്ഷമ ചോദിക്കുക.','Sorry I stepped on your foot.','It’s all right.','Thank you for understanding.'],
 ['leaving','Leaving home','farewell','Say goodbye before setting out.','വീട്ടിൽ നിന്ന് ഇറങ്ങുമ്പോൾ യാത്ര പറയുക.','I’m going to the park. Bye!','Take care.','See you later.'],
 ['offer','Declining an offer','afternoon','Offer a second snack and decline it politely.','വേണ്ടെന്ന് വിനയത്തോടെ പറയുക.','Would you like another banana?','No, thank you.','All right.'],
 ['shop','At the fruit shop','afternoon','Take turns asking for and handing over fruit.','പഴക്കടയിൽ പഴം ചോദിക്കുക.','Excuse me. Can I have two mangoes?','Yes. Here are two mangoes.','Thank you.'],
 ['park','Finding a place to play','evening','Invite a friend to play and agree where to go.','കളിക്കാൻ കൂട്ടുകാരനെ ക്ഷണിക്കുക.','Would you like to play?','Yes. Where shall we play?','Let’s play near the big tree.'],
 ['toys','Choosing a toy','meeting','Point to a toy and ask to share it.','കളിപ്പാട്ടം പങ്കിടാൻ ചോദിക്കുക.','Can I play with that toy car?','Yes. We can take turns.','You can go first.'],
 ['directions','Finding the library','classroom','Get someone’s attention before asking for directions.','ലൈബ്രറി എവിടെയെന്ന് ചോദിക്കുക.','Excuse me. Where is the library?','It is next to the office.','Thank you for your help.'],
 ['lost','Finding a pencil','classroom','Describe something you have lost.','കാണാതായ പെൻസിലിനെ കുറിച്ച് പറയുക.','I can’t find my pencil.','What colour is it?','It is yellow.'],
 ['bus','Waiting for the bus','farewell','Ask which bus to take.','ഏത് ബസിൽ കയറണമെന്ന് ചോദിക്കുക.','Is this our bus?','No, ours is the yellow one.','Let’s wait here.'],
 ['weather','A rainy afternoon','afternoon','Notice the weather and offer an umbrella.','മഴയിൽ കുട പങ്കിടാൻ ചോദിക്കുക.','It is raining.','Would you like to share my umbrella?','Yes, please.'],
 ['borrow','Borrowing a book','classroom','Ask to borrow a book and say when you can return it.','പുസ്തകം കടം ചോദിക്കുക.','May I borrow this book?','Yes. Please bring it back tomorrow.','I will. Thank you.'],
 ['birthday','At a birthday party','meeting','Wish your friend a happy birthday and respond to an invitation.','ജന്മദിനാശംസകൾ പറയുക.','Happy birthday!','Thank you. Would you like some cake?','Yes, please.'],
 ['bag','Packing a bag','classroom','Check which objects belong in the bag.','ബാഗിൽ എന്തൊക്കെ ഇടണമെന്ന് ചോദിക്കുക.','Is this your notebook?','Yes. Please put it in my bag.','All right.'],
 ['garden','In the garden','evening','Talk about which objects are nearby and which are farther away.','അടുത്തും ദൂരെയുമുള്ള വസ്തുക്കൾ പറയുക.','What are those?','Those are flowers.','And this is a leaf.'],
 ['lunch','At lunch','afternoon','Ask for something to be passed to you.','ഭക്ഷണം കഴിക്കുമ്പോൾ ഒരു വസ്തു ചോദിക്കുക.','Please pass the spoon.','Here you are.','Thank you.'],
 ['turn','Taking turns','meeting','Ask when you can have a turn and wait for your friend.','കളിക്കാൻ സ്വന്തം ഊഴം ചോദിക്കുക.','May I have a turn next?','Yes. I’m nearly finished.','I can wait.'],
 ['hurt','Checking on a friend','evening','Ask a friend who fell how they feel.','വീണ കൂട്ടുകാരന്റെ സുഖം ചോദിക്കുക.','Are you all right?','My knee hurts.','I will get an adult.'],
 ['drink','Choosing a drink','afternoon','Ask about two choices and give your preference.','കുടിക്കാൻ ഇഷ്ടമുള്ളത് തിരഞ്ഞെടുക്കുക.','Would you like milk or water?','Water, please.','Here you are.'],
 ['quiet','Inside the library','classroom','Make a quiet request and respond politely.','ലൈബ്രറിയിൽ പതുക്കെ സംസാരിക്കുക.','Please speak quietly.','Sorry. I will speak quietly.','Thank you.'],
].map(([id,title,image,context,malayalam,...lines]) => ({ id,title,image,context,malayalam,lines }));

const sceneRoles = {
  friend:['Anu','Ravi'], teacher:['Anu','Teacher'], relatives:['Anu','Visitor'],
  help:['Anu','Adult'], gift:['Friend','Anu'], water:['Adult','Anu'],
  apology:['Anu','Ravi'], leaving:['Anu','Adult'], offer:['Adult','Anu'],
};
export function conversationVisual(id) {
  return scenarios.some(item => item.id === id) ? `/curriculum/greeting-${id}.webp` : undefined;
}
export function conversationRoles(id) {
  return sceneRoles[id] ?? ['First speaker','Second speaker'];
}
export const conversationLibrary = scenarios;
export const supplementalGreetings = scenarios.slice(0,9);

export const extraObjects = [
 ['banana','bananas','a banana'], ['pencil','pencils','a pencil'], ['pen','pens','a pen'],
 ['bag','bags','a bag'], ['chair','chairs','a chair'], ['table','tables','a table'],
 ['bottle','bottles','a bottle'], ['bird','birds','a bird'], ['car','cars','a car'],
 ['bicycle','bicycles','a bicycle'], ['umbrella','umbrellas','an umbrella'], ['flower','flowers','a flower'],
 ['box','boxes','a box'], ['butterfly','butterflies','a butterfly'],
];
