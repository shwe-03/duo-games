// Typing Race
const TYP=['love is in the air tonight','we make a great team','sweet dreams and cozy mornings','pack my box with five dozen liquor jugs','the quick brown fox jumps over the lazy dog','coffee tastes better with you'];
reg(rc('Typing Race','⌨️',()=>sh(TYP).slice(0,5).map(q=>({q,a:q}))));
