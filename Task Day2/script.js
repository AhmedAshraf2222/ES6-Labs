function fetchUser() {
    return new Promise((resolve, reject) => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => {
                if (!res.ok) {
                    reject("API Error");
                    return;
                }
                return res.json();
            })
            .then(data => resolve(data))
            .catch(err => reject(err));
    });
}

function fetchPosts(userId) {
    return new Promise((resolve, reject) => {
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
            .then(res => {
                if (!res.ok) {
                    reject("API Error");
                    return;
                }
                return res.json();
            })
            .then(data => resolve(data))
            .catch(err => reject(err));
    });
}


const tabsContainer = document.getElementById("tabs");
const postsContainer = document.getElementById("posts");

fetchUser()
    .then(users => {
        users.forEach(user => {
            const tab = document.createElement("div");
            tab.classList.add("tab");
            tab.textContent = user.name;
            tab.dataset.userId = user.id;

            tab.addEventListener("click", async () => {
                document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
                tab.classList.add("active");

                postsContainer.innerHTML = "<p>Loading posts...</p>";

                try {
                    const posts = await fetchPosts(user.id);
                    postsContainer.innerHTML = "";

                    if (posts && posts.length > 0) {
                        posts.forEach(p => {
                            const pEl = document.createElement("div");
                            pEl.classList.add("post-title");
                            pEl.textContent = p.title;
                            postsContainer.appendChild(pEl);
                        });
                    } else {
                        postsContainer.innerHTML = "<p>No posts found.</p>";
                    }
                } catch (err) {
                    postsContainer.innerHTML = "<p>Error loading posts</p>";
                    console.error(err);
                }
            });

            tabsContainer.appendChild(tab);
        });
    })
    .catch(err => console.error(err));
