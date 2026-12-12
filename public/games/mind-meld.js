// Mind Meld
const MND=[['Name an animal','Dog|Cat|Lion|Elephant'],['Name a fruit','Apple|Banana|Mango|Orange'],['Name a color','Red|Blue|Green|Yellow'],['Name a city','Paris|London|New York|Tokyo'],['Name a superhero','Batman|Superman|Spider-Man|Iron Man'],['Name a pizza topping','Cheese|Pepperoni|Mushroom|Olives'],['Name a number 1–10','3|5|7|10'],['Name a drink','Coffee|Tea|Water|Cola']].map(([q,x])=>q+' (say the same thing!)##'+x);
reg(pr('Mind Meld','🧠',MND,1));
