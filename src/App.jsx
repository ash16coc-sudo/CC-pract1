import { useState, useEffect } from 'react';

// ⚠️ REPLACE 'YOUR_COMPUTER_IP' WITH YOUR IP (e.g., 'http://192.168.1')
const SERVER_URL = 'http://10.49.7.189:5000/api/users';

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [status, setStatus] = useState('');

  const loadUsers = async () => {
    try {
      const response = await fetch(SERVER_URL);
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setStatus('❌ Cannot reach server. Check Wi-Fi and IP address.');
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Saving...');
    try {
      const response = await fetch(SERVER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setForm({ name: '', email: '', phone: '' });
        setStatus('✅ Saved to Private Cloud!');
        loadUsers();
      }
    } catch (err) {
      setStatus('❌ Failed to save data.');
    }
  };

  return (
    <div style={{ maxWidth: '450px', margin: '20px auto', padding: '15px', fontFamily: 'sans-serif' }}>
      <h2>☁️ My Private Cloud</h2>
      {status && <p style={{ fontWeight: 'bold' }}>{status}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="text"
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input
          type="tel"
          placeholder="Enter Phone (Optional)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <button
          type="submit"
          style={{ padding: '12px', fontSize: '16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px' }}
        >
          Upload Info to Cloud
        </button>
      </form>

      <hr style={{ margin: '25px 0' }} />

      <h3>Saved Records ({users.length})</h3>
      {users.map((user) => (
        <div key={user.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '6px', marginBottom: '10px' }}>
          <strong>{user.name}</strong>
          <div>Email: {user.email}</div>
          <div>Phone: {user.phone}</div>
          <small style={{ color: '#666' }}>Saved: {user.savedAt}</small>
        </div>
      ))}
    </div>
  );
}
