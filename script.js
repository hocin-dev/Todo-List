

const btnP = document.querySelector(".btn-a")
var name0 = document.querySelector(".name-project")
const na = document.querySelector("#main")
const addmis = document.querySelector(".input00");
const addmisi2 = document.querySelector("#input");
const btn0add = document.querySelector(".btn-add")
// المصفوفة الرئيسية 1111


// let TASKS = JSON.parse(localStorage.getItem("AllTasks")) || []
let TASKS = []
TASKS = JSON.parse(localStorage.getItem("AllTasks"))
// الدالة المسؤولة عن العرض يتم استعدعاءها في اي function او تغيير داخلها 22222
function display(){

    na.innerHTML = ''
TASKS.forEach (function(item, index){
    const className = item.itsDone === true ? "card done" : "card notdown"
    
    let card = 
`
            <div class="${className}" >
                <div class="name">
                    <span class="name-project">${item.title}</span> <br>
                    <span class = "date"> ${item.date} <span/>
                </div>
                <div class="icon">
                ${item.itsDone ? `
                    <i onclick="notdown(${index})" class="fa-solid fa-xmark btn-00 active"></i>
                    ` : `
                        <i onclick="checK(${index})" class="fa-solid fa-check btn-00 active"></i>
                    `}


                    <i onclick="update(${index})" class="fa-solid fa-pen-to-square btn-00"></i>
                    <i onclick="deleteitem(${index})" class="fa-solid fa-delete-left btn-00"></i>
                </div>
            </div>
`

na.innerHTML += card;
});
}

// تاع الوقت و اظهاره 
const date011 = new Date()
const date00 = date011.getDate()+"/"+(date011.getMonth()+1)+"/"+date011.getFullYear()+` | `+date011.getHours()+ ":" + date011.getMinutes()
// اظهار مكان الادخال
function showInput() {
    addmis.classList.add("active");
    addmisi2.focus();
    addmisi2.value = ""; // 🔥 مسح الحقل عند الإظهار
}

function addTask() {
    const title2 = addmisi2.value;
    
    if (title2) {
        const mision = {
            "title": title2, 
            "date": date00,
            "itsDone": false,
        };    
        TASKS.push(mision);
        getItem()
        hideInput();
        display()
    } else {
        alert("⚠️ يرجى كتابة المهمة!");
        addmisi2.focus();
    }
}

btnP.addEventListener("click", function() {
    showInput()
});
display()

// اخفاء مكان الادخال
function hideInput() {
    addmis.classList.remove("active");
}


// انشاء المهمة 3333

// التحميل ب entre
addmisi2.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        addTask();
        e.preventDefault(); // منع السلوك الافتراضي
    }
});
display()

btn0add.addEventListener("click",function(){
    addTask();
    display()
})


// الدالة المسؤولة عن الحذف3333
function deleteitem(index){
    const nameDelet = TASKS[index].title
    if (confirm(`هل متاكد انك تريد حذف " ${nameDelet} "`) ){
        TASKS.splice(index, 1);
            getItem()
        display()

        
}}

// الدالة المسؤولة عن استبدال المهمة 4444
function update(index){
    const prv = TASKS[index].title
    const newMistsion = prompt("entre the new mission",prv  )
    TASKS[index].title = newMistsion
        getItem()
        display()
}

// الدالة المسؤولة عن تحديد المهمة المنجزة555
function checK(index){
    TASKS[index].itsDone = !TASKS[index].itsDone;
        getItem()
    display()

}

// الدالة المسؤولة عن تحديد المهمة غير المنجزة6666
function notdown(index){
    TASKS[index].itsDone = !TASKS[index].itsDone;
        getItem()
    display()
}

// المسؤولة عن localstorage

function getItem() {
        localStorage.setItem("AllTasks",JSON.stringify(TASKS))
}

