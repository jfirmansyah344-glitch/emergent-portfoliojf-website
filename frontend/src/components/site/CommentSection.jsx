import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", content: "" });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/comments/${postId}`);
      setComments(data);
    } catch (e) {
      // silent
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [postId]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.content) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/comments", { post_id: postId, ...form });
      toast.success("Thank you. Your comment is pending moderation.");
      setForm({ name: "", email: "", content: "" });
    } catch (err) {
      toast.error("Could not submit comment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section data-testid="comment-section" className="border-t border-border pt-12 mt-16">
      <div className="eyebrow mb-3">Professional exchange</div>
      <h2 className="font-display text-2xl sm:text-3xl tracking-tight font-medium">Comments</h2>
      <p className="mt-2 text-muted-foreground max-w-2xl text-base">
        Add your perspective. Comments are moderated to keep the discussion thoughtful and professional.
      </p>

      <div className="mt-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : comments.length === 0 ? (
            <p className="text-sm text-muted-foreground" data-testid="comments-empty">
              No comments yet. Be the first to share a perspective.
            </p>
          ) : (
            <ul className="grid gap-6" data-testid="comments-list">
              {comments.map((c) => (
                <li key={c.id} className="border border-border rounded-lg p-5" data-testid={`comment-${c.id}`}>
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-sm">{c.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(c.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <p className="mt-3 text-base text-foreground/90 leading-relaxed">{c.content}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-5 grid gap-4" data-testid="comment-form">
          <div className="grid gap-2">
            <Label htmlFor="c-name">Name</Label>
            <Input
              id="c-name"
              data-testid="comment-name-input"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your full name"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c-email">Email (not published)</Label>
            <Input
              id="c-email"
              type="email"
              data-testid="comment-email-input"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="you@company.com"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c-content">Comment</Label>
            <Textarea
              id="c-content"
              data-testid="comment-content-input"
              rows={5}
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              placeholder="Add to the conversation…"
            />
          </div>
          <Button type="submit" disabled={submitting} className="rounded-full" data-testid="comment-submit-btn">
            {submitting ? "Submitting…" : "Submit for moderation"}
          </Button>
        </form>
      </div>
    </section>
  );
}
