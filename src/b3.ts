interface Student {
    name: string;
    age: number;
    email: string;
}
const students: Student = {
    name: "Hai Dung",
    age : 10,
    email : "haidunng@",
}
console.log(`Ten toi la ${students.name}, toi ${students.age} tuoi va email toi la ${students.email}`)