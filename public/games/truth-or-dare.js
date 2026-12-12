// Truth Or Dare
const TOD={Truth:['What was your first impression of me?','What\'s your most embarrassing moment?','What\'s a secret talent you have?','What\'s the best gift you\'ve received?','What\'s your biggest fear?','What do you miss most from childhood?','Who was your first crush?','What\'s something you\'ve never told me?'],
 Dare:['Do your best impression of me','Sing the chorus of any song','Dance for 20 seconds','Talk in an accent for 2 minutes','Compliment your partner every 10 seconds for a minute','Do 10 jumping jacks','Show the last photo in your camera roll','Let your partner pick your profile picture']};
const DEEP={'Next question':['What\'s a moment you felt really proud of us?','What\'s a dream you haven\'t told many people?','What does a perfect day together look like?','What\'s a memory of us you replay often?','Where do you see us in five years?','What\'s something I do that makes you feel loved?','What\'s a lesson you learned the hard way?','What are you most grateful for right now?']};
TOD.Truth.push(...DEEP['Next question']);
reg(cd('Truth or Dare','🎭',TOD));
