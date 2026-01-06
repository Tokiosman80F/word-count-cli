import fs from 'node:fs/promises'

/*
    Task
    1. Character count
    2. Show top 5 repeated word --top 
        output : 
        1. node (20)
        2. js (15)
        3. file (10)
 
    3. Accept path or direct text
    4.colored output
    5.Read large file using streams
    6. save the output to a file
        node wc.js file.txt --save result.json

    7. json output mode
    8. Make it a real cli tool
    9. add unit test

*/


const [,, filename,flag,value]=process.argv

// help command
if(filename==='--help' || filename==='-h' || !filename){
    console.log(`
        
        Usage : node app.js <filename> [options]

        Options:
            --total         Show total word count
            --count <word>  Count occurenaces of a specific word
            --line          Show line count
            --sentence      Show sentence count
            --help, -h      Show this help message
        
        `);

        process.exit(filename? 0 : 1);
    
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

    // Pre-calculate matrics
    const matrics={
        char: content.length,
        char_ns: content.replace(/s/g,"").length,
        totalWords: words.length,
        line:content.split('\n').length,
        sentences:content.split(/[.!?]+/).filter(Boolean).length
    }

    //Handle flags
    switch(flag?.toLowerCase()){
        case undefined:
            console.log("Word Count :",wordCount);
            console.log("\nTotal words :",matrics.totalWords);
            break;    
        case '--total':
            console.log(`Total words : ${matrics.totalWords}`);
            break;
        case "--chars":
            console.log(`Total chars : ${matrics.char}`);
            break;
        case "--chars-ns":
            console.log(`Total chars with no space:${matrics.char_ns}`);
             break;       
        case '--count':
             if(!value){
                console.error("Error: Provide a word to count");
                process.exit(1);
             }
             const searchWord=wordCount[value.toLowerCase()]||0
             console.log(`${value}:${searchWord}`);
             break;                   
         case '--line':
            console.log(`Total Lines: ${matrics.line}`);
            break;
         case '--sentences':
            console.log(`Total Sentences:${matrics.sentences}`);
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


