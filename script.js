const addTest = document.getElementById("addtest")
const fileInput = document.getElementById("fileInput")
const manual = document.getElementById("manual")
const grades = document.getElementById("grades")
let deletebtn = document.querySelectorAll(".deleteButton")
let classificationList = document.querySelectorAll(".classification")
let scoreList = document.querySelectorAll(".score")
const gradesindv = document.querySelectorAll("tr")

function popUp(){
    const overlay = document.createElement("div")
        overlay.id = "grademenu"
        overlay.className = "grade-menu-overlay"
    const innermenu = document.createElement("div")
        innermenu.className = "grade-menu"
    const classification = document.createElement("select")
        classification.id="classification"
        const test = document.createElement("option")
            test.className = "subjects"
            test.textContent = "test"
            test.value = "test"
        const quiz = document.createElement("option")
            quiz.className = "subjects"
            quiz.textContent = "quiz"
            quiz.value = "quiz"
        const homework = document.createElement("option")
            homework.className = "subjects"
            homework.textContent = "homework"
            homework.value = "homework"
        classification.append(test, quiz, homework)
        classificationlist = document.querySelectorAll(".classification")
    const date = document.createElement("input")
        date.type= "date", date.id="examdate"
    const score = document.createElement("input")
        score.type= "number", score.id="score"
        scoreList = document.querySelectorAll(".score")
    const submitButton = document.createElement("button")
        submitButton.id ="manualsubmit"
        submitButton.textContent = "addGrade"
    const cancelButton = document.createElement("button")
        cancelButton.id = "cancel"
        cancelButton.textContent = "cancel"
    submitButton.addEventListener("click", () => {
        tableEdit(overlay, classification, date, score)
    })
    cancelButton.addEventListener("click", () => {
        overlay.remove()
    })

    innermenu.append(classification, date, score, submitButton, cancelButton)
    overlay.appendChild(innermenu)
    document.body.appendChild(overlay)


}

function tableEdit(overlay, classification, date, score){
    if (classification && date && score){
    const newRow = document.createElement("tr")
    const newclassification = document.createElement("td")
    newclassification.textContent = classification.value
    newclassification.className="classification"
    const newDate = document.createElement("td")
    newDate.textContent = date.value
    newDate.className="date"
    const newScore = document.createElement("td")
    newScore.textContent = score.value
    newScore.className="score"
 
    
    const deleteSection = document.createElement("td")
    const deleteButton = document.createElement("button")
    deleteButton.textContent = " delete "
    deleteButton.className = "deleteButton"
    deleteSection.appendChild(deleteButton)
    newRow.append(newDate, newclassification, newScore)
    const impact = document.createElement("td")
    classificationList = document.querySelectorAll(".classification")
    scoreList = document.querySelectorAll(".score")
    impact.textContent = calculateImpact(score, newclassification)
    if (Number(impact.textContent) > 0) {
        impact.style.backgroundColor = "green"
    } else {
        impact.style.backgroundColor = "red"
    }
    newRow.append(impact, deleteButton)
    grades.appendChild(newRow)
     deleteButton.addEventListener("click", deleteRow)
     calculateTA()
    overlay.remove()
    }
}
function deleteRow(){
    const delrow = this.closest("tr")
    delrow.remove()
    calculateTA()
}
manual.addEventListener("click", popUp)
deletebtn.forEach(button =>{
    button.addEventListener("click", deleteRow)
})

let impacts = {"test": 0 , "quiz": 0, "homework": 0}
function calculateImpact(y, z){
    let counter = 1
    let scorecounter = 0
    let scorearray = Array.from(scoreList)
    let classificationarray = Array.from(classificationList)
    const impactMap = new Map(classificationarray.map((key, index)=>[key, scorearray[index]]))
    
   /*     classificationlist.forEach(thing=>{
           console.log("thing",thing.textContent)
            console.log("z",z.textContent)
            console.log(thing.closest(".score"))

           if (thing.textContent == z.textContent){
            counter += 1
            scorecounter += thing.closest(".score").value
           }
        })
        console.log(counter)
    let impact = (scorecounter + y.value) / counter;
    return impact*/
    for (const[key, value] of impactMap){
      
        if( key.textContent == z.textContent){

            console.log(scorecounter, value.textContent, Number(scorecounter), Number(value.textContent))
            counter += 1
            scorecounter=+Number(scorecounter) + Number(value.textContent)
        }
    }

    let impact = (100 - (scorecounter + Number(y.value)) / counter) - impacts[z.textContent]
    impacts[z.textContent] = 100 - (scorecounter + Number(y.value)) / counter
    return impact * -1
    }


function recieveFile(file){
    if (file.files.length > 0){
        const tfile = file.files[0]
        const data = new FormData()
        data.append("test uploaded", tfile)
    }
}

const average = document.getElementById("percentage")
const weights = {"test": 0.5, "quiz": 0.2, "homework": 0.3}

function calculateTA(){
    const rows = grades.querySelectorAll("tr")
    const totals = {"test": 0, "quiz": 0, "homework": 0}   
    const counts = {"test": 0, "quiz": 0, "homework": 0}
    for (const row of rows) {
        const classification = row.querySelector(".classification")
        const score = row.querySelector(".score")
        if (!classification || !score){continue}
    let type = classification.textContent
    let value = Number(score.textContent)
    totals[type] += value
    counts[type] += 1
    }
    let average = 0
    let activeweight = 0
    for (const type in weights){
        if (counts[type] > 0){
            let categoryaverage = totals[type] / counts[type]
            average += categoryaverage * weights[type]
            activeweight += weights[type]
        }
    } 
    if (activeweight > 0){
        average = average/activeweight
    }
    percentage.textContent = average.toFixed(2) + "%"
}
