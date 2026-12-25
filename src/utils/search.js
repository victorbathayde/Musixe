import { mockCourses, mockTeachers, mockBlogPosts } from "../data/mockData";

// Ignora maiúsculas e acentos: "violao" encontra "Violão"
export const normalizeText = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const matchesSearch = (query, fields) => {
  const haystack = normalizeText(fields.filter(Boolean).join(" "));
  return normalizeText(query).split(/\s+/).every((word) => haystack.includes(word));
};

export const searchContent = (query) => {
  if (!query.trim()) return [];

  const courses = mockCourses
    .filter((c) => matchesSearch(query, [c.title, c.description, c.instrument, c.technique, c.level]))
    .map((c) => ({ id: c.id, type: "Curso", title: c.title, path: `/curso/${c.id}` }));

  const lessons = mockCourses.flatMap((c) =>
    c.lessons
      .filter((l) => matchesSearch(query, [l.title, l.summary, ...l.assuntos]))
      .map((l) => ({ id: l.id, type: "Aula", title: l.title, path: `/aula/${l.id}` }))
  );

  const teachers = mockTeachers
    .filter((t) => matchesSearch(query, [t.name, t.specialty, ...t.instruments]))
    .map((t) => ({ id: t.id, type: "Professor(a)", title: t.name, path: `/professor/${t.id}` }));

  const posts = mockBlogPosts
    .filter((p) => matchesSearch(query, [p.title, p.summary, ...p.tags]))
    .map((p) => ({ id: p.id, type: "Artigo", title: p.title, path: `/explorar/blog/${p.id}` }));

  return [...courses, ...lessons, ...teachers, ...posts];
};
