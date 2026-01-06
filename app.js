import fs from 'node:fs/promises'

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
    const words = content.split(/[^a-zA-Z0-9]+/).filter(Boolean)

    // Build word count map
    const wordCount={}
    words.forEach(word=>{
        const lower=word.toLowerCase()
        wordCount[lower]=(wordCount[lower] || 0) + 1
    })

    // Pre-calculate matrics
    const matrics={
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


