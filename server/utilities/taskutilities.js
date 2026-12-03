const filterTasks=(tasks,criteria)=>{
    try{
        return tasks.filter(criteria);
    }
    catch(e){
        console.log(e);
    }
}
const sortTasks = (tasks,key="dueDate",order="asc")=>{
    try{
        const valid_keys=["priority","dueDate","title"];
        if(!valid_keys.includes(key)){
            throw new TypeError("Invalid sort key try to pass valid key")
        }
        const priority_order = {
            low : 1,
            medium :2,
            high :3
        };
        const direction = order.toLowerCase() === "desc" ? -1:1;
        return [...tasks].sort((a,b) => {
            if (key === "priority"){
                const weightA = priority_order[a.priority?.toLowerCase()] || 0;
                const weightB = priority_order[b.priority?.toLowerCase()] || 0;
                comparison = weightA-weightB;
            }
            else if(key === "dueDate"){
                comparison = new Date(a.dueDate) - new Date(b.dueDate);
            }
            else if(key === "title"){
                comparison = String(a.title).localeCompare(String(b.title));
            }
            return comparison * direction;
        })
    }catch(e){
        console.log(e);
    }
}
const createTaskIdGenerator = (startFrom = 0) => {
  let count = startFrom; 

  return () => {
    count += 1;
    return `task-${String(count).padStart(3, "0")}`;
  };
};
const taskStats = (tasks = []) => {
    try{
    return tasks.reduce(
    (stats, task) => {
      const status = task.status?.toLowerCase();
      const priority = task.priority?.toLowerCase();

      if (status) {
        stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
      }
      if (priority) {
        stats.byPriority[priority] = (stats.byPriority[priority] || 0) + 1;
      }

      return stats;
    },
    { byStatus: {}, byPriority: {} }
  );}
    catch(e){
        console.log(e);
    }
}

const formatTaskForDisplay = (task) => {
  if (!task || typeof task !== "object") {
    throw new TypeError("Invalid task object provided.");
  }

  const {
    id = "N/A",
    title = "Untitled",
    subject = "General",
    status = "pending",
    priority = "medium",
    dueDate = "No due date",
  } = task;

  return `[${id}] ${title} (${subject}) | Priority: ${priority.toUpperCase()} | Status: ${status} | Due: ${dueDate}`;
};
module.exports = {
  filterTasks,
  sortTasks,
  createTaskIdGenerator,
  taskStats,
  formatTaskForDisplay,
};
