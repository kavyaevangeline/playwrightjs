let a = 'nitin'
for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j <= a.length; j++) {
        let pbsubstr = a.slice(i, j)
        let temp = pbsubstr.split("").reverse().join('')

        /**without inbuilt
         *     let temp = "";
    for (let k = pbsubstr.length - 1; k >= 0; k--) {
      temp += pbsubstr[k];
    }
         */
        if (pbsubstr === temp) {
            console.log(pbsubstr);

        }
    }
}



