/*Task 1: Using forEach()
1. Create an array of five of your favorite cities.
2. Use forEach( ) to log each city name to the console in uppercase.
3. Add comments to your code that show the expected output as it would be
formatted in the console.*/

let usCitites= ["Las Angeles","Houston","Seattle","New-York","Miami"];
  
 usCitites.forEach(city =>{
    
    console.log(city.toUpperCase())

});


/*
Task 2: Transforming with map()
1. Create an array called numbers with the numbers 1-5.
2. Use map( ) to create a new array called squares where each number is
squared.*/
Number = [1, 2, 3, 4, 5];

let squaredNumber= Number.map((num) => num ** 2);
console.log("these are squared " + squaredNumber);

/*
3. Log the new array.
4. Add comments to your code that show the expected output as it would be
formatted in the console.
Task 3: Filtering with filter()
1. Create an array called scores containing the numbers 85, 42, 90, 75, 30, and
100./*







2. Use filter() to create a new array called highScores that contains only the
scores greater than or equal to 80.
3. Log the new array.*/

let scores = [85, 42, 90, 75, 30, 100];

let highScores = scores.filter(score => score >= 80 );
console.log(highScores)




/*

Task 4: Finding with find() and findIndex()
1. Create an array called favoriteFood that contains a list of your favorite
dishes. Try to add 5 or 6 elements.
2. Use find() to locate the first food with more than 4 letters.
3. Use findIndex( ) to find the index of that food.
4. Log each of these results.
5. Add comments to your code that show the expected output as it would be
formatted in the console.
*/
let favoriteFood =["noodle", "pasta", "pizza", "rice", "quiche"];

let longChar = favoriteFood.find(food => food.length > 4);
let findFood = favoriteFood.findIndex(food => food.length > 4)
console.log(longChar)
console.log(findFood)





/*
Task 5: Checking conditions with some() and every()
1. Create an array called temperatures that contains a list of 5 temperatures
from the forecast for your city.
2. Use some() to check whether any temperatures are above 90 degrees.
3. Use every() to check if all temperatures are above 50 degrees.
4. Log the results as a single array.
5. Add comments to your code that show the expected output as it would be
formatted in the console.*/
let temperatures = [50, 30, 90, 70, 65, 95 ]

let isHot = temperatures.some(temperature => temperature > 90);

console.log(isHot);
let isTempAbove50 = temperatures.every(temperature => temperature > 50);
console.log(isTempAbove50)
/*
Task 6: Reducing with reduce()
1. Decide on a total budget for birthday gifts.
2. Create an array called prices that contains the price of 4 items you would
like to purchase as gifts.
3. Use reduce() to subtract each item’s price from your total budget. If the
number is 0 or greater, you will know these items fit within your budget.
4. Log the results.
5. Add comments to your code that show the expected output as it would be
formatted in the console.*/
let budget = 2000
let prices = [500, 200, 400, 12];

let fncReducer = (acc,price) => acc - price

let totalBudget = prices.reduce(fncReducer, 2000)
if (totalBudget > 0){ 
    console.log("your remaining budget is  " + totalBudget)
 } else if (totalBudget < 0){
    console.log("you over spent by " + totalBudget)
 }




