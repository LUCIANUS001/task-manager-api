let tasks = [];

const getTasks = (req, res) => {
  res.json(tasks);
};

const getTaskById = (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
};

const createTask = (req, res) => {
  const { title, description, status } = req.body;

  const newTask = {
    id: Date.now(),
    title,
    description,
    status: status || "pending"
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
};

const updateTask = (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.status = req.body.status || task.status;

  res.json(task);
};

const deleteTask = (req, res) => {
  const taskIndex = tasks.findIndex(
    t => t.id === Number(req.params.id)
  );

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(taskIndex, 1);

  res.json({ message: "Task deleted successfully" });
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};