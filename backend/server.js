const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const app = express();
app.use(express.json());

const DATA_PATH = path.join(__dirname, "data.json");

// ===== READ =====
async function readData() {
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

// ===== WRITE =====
async function writeData(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
}

// ===== GET =====
app.get("/api/posts", async (req, res) => {
  try {
    const posts = await readData();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Lỗi đọc dữ liệu" });
  }
});

app.get("/api/posts/:id/comments", async (req, res) => {
  const postId = Number(req.params.id);

  const posts = await readData();
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Không tìm thấy bài viết" });
  }

  res.json(post.comments || []);
});

// ===== POST =====
app.post("/api/posts", async (req, res) => {
  try {
    const { title, content, author } = req.body;

    if (!title || !content || !author) {
      return res.status(400).json({ error: "Thiếu dữ liệu" });
    }

    const posts = await readData();

    const newPost = {
      id: Date.now(),
      title,
      content,
      author,
      createdAt: new Date().toISOString(),
    };

    posts.push(newPost);
    await writeData(posts);

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: "Lỗi server" });
  }
});

app.post("/api/posts/:id/comments", async (req, res) => {
  const postId = Number(req.params.id);
  const { author, content } = req.body;

  if (!author || !content) {
    return res.status(400).json({ error: "Thiếu dữ liệu" });
  }

  const posts = await readData();
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Không tìm thấy bài viết" });
  }

  const newComment = {
    id: Date.now(),
    author,
    content,
    createdAt: new Date().toISOString(),
  };

  post.comments = post.comments || [];
  post.comments.push(newComment);

  await writeData(posts);

  res.status(201).json(newComment);
});

// ===== DELETE =====
app.delete("/api/posts/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const posts = await readData();

    const index = posts.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Không tìm thấy bài viết" });
    }

    posts.splice(index, 1);
    await writeData(posts);

    res.json({ message: "Đã xoá thành công" });
  } catch (err) {
    res.status(500).json({ error: "Lỗi server" });
  }
});

app.delete("/api/comments/:commentId", async (req, res) => {
  const commentId = Number(req.params.commentId);

  const posts = await readData();

  for (const post of posts) {
    const index = (post.comments || []).findIndex((c) => c.id === commentId);

    if (index !== -1) {
      post.comments.splice(index, 1);
      await writeData(posts);
      return res.json({ message: "Đã xoá comment" });
    }
  }

  res.status(404).json({ error: "Không tìm thấy comment" });
});

// ===== PUT =====
app.put("/api/posts/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const posts = await readData();

    const index = posts.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Không tìm thấy" });
    }

    posts[index] = {
      ...posts[index],
      ...req.body,
    };

    await writeData(posts);

    res.json(posts[index]);
  } catch (err) {
    res.status(500).json({ error: "Lỗi server" });
  }
});

// ===== START =====
app.listen(5000, () => {
  console.log("Server chạy tại http://localhost:5000");
});
