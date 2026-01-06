#!/usr/bin/env node

import chalk from 'chalk';
import fs from 'node:fs/promises'

/*
    Task
    1. Character count ✅
    2. Show top 5 repeated word --top ✅
        output : 
        1. node (20)
        2. js (15)
        3. file (10)
 
    3. Accept path or direct text
    4.colored output ✅
    5.Read large file using streams
    6. save the output to a file
        node wc.js file.txt --save result.json

    7. json output mode
    8. Make it a real cli tool
    9. add unit test

*/


const [,, filename,flag,value]=process.argv

// help command
if (filename === '--help' || filename === '-h' || !filename) {
    console.log(`
Usage: node app.js <filename> [options]

Options:
  --total              Show total word count
  --chars              Show total character count
  --chars-ns           Show character count without spaces
  --lines               Show line count
  --sentence          Show sentencecount
  --count <word>       Count occurrences of a specific word
  --top [N]            Show top N repeated words (default: 5)
  --help, -h           Show this help message

Examples:
  node app.js file.txt --total
  node app.js file.txt --top 10
  node app.js file.txt --count hello
    `);
    process.exit(filename ? 0 : 1);
}

// Read and process file
try{
    const content= await fs.readFile(filename,'utf-8')
    // console.log("Content :",content.replace(/\s/g,"").length)    
    
    const words = content.split(/[^a-zA-Z0-9]+/).filter(Boolean)

    // Build word count map
    const wordCount={}
    words.forEach(word=>{
        const lower=word.toLowerCase()
        wordCount[lower]=(wordCount[lower] || 0) + 1
    })

    const showTopWords =(number=5)=>{
        const entries=Object.entries(wordCount)
        // console.log(entries);
        const top=entries.sort((a,b)=>b[1]-a[1]).slice(0,number)

        if(top.length ===0){
            console.log(chalk.red("No word founded in the file"));
            return
        } 

        console.log(chalk.green(`\n Top ${number} words :`));
        top.forEach(([word,count],index)=>{
            console.log(`${index+1}. ${word} = ${count}`);
        })
        
    }


    // Pre-calculate matrics
    const metrics={
        chars: content.length,
        charsNoSpace: content.replace(/\s/g,"").length,
        totalWords: words.length,
        lines:content.split('\n').length,
        sentence:content.split(/[.!?]+/).filter(Boolean).length
    }

    //Handle flags
    switch(flag?.toLowerCase()){
        case undefined:
            console.log(chalk.blue("=== File Statistics ==="));
            console.log(`Words: ${metrics.totalWords}`);
            console.log(`Characters: ${metrics.chars}`);
            console.log(`Lines: ${metrics.lines}`);
            console.log(`Sentences: ${metrics.sentence}`);
            console.log(chalk.blue("\n=== Word Frequency ==="));
            console.log(wordCount);
            break;   
        case '--total':
            console.log(`Total words : ${metrics.totalWords}`);
            break;
        case "--chars":
            console.log(`Total chars : ${metrics.chars}`);
            break;
        case "--chars-ns":
            console.log(`Total chars with no space:${metrics.charsNoSpace}`);
             break;
        case "--top":
            const topNumber = value ? parseInt(value,10) : 5
            if(isNaN(topNumber) || topNumber<1)
            {
                console.error(chalk.red(`Error: Invalid number or write positive number`))
                process.exit(1)    
            }else{
                showTopWords(topNumber)
            }   
             break;
                
        case '--count':
             if(!value){
                console.error("Error: Provide a word to count");
                process.exit(1);
             }
             const searchWord=wordCount[value.toLowerCase()]||0
             console.log(`${value}:${searchWord}`);
             break;                   
         case '--lines':
            console.log(`Total Lines: ${metrics.lines}`);
            break;
         case '--sentences':
            console.log(`Total Sentences:${metrics.sentences}`);
            break;
        default:
            console.error(`Error: Unknown flag ${flag}`);
            console.log('Use --help for usage information');
            process.exit(1)
                                   
    }

}
catch(error){
    if (error.code==="ENOENT") {
        console.error(`Error: File ${filename} not found`);
    }else{
        console.error(`Error: ${error.message}`);
    }
    process.exit(1)
}


