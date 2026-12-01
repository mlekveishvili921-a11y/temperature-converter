// კითხვის ფანჯრის შექმნა
const celsiusText = prompt('ტემპერატურა ცელსიუსში:');
console.log('შეყვანილი:',celsiusText,typeof celsiusText);
//ტექსტის რიცხვად გადაქცევა
const celsius = parseInt(celsiusText);
console.log('რიცხვად:',celsius,typeof celsius);
//ფარენჰაიტის ფორმულა
const fahrenheit = celsius * 9 / 5 + 32;
console.log('ფარენჰაიტი:',fahrenheit);

//კელვინის ფორმულა
const kelvin = celsius + 273.15;
console.log('კელვინი:',kelvin);

//ჯამი
alert(celsius + '°C ' + ' = ' + fahrenheit + '°F' + ' = '+ kelvin + 'K');