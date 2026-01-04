// Test data
const animals = ["cheetah", "dog", "cat", "dodobird", "bear", "dolphin"];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: "Ana", job: "UBS", language: "JavaScript", age: 24 },
  { name: "Stephanie", job: "JPMorgan", language: "JavaScript", age: 25 },
  { name: "Devonte", job: "SqaureSpace", language: "JavaScript", age: 27 },
  { name: "Cielo", job: "NYT", language: "JavaScript", age: 25 },
  { name: "Randy", job: "Palo Alto", language: "JavaScript", age: 23 },
  { name: "Azim", job: " UBS", language: "JavaScript", age: 25 },
  { name: "Melissa", job: "NYT", language: "JavaScript", age: 27 },
];

// Questions 1-7 (using animals array)

const pluralize = (arr) => {
  const pluralArr = arr.map((el) => el + "s");
  return pluralArr;
};

const uppercase = (arr) => {
  const capitalArr = arr.map((el) => el[0].toUpperCase() + el.slice(1));
  return capitalArr;
};

const longWords = (arr) => {
  const longArr = arr.filter((el) => el.length > 3);
  return longArr;
};

const oddLength = (arr) => {
  const oddArr = arr.filter((el) => el.length % 2 !== 0);
  return oddArr;
};

const longToShort = (arr) => {
  const newArr = arr.map((el) => el);
  const sortedArr = newArr.sort((a, b) => b.length - a.length);
  return sortedArr;
};

const noVowel = (arr) => {
  const regex = /[aeiou]/gi; //Had to go DEEP in the gitbook for this one
  let vowelFree = arr.map((el) => el.replaceAll(regex, "x"));
  return vowelFree;
};

const allFour = (arr) => {
  let bool = arr.every((el) => el.length === 4);
  return bool;
};

// Questions 8-9 (using numbers array)

const sum = (arr) => {
  let total = arr.reduce((cur, acc) => cur + acc, 0);
  return total;
};

const evenNumbers = (arr) => {
  let evenArr = arr.filter((el) => el % 2 === 0);
  return evenArr;
};

// Questions 10-15 (using alumni array)

const oddJob = (arr) => {
  let oddLength = arr.filter((el) => el.job.length % 2 !== 0);
  return oddLength;
};

const updateLanguage = (arr) => {
  return arr.map((el) => {
    if (el.language === "JavaScript") {
      return { ...el, language: "ES6" };
    }
    return el;
  });
};

const orderedAlumni = (arr) => {
  let sortedArr = [...arr];
  sortedArr.sort((a, b) => b.age - a.age);
  return sortedArr;
};

const averageAge = (arr) => {
  let averageArr = [...arr];
  return Math.round(
    averageArr.reduce((curr, acc) => curr + acc.age, 0) / arr.length
  );
};

const ninetiesBabies = (arr) => {
  let filteredArr = [...arr].filter((el) => el.age > 25);
  return filteredArr;
};

const allUseJavaScript = (arr) => {
  return arr.every((item) => item.language === "JavaScript");
};
// Test the functions
console.log("=== Testing with animals array (Questions 1-7) ===");
console.log("1. pluralize:", pluralize(animals));
console.log("2. uppercase:", uppercase(animals));
console.log("3. longWords:", longWords(animals));
console.log("4. oddLength:", oddLength(animals));
console.log("5. longToShort:", longToShort(animals));
console.log("6. noVowel:", noVowel(animals));
console.log("7. allFour:", allFour(animals));

console.log("\n=== Testing with numbers array (Questions 8-9) ===");
console.log("8. sum:", sum(numbers));
console.log("9. evenNumbers:", evenNumbers(numbers));

console.log("\n=== Testing with alumni array (Questions 10-15) ===");
console.log("10. oddJob:", oddJob(alumni));
console.log("11. updateLanguage:", updateLanguage(alumni));
console.log("12. orderedAlumni:", orderedAlumni(alumni));
console.log("13. averageAge:", averageAge(alumni));
console.log("14. ninetiesBabies:", ninetiesBabies(alumni));
console.log("15. allUseJavaScript:", allUseJavaScript(alumni));

// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
