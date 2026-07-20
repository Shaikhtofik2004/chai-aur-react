// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log('Timing is run...');
//         resolve()
//     }, 1000);
// });

// p1.then(() => {
//     console.log('inside the timeOut.')
// });





// let pro = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve({ username: 'Tofik Shaikh', email: 'tofik@gmail.com', city: 'Jaipur', country: 'India' });
//     }, 1000);
// });

// pro.then((msg) => {
//     console.log(msg);
// });



// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++





// const showAllUsers = async () => {
//     let response = await fetch('https://jsonplaceholder.typicode.com/users');
//     let data = await response.json();
//     console.log(data);
// }

// showAllUsers();


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// fetch('https://jsonplaceholder.typicode.com/users')
//     .then((response) => {
//         return response.json();
//     }).then((data) => {
//         console.log(data);
//     }).catch((error) => {
//         console.log(error);
//     });


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// class User {
//     constructor(name, age, city, password) {
//         this.name = name,
//             this.age = age,
//             this.city = city
//     }

//     encryptPassword() {
//         return `${this.password} 9001`;
//     }

//     changeName() {
//         return `${this.name.toUpperCase()}`;
//     }
// }

// const user1 = new User('Tofik', 23, 'jaipur', '768');

// console.log(user1.encryptPassword());
// console.log(user1.changeName());



// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++





async function addUser() {
    let response = await fetch('https://jsonplaceholder.typicode.com/photos');
    let data = await response.json();
    console.log(data);
}

addUser();