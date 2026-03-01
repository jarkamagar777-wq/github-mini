import React, { useState } from "react";

function App() {
  // State for username input
  const [username, setUsername] = useState("");

  // State for user profile data
  const [user, setUser] = useState(null);

  // State for repositories
  const [repos, setRepos] = useState([]);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Error state
  const [error, setError] = useState("");

  // Function to fetch data from GitHub API
  const fetchData = async () => {
    if (!username) return;

    setLoading(true);
    setError("");

    try {
      // Fetch user profile
      const userRes = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!userRes.ok) {
        throw new Error("User not found");
      }

      const userData = await userRes.json();
      setUser(userData);

      // Fetch repositories
      const repoRes = await fetch(userData.repos_url);
      const repoData = await repoRes.json();
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
      setUser(null);
      setRepos([]);
    }

    setLoading(false);
  };

    // Main container (GitHub light background)
    return (
  // Premium gradient background
  <div className={`min-h-screen bg-[url('/weathering1.jpg')] bg-cover bg-center bg-no-repeat bg-black/25 bg-blend-overlay`}>
    
    {/* Header */}
    <div className="max-w-6xl mx-auto mb-10">
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">
        GitHub DashBoard
      </h1>
      <p className="text-center text-gray-600 mt-2">
        Explore Developer Profile 
      </p>
    </div>

    {/* Search Bar (Glass style) */}
    <div className="max-w-xl mx-auto mb-10">
      <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-2 flex shadow-lg">
        <input
          type="text"
          placeholder="Search GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="flex-1 bg-transparent px-4 py-2 outline-none text-gray-200 placeholder-gray-400"
        />
        <button
          onClick={fetchData}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
        >
          Search
        </button>
      </div>
    </div>

    {/* Loading */}
    {loading && (
      <p className="text-center text-yellow-400 animate-pulse">
        Fetching data...
      </p>
    )}

    {error && (
      <p className="text-center text-red-400">{error}</p>
    )}

    {/* Profile Section */}
    {user && (
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        
        {/* Sidebar Profile Card */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl hover:shadow-indigo-500/20 transition duration-300">
          
          {/* Avatar with glow */}
          <div className="relative w-40 h-40 mx-auto mb-4">
            <div className="absolute inset-0 rounded-full bg-indigo-500 blur-xl opacity-40"></div>
            <img
              src={user.avatar_url}
              alt="avatar"
              className="relative w-40 h-40 rounded-full border-4 border-white/10"
            />
          </div>

          <h2 className="text-2xl font-semibold text-center">
            {user.name}
          </h2>

          <p className="text-center text-gray-400 mb-3">
            @{user.login}
          </p>

          <p className="text-center text-sm text-gray-300 mb-4">
            {user.bio}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 text-center mt-6">
            <div>
              <p className="text-lg font-bold text-yellow-400">
                {user.followers}
              </p>
              <p className="text-xs text-gray-400">Followers</p>
            </div>
            <div>
              <p className="text-lg font-bold text-yellow-400">
                {user.following}
              </p>
              <p className="text-xs text-gray-400">Following</p>
            </div>
            <div>
              <p className="text-lg font-bold text-yellow-400">
                {user.public_repos}
              </p>
              <p className="text-xs text-gray-400">Repos</p>
            </div>
          </div>
        </div>

        {/* Repo Section */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4 text-yellow-300">
            Repositories
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="group backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-500/10 transition-all duration-300"
              >
                {/* Repo Name */}
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lg font-semibold text-yellow-400 group-hover:text-orange-400 transition"
                >
                  {repo.name}
                </a>

                {/* Description */}
                <p className="text-sm text-gray-400 mt-2 min-h-[40px]">
                  {repo.description || "No description provided"}
                </p>

                {/* Repo Info */}
                <div className="flex gap-4 text-xs text-gray-400 mt-4">
                  <span>⭐ {repo.stargazers_count}</span>
                  <span>🍴 {repo.forks_count}</span>
                  {repo.language && (
                    <span className="text-yellow-300">
                      {repo.language}
                    </span>
                  )}
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )}
  </div>
);

}

export default App;