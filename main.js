function lottery(str){
  //given a string of random chars
  //return string with unique integers as stirng
  //If no integers return 'One more run!'
  //"hPrBKWDH8yc6Lt5NQZWQ" => '865'
  //'dabbt' => 'One more run!'
  //filter out chars
  //regex 
  
  const numbers = str.match(/\d/g);

  if (!numbers) {
    return 'One more run!';
  }

  const uniqueNumbers = new Set(numbers);

  return [...uniqueNumbers].join('');
  }

console.log(lottery("hPrBKWDH8yc6Lt5NQZWQ" ))// '865'