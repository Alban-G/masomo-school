const fs = require('fs');

const writeStream = fs.createWriteStream('cars.txt', 'utf8');
writeStream.write(' Car 1: Ford Mustang Fastback\n This car is a classic American muscle car known for its powerful engine and sporty design. It is a two-door coupe that has been in production since 1964. It is available in various trims, including the GT and Shelby models, which offer high-performance options. It is known for its rear-wheel drive layout and has a strong following among car enthusiasts.\n');
writeStream.write(' Car 2: Chevrolet Camaro\n This car is another iconic American muscle car that competes with the Ford Mustang. It was first introduced in 1966 and has gone through several generations. The Camaro is known for its aggressive styling, powerful V8 engine options, and rear-wheel drive configuration. It is available in various trims, including the SS and ZL1 models, which offer high-performance capabilities.\n');
writeStream.write(' Car 3: Dodge Charger\n The Dodge Charger is a full-size sedan that has a sporty design and powerful engine options. It was first introduced in 1966 and has been in production ever since. The Charger is known for its rear-wheel drive layout and is available with various V8 engine options, including the Hellcat variant, which offers extreme performance. It is a popular choice among car enthusiasts who want a combination of practicality and power.\n');
writeStream.write(' Car 4: BMW M3 GTR\n The BMW M3 GTR is a high-performance version of the BMW 3 Series. It was first introduced in 1982 and has become one of the most iconic sports sedans in the world. The M3 GTR is known for its lightweight construction, powerful inline-six engine, and rear-wheel drive layout. It has a strong motorsport heritage and has been successful in various racing series, including the American Le Mans Series.\n');

writeStream.end(); // this method is used to indicate that we are done writing to the file
writeStream.on('finish', () => {
    console.log('Done writing to cars file!');
});

writeStream.on('error', (err) => {
    console.error('Error writing to file:', err);
});

const writeStream2 = fs.createWriteStream('countries.txt', 'utf8');
writeStream2.write(' Country 1: United States\n The United States is a country located in North America. It is known for its diverse culture, strong economy, and global influence. The country is made up of 50 states and has a population of over 331 million people. The capital city is Washington, D.C., and the largest city is New York City.\n');
writeStream2.write(' Country 2: Canada\n Canada is a country located in North America, north of the United States. It is known for its vast natural landscapes, multicultural society, and strong economy. Canada is the second-largest country in the world by land area and has a population of over 38 million people. The capital city is Ottawa, and the largest city is Toronto.\n');
writeStream2.write(' Country 3: Mexico\n Mexico is a country located in North America, south of the United States. It is known for its rich history, vibrant culture, and diverse cuisine. Mexico has a population of over 126 million people and is the third-largest country in Latin America. The capital city is Mexico City, which is one of the largest cities in the world.\n');
writeStream2.write(' Country 4: Kenya\n Kenya is a country located in East Africa. It is known for its diverse wildlife, stunning landscapes, and rich cultural heritage. Kenya has a population of over 54 million people and is home to several national parks and reserves, including the Maasai Mara and Amboseli National Park. The capital city is Nairobi, which is also the largest city in the country. Cultural diversity is a hallmark of Kenya, with over 40 different cultures and languages represented. The country is also known for its long-distance runners, who have achieved international acclaim in athletics. \n');
writeStream2.end(); // this method is used to indicate that we are done writing to the file
writeStream2.on('finish', () => {
    console.log('Done writing to countries file!');
});