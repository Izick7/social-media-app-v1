
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";



function LoginForm() {


    const { login } = useContext(AuthContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    return (
        <>
            <form>
                <label for="email">Email:</label>
                <input type="text" id="email" name="email" placeholder="Email" />

                <label for="password">Password:</label>
                <input type="password" id="password" name="password" placeholder="Password" />
                <button type="submit">Login</button>
            </form>
        </>
    )
}

export default LoginForm