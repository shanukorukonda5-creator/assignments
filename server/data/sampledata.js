const student= {
    id : 1,
    name: "Korukonda Udayshanmukhaguptha",
    email: "sample@gmail.com",
    enrolledSubjects : ["javascript","React","C++","Python"],
    createdAt: new Date().toISOString()
}

const tasks = [
    {
    id : 101,
    title : "Day -1 assingment",
    subject : "javascript",
    status : "in-progress",
    priority : "High",
    dueDate: "2026-11-30",
},
{
    id : 102,
    title : "sample assingment 1",
    subject : "c++",
    status : "completed",
    priority : "Medium",
    dueDate: "2026-11-10",
},
{
    id : 103,
    title : "sample assingment 2",
    subject : "python",
    status : "completed",
    priority : "Low",
    dueDate: "2026-11-15",
},
{
    id : 104,
    title : "sample react assingment",
    subject : "react",
    status : "pending",
    priority : "High",
    dueDate: "2027-01-07"
},

]
 
function getTasksByStatus(taskslist,requiredstatus){
    return taskslist.filter((task) => task.status === requiredstatus);
}
 
function getStudentSummary(studentObject,tasklist){
    const totalTasks= tasklist.length;
    const pendingTasks = getTasksByStatus(tasklist,"pending").length;
    const completedTasks = getTasksByStatus(tasklist,"completed").length;
    const inprogressTasks= getTasksByStatus(tasklist,"in-progress").length;
    const enrolledsublist = studentObject.enrolledSubjects.join(", "); 
    return `Student : ${studentObject.name} (${studentObject.email})
    Enrolled in : ${enrolledsublist}
    totalTasks : ${totalTasks} | pending : ${pendingTasks} | completed : ${completedTasks} | in-progress :${inprogressTasks} `;

}

function getOverDueTasks(tasklist){
    const today = new Date();

    return tasklist.filter((task) => {
    const taskDueDate = new Date(task.dueDate);
    return taskDueDate < today && task.status !== "completed";
  });
};
console.log(getStudentSummary(student, tasks));
console.log("COMPLETED TASKS : ")
console.log(getTasksByStatus(tasks,"completed"))
console.log("OVERDUED TASKS : ")
console.log(getOverDueTasks(tasks))
