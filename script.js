
const blogForm = document.getElementById("blogForm");
const blogContainer = document.getElementById("blogContainer");
const searchInput = document.getElementById("searchInput");
const submitBtn = document.getElementById("submitBtn");

let blogs = JSON.parse(localStorage.getItem("miniBlogs")) || [];
let editId = null;

function saveBlogs() {
    localStorage.setItem("miniBlogs", JSON.stringify(blogs));
}

function displayBlogs(search = "") {
    blogContainer.innerHTML = "";

    const filteredBlogs = blogs.filter(blog =>
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.content.toLowerCase().includes(search.toLowerCase()) ||
        blog.author.toLowerCase().includes(search.toLowerCase())
    );

    if (filteredBlogs.length === 0) {
        blogContainer.innerHTML =
            `<p class="empty-message">No blog posts found.</p>`;
        return;
    }

    filteredBlogs.forEach(blog => {
        const card = document.createElement("article");
        card.className = "blog-card";

        const img = document.createElement("img");
        img.src = blog.image || "https://placehold.co/600x400?text=MiniBlog";
        img.alt = blog.title;
        img.onerror = () => {
            img.src = "https://placehold.co/600x400?text=MiniBlog";
        };

        const info = document.createElement("div");
        info.className = "blog-info";

        const title = document.createElement("h3");
        title.textContent = blog.title;

        const author = document.createElement("p");
        author.className = "author";
        author.textContent = "By " + blog.author;

        const content = document.createElement("p");
        content.textContent = blog.content;

        const actions = document.createElement("div");
        actions.className = "blog-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editBlog(blog.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteBlog(blog.id));

        actions.append(editButton, deleteButton);
        info.append(title, author, content, actions);
        card.append(img, info);
        blogContainer.appendChild(card);
    });
}

blogForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const image = document.getElementById("image").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !author || !content) return;

    if (editId !== null) {
        const blog = blogs.find(item => item.id === editId);

        blog.title = title;
        blog.author = author;
        blog.image = image;
        blog.content = content;

        editId = null;
        submitBtn.textContent = "Publish Blog";

    } else {
        blogs.unshift({
            id: Date.now(),
            title,
            author,
            image,
            content
        });
    }

    saveBlogs();
    displayBlogs(searchInput.value);
    blogForm.reset();
});

function editBlog(id) {
    const blog = blogs.find(item => item.id === id);

    document.getElementById("title").value = blog.title;
    document.getElementById("author").value = blog.author;
    document.getElementById("image").value = blog.image;
    document.getElementById("content").value = blog.content;

    editId = id;
    submitBtn.textContent = "Update Blog";

    document.getElementById("create").scrollIntoView({
        behavior: "smooth"
    });
}

function deleteBlog(id) {
    if (!confirm("Are you sure you want to delete this blog?")) {
        return;
    }

    blogs = blogs.filter(blog => blog.id !== id);

    if (editId === id) {
        editId = null;
        blogForm.reset();
        submitBtn.textContent = "Publish Blog";
    }

    saveBlogs();
    displayBlogs(searchInput.value);
}

searchInput.addEventListener("input", function() {
    displayBlogs(this.value);
});

// Display saved blogs when the app opens
displayBlogs();
