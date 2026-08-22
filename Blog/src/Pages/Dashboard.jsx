import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";

const Dashboard = () => {
    const navigate = useNavigate();

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const username = sessionStorage.getItem("username");
        const user_id = sessionStorage.getItem("user_id");
        console.log(user_id)
        if (!username) {
            navigate("/login");
            return;
        }

        const getPosts = async () => {
            try {
                const res = await fetch("http://localhost:3000/posts");

                if (!res.ok) {
                    throw new Error("Failed to fetch posts");
                }

                const data = await res.json();
                setPosts(data);
            } catch (error) {
                console.error("Error:", error);
            } finally {
                setLoading(false);
            }
        };

        getPosts();
    }, [navigate]);

    const logout = () => {
        sessionStorage.removeItem("username");
        navigate("/login");
    };

    // Filter posts by search term
    const filteredPosts = posts.filter(
        (post) =>
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-page">

            {/* Header */}
            <header className="dashboard-header">
                <div className="dashboard-header__inner">
                    <div>
                        <p className="dashboard-eyebrow">Dashboard</p>
                        <h1>Blog Overview</h1>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                        <input
                            type="text"
                            placeholder="Search posts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ padding: "6px 10px", borderRadius: "4px", border: "1px solid #ccc" }}
                        />
                        <button
                            className="dashboard-logout"
                            onClick={() => navigate("/create-post")}
                        >
                            + Create Post
                        </button>
                        <button className="dashboard-logout" onClick={logout}>
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main */}
            <main className="dashboard-content">
                <section className="dashboard-stats">
                    <div className="dashboard-stat">
                        <p>Total Posts</p>
                        <strong>{filteredPosts.length}</strong>
                    </div>
                </section>

                <div className="dashboard-products-heading">
                    <div>
                        <p className="dashboard-eyebrow">Blog</p>
                        <h2>All Posts</h2>
                    </div>
                    <span>{filteredPosts.length} posts</span>
                </div>

                {loading && <div className="dashboard-loading">Loading posts...</div>}

                {!loading && (
                    <div className="dashboard-grid">
                        {filteredPosts.map((post) => (
                            <article className="dashboard-card" key={post._id}>
                                <div className="dashboard-card__body">
                                    <div className="dashboard-card__meta">
                                        <span className="dashboard-category">Post #{post._id}</span>
                                    </div>
                                    <h3>{post.title}</h3>
                                    <p className="dashboard-description">{post.content}</p>
                                    <div className="dashboard-card__image">
                                        <img
                                            src={`/${post.image_path}`}
                                            alt={post.title}
                                        />
                                    </div>
                                    <div className="dashboard-card__footer">
                                        <strong>User #{post.user_id}</strong>
                                        <button>View</button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default Dashboard;
