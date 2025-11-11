import { useState, useEffect } from 'react';

type Campus = { id:string; name:string; contacts:string; curriculum:string; tutors:string[] };

export default function Login() {
  const [password, setPassword] = useState('');
  const [campus, setCampus] = useState('');
  const [tutor, setTutor] = useState('');
  const [tutors, setTutors] = useState<string[]>([]);
  const [campuses, setCampuses] = useState<Campus[]>([]);

  useEffect(() => {
    try {
      const raw = process.env.NEXT_PUBLIC_CAMPUSES_JSON || '[]';
      const list: Campus[] = JSON.parse(raw);
      setCampuses(list);
      if (list[0]) {
        setCampus(list[0].id);
        setTutors(list[0].tutors || []);
        setTutor((list[0].tutors || [])[0] || '');
      }
    } catch {}
  }, []);

  const submit = async (e: any) => {
    e.preventDefault();
    const res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password, campus, tutor })});
    const j = await res.json();
    if (j.ok) {
      localStorage.setItem('st_campus', campus);
      localStorage.setItem('st_tutor', tutor);
      location.href = '/';
    } else alert(j.error || 'Login failed');
  };

  const onCampus = (id: string) => {
    setCampus(id);
    const c = campuses.find(x => x.id === id);
    const t = c?.tutors || [];
    setTutors(t);
    setTutor(t[0] || '');
  };

  return (
    <div className="min-h-screen grid place-items-center bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <form onSubmit={submit} className="w-[min(90vw,400px)] rounded-xl p-5 bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800">
        <h1 className="text-lg font-semibold mb-4">Tutor Login</h1>
        <label className="block text-sm mb-1">Campus</label>
        <select className="w-full mb-3 rounded border bg-transparent p-2" value={campus} onChange={(e) => onCampus(e.target.value)}>
          {campuses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <label className="block text-sm mb-1">Tutor</label>
        <select className="w-full mb-3 rounded border bg-transparent p-2" value={tutor} onChange={(e) => setTutor(e.target.value)}>
          {tutors.map(t => <option key={t} value={t}>{t}</option>)}
        </select>

        <label className="block text-sm mb-1">Centre Password</label>
        <input className="w-full mb-4 rounded border bg-transparent p-2" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••" />
        <button className="w-full rounded bg-orange-600 text-white py-2 font-medium">Enter</button>
      </form>
    </div>
  );
}
