/* ############################ counter ############################ */ 
const Total_Bugs = document.getElementById('total-count')
const In_Progress = document.getElementById('progress-count')
const resolved = document.getElementById('solved-count')
/* ############################### FORM ############################ */
const bugForm = document.getElementById('bug-form');
const assignedTo = document.getElementById('bug-assigned')
const bugTitle = document.getElementById('bug-title')
const bugDesc = document.getElementById('bug-desc')
const selectOption = document.getElementById('bug-severity')
const selectOptionStatus = document.getElementById('status-select')
const btnSubmit = document.querySelector('.submit-btn')
/* ############################## TABLE  ############################ */      
const tableBody = document.getElementById('bugs-table-body');
// المصفوف اللي هيكون فيها كل البجز
let bugsList = [];
/*############ ##########33333*/ 
function updateCounters(){
    Total_Bugs.textContent =  bugsList.length
    In_Progress.textContent = bugsList.filter(bug => bug.status === 'In Progress').length
    resolved .textContent = bugsList.filter(bug => bug.status === 'Resolved').length 
}


function renderBugs(){
    tableBody.innerHTML = '' //  بتفضي محتوي الجدول 


bugsList.forEach((bug,index) => {
    const row =document.createElement('tr')
    row.innerHTML = `
    <td id="title"><strong>${bug.title}</strong></td>
    <td id="description">${bug.description}</td>
    <td><span class="dev-name">${bug.assigned}</span></td>
    <td><span class="badge">${bug.severity}</span></td>
    <td><span class="bug-date">${bug.date}</span></td>
    <td class="status">${bug.status}</td> 
    <td>
        <button class="action-btn delete" onclick="deleteBug(${index})">
            <i class="ri-delete-bin-line"></i>
        </button>
    </td>
    `

    tableBody.appendChild(row)

})
    updateCounters()
}

// Splice function 
window.deleteBug=function(index){
    bugsList.splice(index,1)
    renderBugs()   //هتلف تاني  
}

/* ##################################### 111111 SUBMIT   ############################### */
btnSubmit.addEventListener('click', (event) => {
    event.preventDefault();
    if(assignedTo.value === '' || bugTitle.value === '' || bugDesc.value === ''){
        alert ('املا البينات الاول')
        return
    }
    // الابجكت اللي هنحطه جوا المصفوفه
    const newBug ={
    assigned:assignedTo.value,
    title: bugTitle.value ,
    description:bugDesc.value,
    severity: selectOption.value ,
    status:  selectOptionStatus.value,
    date: new Date().toLocaleDateString() ,
    }
bugsList.push(newBug)
renderBugs();
bugForm.reset();
})
// const actionBtn = document.querySelector('.action-btn')
// actionBtn.addEventListener('click',() => {
//     nameDeveloper.textContent = ''
//     tableTitle.textContent =''
//     tableDescription.textContent = ''
//     severityBadge.textContent =''
//     statusText.textContent = ''

// })




/* ############################ counter ############################ */ 
// const Total_Bugs = document.getElementById('total-count')
// const In_Progress = document.getElementById('progress-count')
// const resolved = document.getElementById('solved-count')

// /* ############################### FORM ############################ */
// const bugForm = document.getElementById('bug-form');
// const assignedTo = document.getElementById('bug-assigned')
// const bugTitle = document.getElementById('bug-title')
// const bugDesc = document.getElementById('bug-desc')
// const selectOption = document.getElementById('bug-severity')
// const selectOptionStatus = document.getElementById('status-select')
// const btnSubmit = document.querySelector('.submit-btn')

// /* ############################## TABLE ############################ */      
// const tableBody = document.getElementById('bugs-table-body');

// // المصفوفة اللي هيكون فيها كل البجز
// let bugsList = [];

// /* ############################ FUNCTIONS ############################ */ 
// function updateCounters(){
//     Total_Bugs.textContent = bugsList.length
//     In_Progress.textContent = bugsList.filter(bug => bug.status === 'In Progress').length
//     resolved.textContent = bugsList.filter(bug => bug.status === 'Resolved').length 
// }

// function renderBugs(){
//     tableBody.innerHTML = '' // بتفضي محتوي الجدول 

//     bugsList.forEach((bug, index) => {
//         const row = document.createElement('tr')
//         // تم مسح الـ + الزيادة هنا لتصبح = فقط
//         row.innerHTML = `
//         <td><strong>${bug.title}</strong></td>
//         <td>${bug.description}</td>
//         <td><span class="dev-name">${bug.assigned}</span></td>
//         <td><span class="badge">${bug.severity}</span></td>
//         <td><span class="bug-date">${bug.date}</span></td>
//         <td class="status">${bug.status}</td> 
//         <td>
//             <button class="action-btn delete" onclick="deleteBug(${index})">
//                 <i class="ri-delete-bin-line"></i>
//             </button>
//         </td>
//         `
//         tableBody.appendChild(row)
//     })
//     updateCounters()
// }

// // Splice function 
// window.deleteBug = function(index){
//     bugsList.splice(index, 1)
//     renderBugs() // هتلف تاني 
// }

// /* ##################################### SUBMIT ############################### */
// btnSubmit.addEventListener('click', (event) => {
//     event.preventDefault();
    
//     if(assignedTo.value === '' || bugTitle.value === '' || bugDesc.value === ''){
//         alert('املا البيانات الاول')
//         return
//     }
    
//     // الأوبجكت اللي هنحطه جوا المصفوفه
//     const newBug = {
//         assigned: assignedTo.value,
//         title: bugTitle.value,
//         description: bugDesc.value,
//         severity: selectOption.value,
//         status: selectOptionStatus.value,
//         date: new Date().toLocaleDateString(),
//     }

//     bugsList.push(newBug)
//     renderBugs()
//     bugForm.reset()
// }) 