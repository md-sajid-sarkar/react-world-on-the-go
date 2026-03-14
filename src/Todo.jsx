// export default function ToDo(props){
//     return(
//         <li>Task: {props.task} </li>
//     )
// }


// destructuring method 
// export default function ToDo({task, isDone}){
//     return(
//         <li>Task: {task} </li>
//     )
// }

// export default function ToDo({task, isDone}){
//     if(isDone){
//         return <li>Done: {task}</li>
//     } else {
//         return <li>Do now(pending): {task}</li>
//     }
// }

// export default function ToDo({task, isDone}){
//     if(isDone){
//         return null
//     } else {
//         return <li>Do now(pending): {task}</li>
//     }
// }

// shortcut
// export default function ToDo({task, isDone, time = 0}){
//     if(isDone){
//         return <li>Done: {task} Duration: {time}</li>
//     }
//     return <li>To be done: {task}</li>
// }

// use ternary
// export default function ToDo({task, isDone, time = 0}){
//     return isDone ? <li>Done: {task} time: {time}</li> : <li>Not Done: {task}</li>
// }

// only true 
// export default function ToDo({task, isDone, time = 0}){
//     return isDone && <li>Done: {task} time: {time}</li> 
// }


// only false 
// export default function ToDo({task, isDone, time = 0}){
//     return isDone || <li>Not Done: {task} time: {time}</li> 
// }


// export default function ToDo({task, isDone, time}){
// const displayTime = time ? time: 100;
//     let listitems;

//     if(isDone){
//         listitems = <li>Done: {task} time: {displayTime}</li>
//     } else {
//         listitems = <li>Do now(pending): {task}</li>
//     }
//     return listitems
// }
export default function ToDo({task, isDone, time}){
// const displayTime = time ? time: 100;
    let listitems;

    if(isDone){
        listitems = <li>Done: {task} time: {time ? 'i am done' : 'not done yet'}</li>
    } else {
        listitems = <li>Do now(pending): {task}</li>
    }
    return listitems
}