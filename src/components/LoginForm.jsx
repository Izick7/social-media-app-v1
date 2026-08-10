
const {login} = useContext(AuthContext);
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function LoginForm() {
    return (
        <>
            <form>
                <label for="email">Email:</label>
                <input type="text" id="email" name="email" placeholder="Email"/>

                <label for="password">Password:</label>
                <input type="password" id="password" name="password" placeholder="Password"/>
                <button type="submit">Login</button>
            </form>
        </>
    )
}

export default LoginForm