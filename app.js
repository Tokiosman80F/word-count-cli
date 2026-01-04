import fs from 'node:fs/promises'

const getFile = process.argv[2] 
const specificWord = process.argv[3]

if(!getFile){
    console.log("Please provide a file name");
    process.exit(1)
}

const readFile = await fs.readFile(getFile, 'utf-8')

const wordArray= readFile.split(/[^a-zA-Z0-9]+/).filter(Boolean);


const wordCount ={}

wordArray.forEach((word)=>{
    const lower= word.toLowerCase()
    wordCount[lower] = (wordCount[lower] || 0) + 1
    }

)

if(!specificWord){
    console.log(wordCount);
    process.exit(0)
}
else {
    const searchWord = specificWord.toLowerCase()
    console.log(wordCount[searchWord]||0);
}




