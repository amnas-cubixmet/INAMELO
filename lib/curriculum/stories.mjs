export const vacationStories = [
  {
    id:'the-yellow-pencil', title:'The Yellow Pencil',
    objective:'Describe a familiar object, describe its location and retell a search in order.',
    scenes:[
      ['The school bag','pencil-1','Anu puts a yellow pencil in her school bag.','അനു ഒരു മഞ്ഞ പെൻസിൽ സ്കൂൾ ബാഗിൽ ഇടുന്നു.','Anu places a yellow pencil inside a school bag.'],
      ['Under the chair','pencil-2','Anu wants to draw. She looks under the chair, but the pencil is not there.','അനുവിന് ചിത്രം വരയ്ക്കണം. കസേരയുടെ അടിയിൽ നോക്കിയെങ്കിലും പെൻസിൽ അവിടെയില്ല.','Anu looks under a chair for her pencil.'],
      ['In the bag','pencil-3','Ravi says, “Look in your bag.” Anu finds the pencil and says, “Thank you!”','രവി ബാഗിൽ നോക്കാൻ പറയുന്നു. പെൻസിൽ കണ്ടെത്തിയ അനു നന്ദി പറയുന്നു.','Anu holds up the yellow pencil beside her bag.'],
    ],
    questions:[
      { id:'pencil-colour',prompt:'What colour was the pencil?',answer:'Yellow',options:['Blue','Yellow','Red'],hint:'Look at the pencil in the first and last pictures.' },
      { id:'pencil-place',prompt:'Where did Anu find it?',answer:'In her bag',options:['Under the chair','On the desk','In her bag'],hint:'Look at the last picture.' },
      { id:'pencil-thanks',prompt:'What did Anu say when she found the pencil?',answer:'Thank you!',options:['Good night!','Thank you!','Sorry!'],hint:'Anu was grateful for Ravi’s help.' },
    ],
    retell:'Tell your tutor where Anu looked and where she found the pencil. Use “under” and “in”.',
  },
  {
    id:'mangoes-in-the-garden', title:'Mangoes in the Garden',
    objective:'Use this for one nearby object and those for several distant objects.',
    scenes:[
      ['One near mango','mango-1','Anu points to the fruit next to her. “This is a mango,” she says.','അനു അടുത്തുള്ള പഴത്തിലേക്ക് ചൂണ്ടുന്നു. ഇതൊരു മാങ്ങയാണ്.','Anu points to one mango on the crate near her.'],
      ['Three far mangoes','mango-2','Across the garden, three mangoes are in a basket. Anu points and says, “Those are mangoes.”','തോട്ടത്തിന്റെ മറുവശത്തെ കൊട്ടയിൽ മൂന്ന് മാങ്ങകളുണ്ട്. അനു അവയിലേക്ക് ചൂണ്ടുന്നു.','Three mangoes are in a basket on a distant table.'],
      ['Share the mango','mango-3','The gardener slices a mango. She shares it with Anu. Anu says, “Thank you!”','തോട്ടക്കാരി ഒരു മാങ്ങ മുറിച്ച് അനുവുമായി പങ്കിടുന്നു. അനു നന്ദി പറയുന്നു.','Anu shares sliced mango with the gardener.'],
    ],
    questions:[
      { id:'mango-number',prompt:'How many mangoes were in the distant basket?',answer:'Three',options:['One','Two','Three'],hint:'Count the mangoes in the second picture.' },
      { id:'mango-near',prompt:'What did Anu say about the single mango nearby?',answer:'This is a mango.',options:['This is a mango.','That is a mango.','Those are mangoes.'],hint:'The fruit was near Anu and there was one.' },
      { id:'mango-far',prompt:'What did Anu say about the mangoes far away?',answer:'Those are mangoes.',options:['These are mangoes.','Those are mangoes.','This is a mango.'],hint:'There were several mangoes far from Anu.' },
    ],
    retell:'Put one pencil nearby and several pencils farther away. Use the two sentences from the story with the new object.',
  },
];
