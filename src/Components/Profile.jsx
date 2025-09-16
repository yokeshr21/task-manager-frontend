import { useSearchParams } from "react-router-dom";

function Profile() {

    const [searchParams] = useSearchParams();
    const name = searchParams.get("name");
    const age = searchParams.get("age");

    console.log("Name:", name);
    console.log("Age:", age);

    return (
        <div>
            <h1>User Profile Name: {name} and age: {age}</h1>
            <p>Manage your profile settings here.</p>
        </div>
    );
}

export default Profile;