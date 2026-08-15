import React, { useEffect, useState } from 'react';
import { usersAPI } from '../services/api';
import { User } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { useToast } from '../context/ToastContext';
import { Users, Shield, Award, Sparkles, Filter, CheckCircle2 } from 'lucide-react';

export const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('All');
  const { addToast } = useToast();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await usersAPI.getAll({ role: roleFilter !== 'All' ? roleFilter : undefined });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleFilter]);

  const handleRoleChange = async (userId: number, newRole: string) => {
    try {
      await usersAPI.updateRole(userId, newRole);
      addToast('success', 'Role Updated', `User role changed to ${newRole}`);
      fetchUsers();
    } catch (err) {
      addToast('error', 'Update Failed', 'Failed to update user role');
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="User Directory & Role-Based Access Control"
        subtitle="Manage user permissions across 14+ institutional roles, participant engagement telemetry, and department units"
        icon={Users}
      />

      {/* Role Filters */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 glass-card p-3">
        {['All', 'Super Admin', 'Event Organizer', 'Coordinator', 'Volunteer', 'Speaker', 'Student', 'Faculty'].map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap btn-press ${
              roleFilter === r
                ? 'bg-blue-600 text-white shadow'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Users Table */}
      <GlassCard className="p-0 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-400 text-sm">Loading user directory...</div>
        ) : users.length === 0 ? (
          <EmptyState icon={Users} title="No Users Found" description="Try switching your role filter." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs responsive-table">
              <thead className="bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3.5">User Profile</th>
                  <th className="p-3.5">Access Role</th>
                  <th className="p-3.5">Department</th>
                  <th className="p-3.5">AI Activity Score</th>
                  <th className="p-3.5">Permission Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                    <td className="p-3.5" data-label="User">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-bold flex items-center justify-center text-xs shadow-sm">
                          {u.full_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{u.full_name}</p>
                          <p className="text-[11px] text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5" data-label="Role">
                      <Badge text={u.role} variant={u.role.includes('Admin') ? 'purple' : u.role.includes('Organizer') ? 'amber' : 'blue'} size="sm" />
                    </td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-300 font-medium" data-label="Department">{u.department || 'General Member'}</td>
                    <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400" data-label="Score">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{u.ai_score || 85.0} / 100</span>
                      </span>
                    </td>
                    <td className="p-3.5" data-label="Action">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold focus:outline-none input-focus text-slate-900 dark:text-slate-100"
                      >
                        <option value="Student">Student</option>
                        <option value="Event Organizer">Event Organizer</option>
                        <option value="Coordinator">Coordinator</option>
                        <option value="Volunteer">Volunteer</option>
                        <option value="Speaker">Speaker</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>
  );
};
