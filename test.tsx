// import { useState, useEffect, useRef } from "react";
// import {
//   AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
//   ResponsiveContainer, BarChart, Bar,
// } from "recharts";
// import {
//   BookOpen, LayoutDashboard, User, Settings, Search, Bell, Plus,
//   ChevronDown, MoreVertical, Edit2, Trash2, X, Eye, EyeOff, Menu,
//   LogOut, Grid, List, ArrowRight, TrendingUp, Target, Calendar,
//   AlertCircle, RefreshCw, CheckCircle, Clock, Bookmark, Home,
//   Check, Shield, ChevronRight, ChevronLeft, Hash, Zap,
// } from "lucide-react";

// // ─── Types ───────────────────────────────────────────────────────────────────
// type Page = "landing" | "login" | "register" | "dashboard" | "books" | "profile" | "settings" | "404" | "expired";
// type BookStatus = "want-to-read" | "reading" | "completed";
// type ViewMode = "grid" | "list";
// type ToastKind = "success" | "error" | "info" | "warning";

// interface Book {
//   id: string;
//   title: string;
//   author: string;
//   tags: string[];
//   status: BookStatus;
//   createdAt: string;
//   notes?: string;
// }

// interface Toast {
//   id: string;
//   kind: ToastKind;
//   message: string;
// }

// interface BookForm {
//   title: string;
//   author: string;
//   tags: string;
//   status: BookStatus;
//   notes: string;
// }

// // ─── Constants ───────────────────────────────────────────────────────────────
// const PALETTES = [
//   { from: "#4F46E5", to: "#818CF8" },
//   { from: "#22C55E", to: "#86EFAC" },
//   { from: "#F59E0B", to: "#FCD34D" },
//   { from: "#EF4444", to: "#FCA5A5" },
//   { from: "#8B5CF6", to: "#C4B5FD" },
//   { from: "#06B6D4", to: "#67E8F9" },
//   { from: "#EC4899", to: "#F9A8D4" },
//   { from: "#14B8A6", to: "#5EEAD4" },
// ];

// const SEED_BOOKS: Book[] = [
//   { id: "1", title: "Atomic Habits", author: "James Clear", tags: ["self-help", "productivity"], status: "completed", createdAt: "2024-01-15", notes: "The 1% rule changed how I think about improvement. One of the most practical books I've read." },
//   { id: "2", title: "The Pragmatic Programmer", author: "David Thomas", tags: ["programming", "career"], status: "reading", createdAt: "2024-02-20" },
//   { id: "3", title: "Deep Work", author: "Cal Newport", tags: ["productivity", "focus"], status: "want-to-read", createdAt: "2024-03-05" },
//   { id: "4", title: "Project Hail Mary", author: "Andy Weir", tags: ["sci-fi", "fiction"], status: "completed", createdAt: "2024-01-28", notes: "Rocky is one of the greatest fictional characters ever written. Couldn't put it down." },
//   { id: "5", title: "The Mountain Is You", author: "Brianna Wiest", tags: ["self-help", "psychology"], status: "reading", createdAt: "2024-03-12" },
//   { id: "6", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", tags: ["psychology", "science"], status: "want-to-read", createdAt: "2024-02-10" },
//   { id: "7", title: "Sapiens", author: "Yuval Noah Harari", tags: ["history", "science"], status: "completed", createdAt: "2023-11-20", notes: "Completely reframed my understanding of human civilization and where we might be headed." },
//   { id: "8", title: "The Design of Everyday Things", author: "Don Norman", tags: ["design", "ux"], status: "want-to-read", createdAt: "2024-03-18" },
// ];

// const ACTIVITY = [
//   { day: "Mon", pages: 45 },
//   { day: "Tue", pages: 62 },
//   { day: "Wed", pages: 28 },
//   { day: "Thu", pages: 80 },
//   { day: "Fri", pages: 55 },
//   { day: "Sat", pages: 95 },
//   { day: "Sun", pages: 70 },
// ];

// const MONTHLY = [
//   { month: "Jan", books: 3 },
//   { month: "Feb", books: 2 },
//   { month: "Mar", books: 4 },
//   { month: "Apr", books: 1 },
//   { month: "May", books: 5 },
//   { month: "Jun", books: 3 },
// ];

// // ─── Helpers ─────────────────────────────────────────────────────────────────
// const pal = (id: string) => PALETTES[parseInt(id, 10) % PALETTES.length] ?? PALETTES[0];
// const statusLabel = (s: BookStatus) => ({ "want-to-read": "Want to Read", reading: "Reading", completed: "Completed" }[s]);
// const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
// const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

// // ─── StatusBadge ─────────────────────────────────────────────────────────────
// function StatusBadge({ status }: { status: BookStatus }) {
//   const cfg = {
//     "want-to-read": "bg-gray-100 text-gray-600 border-gray-200",
//     reading: "bg-blue-50 text-blue-600 border-blue-200",
//     completed: "bg-green-50 text-green-600 border-green-200",
//   };
//   return (
//     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg[status]}`}>
//       {statusLabel(status)}
//     </span>
//   );
// }

// // ─── TagChip ─────────────────────────────────────────────────────────────────
// function TagChip({ tag }: { tag: string }) {
//   return (
//     <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-indigo-50 text-indigo-600 border border-indigo-100">
//       <Hash className="w-2.5 h-2.5" />{tag}
//     </span>
//   );
// }

// // ─── BookCover ────────────────────────────────────────────────────────────────
// function BookCover({ id, title, size = "md" }: { id: string; title: string; size?: "sm" | "md" | "lg" }) {
//   const p = pal(id);
//   const dims = { sm: "w-10 h-[56px]", md: "w-16 h-[88px]", lg: "w-24 h-32" };
//   const fonts = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" };
//   return (
//     <div
//       className={`${dims[size]} rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}
//       style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
//     >
//       <span className={`${fonts[size]} font-bold text-white/90`}>{title[0]}</span>
//     </div>
//   );
// }

// // ─── ProgressBar ─────────────────────────────────────────────────────────────
// function ProgressBar({ value, max, color = "#4F46E5" }: { value: number; max: number; color?: string }) {
//   const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
//   return (
//     <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
//       <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color }} />
//     </div>
//   );
// }

// // ─── Avatar ───────────────────────────────────────────────────────────────────
// function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
//   const dims = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-20 h-20 text-2xl" };
//   const initials = name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
//   return (
//     <div className={`${dims[size]} rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold flex-shrink-0`}>
//       {initials}
//     </div>
//   );
// }

// // ─── StatCard ─────────────────────────────────────────────────────────────────
// function StatCard({ label, value, icon: Icon, color, sub }: { label: string; value: number | string; icon: React.ElementType; color: string; sub?: string }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
//       <div className="mb-4">
//         <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}18` }}>
//           <Icon className="w-5 h-5" style={{ color }} />
//         </div>
//       </div>
//       <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
//       <div className="text-sm font-medium text-gray-500">{label}</div>
//       {sub && <div className="text-xs text-gray-400 mt-0.5">{sub}</div>}
//     </div>
//   );
// }

// // ─── Toasts ───────────────────────────────────────────────────────────────────
// function ToastContainer({ toasts, remove }: { toasts: Toast[]; remove: (id: string) => void }) {
//   if (!toasts.length) return null;
//   const cfg: Record<ToastKind, { icon: React.ElementType; cls: string }> = {
//     success: { icon: CheckCircle, cls: "text-green-500" },
//     error: { icon: Trash2, cls: "text-red-500" },
//     info: { icon: Bell, cls: "text-indigo-500" },
//     warning: { icon: AlertCircle, cls: "text-amber-500" },
//   };
//   return (
//     <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2 pointer-events-none">
//       {toasts.map(t => {
//         const { icon: Icon, cls } = cfg[t.kind];
//         return (
//           <div key={t.id} className="pointer-events-auto flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-gray-100 shadow-xl max-w-xs">
//             <Icon className={`w-4 h-4 flex-shrink-0 ${cls}`} />
//             <span className="text-sm text-gray-700 flex-1">{t.message}</span>
//             <button onClick={() => remove(t.id)} className="text-gray-300 hover:text-gray-500 transition-colors">
//               <X className="w-3.5 h-3.5" />
//             </button>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ─── Dropdown Menu Hook ───────────────────────────────────────────────────────
// function useDropdown() {
//   const [open, setOpen] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);
//   useEffect(() => {
//     const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
//     document.addEventListener("mousedown", h);
//     return () => document.removeEventListener("mousedown", h);
//   }, []);
//   return { open, setOpen, ref };
// }

// // ─── Book Card (Grid) ─────────────────────────────────────────────────────────
// function BookCard({ book, onEdit, onDelete, onView }: { book: Book; onEdit: () => void; onDelete: () => void; onView: () => void }) {
//   const { open, setOpen, ref } = useDropdown();
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-4 group">
//       <div className="flex items-start gap-4">
//         <div onClick={onView} className="cursor-pointer">
//           <BookCover id={book.id} title={book.title} size="md" />
//         </div>
//         <div className="flex-1 min-w-0">
//           <div className="flex items-start justify-between gap-1">
//             <h3 onClick={onView} className="font-semibold text-gray-900 text-sm leading-snug cursor-pointer hover:text-indigo-600 transition-colors line-clamp-2">
//               {book.title}
//             </h3>
//             <div className="relative" ref={ref}>
//               <button
//                 onClick={() => setOpen(!open)}
//                 className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-gray-600 hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100 flex-shrink-0"
//               >
//                 <MoreVertical className="w-4 h-4" />
//               </button>
//               {open && (
//                 <div className="absolute right-0 top-8 z-20 bg-white border border-gray-100 rounded-xl shadow-xl py-1 min-w-[130px]">
//                   <button onClick={() => { onView(); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
//                     <Eye className="w-3.5 h-3.5 text-gray-400" /> View details
//                   </button>
//                   <button onClick={() => { onEdit(); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
//                     <Edit2 className="w-3.5 h-3.5 text-gray-400" /> Edit book
//                   </button>
//                   <div className="border-t border-gray-50 my-0.5" />
//                   <button onClick={() => { onDelete(); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2 transition-colors">
//                     <Trash2 className="w-3.5 h-3.5" /> Delete
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//           <p className="text-xs text-gray-400 mt-0.5 truncate">{book.author}</p>
//           <div className="mt-2.5">
//             <StatusBadge status={book.status} />
//           </div>
//         </div>
//       </div>
//       {book.tags.length > 0 && (
//         <div className="flex flex-wrap gap-1">
//           {book.tags.slice(0, 3).map(tag => <TagChip key={tag} tag={tag} />)}
//         </div>
//       )}
//       <div className="flex items-center gap-1.5 text-xs text-gray-300 mt-auto">
//         <Calendar className="w-3 h-3" />
//         <span>{fmtDate(book.createdAt)}</span>
//       </div>
//     </div>
//   );
// }

// // ─── Book List Item ───────────────────────────────────────────────────────────
// function BookListItem({ book, onEdit, onDelete, onView }: { book: Book; onEdit: () => void; onDelete: () => void; onView: () => void }) {
//   const { open, setOpen, ref } = useDropdown();
//   return (
//     <div className="bg-white rounded-xl border border-gray-100 px-5 py-3.5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-4 group">
//       <BookCover id={book.id} title={book.title} size="sm" />
//       <div className="flex-1 min-w-0 flex items-center gap-4">
//         <div className="min-w-0 flex-1">
//           <h3 onClick={onView} className="font-semibold text-gray-900 text-sm cursor-pointer hover:text-indigo-600 transition-colors truncate">{book.title}</h3>
//           <p className="text-xs text-gray-400 mt-0.5">{book.author}</p>
//         </div>
//         <div className="hidden sm:flex items-center gap-1 flex-wrap">
//           {book.tags.slice(0, 2).map(tag => <TagChip key={tag} tag={tag} />)}
//         </div>
//         <div className="hidden md:block flex-shrink-0">
//           <StatusBadge status={book.status} />
//         </div>
//         <div className="hidden lg:flex items-center gap-1 text-xs text-gray-300 flex-shrink-0">
//           <Calendar className="w-3 h-3" />
//           <span>{fmtDate(book.createdAt)}</span>
//         </div>
//       </div>
//       <div className="relative" ref={ref}>
//         <button
//           onClick={() => setOpen(!open)}
//           className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:text-gray-600 hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100"
//         >
//           <MoreVertical className="w-4 h-4" />
//         </button>
//         {open && (
//           <div className="absolute right-0 top-9 z-20 bg-white border border-gray-100 rounded-xl shadow-xl py-1 min-w-[130px]">
//             <button onClick={() => { onView(); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
//               <Eye className="w-3.5 h-3.5 text-gray-400" /> View details
//             </button>
//             <button onClick={() => { onEdit(); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
//               <Edit2 className="w-3.5 h-3.5 text-gray-400" /> Edit book
//             </button>
//             <div className="border-t border-gray-50 my-0.5" />
//             <button onClick={() => { onDelete(); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2">
//               <Trash2 className="w-3.5 h-3.5" /> Delete
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Add / Edit Book Modal ────────────────────────────────────────────────────
// function BookModal({ book, onClose, onSave }: { book: Book | null; onClose: () => void; onSave: (d: BookForm, id?: string) => void }) {
//   const [form, setForm] = useState<BookForm>({
//     title: book?.title ?? "",
//     author: book?.author ?? "",
//     tags: book?.tags.join(", ") ?? "",
//     status: book?.status ?? "want-to-read",
//     notes: book?.notes ?? "",
//   });

//   const update = (k: keyof BookForm, v: string) => setForm(f => ({ ...f, [k]: v }));

//   const submit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!form.title.trim() || !form.author.trim()) return;
//     onSave(form, book?.id);
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" onClick={onClose} />
//       <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md z-10 overflow-hidden">
//         <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
//           <h2 className="text-base font-semibold text-gray-900">{book ? "Edit Book" : "Add New Book"}</h2>
//           <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all">
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//         <form onSubmit={submit} className="p-6 flex flex-col gap-4">
//           {(["title", "author"] as const).map(field => (
//             <div key={field}>
//               <label className="block text-sm font-medium text-gray-700 mb-1.5 capitalize">
//                 {field} <span className="text-red-400">*</span>
//               </label>
//               <input
//                 required
//                 value={form[field]}
//                 onChange={e => update(field, e.target.value)}
//                 placeholder={field === "title" ? "Book title" : "Author name"}
//                 className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
//               />
//             </div>
//           ))}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
//             <input
//               value={form.tags}
//               onChange={e => update("tags", e.target.value)}
//               placeholder="sci-fi, productivity, design..."
//               className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
//             />
//             <p className="text-xs text-gray-400 mt-1">Separate tags with commas</p>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1.5">Reading Status</label>
//             <select
//               value={form.status}
//               onChange={e => update("status", e.target.value)}
//               className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all bg-white"
//             >
//               <option value="want-to-read">Want to Read</option>
//               <option value="reading">Currently Reading</option>
//               <option value="completed">Completed</option>
//             </select>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
//             <textarea
//               value={form.notes}
//               onChange={e => update("notes", e.target.value)}
//               rows={3}
//               placeholder="Your thoughts, highlights, key takeaways..."
//               className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all resize-none"
//             />
//           </div>
//           <div className="flex gap-3 pt-1">
//             <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all">
//               Cancel
//             </button>
//             <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 transition-all shadow-sm">
//               {book ? "Save Changes" : "Add Book"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// // ─── Book Detail Drawer ───────────────────────────────────────────────────────
// function BookDrawer({ book, onClose, onEdit }: { book: Book; onClose: () => void; onEdit: () => void }) {
//   const p = pal(book.id);
//   const timeline = [
//     { label: "Added to library", date: book.createdAt },
//     ...(book.status !== "want-to-read" ? [{ label: "Started reading", date: "2024-03-01" }] : []),
//     ...(book.status === "completed" ? [{ label: "Finished", date: "2024-03-24" }] : []),
//   ];

//   return (
//     <div className="fixed inset-0 z-50 flex justify-end">
//       <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" onClick={onClose} />
//       <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col overflow-hidden z-10">
//         <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 flex-shrink-0">
//           <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide text-xs">Book Details</span>
//           <div className="flex items-center gap-2">
//             <button onClick={onEdit} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-all">
//               <Edit2 className="w-3 h-3" /> Edit
//             </button>
//             <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all">
//               <X className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto">
//           {/* Hero */}
//           <div className="px-6 py-8 flex items-start gap-5" style={{ background: `linear-gradient(135deg, ${p.from}12, ${p.to}08)` }}>
//             <div className="w-24 h-32 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
//               style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}>
//               <span className="text-4xl font-bold text-white/90">{book.title[0]}</span>
//             </div>
//             <div className="pt-2 min-w-0">
//               <h2 className="text-lg font-bold text-gray-900 leading-snug">{book.title}</h2>
//               <p className="text-sm text-gray-500 mt-1">{book.author}</p>
//               <div className="mt-3"><StatusBadge status={book.status} /></div>
//               <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> Added {fmtDate(book.createdAt)}
//               </p>
//             </div>
//           </div>

//           {/* Tags */}
//           {book.tags.length > 0 && (
//             <div className="px-6 py-5 border-b border-gray-50">
//               <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Tags</h3>
//               <div className="flex flex-wrap gap-1.5">
//                 {book.tags.map(tag => <TagChip key={tag} tag={tag} />)}
//               </div>
//             </div>
//           )}

//           {/* Timeline */}
//           <div className="px-6 py-5 border-b border-gray-50">
//             <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Reading Timeline</h3>
//             <div className="flex flex-col gap-4">
//               {timeline.map((ev, i) => (
//                 <div key={i} className="flex items-start gap-3">
//                   <div className="flex flex-col items-center gap-1">
//                     <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
//                       <div className="w-2 h-2 rounded-full bg-indigo-500" />
//                     </div>
//                     {i < timeline.length - 1 && <div className="w-px h-4 bg-indigo-100" />}
//                   </div>
//                   <div className="pb-1">
//                     <p className="text-sm font-medium text-gray-800">{ev.label}</p>
//                     <p className="text-xs text-gray-400 mt-0.5">{fmtDate(ev.date)}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Notes */}
//           <div className="px-6 py-5">
//             <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Notes</h3>
//             {book.notes ? (
//               <p className="text-sm text-gray-700 leading-relaxed">{book.notes}</p>
//             ) : (
//               <div className="py-8 flex flex-col items-center text-center">
//                 <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-2">
//                   <Edit2 className="w-4 h-4 text-gray-300" />
//                 </div>
//                 <p className="text-sm text-gray-400">No notes yet</p>
//                 <p className="text-xs text-gray-300 mt-1">Edit this book to add your thoughts</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Sidebar ──────────────────────────────────────────────────────────────────
// function Sidebar({ page, nav, user }: { page: Page; nav: (p: Page) => void; user: { name: string; email: string } }) {
//   const items = [
//     { id: "dashboard" as Page, label: "Dashboard", Icon: LayoutDashboard },
//     { id: "books" as Page, label: "My Library", Icon: BookOpen },
//     { id: "profile" as Page, label: "Profile", Icon: User },
//     { id: "settings" as Page, label: "Settings", Icon: Settings },
//   ];
//   return (
//     <aside className="w-60 bg-white border-r border-gray-100 flex flex-col h-full flex-shrink-0">
//       <div className="flex items-center gap-2.5 px-5 h-16 border-b border-gray-50">
//         <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
//           <BookOpen className="w-4 h-4 text-white" />
//         </div>
//         <span className="text-base font-bold text-gray-900 tracking-tight">BookNest</span>
//       </div>
//       <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
//         {items.map(({ id, label, Icon }) => {
//           const active = page === id;
//           return (
//             <button key={id} onClick={() => nav(id)}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-100 ${active ? "bg-indigo-50 text-indigo-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"}`}>
//               <Icon className={`w-4 h-4 ${active ? "text-indigo-500" : "text-gray-400"}`} />
//               {label}
//               {id === "books" && <span className={`ml-auto text-xs px-1.5 py-0.5 rounded-md ${active ? "bg-indigo-100 text-indigo-600" : "bg-gray-100 text-gray-400"}`}>
//                 {SEED_BOOKS.length}
//               </span>}
//             </button>
//           );
//         })}
//       </nav>
//       <div className="px-3 py-4 border-t border-gray-50">
//         <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => nav("profile")}>
//           <Avatar name={user.name} size="sm" />
//           <div className="flex-1 min-w-0">
//             <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
//             <p className="text-xs text-gray-400 truncate">{user.email}</p>
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// }

// // ─── TopNav ───────────────────────────────────────────────────────────────────
// function TopNav({ title, onMenu, user, nav }: { title: string; onMenu: () => void; user: { name: string }; nav: (p: Page) => void }) {
//   const notif = useDropdown();
//   const userMenu = useDropdown();

//   return (
//     <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-5 flex-shrink-0 z-10">
//       <div className="flex items-center gap-3">
//         <button onClick={onMenu} className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all">
//           <Menu className="w-4 h-4" />
//         </button>
//         <h1 className="text-base font-semibold text-gray-900">{title}</h1>
//       </div>
//       <div className="flex items-center gap-1.5">
//         <div className="hidden md:flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 w-56 mr-1">
//           <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
//           <input type="text" placeholder="Quick search..." className="bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none flex-1 min-w-0" />
//           <kbd className="text-xs text-gray-300 font-medium">⌘K</kbd>
//         </div>

//         {/* Notifications */}
//         <div className="relative" ref={notif.ref}>
//           <button onClick={() => notif.setOpen(!notif.open)} className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all relative">
//             <Bell className="w-4.5 h-4.5" />
//             <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
//           </button>
//           {notif.open && (
//             <div className="absolute right-0 top-11 z-30 bg-white border border-gray-100 rounded-2xl shadow-2xl w-80 overflow-hidden">
//               <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
//                 <span className="text-sm font-semibold text-gray-900">Notifications</span>
//                 <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Mark all read</button>
//               </div>
//               <div className="p-2">
//                 {[
//                   { icon: CheckCircle, color: "bg-green-100 text-green-500", title: "Reading goal achieved!", sub: "You completed 3 books this month — amazing!" },
//                   { icon: Clock, color: "bg-amber-100 text-amber-500", title: "Time to read", sub: "You haven't logged reading in 2 days." },
//                   { icon: BookOpen, color: "bg-indigo-100 text-indigo-500", title: "New week, new chapter", sub: "Your weekly reading digest is ready." },
//                 ].map(({ icon: Icon, color, title, sub }) => (
//                   <div key={title} className="flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
//                     <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
//                       <Icon className="w-4 h-4" />
//                     </div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-800">{title}</p>
//                       <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* User menu */}
//         <div className="relative" ref={userMenu.ref}>
//           <button onClick={() => userMenu.setOpen(!userMenu.open)} className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl hover:bg-gray-50 transition-all">
//             <Avatar name={user.name} size="sm" />
//             <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
//           </button>
//           {userMenu.open && (
//             <div className="absolute right-0 top-12 z-30 bg-white border border-gray-100 rounded-xl shadow-xl w-44 py-1 overflow-hidden">
//               <button onClick={() => { nav("profile"); userMenu.setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
//                 <User className="w-3.5 h-3.5 text-gray-400" /> Profile
//               </button>
//               <button onClick={() => { nav("settings"); userMenu.setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
//                 <Settings className="w-3.5 h-3.5 text-gray-400" /> Settings
//               </button>
//               <div className="border-t border-gray-50 my-1" />
//               <button className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2">
//                 <LogOut className="w-3.5 h-3.5" /> Sign out
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }

// // ─── Bottom Nav (mobile) ──────────────────────────────────────────────────────
// function BottomNav({ page, nav }: { page: Page; nav: (p: Page) => void }) {
//   const items = [
//     { id: "dashboard" as Page, Icon: Home, label: "Home" },
//     { id: "books" as Page, Icon: BookOpen, label: "Books" },
//     { id: "profile" as Page, Icon: User, label: "Profile" },
//     { id: "settings" as Page, Icon: Settings, label: "Settings" },
//   ];
//   return (
//     <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-sm border-t border-gray-100">
//       <div className="flex items-center justify-around px-2 py-2">
//         {items.map(({ id, Icon, label }) => {
//           const active = page === id;
//           return (
//             <button key={id} onClick={() => nav(id)} className="flex flex-col items-center gap-1 px-5 py-1">
//               <Icon className={`w-5 h-5 transition-colors ${active ? "text-indigo-600" : "text-gray-400"}`} />
//               <span className={`text-[10px] font-semibold transition-colors ${active ? "text-indigo-600" : "text-gray-400"}`}>{label}</span>
//             </button>
//           );
//         })}
//       </div>
//     </nav>
//   );
// }

// // ─── App Layout (authenticated shell) ────────────────────────────────────────
// function AppLayout({ page, nav, user, title, children }: {
//   page: Page; nav: (p: Page) => void; user: { name: string; email: string }; title: string; children: React.ReactNode;
// }) {
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   return (
//     <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
//       <div className="hidden lg:flex"><Sidebar page={page} nav={nav} user={user} /></div>

//       {/* Mobile drawer */}
//       {drawerOpen && (
//         <div className="lg:hidden fixed inset-0 z-40">
//           <div className="absolute inset-0 bg-black/20" onClick={() => setDrawerOpen(false)} />
//           <div className="relative w-64 h-full bg-white shadow-2xl">
//             <Sidebar page={page} nav={(p) => { nav(p); setDrawerOpen(false); }} user={user} />
//           </div>
//         </div>
//       )}

//       <div className="flex-1 flex flex-col overflow-hidden">
//         <TopNav title={title} onMenu={() => setDrawerOpen(true)} user={user} nav={nav} />
//         <main className="flex-1 overflow-y-auto pb-20 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//           {children}
//         </main>
//       </div>
//       <BottomNav page={page} nav={nav} />
//     </div>
//   );
// }

// // ─── Landing Page ─────────────────────────────────────────────────────────────
// function LandingPage({ nav }: { nav: (p: Page) => void }) {
//   const features = [
//     { Icon: BookOpen, title: "Track Every Book", desc: "Organize your reading list by status — want to read, currently reading, or completed.", color: "#4F46E5" },
//     { Icon: TrendingUp, title: "Reading Analytics", desc: "Visualize your reading habits with charts, streaks, and weekly activity summaries.", color: "#22C55E" },
//     { Icon: Target, title: "Annual Goals", desc: "Set a yearly reading target and watch your progress grow one book at a time.", color: "#F59E0B" },
//     { Icon: Hash, title: "Smart Tagging", desc: "Label books by genre, mood, or theme. Filter your library in seconds.", color: "#8B5CF6" },
//     { Icon: Edit2, title: "Personal Notes", desc: "Capture key ideas, highlights, and thoughts for every book you read.", color: "#06B6D4" },
//     { Icon: Shield, title: "Private & Secure", desc: "JWT-authenticated, personal and private. Your reading life stays yours.", color: "#EC4899" },
//   ];

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Nav */}
//       <header className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-12 h-16 border-b border-gray-100 bg-white/80 backdrop-blur-md">
//         <div className="flex items-center gap-2.5">
//           <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
//             <BookOpen className="w-4 h-4 text-white" />
//           </div>
//           <span className="text-base font-bold text-gray-900">BookNest</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <button onClick={() => nav("login")} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors">
//             Sign in
//           </button>
//           <button onClick={() => nav("register")} className="px-4 py-2 bg-indigo-600 text-sm font-semibold text-white rounded-xl hover:bg-indigo-700 transition-all shadow-sm">
//             Get started
//           </button>
//         </div>
//       </header>

//       {/* Hero */}
//       <section className="px-6 md:px-12 pt-20 pb-16 max-w-6xl mx-auto">
//         <div className="flex flex-col lg:flex-row items-center gap-16">
//           <div className="flex-1 text-center lg:text-left">
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium mb-6">
//               <Zap className="w-3.5 h-3.5" />
//               Your personal reading companion
//             </div>
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-6">
//               A home for every{" "}
//               <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #4F46E5 0%, #818CF8 100%)" }}>
//                 book you love
//               </span>
//             </h1>
//             <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
//               Track what you read, discover patterns in your habits, and build a library that reflects your intellectual journey.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
//               <button onClick={() => nav("register")} className="flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm hover:shadow-lg hover:-translate-y-0.5">
//                 Start for free <ArrowRight className="w-4 h-4" />
//               </button>
//               <button onClick={() => nav("login")} className="flex items-center justify-center gap-2 px-7 py-3.5 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-all">
//                 Sign in
//               </button>
//             </div>
//             <p className="text-xs text-gray-400 mt-4">Free forever · No credit card needed</p>
//           </div>

//           {/* Dashboard preview */}
//           <div className="flex-1 w-full max-w-sm lg:max-w-none">
//             <div className="relative rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)" }}>
//               <div className="p-6">
//                 <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5">
//                   <div className="flex items-center gap-2 mb-4">
//                     <div className="w-2.5 h-2.5 rounded-full bg-red-300" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-300" /><div className="w-2.5 h-2.5 rounded-full bg-green-300" />
//                     <div className="flex-1 bg-gray-100 rounded-full h-3.5 ml-1" />
//                   </div>
//                   <div className="grid grid-cols-3 gap-2 mb-4">
//                     {[["8", "Total", "#4F46E5"], ["3", "Done", "#22C55E"], ["2", "Reading", "#3B82F6"]].map(([n, l, c]) => (
//                       <div key={l} className="rounded-xl p-3 text-center" style={{ backgroundColor: `${c}10` }}>
//                         <div className="text-xl font-bold" style={{ color: c }}>{n}</div>
//                         <div className="text-xs text-gray-400 mt-0.5">{l}</div>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="space-y-2.5">
//                     {SEED_BOOKS.slice(0, 4).map(b => {
//                       const pp = pal(b.id);
//                       return (
//                         <div key={b.id} className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-50">
//                           <div className="w-6 h-8 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
//                             style={{ background: `linear-gradient(135deg, ${pp.from}, ${pp.to})` }}>{b.title[0]}</div>
//                           <div className="flex-1 min-w-0">
//                             <div className="text-xs font-semibold text-gray-800 truncate">{b.title}</div>
//                             <div className="text-[10px] text-gray-400 truncate">{b.author}</div>
//                           </div>
//                           <StatusBadge status={b.status} />
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features */}
//       <section className="px-6 md:px-12 py-20 bg-[#F8FAFC]">
//         <div className="max-w-6xl mx-auto">
//           <div className="text-center mb-14">
//             <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">Everything you need to read more intentionally</h2>
//             <p className="text-gray-500 max-w-lg mx-auto">Built for curious minds who want reading to be a meaningful, trackable part of their life.</p>
//           </div>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
//             {features.map(({ Icon, title, desc, color }) => (
//               <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
//                 <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${color}15` }}>
//                   <Icon className="w-5 h-5" style={{ color }} />
//                 </div>
//                 <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
//                 <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="px-6 md:px-12 py-20">
//         <div className="max-w-3xl mx-auto">
//           <div className="rounded-3xl p-12 text-center" style={{ background: "linear-gradient(135deg, #4F46E5, #6366F1)" }}>
//             <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Ready to build your library?</h2>
//             <p className="text-indigo-200 mb-8 max-w-md mx-auto">Join thousands of readers who organize and track their books with BookNest.</p>
//             <button onClick={() => nav("register")} className="px-8 py-3.5 bg-white text-indigo-600 text-sm font-bold rounded-xl hover:bg-indigo-50 transition-all shadow-lg">
//               Create your free account →
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="px-6 md:px-12 py-8 border-t border-gray-100">
//         <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
//           <div className="flex items-center gap-2">
//             <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
//               <BookOpen className="w-3 h-3 text-white" />
//             </div>
//             <span className="text-sm font-bold text-gray-900">BookNest</span>
//           </div>
//           <p className="text-sm text-gray-400">© 2024 BookNest. Built for readers, by readers.</p>
//           <div className="flex items-center gap-5">
//             {["Privacy", "Terms", "Support"].map(l => <button key={l} className="text-sm text-gray-400 hover:text-gray-600 transition-colors">{l}</button>)}
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// // ─── Login Page ───────────────────────────────────────────────────────────────
// function LoginPage({ nav, onLogin }: { nav: (p: Page) => void; onLogin: () => void }) {
//   const [email, setEmail] = useState("alex@example.com");
//   const [pw, setPw] = useState("password");
//   const [showPw, setShowPw] = useState(false);
//   const [remember, setRemember] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState("");

//   const submit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErr("");
//     if (!email || !pw) { setErr("Please fill in all fields."); return; }
//     setLoading(true);
//     await new Promise(r => setTimeout(r, 900));
//     setLoading(false);
//     onLogin();
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
//       <div className="w-full max-w-sm">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center gap-2.5 mb-6">
//             <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm">
//               <BookOpen className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-xl font-bold text-gray-900">BookNest</span>
//           </div>
//           <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
//           <p className="text-gray-500 mt-2 text-sm">Sign in to your reading library</p>
//         </div>

//         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
//           {err && (
//             <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm mb-5">
//               <AlertCircle className="w-4 h-4 flex-shrink-0" /> {err}
//             </div>
//           )}
//           <form onSubmit={submit} className="flex flex-col gap-5">
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email address</label>
//               <input type="email" value={email} onChange={e => setEmail(e.target.value)}
//                 className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
//                 placeholder="you@example.com" />
//             </div>
//             <div>
//               <div className="flex items-center justify-between mb-1.5">
//                 <label className="block text-sm font-semibold text-gray-700">Password</label>
//                 <button type="button" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Forgot password?</button>
//               </div>
//               <div className="relative">
//                 <input type={showPw ? "text" : "password"} value={pw} onChange={e => setPw(e.target.value)}
//                   className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
//                   placeholder="Your password" />
//                 <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
//                   {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//                 </button>
//               </div>
//             </div>
//             <button type="button" onClick={() => setRemember(!remember)} className="flex items-center gap-2.5 w-fit">
//               <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${remember ? "bg-indigo-600 border-indigo-600" : "border-gray-300"}`}>
//                 {remember && <Check className="w-3 h-3 text-white" />}
//               </div>
//               <span className="text-sm text-gray-600">Remember me for 30 days</span>
//             </button>
//             <button type="submit" disabled={loading}
//               className="w-full py-3 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-60 transition-all flex items-center justify-center gap-2 shadow-sm">
//               {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in…</> : "Sign in"}
//             </button>
//           </form>
//           <p className="text-center text-sm text-gray-500 mt-6">
//             Don&apos;t have an account?{" "}
//             <button onClick={() => nav("register")} className="text-indigo-600 font-semibold hover:text-indigo-700">Create one</button>
//           </p>
//         </div>

//         <button onClick={() => nav("landing")} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 mx-auto mt-6 transition-colors">
//           <ChevronLeft className="w-3.5 h-3.5" /> Back to home
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Register Page ────────────────────────────────────────────────────────────
// function RegisterPage({ nav, onLogin }: { nav: (p: Page) => void; onLogin: () => void }) {
//   const [form, setForm] = useState({ name: "", email: "", pw: "", confirm: "" });
//   const [showPw, setShowPw] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState("");

//   const strength = (() => {
//     let s = 0;
//     if (form.pw.length >= 8) s++;
//     if (/[A-Z]/.test(form.pw)) s++;
//     if (/[0-9]/.test(form.pw)) s++;
//     if (/[^A-Za-z0-9]/.test(form.pw)) s++;
//     return s;
//   })();

//   const strengthInfo = [
//     { label: "", color: "" },
//     { label: "Too weak", color: "#EF4444" },
//     { label: "Weak", color: "#F59E0B" },
//     { label: "Good", color: "#22C55E" },
//     { label: "Strong", color: "#22C55E" },
//   ][strength];

//   const submit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErr("");
//     if (!form.name || !form.email || !form.pw) { setErr("Please fill in all fields."); return; }
//     if (form.pw !== form.confirm) { setErr("Passwords don't match."); return; }
//     if (strength < 2) { setErr("Please use a stronger password."); return; }
//     setLoading(true);
//     await new Promise(r => setTimeout(r, 1100));
//     setLoading(false);
//     onLogin();
//   };

//   const f = (k: string, v: string) => setForm(x => ({ ...x, [k]: v }));

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
//       <div className="w-full max-w-sm">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center gap-2.5 mb-6">
//             <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm">
//               <BookOpen className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-xl font-bold text-gray-900">BookNest</span>
//           </div>
//           <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
//           <p className="text-gray-500 mt-2 text-sm">Start building your reading library today</p>
//         </div>

//         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
//           {err && (
//             <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm mb-5">
//               <AlertCircle className="w-4 h-4 flex-shrink-0" /> {err}
//             </div>
//           )}
//           <form onSubmit={submit} className="flex flex-col gap-5">
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full name</label>
//               <input value={form.name} onChange={e => f("name", e.target.value)}
//                 className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
//                 placeholder="Alex Johnson" />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email address</label>
//               <input type="email" value={form.email} onChange={e => f("email", e.target.value)}
//                 className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
//                 placeholder="you@example.com" />
//             </div>
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
//               <div className="relative">
//                 <input type={showPw ? "text" : "password"} value={form.pw} onChange={e => f("pw", e.target.value)}
//                   className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
//                   placeholder="Min. 8 characters" />
//                 <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
//                   {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//                 </button>
//               </div>
//               {form.pw && (
//                 <div className="mt-2">
//                   <div className="flex gap-1 mb-1.5">
//                     {[1, 2, 3, 4].map(i => (
//                       <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
//                         style={{ backgroundColor: i <= strength ? strengthInfo.color : "#E5E7EB" }} />
//                     ))}
//                   </div>
//                   <p className="text-xs font-medium" style={{ color: strengthInfo.color }}>{strengthInfo.label}</p>
//                 </div>
//               )}
//             </div>
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm password</label>
//               <div className="relative">
//                 <input type="password" value={form.confirm} onChange={e => f("confirm", e.target.value)}
//                   className={`w-full px-3.5 py-2.5 pr-10 rounded-xl border text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all ${form.confirm && form.pw !== form.confirm ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-indigo-400"}`}
//                   placeholder="Repeat your password" />
//                 {form.confirm && (
//                   <div className="absolute right-3 top-1/2 -translate-y-1/2">
//                     {form.pw === form.confirm
//                       ? <CheckCircle className="w-4 h-4 text-green-500" />
//                       : <AlertCircle className="w-4 h-4 text-red-400" />}
//                   </div>
//                 )}
//               </div>
//             </div>
//             <button type="submit" disabled={loading}
//               className="w-full py-3 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-60 transition-all flex items-center justify-center gap-2 shadow-sm mt-1">
//               {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account…</> : "Create account"}
//             </button>
//           </form>
//           <p className="text-center text-sm text-gray-500 mt-6">
//             Already have an account?{" "}
//             <button onClick={() => nav("login")} className="text-indigo-600 font-semibold hover:text-indigo-700">Sign in</button>
//           </p>
//         </div>

//         <button onClick={() => nav("landing")} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 mx-auto mt-6 transition-colors">
//           <ChevronLeft className="w-3.5 h-3.5" /> Back to home
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Custom Tooltip ───────────────────────────────────────────────────────────
// function ChartTip({ active, payload, label, unit }: { active?: boolean; payload?: any[]; label?: string; unit: string }) {
//   if (!active || !payload?.length) return null;
//   return (
//     <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-3 py-2">
//       <p className="text-xs text-gray-400 mb-0.5">{label}</p>
//       <p className="text-sm font-bold text-gray-900">{payload[0].value} {unit}</p>
//     </div>
//   );
// }

// // ─── Dashboard Page ───────────────────────────────────────────────────────────
// function DashboardPage({ books, nav, user }: { books: Book[]; nav: (p: Page) => void; user: { name: string } }) {
//   const total = books.length;
//   const completed = books.filter(b => b.status === "completed").length;
//   const reading = books.filter(b => b.status === "reading").length;
//   const wantToRead = books.filter(b => b.status === "want-to-read").length;
//   const goalTarget = 12;
//   const goalPct = Math.min(100, Math.round((completed / goalTarget) * 100));
//   const circumference = 2 * Math.PI * 50;
//   const recent = [...books].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       <div className="mb-8">
//         <h2 className="text-2xl font-bold text-gray-900">Good morning, {user.name.split(" ")[0]} 👋</h2>
//         <p className="text-gray-500 mt-1 text-sm">Here&apos;s your reading snapshot for this week.</p>
//       </div>

//       {/* Stats row */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//         <StatCard label="Total Books" value={total} icon={BookOpen} color="#4F46E5" />
//         <StatCard label="Want to Read" value={wantToRead} icon={Bookmark} color="#6B7280" sub="In your queue" />
//         <StatCard label="Reading" value={reading} icon={Clock} color="#3B82F6" sub="In progress" />
//         <StatCard label="Completed" value={completed} icon={CheckCircle} color="#22C55E" sub="Books finished" />
//       </div>

//       {/* Charts row */}
//       <div className="grid lg:grid-cols-3 gap-6 mb-6">
//         {/* Activity chart */}
//         <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h3 className="font-semibold text-gray-900">Reading Activity</h3>
//               <p className="text-xs text-gray-400 mt-0.5">Pages read this week</p>
//             </div>
//             <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-semibold">
//               <TrendingUp className="w-3 h-3" /> +12%
//             </span>
//           </div>
//           <ResponsiveContainer width="100%" height={188}>
//             <AreaChart data={ACTIVITY} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
//               <defs>
//                 <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.12} />
//                   <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
//               <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
//               <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
//               <Tooltip content={<ChartTip unit="pages" />} />
//               <Area type="monotone" dataKey="pages" stroke="#4F46E5" strokeWidth={2.5} fill="url(#grad)"
//                 dot={{ fill: "#4F46E5", r: 3.5, strokeWidth: 0 }} activeDot={{ r: 5, strokeWidth: 0 }} />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Reading goal */}
//         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h3 className="font-semibold text-gray-900">Reading Goal</h3>
//               <p className="text-xs text-gray-400 mt-0.5">2024 Annual Target</p>
//             </div>
//             <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center">
//               <Target className="w-4 h-4 text-amber-500" />
//             </div>
//           </div>
//           <div className="flex items-center justify-center flex-1 my-4">
//             <div className="relative w-36 h-36">
//               <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
//                 <circle cx="60" cy="60" r="50" fill="none" stroke="#F3F4F6" strokeWidth="10" />
//                 <circle cx="60" cy="60" r="50" fill="none" stroke="#4F46E5" strokeWidth="10"
//                   strokeDasharray={circumference}
//                   strokeDashoffset={circumference * (1 - goalPct / 100)}
//                   strokeLinecap="round"
//                   style={{ transition: "stroke-dashoffset 0.7s ease" }}
//                 />
//               </svg>
//               <div className="absolute inset-0 flex flex-col items-center justify-center">
//                 <span className="text-3xl font-extrabold text-gray-900">{goalPct}%</span>
//                 <span className="text-xs text-gray-400">complete</span>
//               </div>
//             </div>
//           </div>
//           <div className="mt-auto">
//             <div className="flex items-center justify-between text-sm mb-2">
//               <span className="text-gray-500">{completed} of {goalTarget} books</span>
//               <span className="text-indigo-600 font-semibold">{goalTarget - completed} to go</span>
//             </div>
//             <ProgressBar value={completed} max={goalTarget} color="#4F46E5" />
//           </div>
//         </div>
//       </div>

//       {/* Bottom row */}
//       <div className="grid lg:grid-cols-3 gap-6">
//         {/* Recent books */}
//         <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//           <div className="flex items-center justify-between mb-5">
//             <h3 className="font-semibold text-gray-900">Recent Books</h3>
//             <button onClick={() => nav("books")} className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1 transition-colors">
//               View all <ChevronRight className="w-3.5 h-3.5" />
//             </button>
//           </div>
//           <div className="flex flex-col gap-1">
//             {recent.map(b => (
//               <div key={b.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
//                 <BookCover id={b.id} title={b.title} size="sm" />
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold text-gray-900 truncate">{b.title}</p>
//                   <p className="text-xs text-gray-400 mt-0.5 truncate">{b.author}</p>
//                 </div>
//                 <StatusBadge status={b.status} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Monthly bar */}
//         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//           <h3 className="font-semibold text-gray-900 mb-1">Books per Month</h3>
//           <p className="text-xs text-gray-400 mb-6">Completed books, 2024</p>
//           <ResponsiveContainer width="100%" height={188}>
//             <BarChart data={MONTHLY} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
//               <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
//               <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
//               <Tooltip content={<ChartTip unit="books" />} />
//               <Bar dataKey="books" fill="#4F46E5" radius={[5, 5, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Books Page ───────────────────────────────────────────────────────────────
// function BooksPage({ books, onAdd, onEdit, onDelete, onView }: {
//   books: Book[];
//   onAdd: () => void;
//   onEdit: (b: Book) => void;
//   onDelete: (id: string) => void;
//   onView: (b: Book) => void;
// }) {
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState<BookStatus | "all">("all");
//   const [tagFilter, setTagFilter] = useState("all");
//   const [view, setView] = useState<ViewMode>("grid");

//   const allTags = Array.from(new Set(books.flatMap(b => b.tags)));
//   const filtered = books.filter(b => {
//     const q = search.toLowerCase();
//     const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
//     const matchS = statusFilter === "all" || b.status === statusFilter;
//     const matchT = tagFilter === "all" || b.tags.includes(tagFilter);
//     return matchQ && matchS && matchT;
//   });

//   const isEmpty = !search && statusFilter === "all" && tagFilter === "all";

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
//         <div>
//           <h2 className="text-xl font-bold text-gray-900">My Library</h2>
//           <p className="text-sm text-gray-400 mt-0.5">{books.length} book{books.length !== 1 ? "s" : ""} in your collection</p>
//         </div>
//         <button onClick={onAdd}
//           className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm self-start sm:self-auto">
//           <Plus className="w-4 h-4" /> Add Book
//         </button>
//       </div>

//       {/* Filters bar */}
//       <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-6">
//         <div className="relative max-w-xs w-full">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//           <input value={search} onChange={e => setSearch(e.target.value)}
//             placeholder="Search books or authors..."
//             className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all bg-white" />
//         </div>
//         <div className="flex items-center gap-2 flex-wrap">
//           {(["all", "want-to-read", "reading", "completed"] as const).map(s => (
//             <button key={s} onClick={() => setStatusFilter(s)}
//               className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${statusFilter === s ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700"}`}>
//               {s === "all" ? "All" : statusLabel(s)}
//             </button>
//           ))}
//           {allTags.length > 0 && (
//             <select value={tagFilter} onChange={e => setTagFilter(e.target.value)}
//               className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer">
//               <option value="all">All Tags</option>
//               {allTags.map(t => <option key={t} value={t}>#{t}</option>)}
//             </select>
//           )}
//         </div>
//         <div className="flex items-center bg-gray-100 rounded-xl p-1 ml-auto">
//           {(["grid", "list"] as const).map(v => (
//             <button key={v} onClick={() => setView(v)}
//               className={`w-8 h-7 rounded-lg flex items-center justify-center transition-all ${view === v ? "bg-white shadow-sm text-indigo-600" : "text-gray-400 hover:text-gray-600"}`}>
//               {v === "grid" ? <Grid className="w-3.5 h-3.5" /> : <List className="w-3.5 h-3.5" />}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Content */}
//       {filtered.length === 0 ? (
//         <div className="flex flex-col items-center justify-center py-28 text-center">
//           <div className="w-20 h-20 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-5">
//             <BookOpen className="w-10 h-10 text-indigo-200" />
//           </div>
//           <h3 className="text-lg font-bold text-gray-900 mb-2">{isEmpty ? "No books yet" : "No books found"}</h3>
//           <p className="text-gray-400 text-sm max-w-xs mb-7">
//             {isEmpty ? "Start building your library. Add your first book to get going." : "Try adjusting your search or filters."}
//           </p>
//           {isEmpty && (
//             <button onClick={onAdd} className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm">
//               <Plus className="w-4 h-4" /> Add your first book
//             </button>
//           )}
//         </div>
//       ) : view === "grid" ? (
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//           {filtered.map(b => <BookCard key={b.id} book={b} onEdit={() => onEdit(b)} onDelete={() => onDelete(b.id)} onView={() => onView(b)} />)}
//         </div>
//       ) : (
//         <div className="flex flex-col gap-2">
//           {filtered.map(b => <BookListItem key={b.id} book={b} onEdit={() => onEdit(b)} onDelete={() => onDelete(b.id)} onView={() => onView(b)} />)}
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── Profile Page ─────────────────────────────────────────────────────────────
// function ProfilePage({ books, user, onLogout }: { books: Book[]; user: { name: string; email: string }; onLogout: () => void }) {
//   const completed = books.filter(b => b.status === "completed").length;
//   const reading = books.filter(b => b.status === "reading").length;
//   const wantToRead = books.filter(b => b.status === "want-to-read").length;

//   return (
//     <div className="p-6 max-w-2xl mx-auto">
//       {/* Profile card */}
//       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
//         <div className="h-24" style={{ background: "linear-gradient(135deg, #4F46E5, #818CF8)" }} />
//         <div className="px-6 pb-6">
//           <div className="-mt-10 mb-4">
//             <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white text-2xl font-bold shadow-xl border-4 border-white">
//               {user.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
//             </div>
//           </div>
//           <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
//           <p className="text-gray-400 text-sm mt-0.5">{user.email}</p>
//           <div className="flex items-center gap-1.5 mt-2">
//             <div className="w-2 h-2 rounded-full bg-green-400" />
//             <span className="text-xs text-gray-400 font-medium">Active reader</span>
//           </div>
//         </div>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-4 gap-3 mb-5">
//         {[["Total", books.length, "#4F46E5"], ["Done", completed, "#22C55E"], ["Reading", reading, "#3B82F6"], ["Queued", wantToRead, "#6B7280"]].map(([l, v, c]) => (
//           <div key={l as string} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
//             <div className="text-2xl font-extrabold mb-0.5" style={{ color: c as string }}>{v}</div>
//             <div className="text-xs text-gray-400 font-medium">{l}</div>
//           </div>
//         ))}
//       </div>

//       {/* Progress bars */}
//       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
//         <h3 className="font-semibold text-gray-900 mb-5">Reading Breakdown</h3>
//         {[
//           { label: "Completed", value: completed, color: "#22C55E" },
//           { label: "Currently Reading", value: reading, color: "#3B82F6" },
//           { label: "Want to Read", value: wantToRead, color: "#9CA3AF" },
//         ].map(({ label, value, color }) => (
//           <div key={label} className="mb-4 last:mb-0">
//             <div className="flex items-center justify-between text-sm mb-1.5">
//               <span className="text-gray-600 font-medium">{label}</span>
//               <span className="text-gray-900 font-semibold">{value} books</span>
//             </div>
//             <ProgressBar value={value} max={books.length || 1} color={color} />
//           </div>
//         ))}
//       </div>

//       {/* Actions */}
//       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//         {[
//           { Icon: User, label: "Edit Profile", sub: "Update your name and bio", danger: false },
//           { Icon: Shield, label: "Change Password", sub: "Update your account password", danger: false },
//         ].map(({ Icon, label, sub }) => (
//           <button key={label} className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
//             <div className="flex items-center gap-3">
//               <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
//                 <Icon className="w-4 h-4 text-gray-500" />
//               </div>
//               <div className="text-left">
//                 <p className="text-sm font-semibold text-gray-800">{label}</p>
//                 <p className="text-xs text-gray-400">{sub}</p>
//               </div>
//             </div>
//             <ChevronRight className="w-4 h-4 text-gray-300" />
//           </button>
//         ))}
//         <button onClick={onLogout} className="w-full flex items-center justify-between px-6 py-4 hover:bg-red-50 transition-colors">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center">
//               <LogOut className="w-4 h-4 text-red-400" />
//             </div>
//             <div className="text-left">
//               <p className="text-sm font-semibold text-red-500">Sign Out</p>
//               <p className="text-xs text-red-300">Log out of your account</p>
//             </div>
//           </div>
//           <ChevronRight className="w-4 h-4 text-red-200" />
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Settings Page ────────────────────────────────────────────────────────────
// function SettingsPage() {
//   const [tab, setTab] = useState("account");
//   const [theme, setTheme] = useState("light");
//   const [notifs, setNotifs] = useState({ reminders: true, goals: true, digest: false, tips: false });
//   const [saved, setSaved] = useState(false);

//   const save = async () => {
//     await new Promise(r => setTimeout(r, 500));
//     setSaved(true);
//     setTimeout(() => setSaved(false), 2200);
//   };

//   const Toggle = ({ on, toggle }: { on: boolean; toggle: () => void }) => (
//     <button onClick={toggle}
//       className={`relative w-10 h-6 rounded-full flex-shrink-0 transition-all duration-200 ${on ? "bg-indigo-600" : "bg-gray-200"}`}>
//       <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200 ${on ? "left-5" : "left-1"}`} />
//     </button>
//   );

//   return (
//     <div className="p-6 max-w-2xl mx-auto">
//       <div className="mb-6">
//         <h2 className="text-xl font-bold text-gray-900">Settings</h2>
//         <p className="text-sm text-gray-400 mt-0.5">Manage your account and preferences</p>
//       </div>

//       <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit overflow-x-auto">
//         {[["account", "Account"], ["appearance", "Appearance"], ["password", "Password"], ["notifications", "Notifications"]].map(([id, label]) => (
//           <button key={id} onClick={() => setTab(id)}
//             className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${tab === id ? "bg-white shadow-sm text-indigo-600" : "text-gray-500 hover:text-gray-700"}`}>
//             {label}
//           </button>
//         ))}
//       </div>

//       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//         {tab === "account" && (
//           <div className="p-6 flex flex-col gap-5">
//             {[["Full Name", "Alex Johnson", "text"], ["Email Address", "alex@example.com", "email"]].map(([label, val, type]) => (
//               <div key={label}>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
//                 <input type={type} defaultValue={val}
//                   className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all" />
//               </div>
//             ))}
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1.5">Bio</label>
//               <textarea rows={3} placeholder="A few words about your reading life..."
//                 className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all resize-none" />
//             </div>
//             <button onClick={save}
//               className={`self-start flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${saved ? "bg-green-500 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}>
//               {saved ? <><CheckCircle className="w-4 h-4" /> Saved!</> : "Save Changes"}
//             </button>
//           </div>
//         )}

//         {tab === "appearance" && (
//           <div className="p-6">
//             <h3 className="text-sm font-semibold text-gray-700 mb-4">Color Theme</h3>
//             <div className="grid grid-cols-3 gap-4 mb-6">
//               {[
//                 { id: "light", label: "Light", bg: "bg-white" },
//                 { id: "dark", label: "Dark", bg: "bg-gray-900" },
//                 { id: "system", label: "System", bg: "bg-gradient-to-r from-white to-gray-900" },
//               ].map(({ id, label, bg }) => (
//                 <button key={id} onClick={() => setTheme(id)}
//                   className={`rounded-xl overflow-hidden border-2 transition-all ${theme === id ? "border-indigo-500 shadow-md" : "border-gray-200"}`}>
//                   <div className={`h-16 ${bg}`} />
//                   <div className="px-3 py-2 text-xs font-semibold text-gray-700 bg-white border-t border-gray-100">{label}</div>
//                 </button>
//               ))}
//             </div>
//             <h3 className="text-sm font-semibold text-gray-700 mb-3">Reading Goal</h3>
//             <div className="flex items-center gap-3">
//               <input type="number" defaultValue={12} min={1} max={100}
//                 className="w-24 px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all" />
//               <span className="text-sm text-gray-500">books per year</span>
//             </div>
//           </div>
//         )}

//         {tab === "password" && (
//           <div className="p-6 flex flex-col gap-5">
//             {[["Current Password", "Enter your current password"], ["New Password", "Min. 8 characters"], ["Confirm New Password", "Repeat your new password"]].map(([label, ph]) => (
//               <div key={label}>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
//                 <input type="password" placeholder={ph}
//                   className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all" />
//               </div>
//             ))}
//             <button onClick={save}
//               className={`self-start flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${saved ? "bg-green-500 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}>
//               {saved ? <><CheckCircle className="w-4 h-4" /> Updated!</> : "Update Password"}
//             </button>
//           </div>
//         )}

//         {tab === "notifications" && (
//           <div className="p-6">
//             {[
//               { key: "reminders", label: "Reading reminders", desc: "Get nudged when you haven't logged reading in a few days" },
//               { key: "goals", label: "Goal milestones", desc: "Celebrate when you hit your reading targets" },
//               { key: "digest", label: "Weekly digest", desc: "A summary of your reading activity every Sunday" },
//               { key: "tips", label: "Reading tips", desc: "Occasional tips to help you read more consistently" },
//             ].map(({ key, label, desc }) => (
//               <div key={key} className="flex items-start justify-between gap-4 py-4 border-b border-gray-50 last:border-0">
//                 <div>
//                   <p className="text-sm font-semibold text-gray-800">{label}</p>
//                   <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
//                 </div>
//                 <Toggle on={notifs[key as keyof typeof notifs]} toggle={() => setNotifs(n => ({ ...n, [key]: !n[key as keyof typeof n] }))} />
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── Error Pages ──────────────────────────────────────────────────────────────
// function ErrorPage({ type, nav }: { type: "404" | "expired"; nav: (p: Page) => void }) {
//   const cfg = {
//     "404": { code: "404", icon: AlertCircle, color: "#6B7280", title: "Page not found", desc: "The page you're looking for doesn't exist or has been moved." },
//     expired: { code: "401", icon: Clock, color: "#F59E0B", title: "Session expired", desc: "Your session expired for security. Please sign in again to continue." },
//   }[type];
//   const { code, icon: Icon, color, title, desc } = cfg;
//   return (
//     <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
//       <div className="text-center max-w-sm">
//         <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: `${color}15` }}>
//           <Icon className="w-9 h-9" style={{ color }} />
//         </div>
//         <div className="text-7xl font-black mb-4 tracking-tight" style={{ color: `${color}30` }}>{code}</div>
//         <h1 className="text-2xl font-bold text-gray-900 mb-3">{title}</h1>
//         <p className="text-gray-500 text-sm mb-8 leading-relaxed">{desc}</p>
//         <div className="flex flex-col sm:flex-row gap-3 justify-center">
//           <button onClick={() => nav("landing")} className="px-6 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm">
//             Go to Home
//           </button>
//           <button onClick={() => nav("login")} className="px-6 py-2.5 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-all">
//             Sign in
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── App ──────────────────────────────────────────────────────────────────────
// export default function App() {
//   const [page, setPage] = useState<Page>("landing");
//   const [auth, setAuth] = useState(false);
//   const [books, setBooks] = useState<Book[]>(SEED_BOOKS);
//   const [toasts, setToasts] = useState<Toast[]>([]);
//   const [modal, setModal] = useState(false);
//   const [editBook, setEditBook] = useState<Book | null>(null);
//   const [drawerBook, setDrawerBook] = useState<Book | null>(null);

//   const user = { name: "Alex Johnson", email: "alex@example.com" };

//   const toast = (kind: ToastKind, message: string) => {
//     const id = uid();
//     setToasts(t => [...t, { id, kind, message }]);
//     setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4200);
//   };

//   const removeToast = (id: string) => setToasts(t => t.filter(x => x.id !== id));

//   const login = () => { setAuth(true); setPage("dashboard"); toast("success", "Welcome back, Alex! 👋"); };
//   const logout = () => { setAuth(false); setPage("landing"); toast("info", "You've been signed out."); };

//   const openAdd = () => { setEditBook(null); setModal(true); };
//   const openEdit = (b: Book) => { setEditBook(b); setModal(true); setDrawerBook(null); };
//   const closeModal = () => { setModal(false); setEditBook(null); };

//   const saveBook = (d: BookForm, id?: string) => {
//     const tags = d.tags.split(",").map(t => t.trim()).filter(Boolean);
//     if (id) {
//       setBooks(bs => bs.map(b => b.id === id ? { ...b, ...d, tags } : b));
//       toast("success", "Book updated!");
//     } else {
//       const nb: Book = { id: uid(), title: d.title, author: d.author, tags, status: d.status, createdAt: new Date().toISOString().split("T")[0], notes: d.notes };
//       setBooks(bs => [nb, ...bs]);
//       toast("success", `"${d.title}" added to your library!`);
//     }
//     closeModal();
//   };

//   const deleteBook = (id: string) => {
//     const b = books.find(x => x.id === id);
//     setBooks(bs => bs.filter(x => x.id !== id));
//     setDrawerBook(null);
//     toast("error", `"${b?.title}" removed.`);
//   };

//   const nav = (p: Page) => setPage(p);

//   const TITLES: Partial<Record<Page, string>> = {
//     dashboard: "Dashboard",
//     books: "My Library",
//     profile: "Profile",
//     settings: "Settings",
//   };

//   const protected_ = ["dashboard", "books", "profile", "settings"].includes(page);

//   // Render
//   if (!auth && protected_) {
//     return (
//       <>
//         <LoginPage nav={nav} onLogin={login} />
//         <ToastContainer toasts={toasts} remove={removeToast} />
//       </>
//     );
//   }

//   if (page === "404" || page === "expired") {
//     return <ErrorPage type={page} nav={nav} />;
//   }

//   if (!auth) {
//     return (
//       <>
//         {page === "landing" && <LandingPage nav={nav} />}
//         {page === "login" && <LoginPage nav={nav} onLogin={login} />}
//         {page === "register" && <RegisterPage nav={nav} onLogin={login} />}
//         <ToastContainer toasts={toasts} remove={removeToast} />
//       </>
//     );
//   }

//   return (
//     <>
//       <AppLayout page={page} nav={nav} user={user} title={TITLES[page] ?? "BookNest"}>
//         {page === "dashboard" && <DashboardPage books={books} nav={nav} user={user} />}
//         {page === "books" && (
//           <BooksPage
//             books={books}
//             onAdd={openAdd}
//             onEdit={openEdit}
//             onDelete={deleteBook}
//             onView={b => setDrawerBook(b)}
//           />
//         )}
//         {page === "profile" && <ProfilePage books={books} user={user} onLogout={logout} />}
//         {page === "settings" && <SettingsPage />}
//       </AppLayout>

//       {modal && <BookModal book={editBook} onClose={closeModal} onSave={saveBook} />}
//       {drawerBook && <BookDrawer book={drawerBook} onClose={() => setDrawerBook(null)} onEdit={() => openEdit(drawerBook)} />}

//       {/* Mobile FAB */}
//       {page === "books" && (
//         <button onClick={openAdd}
//           className="lg:hidden fixed bottom-[76px] right-5 z-20 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-indigo-700 transition-all active:scale-95">
//           <Plus className="w-6 h-6" />
//         </button>
//       )}

//       <ToastContainer toasts={toasts} remove={removeToast} />
//     </>
//   );
// }
