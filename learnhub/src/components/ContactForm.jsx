import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/messages")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || `Server replied ${response.status}`);
        }
        return data;
      })
      .then(setMessages)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:4000/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Server replied ${response.status}`);
      }

      setMessages((currentMessages) => [...currentMessages, data]);
      setForm(emptyForm);
      setSuccess("Message sent successfully.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="bg-white px-5 py-16 sm:px-8" id="contact">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold tracking-wide text-teal-700">
            CONTACT FORM · FOUR ATTRIBUTES
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-teal-950">
            Send a message
          </h2>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-semibold text-slate-700">
              Name
              <input
                autoComplete="name"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
                name="name"
                onChange={handleChange}
                required
                value={form.name}
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Email
              <input
                autoComplete="email"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
                name="email"
                onChange={handleChange}
                required
                type="email"
                value={form.email}
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Subject
              <input
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
                name="subject"
                onChange={handleChange}
                required
                value={form.subject}
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Message
              <textarea
                className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 px-4 py-3"
                name="message"
                onChange={handleChange}
                required
                value={form.message}
              />
            </label>
            <button
              className="rounded-xl bg-teal-800 px-6 py-3 font-bold text-white transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={submitting}
              type="submit"
            >
              {submitting ? "Sending..." : "Send message"}
            </button>
          </form>
          {success && (
            <p
              aria-live="polite"
              className="mt-4 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-800"
              role="status"
            >
              {success}
            </p>
          )}
          {error && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
              Could not process your request: {error}
            </p>
          )}
        </div>

        <div>
          <h3 className="text-xl font-bold text-teal-950">Submitted messages</h3>
          {loading && <p className="mt-4 text-slate-600">Loading messages...</p>}
          {!loading && messages.length === 0 && (
            <p className="mt-4 text-slate-600">No messages submitted yet.</p>
          )}
          <div className="mt-5 space-y-4">
            {messages.map((item) => (
              <article
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                key={item.id}
              >
                <h4 className="font-bold text-teal-950">{item.subject}</h4>
                <p className="mt-1 text-sm text-slate-600">
                  {item.name} · {item.email}
                </p>
                <p className="mt-3 whitespace-pre-wrap text-slate-700">
                  {item.message}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
