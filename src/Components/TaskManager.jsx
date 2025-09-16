import axios from "axios";
import { useEffect, useState } from "react";
import API from "../utils/API";
import "./TaskManager.css"; // Import CSS file

function TaskManager() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [completed, setCompleted] = useState(false);
    const [file, setFile] = useState(null);
    const [editingTask, setEditingTask] = useState(null);
    
    //Pagination state
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(5);
    const [totalPages, setTotalPages] = useState(0);

    //Search state
    const [searchTitle, setSearchTitle] = useState("");
    const [searchCompleted, setSearchCompleted] = useState("");

    const fetchTasks = async () => {
        try {
          let response;
          if (searchTitle || searchCompleted !== ""){
            response = await API.get(`/search?title=${searchTitle}&completed=${searchCompleted}&page=${page}&size=${size}`);
          }else{
            response = await API.get(`/getAllTasks?page=${page}&size=${size}&sortBy=id&direction=asc`);
          }
            setTasks(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    useEffect(() =>{
        fetchTasks();
    }, [page, size]);

    //Save Task (Create / Update)
    const handleSave = async () => {
      try{
        let savedTask;
        if (editingTask) {
          const response = await API.put(`/updateTask/${editingTask.id}`,{
            title, 
            description, 
            completed, 
          });
          savedTask = response.data;
        } else {
          const response = await API.post("/saveTask", {
            title, 
            description, 
            completed, 
          });
          savedTask = response.data;

          //Upload file if selected
          if(file){
            const formData = new FormData();
            formData.append("file", file);
            await API.post(`/${savedTask.id}/upload` ,formData, {
              headers: { "Content-Type": "multipart/form-data"},
            });
          }
        }
        resetForm();
        fetchTasks();
      }catch (err) {
        console.error("Error saving task:", err);
      }
    };

    const handleEdit = (task) => {
      setEditingTask(task);
      setTitle(task.title);
      setDescription(task.description);
      setCompleted(task.completed);
    };

    const handleDelete = async (id) => {
      try {
        await API.delete(`/deleteTask/${id}`);
        fetchTasks();
      }catch (err) {
        console.error("Error deleting task:", err);
      }
    };

    const handleDownload = async (taskId) => {
      try {
        const response = await API.get(`/${taskId}/download`,{
          responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `task_${taskId}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      } catch (error) {
        console.error("Error downloading task file:", error);
      }
    };

    const resetForm = () => {
      setEditingTask(null);
      setTitle("");
      setDescription("");
      setCompleted(false);
      setFile(null);
    };

    return (
    <div className="container">
      {/* Search Section */}
      <div className="form-card">
        <h2>Search Tasks</h2>
        <div className="form-group">
          <input
            type="text"
            placeholder="Search by title"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <select
            value={searchCompleted}
            onChange={(e) => setSearchCompleted(e.target.value)}
          >
            <option value="">All</option>
            <option value="true">Completed</option>
            <option value="false">Pending</option>
          </select>
        </div>
        <button className="btn primary" onClick={() => { setPage(0); fetchTasks(); }}>
          Search
        </button>
      </div>

      {/* Add / Edit Form */}
      <div className="form-card">
        <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>
        <div className="form-group">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-group checkbox">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          <label>Completed</label>
        </div>
        <div className="form-group">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>
        <div className="button-group">
          <button className="btn primary" onClick={handleSave}>
            {editingTask ? "Update Task" : "Add Task"}
          </button>
          {editingTask && (
            <button className="btn secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Task List */}
      <div className="task-grid">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            <div>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p className={task.completed ? "status completed" : "status pending"}>
                {task.completed ? "Completed ✅" : "Pending ⏳"}
              </p>

              {/* Show File Download */}
              {task.fileName && (
                <button onClick={() => handleDownload(task.id)}>
                  Download {task.fileName}
                  </button>
              )}
            </div>
            <div className="button-group"> 
              <button className="btn edit" onClick={() => handleEdit(task)}>
                Edit
              </button>
              <button className="btn delete" onClick={() => handleDelete(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          disabled={page === 0}
        >
          Prev
        </button>
        <span>
          Page {page + 1} of {totalPages}
        </span>
        <button
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages - 1))}
          disabled={page === totalPages - 1}
        >
          Next
        </button>

        <select
          value={size}
          onChange={(e) => {
            setPage(0);
            setSize(Number(e.target.value));
          }}
        >
          {[5, 10, 20, 30, 40].map((s) => (
            <option key={s} value={s}>
              {s} per page
            </option>
          ))}
        </select>
      </div>
    </div>
  );  
}

export default TaskManager;