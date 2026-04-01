
const students = [
  {
    name: "Alice",
    age: 20,
    subjects: [
      { name: "Math", score: 85 },
      { name: "English", score: 78 },
      { name: "Science", score: 92 }
    ]
  },
  {
    name: "Bob",
    age: 22,
    subjects: [
      { name: "Math", score: 60 },
      { name: "English", score: 70 },
      { name: "Science", score: 65 }
    ]
  },
  {
    name: "Charlie",
    age: 19,
    subjects: [
      { name: "Math", score: 95 },
      { name: "English", score: 88 },
      { name: "Science", score: 91 }
    ]
  }
];

students.forEach(student=> {
  console.log(student.name, 'is', student.age , 'years old');
});

//calculating average score

const averageScore = students.map(student=> {
    //total score for each student
    const totalScore = student.subjects.reduce((total, subject)=> total+subject.score, 0)
    const numberOfSubjects = student.subjects.length
    return `${student.name}: ${(totalScore/numberOfSubjects).toFixed(2)}`

 
})
console.log(...averageScore)


//returning highest average score
/**function highestAverage(averageScore) {
    for(let person of averageScore){

    }

}**/

function highestAverage() { 
    const highestAverageDetails = averageScore.reduce((highest, score)=> {
    return (parseFloat(highest) > parseFloat(score))? highest : score })
    const colonIndex = highestAverageDetails.indexOf(":")
    return highestAverageDetails.slice(0, colonIndex)


}
console.log(highestAverage())

//4 return students with average > 80
const averageGreaterThan80 =  averageScore.filter((score)=> (parseFloat(score) > 80))

console.log(averageGreaterThan80)

const studentAverage = [
    {name: "", average: ""}
]