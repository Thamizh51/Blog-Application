import { BrowserRouter, Route, Routes } from "react-router-dom";

import PageShell from "./Components/PageShell";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";
import Dashboard from "./Pages/Dashboard";
import CreatePost from "./Pages/createPost";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Pages WITH PageShell */}
                <Route element={<PageShell />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Route>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path='/create-post' element={<CreatePost />} />

            </Routes>
        </BrowserRouter>
    );
}