import React, { useState } from 'react';
import {
  Plus,
  Search,
  Trash2,
  Edit3,
  Phone,
  Mail,
  MapPin,
  Download,
  Upload,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Users,
  Wallet,
  Bell,
  Check,
  X,
  Shield,
  UserCheck,
  KeyRound,
  UserPlus
} from 'lucide-react';
import {
  getEmployeeLevel,
  type CustomerRecord,
  type EmployeeRecord,
  type FinanceRecord,
  type DocumentRecord,
  type NotificationItem,
  type ProjectItem,
  type SystemUser,
  type TeamLevel,
  type AccountRole
} from './types';

function getInitials(name: string) {
  const cleaned = name.replace(/\(.*?\)/g, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SW';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/* ============================================================================
   1. CUSTOMERS MANAGEMENT (គ្រប់គ្រងអតិថិជន)
   ============================================================================ */
export function CustomersView({
  customers,
  projects,
  onSave,
  showToast
}: {
  customers: CustomerRecord[];
  projects: ProjectItem[];
  onSave: (next: CustomerRecord[]) => void;
  showToast: (msg: string) => void;
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<CustomerRecord, 'id'>>({
    name: '',
    phone: '',
    email: '',
    location: 'Phnom Penh',
    projectName: projects[0]?.title || 'Modern Villa',
    totalBudget: 85000,
    status: 'Active',
    joinedDate: new Date().toISOString().slice(0, 10),
    notes: ''
  });

  const filtered = customers.filter((c) => {
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q) ||
      c.projectName.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    if (editingId !== null) {
      const next = customers.map((c) => (c.id === editingId ? { ...form, id: editingId } : c));
      onSave(next);
      showToast('បានកែប្រែព័ត៌មានអតិថិជនដោយជោគជ័យ!');
    } else {
      const next = [{ ...form, id: Date.now() }, ...customers];
      onSave(next);
      showToast('បានបន្ថែមអតិថិជនថ្មី!');
    }
    setShowForm(false);
    setEditingId(null);
    setForm({
      name: '',
      phone: '',
      email: '',
      location: 'Phnom Penh',
      projectName: projects[0]?.title || 'Modern Villa',
      totalBudget: 85000,
      status: 'Active',
      joinedDate: new Date().toISOString().slice(0, 10),
      notes: ''
    });
  };

  const handleEdit = (c: CustomerRecord) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      phone: c.phone,
      email: c.email,
      location: c.location,
      projectName: c.projectName,
      totalBudget: c.totalBudget,
      status: c.status,
      joinedDate: c.joinedDate,
      notes: c.notes || ''
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">គ្រប់គ្រងអតិថិជន (Customers)</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            កត់ត្រា តាមដានព័ត៌មានទំនាក់ទំនង និងទំហំថវិកាគម្រោងរបស់អតិថិជនទាំងអស់
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setShowForm((prev) => !prev);
          }}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{showForm ? 'បិទទម្រង់' : 'បន្ថែមអតិថិជនថ្មី'}</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 grid grid-cols-3 gap-4"
        >
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ឈ្មោះអតិថិជន *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="ឧ. លោក សុខ វិបុល"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">លេខទូរស័ព្ទ *</label>
            <input
              type="text"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+855 12 345 678"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">អ៊ីមែល</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="client@example.com"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ទីតាំងគម្រោង</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">គម្រោងដែលជ្រើសរើស</label>
            <input
              type="text"
              value={form.projectName}
              onChange={(e) => setForm({ ...form, projectName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ថវិកាសរុប ($ USD)</label>
            <input
              type="number"
              value={form.totalBudget}
              onChange={(e) => setForm({ ...form, totalBudget: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ស្ថានភាព</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as CustomerRecord['status'] })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="Active">Active (កំពុងដំណើរការ)</option>
              <option value="Lead">Lead (កំពុងពិភាក្សា)</option>
              <option value="Completed">Completed (បញ្ចប់គម្រោង)</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-xs text-slate-400 mb-1.5">កំណត់ចំណាំ</label>
            <input
              type="text"
              value={form.notes || ''}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="ព័ត៌មានបន្ថែមអំពីតម្រូវការរបស់អតិថិជន..."
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="col-span-3 flex justify-end gap-2 pt-2">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs font-semibold cursor-pointer"
            >
              {editingId ? 'រក្សាទុកការកែប្រែ' : 'រក្សាទុកអតិថិជន'}
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ស្វែងរកឈ្មោះ ទូរស័ព្ទ ឬទីតាំង..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg">
          {['All', 'Active', 'Lead', 'Completed'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                statusFilter === st ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold' : 'text-slate-300 hover:text-[#F7CE5B]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <Users className="w-10 h-10 text-slate-600 mx-auto" />
            <div className="text-sm font-semibold text-slate-300">មិនមានទិន្នន័យអតិថិជនត្រូវតាមការស្វែងរកទេ</div>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
              }}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white cursor-pointer"
            >
              បង្ហាញទាំងអស់
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#050A17]/80 text-[#E9C97B] border-b border-[#D4A738]/25">
                <tr>
                  <th className="py-3 px-4 font-semibold">អតិថិជន</th>
                  <th className="py-3 px-4 font-semibold">ទំនាក់ទំនង</th>
                  <th className="py-3 px-4 font-semibold">គម្រោង & ទីតាំង</th>
                  <th className="py-3 px-4 font-semibold text-right">ថវិកាសរុប</th>
                  <th className="py-3 px-4 font-semibold">ស្ថានភាព</th>
                  <th className="py-3 px-4 font-semibold text-right">សកម្មភាព</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-800/35 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 font-bold text-[11px] flex items-center justify-center shrink-0">
                          {getInitials(c.name)}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{c.name}</div>
                          {c.notes && <div className="text-[11px] text-slate-400 truncate max-w-[220px]">{c.notes}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-300 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-mono tabular-nums">
                        <Phone className="w-3 h-3 text-slate-500" />
                        <span>{c.phone}</span>
                      </div>
                      {c.email && (
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <Mail className="w-3 h-3 text-slate-500" />
                          <span>{c.email}</span>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-200">{c.projectName}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        <span>{c.location}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white tabular-nums">
                      ${Number(c.totalBudget).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                          c.status === 'Active'
                            ? 'text-emerald-400'
                            : c.status === 'Lead'
                            ? 'text-amber-400'
                            : 'text-sky-400'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{c.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleEdit(c)}
                          className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                          title="កែប្រែ"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onSave(customers.filter((item) => item.id !== c.id));
                            showToast('បានលុបអតិថិជន!');
                          }}
                          className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                          title="លុប"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   2. MANAGERS & STAFF MANAGEMENT (គ្រប់គ្រងអ្នកគ្រប់គ្រង និង បុគ្គលិក)
   ============================================================================ */
export function EmployeesView({
  employees,
  projects,
  users = [],
  currentRole = 'admin',
  onSave,
  onCreateUser,
  onUpdateUser,
  onDeleteUser,
  showToast,
  showError
}: {
  employees: EmployeeRecord[];
  projects: ProjectItem[];
  users?: SystemUser[];
  currentRole?: AccountRole;
  onSave: (next: EmployeeRecord[]) => void;
  onCreateUser?: (payload: {
    username: string;
    name: string;
    password: string;
    role: 'manager' | 'staff';
    department?: string;
  }) => Promise<SystemUser>;
  onUpdateUser?: (
    id: string,
    payload: Partial<{
      name: string;
      role: 'manager' | 'staff';
      department: string;
      active: boolean;
      password: string;
    }>
  ) => Promise<SystemUser>;
  onDeleteUser?: (id: string) => Promise<void>;
  showToast: (msg: string) => void;
  showError?: (msg: string) => void;
}) {
  const canManageTeam = currentRole === 'admin' || currentRole === 'manager';
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | TeamLevel>('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [createAccount, setCreateAccount] = useState(false);
  const [accountUsername, setAccountUsername] = useState('');
  const [accountPassword, setAccountPassword] = useState('');
  const [accountRole, setAccountRole] = useState<'manager' | 'staff'>('staff');
  const [submitting, setSubmitting] = useState(false);

  // Standalone user account form / password reset state
  const [showAccountForm, setShowAccountForm] = useState(false);
  const [newAccForm, setNewAccForm] = useState({
    name: '',
    username: '',
    password: '',
    role: 'staff' as 'manager' | 'staff',
    department: 'Management'
  });
  const [resetPwUserId, setResetPwUserId] = useState<string | null>(null);
  const [resetPwValue, setResetPwValue] = useState('');

  const [form, setForm] = useState<Omit<EmployeeRecord, 'id'>>({
    name: '',
    positionLevel: 'Staff',
    role: '',
    department: 'Engineering',
    phone: '',
    email: '',
    assignedProject: projects[0]?.title || 'Modern Villa',
    salaryUsd: 1200,
    status: 'Active',
    joinedDate: new Date().toISOString().slice(0, 10)
  });

  const openAddForm = (level: TeamLevel) => {
    setEditingId(null);
    setForm({
      name: '',
      positionLevel: level,
      role: level === 'Manager' ? 'Project Manager' : '',
      department: level === 'Manager' ? 'Management' : 'Engineering',
      phone: '',
      email: '',
      assignedProject: projects[0]?.title || 'All Projects',
      salaryUsd: level === 'Manager' ? 1800 : 1100,
      status: 'Active',
      joinedDate: new Date().toISOString().slice(0, 10)
    });
    setCreateAccount(false);
    setAccountUsername('');
    setAccountPassword('');
    setAccountRole(level === 'Manager' && currentRole === 'admin' ? 'manager' : 'staff');
    setShowForm(true);
  };

  const managersCount = employees.filter((e) => getEmployeeLevel(e) === 'Manager').length;
  const staffCount = employees.filter((e) => getEmployeeLevel(e) === 'Staff').length;
  const onSiteCount = employees.filter((e) => e.status === 'On Site').length;
  const totalPayroll = employees.reduce((s, e) => s + Number(e.salaryUsd || 0), 0);

  const filtered = employees.filter((emp) => {
    const empLevel = getEmployeeLevel(emp);
    const matchLevel = levelFilter === 'All' || empLevel === levelFilter;
    const matchDept = deptFilter === 'All' || emp.department === deptFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      emp.name.toLowerCase().includes(q) ||
      emp.role.toLowerCase().includes(q) ||
      emp.assignedProject.toLowerCase().includes(q) ||
      (emp.email || '').toLowerCase().includes(q) ||
      (emp.accountUsername || '').toLowerCase().includes(q);
    return matchLevel && matchDept && matchSearch;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.role.trim()) return;
    setSubmitting(true);
    try {
      let linkedUsername = form.accountUsername;
      let linkedRole = form.accountRole;

      if (createAccount && onCreateUser && !linkedUsername) {
        const created = await onCreateUser({
          username: accountUsername.trim().toLowerCase(),
          name: form.name.trim(),
          password: accountPassword,
          role: currentRole === 'admin' ? accountRole : 'staff',
          department: form.department
        });
        linkedUsername = created.username;
        linkedRole = created.role;
      }

      const payload: Omit<EmployeeRecord, 'id'> = {
        ...form,
        accountUsername: linkedUsername,
        accountRole: linkedRole
      };

      if (editingId !== null) {
        onSave(employees.map((item) => (item.id === editingId ? { ...payload, id: editingId } : item)));
        showToast('បានកែប្រែព័ត៌មានអ្នកគ្រប់គ្រង / បុគ្គលិក!');
      } else {
        onSave([{ ...payload, id: Date.now() }, ...employees]);
        showToast(
          form.positionLevel === 'Manager'
            ? 'បានបន្ថែមអ្នកគ្រប់គ្រង (Manager) ថ្មី!'
            : 'បានបន្ថែមបុគ្គលិក (Staff) ថ្មី!'
        );
      }

      setShowForm(false);
      setEditingId(null);
      setCreateAccount(false);
      setAccountUsername('');
      setAccountPassword('');
    } catch (err) {
      if (showError) showError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateAccountOnly = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onCreateUser) return;
    setSubmitting(true);
    try {
      await onCreateUser({
        username: newAccForm.username.trim().toLowerCase(),
        name: newAccForm.name.trim(),
        password: newAccForm.password,
        role: currentRole === 'admin' ? newAccForm.role : 'staff',
        department: newAccForm.department
      });
      showToast('បានបង្កើតគណនីចូលប្រព័ន្ធដោយជោគជ័យ!');
      setShowAccountForm(false);
      setNewAccForm({
        name: '',
        username: '',
        password: '',
        role: 'staff',
        department: 'Management'
      });
    } catch (err) {
      if (showError) showError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            អ្នកគ្រប់គ្រង និង បុគ្គលិក (Managers &amp; Staff)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            គ្រប់គ្រងគណៈគ្រប់គ្រងគម្រោង វិស្វករ មេការការដ្ឋាន និងគណនីបុគ្គលិកចូលប្រព័ន្ធ
          </p>
        </div>

        {canManageTeam && (
          <div className="flex flex-wrap items-center gap-2">
            {currentRole === 'admin' && (
              <button
                type="button"
                onClick={() => openAddForm('Manager')}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>បន្ថែមអ្នកគ្រប់គ្រង (Manager)</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => openAddForm('Staff')}
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold shadow-[0_4px_14px_rgba(2,132,199,0.28)] text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>បន្ថែមបុគ្គលិក (Staff)</span>
            </button>
          </div>
        )}
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-[#E9C97B] font-semibold">អ្នកគ្រប់គ្រង (Managers)</div>
          <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
            {managersCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">ប្រធានគម្រោង និងថ្នាក់ដឹកនាំ</div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-sky-400 font-semibold">បុគ្គលិក (Staff)</div>
          <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
            {staffCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">វិស្វករ ស្ថាបត្យករ និងមេការ</div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-emerald-400 font-semibold">នៅការដ្ឋាន (On Site)</div>
          <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
            {onSiteCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">សកម្មតាមគម្រោងសាងសង់</div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-slate-300 font-semibold">
            {canManageTeam ? 'បៀវត្សរ៍ប្រចាំខែ (Payroll)' : 'សមាជិកក្រុមសរុប (Team)'}
          </div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono tabular-nums mt-1">
            {canManageTeam ? `$${totalPayroll.toLocaleString()}` : employees.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {canManageTeam ? `${users.filter((u) => u.active).length} គណនីចូលប្រព័ន្ធសកម្ម` : 'Skyworld Team'}
          </div>
        </div>
      </div>

      {/* Add / Edit Manager or Staff Form */}
      {showForm && canManageTeam && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="text-sm font-bold text-[#F7CE5B]">
              {editingId !== null
                ? 'កែប្រែព័ត៌មានអ្នកគ្រប់គ្រង / បុគ្គលិក'
                : form.positionLevel === 'Manager'
                ? 'បន្ថែមអ្នកគ្រប់គ្រងថ្មី (Add Manager)'
                : 'បន្ថែមបុគ្គលិកថ្មី (Add Staff)'}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">ឈ្មោះពេញ *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="ឧ. ចាន់ សុខា (Sokha Chan)"
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">កម្រិត (Position Level) *</label>
              <select
                value={form.positionLevel || 'Staff'}
                onChange={(e) => {
                  const lvl = e.target.value as TeamLevel;
                  setForm({ ...form, positionLevel: lvl });
                  setAccountRole(lvl === 'Manager' && currentRole === 'admin' ? 'manager' : 'staff');
                }}
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              >
                <option value="Manager">Manager (អ្នកគ្រប់គ្រង)</option>
                <option value="Staff">Staff (បុគ្គលិក)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">តួនាទី (Role Title) *</label>
              <input
                type="text"
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder={form.positionLevel === 'Manager' ? 'e.g. Project Manager' : 'e.g. Site Engineer'}
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">ផ្នែក (Department)</label>
              <select
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value as EmployeeRecord['department'] })
                }
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              >
                <option value="Management">Management</option>
                <option value="Architecture">Architecture</option>
                <option value="Engineering">Engineering</option>
                <option value="Site Supervision">Site Supervision</option>
                <option value="Finance & Admin">Finance &amp; Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">លេខទូរស័ព្ទ</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+855 12 345 678"
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">អ៊ីមែល (Email)</label>
              <input
                type="email"
                value={form.email || ''}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@skyworld.com"
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">គម្រោងទទួលបន្ទុក</label>
              <select
                value={form.assignedProject}
                onChange={(e) => setForm({ ...form, assignedProject: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              >
                <option value="All Projects">All Projects (គ្រប់គម្រោង)</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">ប្រាក់ខែ ($)</label>
                <input
                  type="number"
                  value={form.salaryUsd}
                  onChange={(e) => setForm({ ...form, salaryUsd: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">ស្ថានភាព</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as EmployeeRecord['status'] })
                  }
                  className="w-full px-2.5 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                >
                  <option value="Active">Active</option>
                  <option value="On Site">On Site</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </div>
            </div>
          </div>

          {/* Optional System Login Account Provisioning */}
          {onCreateUser && !form.accountUsername && (currentRole === 'admin' || form.positionLevel !== 'Manager') && (
            <div className="rounded-lg bg-[#0B1120] border border-slate-800 p-3.5 space-y-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={createAccount}
                  onChange={(e) => setCreateAccount(e.target.checked)}
                  className="rounded border-slate-600 accent-[#F5C443]"
                />
                <KeyRound className="w-3.5 h-3.5 text-[#F6CC54]" />
                <span>បង្កើតគណនីចូលប្រព័ន្ធសម្រាប់សមាជិកនេះ (Create Login Account)</span>
              </label>

              {createAccount && (
                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      ឈ្មោះគណនី (Username) *
                    </label>
                    <input
                      type="text"
                      required={createAccount}
                      value={accountUsername}
                      onChange={(e) => setAccountUsername(e.target.value)}
                      placeholder="e.g. sokha.mgr"
                      className="w-full px-3 py-2 rounded-lg bg-[#091228] border border-slate-700 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      សិទ្ធិប្រើប្រាស់ (Role)
                    </label>
                    <select
                      value={currentRole === 'admin' ? accountRole : 'staff'}
                      disabled={currentRole !== 'admin'}
                      onChange={(e) => setAccountRole(e.target.value as 'manager' | 'staff')}
                      className="w-full px-3 py-2 rounded-lg bg-[#091228] border border-slate-700 text-xs text-white disabled:opacity-60"
                    >
                      {currentRole === 'admin' && <option value="manager">Manager (អ្នកគ្រប់គ្រង)</option>}
                      <option value="staff">Staff (បុគ្គលិក)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      លេខសម្ងាត់ (យ៉ាងតិច ៨ តួ) *
                    </label>
                    <input
                      type="password"
                      required={createAccount}
                      minLength={8}
                      value={accountPassword}
                      onChange={(e) => setAccountPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 rounded-lg bg-[#091228] border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'កំពុងរក្សាទុក...' : editingId ? 'រក្សាទុកការកែប្រែ' : 'រក្សាទុកសមាជិក'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg">
            {([
              { id: 'All', label: `ទាំងអស់ (${employees.length})` },
              { id: 'Manager', label: `អ្នកគ្រប់គ្រង (${managersCount})` },
              { id: 'Staff', label: `បុគ្គលិក (${staffCount})` }
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLevelFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  levelFilter === tab.id
                    ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold'
                    : 'text-slate-300 hover:text-[#F7CE5B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[200px] sm:w-60">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ស្វែងរកឈ្មោះ តួនាទី ឬគម្រោង..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg">
          {['All', 'Management', 'Architecture', 'Engineering', 'Site Supervision', 'Finance & Admin'].map(
            (dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDeptFilter(dept)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  deptFilter === dept
                    ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold'
                    : 'text-slate-300 hover:text-[#F7CE5B]'
                }`}
              >
                {dept}
              </button>
            )
          )}
        </div>
      </div>

      {/* Team Members Table */}
      <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#050A17]/80 text-[#E9C97B] border-b border-[#D4A738]/25">
              <tr>
                <th className="py-3 px-4 font-semibold">ឈ្មោះសមាជិក</th>
                <th className="py-3 px-4 font-semibold">កម្រិត</th>
                <th className="py-3 px-4 font-semibold">តួនាទី &amp; ផ្នែក</th>
                <th className="py-3 px-4 font-semibold">គម្រោងទទួលបន្ទុក</th>
                <th className="py-3 px-4 font-semibold">ទំនាក់ទំនង</th>
                {canManageTeam && <th className="py-3 px-4 font-semibold text-right">ប្រាក់ខែ</th>}
                <th className="py-3 px-4 font-semibold">ស្ថានភាព</th>
                {canManageTeam && <th className="py-3 px-4 font-semibold text-right">សកម្មភាព</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={canManageTeam ? 8 : 6} className="py-10 text-center text-slate-400">
                    មិនមានទិន្នន័យអ្នកគ្រប់គ្រង ឬបុគ្គលិកត្រូវតាមការស្វែងរកទេ
                  </td>
                </tr>
              ) : (
                filtered.map((emp) => {
                  const level = getEmployeeLevel(emp);
                  return (
                    <tr key={emp.id} className="hover:bg-slate-800/35 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full font-bold text-[11px] flex items-center justify-center shrink-0 border ${
                              level === 'Manager'
                                ? 'bg-[#F5C443]/15 border-[#F5C443]/50 text-[#F9D66B]'
                                : 'bg-sky-500/15 border-sky-400/35 text-sky-300'
                            }`}
                          >
                            {getInitials(emp.name)}
                          </div>
                          <div>
                            <div className="font-semibold text-white">{emp.name}</div>
                            {emp.accountUsername && (
                              <div className="text-[10px] text-[#F6CC54] font-mono">
                                @{emp.accountUsername}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            level === 'Manager'
                              ? 'bg-amber-500/15 border-amber-400/40 text-[#F9D66B]'
                              : 'bg-sky-500/15 border-sky-400/35 text-sky-300'
                          }`}
                        >
                          {level === 'Manager' ? (
                            <>
                              <Shield className="w-3 h-3" />
                              <span>Manager</span>
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3 h-3" />
                              <span>Staff</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-slate-200 font-medium">{emp.role}</div>
                        <div className="text-[11px] text-slate-400">{emp.department}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-300">{emp.assignedProject}</td>
                      <td className="py-3 px-4">
                        <div className="font-mono tabular-nums text-slate-300">{emp.phone}</div>
                        {emp.email && (
                          <div className="text-[11px] text-slate-400 truncate max-w-[160px]">
                            {emp.email}
                          </div>
                        )}
                      </td>
                      {canManageTeam && (
                        <td className="py-3 px-4 text-right font-mono font-bold text-white tabular-nums">
                          ${Number(emp.salaryUsd).toLocaleString()}
                        </td>
                      )}
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs font-medium ${
                            emp.status === 'Active'
                              ? 'text-emerald-400'
                              : emp.status === 'On Site'
                              ? 'text-sky-400'
                              : 'text-amber-400'
                          }`}
                        >
                          {emp.status}
                        </span>
                      </td>
                      {canManageTeam && (
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(emp.id);
                                setForm({
                                  name: emp.name,
                                  positionLevel: getEmployeeLevel(emp),
                                  role: emp.role,
                                  department: emp.department,
                                  phone: emp.phone,
                                  email: emp.email || '',
                                  assignedProject: emp.assignedProject,
                                  salaryUsd: emp.salaryUsd,
                                  status: emp.status,
                                  joinedDate: emp.joinedDate,
                                  accountUsername: emp.accountUsername,
                                  accountRole: emp.accountRole
                                });
                                setCreateAccount(false);
                                setShowForm(true);
                              }}
                              className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                              title="កែប្រែ"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onSave(employees.filter((x) => x.id !== emp.id));
                                showToast('បានលុបសមាជិក!');
                              }}
                              className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                              title="លុប"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* System Login Accounts Section (Admin & Manager only) */}
      {canManageTeam && onCreateUser && (
        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#F7CE5B] flex items-center gap-2">
                <KeyRound className="w-4 h-4" />
                <span>គណនីចូលប្រព័ន្ធ (Manager &amp; Staff Login Accounts)</span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                បង្កើត ឬគ្រប់គ្រងឈ្មោះគណនី និងលេខសម្ងាត់សម្រាប់អ្នកគ្រប់គ្រង (Manager) និងបុគ្គលិក (Staff) ចូលប្រើប្រព័ន្ធ
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAccountForm((prev) => !prev)}
              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-[#D4A738]/40 text-xs font-semibold text-[#F9D66B] flex items-center gap-1.5 cursor-pointer"
            >
              {showAccountForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{showAccountForm ? 'បិទ' : 'បង្កើតគណនីថ្មី'}</span>
            </button>
          </div>

          {showAccountForm && (
            <form
              onSubmit={handleCreateAccountOnly}
              className="rounded-xl bg-[#091228] border border-slate-800 p-4 grid grid-cols-5 gap-3 items-end"
            >
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">ឈ្មោះអ្នកប្រើ *</label>
                <input
                  type="text"
                  required
                  value={newAccForm.name}
                  onChange={(e) => setNewAccForm({ ...newAccForm, name: e.target.value })}
                  placeholder="ឧ. Sokha Chan"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">ឈ្មោះគណនី (Username) *</label>
                <input
                  type="text"
                  required
                  value={newAccForm.username}
                  onChange={(e) => setNewAccForm({ ...newAccForm, username: e.target.value })}
                  placeholder="sokha.mgr"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">តួនាទី (Role)</label>
                <select
                  value={currentRole === 'admin' ? newAccForm.role : 'staff'}
                  disabled={currentRole !== 'admin'}
                  onChange={(e) =>
                    setNewAccForm({ ...newAccForm, role: e.target.value as 'manager' | 'staff' })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white disabled:opacity-60"
                >
                  {currentRole === 'admin' && <option value="manager">Manager (អ្នកគ្រប់គ្រង)</option>}
                  <option value="staff">Staff (បុគ្គលិក)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">លេខសម្ងាត់ (≥ 8 តួ) *</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newAccForm.password}
                  onChange={(e) => setNewAccForm({ ...newAccForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="py-2 px-4 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold text-xs cursor-pointer disabled:opacity-60"
              >
                បង្កើតគណនី
              </button>
            </form>
          )}

          {users.length === 0 ? (
            <div className="rounded-lg bg-[#050A17]/60 border border-slate-800/80 p-6 text-center text-xs text-slate-400">
              មិនទាន់មានគណនី Manager ឬ Staff បន្ថែមនៅឡើយទេ។ ចុច «បង្កើតគណនីថ្មី» ដើម្បីអនុញ្ញាតឱ្យអ្នកគ្រប់គ្រង និងបុគ្គលិកចូលប្រើប្រព័ន្ធ។
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {users.map((u) => {
                const canModify = currentRole === 'admin' || (currentRole === 'manager' && u.role === 'staff');
                return (
                  <div
                    key={u.id}
                    className="rounded-xl bg-[#070E20] border border-slate-800 p-3.5 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white truncate">{u.name}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              u.role === 'manager'
                                ? 'bg-amber-500/15 text-[#F9D66B] border border-amber-400/35'
                                : 'bg-sky-500/15 text-sky-300 border border-sky-400/35'
                            }`}
                          >
                            {u.role}
                          </span>
                          <span
                            className={`text-[10px] font-semibold ${
                              u.active ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {u.active ? 'Active' : 'Disabled'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                          @{u.username} {u.department ? `· ${u.department}` : ''}
                        </div>
                      </div>

                      {canModify && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          {onUpdateUser && (
                            <>
                              <button
                                type="button"
                                onClick={async () => {
                                  try {
                                    await onUpdateUser(u.id, { active: !u.active });
                                    showToast(u.active ? 'បានបិទគណនីបណ្ដោះអាសន្ន' : 'បានបើកគណនីឡើងវិញ');
                                  } catch (err) {
                                    if (showError) showError((err as Error).message);
                                  }
                                }}
                                className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-200 cursor-pointer"
                              >
                                {u.active ? 'បិទ' : 'បើក'}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setResetPwUserId(resetPwUserId === u.id ? null : u.id);
                                  setResetPwValue('');
                                }}
                                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 cursor-pointer"
                                title="ប្តូរលេខសម្ងាត់"
                              >
                                <KeyRound className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                          {onDeleteUser && (
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await onDeleteUser(u.id);
                                  showToast('បានលុបគណនីចូលប្រព័ន្ធ!');
                                } catch (err) {
                                  if (showError) showError((err as Error).message);
                                }
                              }}
                              className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                              title="លុបគណនី"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {resetPwUserId === u.id && onUpdateUser && (
                      <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
                        <input
                          type="password"
                          minLength={8}
                          value={resetPwValue}
                          onChange={(e) => setResetPwValue(e.target.value)}
                          placeholder="លេខសម្ងាត់ថ្មី (≥ 8 តួ)..."
                          className="flex-1 px-2.5 py-1.5 rounded bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={async () => {
                            if (resetPwValue.length < 8) {
                              if (showError) showError('លេខសម្ងាត់ត្រូវមានយ៉ាងតិច ៨ តួ!');
                              return;
                            }
                            try {
                              await onUpdateUser(u.id, { password: resetPwValue });
                              showToast('បានប្តូរលេខសម្ងាត់ថ្មី!');
                              setResetPwUserId(null);
                              setResetPwValue('');
                            } catch (err) {
                              if (showError) showError((err as Error).message);
                            }
                          }}
                          className="px-3 py-1.5 rounded bg-amber-500 text-[#091022] font-bold text-[11px] cursor-pointer"
                        >
                          រក្សាទុក
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. FINANCE MANAGEMENT (ចំណូល ចំណាយ និងការទូទាត់)
   ============================================================================ */
export function FinanceView({
  finance,
  projects,
  onSave,
  showToast
}: {
  finance: FinanceRecord[];
  projects: ProjectItem[];
  onSave: (next: FinanceRecord[]) => void;
  showToast: (msg: string) => void;
}) {
  const [typeFilter, setTypeFilter] = useState<'All' | 'Income' | 'Expense'>('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Omit<FinanceRecord, 'id'>>({
    reference: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`,
    title: '',
    category: 'Project Payment',
    type: 'Income',
    projectName: projects[0]?.title || 'Modern Villa',
    amountUsd: 15000,
    status: 'Paid',
    date: new Date().toISOString().slice(0, 10)
  });

  const totalIncome = finance
    .filter((f) => f.type === 'Income' && f.status === 'Paid')
    .reduce((s, f) => s + Number(f.amountUsd || 0), 0);
  const totalExpense = finance
    .filter((f) => f.type === 'Expense')
    .reduce((s, f) => s + Number(f.amountUsd || 0), 0);
  const pendingReceivables = finance
    .filter((f) => f.type === 'Income' && f.status !== 'Paid')
    .reduce((s, f) => s + Number(f.amountUsd || 0), 0);
  const netBalance = totalIncome - totalExpense;

  const filtered = finance.filter((f) => typeFilter === 'All' || f.type === typeFilter);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave([{ ...form, id: Date.now() }, ...finance]);
    showToast('បានកត់ត្រាប្រតិបត្តិការហិរញ្ញវត្ថុថ្មី!');
    setShowForm(false);
    setForm({
      reference: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`,
      title: '',
      category: 'Project Payment',
      type: 'Income',
      projectName: projects[0]?.title || 'Modern Villa',
      amountUsd: 15000,
      status: 'Paid',
      date: new Date().toISOString().slice(0, 10)
    });
  };

  const handleExportCsv = () => {
    const headers = ['Reference,Title,Category,Type,Project,AmountUSD,Status,Date'];
    const rows = filtered.map(
      (r) =>
        `"${r.reference}","${r.title.replace(/"/g, '""')}","${r.category}","${r.type}","${r.projectName}",${r.amountUsd},"${r.status}","${r.date}"`
    );
    const blob = new Blob([[...headers, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skyworld-finance-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('បានទាញយករបាយការណ៍ CSV រួចរាល់!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">ហិរញ្ញវត្ថុ — ចំណូល ចំណាយ និងការទូទាត់ (Finance)</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            គ្រប់គ្រងវិក្កយបត្រ ការទូទាត់តាមដំណាក់កាល និងចំណាយសម្ភារៈសាងសង់
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setShowForm((p) => !p)}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{showForm ? 'បិទទម្រង់' : 'បន្ថែមប្រតិបត្តិការ'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-slate-400">ចំណូលបានទូទាត់ (Paid Income)</div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono tabular-nums mt-1">
            ${totalIncome.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-slate-400">ចំណាយសរុប (Expenses)</div>
          <div className="text-2xl font-extrabold text-rose-400 font-mono tabular-nums mt-1">
            ${totalExpense.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-slate-400">សមតុល្យសុទ្ធ (Net Balance)</div>
          <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
            ${netBalance.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4">
          <div className="text-xs text-slate-400">រង់ចាំទូទាត់ (Pending / Overdue)</div>
          <div className="text-2xl font-extrabold text-amber-400 font-mono tabular-nums mt-1">
            ${pendingReceivables.toLocaleString()}
          </div>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 grid grid-cols-4 gap-4"
        >
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">លេខយោង (Ref)</label>
            <input
              type="text"
              value={form.reference}
              onChange={(e) => setForm({ ...form, reference: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs text-slate-400 mb-1.5">បរិយាយប្រតិបត្តិការ *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="ឧ. ទូទាត់ដំណាក់កាលទី ១ ឬ បញ្ជាទិញបេតុង"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ប្រភេទ</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as 'Income' | 'Expense' })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            >
              <option value="Income">Income (ចំណូល)</option>
              <option value="Expense">Expense (ចំណាយ)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ផ្នែក (Category)</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as FinanceRecord['category'] })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            >
              <option value="Project Payment">Project Payment</option>
              <option value="Materials">Materials</option>
              <option value="Labor & Subcontractors">Labor & Subcontractors</option>
              <option value="Equipment">Equipment</option>
              <option value="Design Fee">Design Fee</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">គម្រោង</label>
            <input
              type="text"
              value={form.projectName}
              onChange={(e) => setForm({ ...form, projectName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ទឹកប្រាក់ ($ USD)</label>
            <input
              type="number"
              required
              value={form.amountUsd}
              onChange={(e) => setForm({ ...form, amountUsd: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs font-semibold cursor-pointer"
            >
              រក្សាទុកប្រតិបត្តិការ
            </button>
          </div>
        </form>
      )}

      <div className="flex items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg w-fit">
        {(['All', 'Income', 'Expense'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeFilter(t)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              typeFilter === t ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold' : 'text-slate-300 hover:text-[#F7CE5B]'
            }`}
          >
            {t === 'All' ? 'ទាំងអស់ (All)' : t === 'Income' ? 'ចំណូល (Income)' : 'ចំណាយ (Expense)'}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#050A17]/80 text-[#E9C97B] border-b border-[#D4A738]/25">
              <tr>
                <th className="py-3 px-4 font-semibold">លេខយោង</th>
                <th className="py-3 px-4 font-semibold">បរិយាយ & ផ្នែក</th>
                <th className="py-3 px-4 font-semibold">គម្រោង</th>
                <th className="py-3 px-4 font-semibold">កាលបរិច្ឆេទ</th>
                <th className="py-3 px-4 font-semibold text-right">ទឹកប្រាក់</th>
                <th className="py-3 px-4 font-semibold">ស្ថានភាព</th>
                <th className="py-3 px-4 font-semibold text-right">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/35 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-300 tabular-nums">{item.reference}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-white">{item.title}</div>
                    <div className="text-[11px] text-slate-400">
                      {item.type} · {item.category}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-300">{item.projectName}</td>
                  <td className="py-3 px-4 font-mono text-slate-400 tabular-nums">{item.date}</td>
                  <td
                    className={`py-3 px-4 text-right font-mono font-bold tabular-nums ${
                      item.type === 'Income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {item.type === 'Income' ? '+' : '-'}${Number(item.amountUsd).toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={item.status}
                      onChange={(e) => {
                        const next = finance.map((f) =>
                          f.id === item.id ? { ...f, status: e.target.value as FinanceRecord['status'] } : f
                        );
                        onSave(next);
                        showToast('បានប្តូរស្ថានភាពទូទាត់!');
                      }}
                      className={`px-2 py-1 rounded-md bg-[#0B1120] border border-slate-700 text-xs font-medium ${
                        item.status === 'Paid'
                          ? 'text-emerald-400'
                          : item.status === 'Pending'
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }`}
                    >
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onSave(finance.filter((f) => f.id !== item.id));
                        showToast('បានលុបប្រតិបត្តិការ!');
                      }}
                      className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. DOCUMENTS MANAGEMENT (ប្លង់ កិច្ចសន្យា និង PDF)
   ============================================================================ */
export function DocumentsView({
  documents,
  projects,
  onSave,
  showToast,
  showError
}: {
  documents: DocumentRecord[];
  projects: ProjectItem[];
  onSave: (next: DocumentRecord[]) => void;
  showToast: (msg: string) => void;
  showError: (msg: string) => void;
}) {
  const [catFilter, setCatFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DocumentRecord['category']>('Blueprints');
  const [projectName, setProjectName] = useState(projects[0]?.title || 'Modern Villa');
  const [pendingFile, setPendingFile] = useState<{ name: string; sizeKb: number; dataUrl?: string } | null>(null);

  const filtered = documents.filter((d) => {
    const matchCat = catFilter === 'All' || d.category === catFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.fileName.toLowerCase().includes(q) ||
      d.projectName.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const handleFileSelect = (file: File) => {
    if (file.size > 2.5 * 1024 * 1024) {
      showError('ឯកសារធំពេក (កំណត់ត្រឹម 2.5MB សម្រាប់ផ្ទុកក្នុងប្រព័ន្ធ)។');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPendingFile({
        name: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
        dataUrl: typeof reader.result === 'string' ? reader.result : undefined
      });
      if (!title.trim()) setTitle(file.name.replace(/\.[^.]+$/, ''));
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const doc: DocumentRecord = {
      id: Date.now(),
      title: title.trim(),
      category,
      projectName,
      fileName: pendingFile?.name || `${title.trim().toLowerCase().replace(/\s+/g, '-')}.pdf`,
      fileSizeKb: pendingFile?.sizeKb || 420,
      uploadedBy: 'Skyworld Admin',
      date: new Date().toISOString().slice(0, 10),
      dataUrl: pendingFile?.dataUrl
    };
    onSave([doc, ...documents]);
    setTitle('');
    setPendingFile(null);
    showToast('បានបញ្ចូលឯកសារថ្មីទៅក្នុងប្រព័ន្ធ!');
  };

  const handleDownload = (doc: DocumentRecord) => {
    if (doc.dataUrl) {
      const a = document.createElement('a');
      a.href = doc.dataUrl;
      a.download = doc.fileName;
      a.click();
      return;
    }
    const summaryText = `SKYWORLD CAMBODIA - DOCUMENT RECORD\nTitle: ${doc.title}\nCategory: ${doc.category}\nProject: ${doc.projectName}\nUploaded By: ${doc.uploadedBy}\nDate: ${doc.date}\n`;
    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.fileName.replace(/\.pdf$/i, '.txt');
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">ឯកសារ — ប្លង់ កិច្ចសន្យា និង PDF (Documents)</h2>
        <p className="text-xs text-slate-400 mt-0.5">
          រក្សាទុក និងចែករំលែកប្លង់ស្ថាបត្យកម្ម កិច្ចសន្យាសាងសង់ លិខិតអនុញ្ញាត និងឯកសារ PDF
        </p>
      </div>

      <form
        onSubmit={handleUpload}
        className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-5 grid grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="block text-xs text-slate-400 mb-1.5">ឈ្មោះឯកសារ *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="ឧ. កិច្ចសន្យាវីឡាជ្រោយចង្វារ"
            className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1.5">ប្រភេទឯកសារ</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as DocumentRecord['category'])}
            className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
          >
            <option value="Blueprints">Blueprints (ប្លង់ស្ថាបត្យកម្ម)</option>
            <option value="Contracts">Contracts (កិច្ចសន្យា)</option>
            <option value="Permits">Permits (លិខិតអនុញ្ញាត)</option>
            <option value="PDF Reports">PDF Reports (របាយការណ៍)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1.5">ភ្ជាប់ឯកសារ PDF / រូបភាព</label>
          <input
            type="file"
            accept=".pdf,image/*,.doc,.docx"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileSelect(file);
            }}
            className="w-full px-2.5 py-1.5 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-slate-300 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-[11px] file:font-semibold file:bg-blue-600 file:text-white cursor-pointer"
          />
        </div>
        <button
          type="submit"
          className="py-2 px-4 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          <span>បញ្ចូលឯកសារ</span>
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ស្វែងរកឯកសារ..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg">
          {['All', 'Blueprints', 'Contracts', 'Permits', 'PDF Reports'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                catFilter === cat ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold' : 'text-slate-300 hover:text-[#F7CE5B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-4 flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm text-white truncate">{doc.title}</div>
                <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap items-center gap-1.5">
                  <span>{doc.category}</span>
                  <span>·</span>
                  <span>{doc.projectName}</span>
                  <span>·</span>
                  <span className="font-mono tabular-nums">{doc.fileSizeKb} KB</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1 font-mono tabular-nums">
                  {doc.fileName} · {doc.date}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleDownload(doc)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                title="ទាញយក"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onSave(documents.filter((d) => d.id !== doc.id));
                  showToast('បានលុបឯកសារ!');
                }}
                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                title="លុប"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   5. NOTIFICATIONS CENTER (ការជូនដំណឹង)
   ============================================================================ */
export function NotificationsView({
  notifications,
  lowStockAlerts = [],
  onOpenMaterials,
  onSave,
  showToast
}: {
  notifications: NotificationItem[];
  lowStockAlerts?: { id: number; name: string; remaining: number; unit: string; minAlertQty: number; projectCode: string }[];
  onOpenMaterials?: () => void;
  onSave: (next: NotificationItem[]) => void;
  showToast: (msg: string) => void;
}) {
  const [filter, setFilter] = useState<'All' | 'Unread'>('All');
  const displayed = notifications.filter((n) => (filter === 'Unread' ? !n.read : true));
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">ការជូនដំណឹង (Notifications)</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            សារជូនដំណឹងអំពីសំណើថ្មី ការទូទាត់ហិរញ្ញវត្ថុ ស្តុកសម្ភារៈ និងវឌ្ឍនភាពការដ្ឋាន ({unreadCount + lowStockAlerts.length} មិនទាន់អាន)
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onSave(notifications.map((n) => ({ ...n, read: true })));
            showToast('បានសម្គាល់ថាអានទាំងអស់រួចរាល់!');
          }}
          className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
        >
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>សម្គាល់ថាអានទាំងអស់</span>
        </button>
      </div>

      {lowStockAlerts.length > 0 && (
        <div className="rounded-xl bg-amber-950/45 border border-amber-500/65 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>ការជូនដំណឹងពេលសម្ភារៈជិតអស់ ({lowStockAlerts.length} មុខ)</span>
            </div>
            {onOpenMaterials && (
              <button
                type="button"
                onClick={onOpenMaterials}
                className="px-3 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-[#091022] font-bold text-[11px] cursor-pointer"
              >
                បើកឃ្លាំងសម្ភារៈ →
              </button>
            )}
          </div>
          <div className="divide-y divide-amber-500/20">
            {lowStockAlerts.map((item) => (
              <div key={item.id} className="py-2 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white">{item.name}</span>
                  <span className="text-slate-400 ml-2">({item.projectCode})</span>
                </div>
                <div className="font-mono text-amber-200">
                  នៅសល់ <strong className="text-rose-300">{item.remaining} {item.unit}</strong> · កម្រិតប្រកាសអាសន្ន ≤ {item.minAlertQty} {item.unit}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg w-fit">
        {(['All', 'Unread'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              filter === tab ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold' : 'text-slate-300 hover:text-[#F7CE5B]'
            }`}
          >
            {tab === 'All' ? `ទាំងអស់ (${notifications.length})` : `មិនទាន់អាន (${unreadCount})`}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] divide-y divide-slate-800/80">
        {displayed.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Bell className="w-9 h-9 text-slate-600 mx-auto" />
            <div className="text-sm font-semibold text-slate-300">មិនមានការជូនដំណឹងថ្មីទេ</div>
          </div>
        ) : (
          displayed.map((item) => (
            <div
              key={item.id}
              className={`p-4 flex items-start justify-between gap-4 transition-colors ${
                item.read ? 'opacity-75' : 'bg-blue-950/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    item.category === 'Finance'
                      ? 'bg-amber-500/15 text-amber-400'
                      : item.category === 'Requests'
                      ? 'bg-blue-500/15 text-blue-400'
                      : item.category === 'Projects'
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-slate-700/40 text-slate-300'
                  }`}
                >
                  {item.category === 'Finance' ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : item.category === 'Requests' ? (
                    <Wallet className="w-4 h-4" />
                  ) : (
                    <Clock className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">{item.title}</span>
                    {!item.read && <span className="text-[10px] font-bold text-blue-400 uppercase">New</span>}
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.message}</p>
                  <div className="text-[11px] text-slate-500 mt-1 font-mono">
                    {item.category} · {item.timeLabel}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onSave(notifications.map((n) => (n.id === item.id ? { ...n, read: !n.read } : n)))
                  }
                  className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-200 cursor-pointer"
                >
                  {item.read ? 'សម្គាល់ថាមិនទាន់អាន' : 'អានរួច'}
                </button>
                <button
                  type="button"
                  onClick={() => onSave(notifications.filter((n) => n.id !== item.id))}
                  className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
