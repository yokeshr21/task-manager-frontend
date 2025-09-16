import { useParams } from "react-router-dom";

function About() {

    const {id} = useParams();
    console.log("Id", id);

    return (
        <div>
            <h1>About the task manager with user id : {id}</h1>
            <p>This application helps you manage you tasks effectively</p>
        </div>
    );
}

export default About;