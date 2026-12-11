function getTodo(id) {
  const p = new Promise((resolve, reject) => {
    setTimeout(() => {
      const obj = {
        id,
        title: `todo id: ${id}`,
        completed: false,
      };

      resolve(obj);
    }, 500);
  });

  return p;
}

// const pTodo = getTodo(1);
// // pTodo.then(console.log)
// pTodo
//   .then((todo) => {
//     console.log(todo);
//     return getTodo(todo.id + 1);
//   })
//   .then((todo) => {
//     console.log(todo);
//     return getTodo(todo.id + 1);
//   })
//   .then((todo) => {
//     console.log(todo);
//     return getTodo(todo.id + 1);
//   });


// const pTodo1 = getTodo(1);
// const pTodo2 = getTodo(2);
// const pTodo3 = getTodo(3);
// const pTodo4 = getTodo(4);

// Promise.all([pTodo1,pTodo2,pTodo3,pTodo4]).then(console.log)


async function main(){

    const t1 = await getTodo(1);
    console.log(t1)
    const t2 = await getTodo(2);
    console.log(t2)
    const t3 = await getTodo(3);
    console.log(t3)
    const t4 = await getTodo(4);
    console.log(t4)
}

main()