import { Link, Outlet } from "react-router-dom";
import TaskManager from "./TaskManager";

function Dashboard() {
    return(
        <div>
            <h1 style={{
                fontSize: "38px",
                fontWeight: "700",
                textAlign: "center",
                marginBottom: "20px",
                color: "#a8f001ff",
                letterSpacing: "1px",
            }}>🚀 Task Manager</h1>
            <TaskManager />
            <Outlet />
        </div>
    );
}

export default Dashboard;