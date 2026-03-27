//Props are only read only means immutable means props can not be change in component

// export default function ToDo({task}){
//     return(
//         <div>
//             <li>Task: {task}</li>
//         </div>
//     )
// }

// Conditional rendering using if else
// export default function ToDo({task,isDone,time=0}){
//     if(isDone === true){
//         return(
//             <li>Task: {task} Duration: {time} </li>
//         )
//     }else{
//         return <li>Do now: {task} </li>
//     }
// }

// Conditional rendering using ternary 
// export default function ToDo({task,isDone,time=0}){
//     return isDone?
//     <li>Done:{task} Time: {time} </li>
//     : <li>Not Done task:{task} </li>

// }

// Conditional rendering using &&  means isDone jodi true hoy then eta hobe
// export default function ToDo({task,isDone,time=0}){
//     return isDone && <li>Done:{task} Time: {time} </li>

// }
// Conditional rendering using ||  means isDone jodi false hoy then eta hobe
// export default function ToDo({task,isDone,time=0}){
//     return isDone ||  <li>Not Done task:{task} </li>

// }

// Conditional rendering using variable
export default function ToDo({task,isDone,time}){

    const displayTime = time? time : 100;

    let listItem;
    if(isDone === true){
        
         listItem =   <li>Task: {task} Time: {displayTime} </li>
    }else{
        listItem = <li>Do now: {task} </li>
    } 
    return listItem;    
}