// default (built-in)
// custom (user-defined)

// function definition
// print 1 - 10
// recursive function

const document = [
    {
        title : "Chapter 1: Introduction ",
        details: "some texts",
        sections: [
            {
                title: "Section 1.1: Introduction",
                details: "some detail value for introduction",
                sections: null
            },
            {
                title: "Section 1.2: History",
                details: "some detail value for history",
                sections: [
                    {
                        title: "Subsection 1.2.1: Timeline",
                        details: "some detail value for timeline",
                        sections: null
                    }
                ]
            },
            {
                title: "Section 1.3: problem statement",
                details: "some detail value for problem statement",
                sections: null
            }
        ]
    },
    {
        title: "Chapter 2: Solution",
        details: "some text for solution",
        sections: [
            {
                title: "Section 2.1: Solution",
                details: "some detail value for solution",
                sections: null
            }
        ]
    }
]
const printDocument=(document)=>{
    if(document){
        for (let documents of document)
        {
                if(documents.sections){
                    printDocument(documents.sections)
            }
       
    }
    }
}
for(documents of document)
{
    if(documents.title){
        console.log(documents.title)
    }
    if(documents.details){
        console.log(documents.details)
    }
}
printDocument(document)

// for (let documents of document)
// {
//     if(documents.title)
//     {
//         console.log(documents.title)
//     }
//     if(documents.details)
//     {
//         console.log(documents.details)
//     }
  
// }
// printDocument(document)


// const printDocument = (document) => {
//     if(document){
//         let space = "\t".repeat
//         for (let doc of document){
//             console.log(doc.title)
//             if(doc.details){
//                 console.log(doc.details)
//             }
//             if(doc.sections){
//                 printDocument(doc.sections)
//         }
//     }    
//     }
// }

// for( let doc of document){
//     if(doc.title){
//         console.log(doc.title)
//     }
//     if(doc.details){
//         console.log(doc.details)
//     }}
    
// printDocument(document);