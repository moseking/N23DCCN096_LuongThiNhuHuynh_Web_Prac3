"use client";

import { useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export default function PostsPage() {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [commentText, setCommentText] = useState<{ [key: number]: string }>({});

  // ===== GET POSTS =====
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: () => api.get("/api/posts").then((res) => res.data),
  });

  // ===== CREATE =====
  const createMutation = useMutation({
    mutationFn: (data: any) => api.post("/api/posts", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Đăng bài thành công!");
    },
    onError: () => toast.error("Có lỗi xảy ra!"),
  });

  const commentMutation = useMutation({
    mutationFn: ({ postId, data }: any) =>
      api.post(`/api/posts/${postId}/comments`, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Đã thêm bình luận!");
    },
  });

  // ===== DELETE =====
  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/api/posts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Đã xoá bài viết 🗑️");
    },
    onError: () => toast.error("Xoá thất bại!"),
  });

  const deleteCommentMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/api/comments/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Đã xoá bình luận");
    },
  });

  // ===== UPDATE =====
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: any) => api.put(`/api/posts/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Cập nhật thành công!");
    },
    onError: () => toast.error("Cập nhật thất bại!"),
  });

  // ===== HANDLERS =====

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!title.trim() || !content.trim() || !author.trim()) {
      toast.error("Nhập đầy đủ thông tin!");
      return;
    }

    createMutation.mutate({ title, content, author });

    setTitle("");
    setContent("");
    setAuthor("");
  };

  const handleDelete = (id: number) => {
    if (!confirm("Bạn chắc chắn muốn xoá?")) return;
    deleteMutation.mutate(id);
  };

  const handleEdit = (p: any) => {
    setEditingId(p.id);
    setEditTitle(p.title);
    setEditContent(p.content);
  };

  const handleUpdate = (id: number) => {
    if (!editTitle.trim() || !editContent.trim()) {
      toast.error("Không được để trống!");
      return;
    }

    updateMutation.mutate({
      id,
      data: { title: editTitle, content: editContent },
    });

    setEditingId(null);
  };

  // ===== UI =====

  if (isLoading) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Danh sách bài viết</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tiêu đề"
        />
        <br />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Nội dung"
        />
        <br />

        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Tác giả"
        />
        <br />

        <button type="submit">Đăng bài</button>
      </form>

      {/* LIST */}
      {posts.map((p: any) => (
        <div
          key={p.id}
          style={{
            marginTop: 15,
            border: "1px solid #ccc",
            padding: 10,
          }}
        >
          {editingId === p.id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <br />

              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />
              <br />

              <button type="button" onClick={() => handleUpdate(p.id)}>
                Lưu
              </button>

              <button
                type="button"
                onClick={() => setEditingId(null)}
                style={{ marginLeft: 10 }}
              >
                Huỷ
              </button>
            </>
          ) : (
            <>
              <h3>{p.title}</h3>
              <p>
                {p.author} — {p.content}
              </p>

              <button type="button" onClick={() => handleEdit(p)}>
                Sửa
              </button>

              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                style={{ color: "red", marginLeft: 10 }}
              >
                Xoá
              </button>
            </>
          )}
          <div style={{ marginTop: 10 }}>
            <p>💬 {p.comments?.length || 0} bình luận</p>

            {/* LIST COMMENT */}
            {(p.comments || []).map((c: any) => (
              <div key={c.id} style={{ marginLeft: 10 }}>
                <b>{c.author}:</b> {c.content}
                <button
                  onClick={() => deleteCommentMutation.mutate(c.id)}
                  style={{ color: "red", marginLeft: 10 }}
                >
                  Xoá
                </button>
              </div>
            ))}

            {/* ADD COMMENT */}
            <input
              placeholder="Nhập bình luận..."
              value={commentText[p.id] || ""}
              onChange={(e) =>
                setCommentText({
                  ...commentText,
                  [p.id]: e.target.value,
                })
              }
            />

            <button
              onClick={() => {
                if (!commentText[p.id]?.trim()) {
                  toast.error("Nhập nội dung comment!");
                  return;
                }

                commentMutation.mutate({
                  postId: p.id,
                  data: { author: "User", content: commentText[p.id] },
                });

                setCommentText((prev) => ({
                  ...prev,
                  [p.id]: "",
                }));
              }}
            >
              Gửi
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
