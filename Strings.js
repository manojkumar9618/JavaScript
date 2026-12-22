
// !@ singleQuotes
let singleQuotes = 'Vamshi Krishna';
console.log(singleQuotes);

// !@ DoubleQuotes
let names = "Nithin";
console.log(names);
// !@ BackTicks
let backticks = `Rahul`;
console.log(backticks);

// ! String Interpolation
let trainer = "Pavan Sir";
let Subject = `Core Java`;
console.log(`Qspiders trainer name is ${trainer}. he is tellling the Subject Called ${Subject}`);


// ! MultiLine String

let Cricketer = `MS DHONI
SURESH RAINA
RAVINDRA JADEJA
AMBATI RAYUDU
SHANE WATSON`
console.log(Cricketer);


// ! Accessing individual  Character

let str = "PAN CARD";
console.log(str[1]);
console.log(str[3]);
console.log(str[9]);
console.log(str.length);
console.log(str[str.length-1]);
console.log(str[str.length - 3]);


// !  Built- in Methods
// @ toUpperCase
let str2 = "Manojkumar";
console.log(str2.toUpperCase());

// @ toLowerCase
let str3 = "MANOJKUMAR";
console.log(str3.toLowerCase());

// @ Trim
let str4 = "                  MANOJ            NITHIN                     ";
console.log(str4.length);
console.log(str4.trim());
console.log((str4.trim()).length);

// @ at(Index)
let str6 = "manoj kumar";
console.log(str6.at(6));
console.log(str6.at(-3));
console.log(str6.at(54));

// @  Slice()
let str5 = "GOOD MORNING";
console.log(str5.slice(3));
console.log(str5.slice(0, 3));
console.log(str5.slice(6, 8));
console.log(str5.slice(-4));
console.log(str5.slice(-7, -2));
console.log(str5.slice(3, -3));
console.log(str5.slice(-1, -4));
console.log(str5.slice(-10, 7));
console.log(str5.slice(10, 2));
console.log(str5.slice(100, 2));
console.log(str5);


// @  SubString
// substring()

let str7 = "GOOD MORNING";

console.log(str7.substring(3));
console.log(str7.substring(0, 3));
console.log(str7.substring(6, 8));
console.log(str7.substring(-4));
console.log(str7.substring(-7, -2));
console.log(str7.substring(3, -3));
console.log(str7.substring(-1, -4));
console.log(str7.substring(-10, 7));
console.log(str7.substring(10, 2));
console.log(str7.substring(100, 2));
console.log(str7);

// @  includes(searchValue, startIndex)

let str8 = "PAVAN SIR";

console.log(str8.includes("A"));
console.log(str8.includes("Z"));
console.log(str8.includes("A", 1));
console.log(str8.includes("A", 4));
console.log(str8.includes("VA"));
console.log(str8.includes("VA", 3));
console.log(str8.includes("SIR", -7));
console.log(str8.includes("SIR", -2));


//@   indexOf(searchValue, startIndex)
let str9 = "PAVAN SIR";
console.log(str9.indexOf("A"));
console.log(str9.indexOf("Z"));
console.log(str9.indexOf("A", 1));
console.log(str9.indexOf("A", 4));
console.log(str9.indexOf("VA"));
console.log(str9.indexOf("VA", 3));
console.log(str9.indexOf("SIR", -7));
console.log(str9.indexOf("SIR", -2));

//@  startsWith(searchValue, position)

let str11 = "SOMETHING";

console.log(str11.startsWith("S"));
console.log(str11.startsWith("O"));
console.log(str11.startsWith("SO"));
console.log(str11.startsWith("SOP"));
console.log(str11.startsWith("SO", 4));
console.log(str11.startsWith("SO", -4));
console.log(str11.startsWith("SO", -100));
console.log(str11.startsWith("TH", 4));

//@  endsWith(searchValue, length)

let str12 = "ANYTHING";

console.log(str12.endsWith("NG"));
console.log(str12.endsWith("NI"));
console.log(str12.endsWith("NG", 8));
console.log(str12.endsWith("TH", 5));
console.log(str12.endsWith("TH", -1));
console.log(str12.endsWith("A", -10));
console.log(str12.endsWith("", -100));


//@  split(separator, limit)

let str13 = "Web Technology";

console.log(str13.split(" "));
console.log(str13.split("e"));
console.log(str13.split(""));
console.log(str13.split("p"));
console.log(str13.split(" ", 1));
console.log(str13.split("o", 2));

// @  Replace (old value  ,  new value)
let str14 = "Monty Monty Monty Monty Monty Monty";
console.log(str14.replace("Monty", "Krishanveni"));
console.log(str14.replaceAll("Monty",'Deva'))