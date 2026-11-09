'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  Users,
  Search,
  Plus,
  Trash2,
  RefreshCw,
  ShieldAlert,
  UserCheck,
  X,
  Truck,
  Edit,
} from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function AdminUsersPage() {
  const supabase = createClient();
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    role: 'employee',
  });
  const [errorMsg, setErrorMsg] = useState('');

  // Delete modal states
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleteErrorMsg, setDeleteErrorMsg] = useState('');

  // Edit role modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  const [editRole, setEditRole] = useState('employee');
  const [editErrorMsg, setEditErrorMsg] = useState('');

  const [successMsg, setSuccessMsg] = useState('');

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/users');
      const data = await response.json();

      if (data.success) {
        setUsers(data.users);
      } else {
        console.error('Error fetching users:', data.error);
        alert('Lỗi tải danh sách người dùng: ' + data.error);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      alert('Lỗi kết nối khi tải danh sách người dùng');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = users.filter(user => {
    return (
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.full_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleRefresh = () => {
    fetchUsers();
    setSuccessMsg('');
  };

  const handleCreateUser = async e => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSuccessMsg('Tạo người dùng thành công!');
        setIsModalOpen(false);
        setFormData({ email: '', password: '', full_name: '', role: 'employee' });
        fetchUsers();

        // Tự động ẩn thông báo sau 3 giây
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        setErrorMsg(data.error || 'Đã có lỗi xảy ra');
      }
    } catch (error) {
      setErrorMsg('Lỗi kết nối');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteUser = (id, email) => {
    setUserToDelete({ id, email });
    setDeleteErrorMsg('');
    setIsDeleteModalOpen(true);
  };

  const handleEditUser = u => {
    setUserToEdit(u);
    setEditRole(u.role);
    setEditErrorMsg('');
    setIsEditModalOpen(true);
  };

  const confirmEditUser = async e => {
    e.preventDefault();
    if (!userToEdit) return;
    setIsEditing(true);
    setEditErrorMsg('');

    try {
      const response = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: userToEdit.id, role: editRole }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccessMsg('Cập nhật quyền thành công!');
        setIsEditModalOpen(false);
        setUserToEdit(null);
        fetchUsers();

        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        setEditErrorMsg(data.error || 'Đã có lỗi xảy ra');
      }
    } catch (error) {
      setEditErrorMsg('Lỗi kết nối');
    } finally {
      setIsEditing(false);
    }
  };

  const confirmDeleteUser = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    setDeleteErrorMsg('');

    try {
      const response = await fetch('/api/admin/users', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: userToDelete.id }),
      });

      const data = await response.json();

      if (data.success) {
        setIsDeleteModalOpen(false);
        setUserToDelete(null);
        fetchUsers();
      } else {
        setDeleteErrorMsg(data.error || 'Đã có lỗi xảy ra');
      }
    } catch (error) {
      setDeleteErrorMsg('Lỗi kết nối');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">
            Quản lý Tài khoản
          </h1>
          <p className="text-muted-foreground font-medium">Tạo và phân quyền nhân viên, admin</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 bg-muted hover:bg-muted text-foreground/80 font-bold rounded-xl transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            Làm mới
          </button>
          <button
            onClick={() => {
              setIsModalOpen(true);
              setSuccessMsg('');
            }}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Plus size={18} />
            Tạo tài khoản
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="mb-4 p-4 bg-primary-soft border border-primary/30 text-primary rounded-lg flex items-center gap-2 animate-fade-in-down">
          <UserCheck size={20} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Search */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Tìm theo email hoặc tên..."
            className="w-full pl-12 pr-4 py-3 bg-muted/60 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-all font-medium"
          />
        </div>
      </div>

      {/* Users List */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-eco-600 rounded-full animate-spin"></div>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Users className="w-16 h-16 text-slate-300 mb-4" />
            <p className="text-muted-foreground font-medium">Không tìm thấy tài khoản nào</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted/60 border-b border-border">
                  <th className="px-6 py-4 font-bold text-foreground/80 text-sm">Người dùng</th>
                  <th className="px-6 py-4 font-bold text-foreground/80 text-sm">Vai trò</th>
                  <th className="px-6 py-4 font-bold text-foreground/80 text-sm">Đăng nhập lần cuối</th>
                  <th className="px-6 py-4 font-bold text-foreground/80 text-sm text-right">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-muted/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-bold">
                          {(u.full_name || u.email).charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-foreground">
                            {u.full_name || 'Chưa cập nhật'}
                          </div>
                          <div className="text-sm font-medium text-muted-foreground">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {u.role === 'admin' ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-purple-500/15 text-purple-400 border-purple-500/30">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Admin
                        </span>
                      ) : u.role === 'driver' ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-primary-soft text-primary border-primary/30">
                          <Truck className="w-3.5 h-3.5" />
                          Tài xế
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-blue-500/15 text-blue-400 border-blue-500/30">
                          <UserCheck className="w-3.5 h-3.5" />
                          Employee
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-muted-foreground">
                      {u.last_sign_in_at
                        ? format(new Date(u.last_sign_in_at), 'PPp', { locale: vi })
                        : 'Chưa từng đăng nhập'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleEditUser(u)}
                        className="p-2 hover:bg-blue-500/15 rounded-lg transition-colors group inline-flex mr-2"
                        title="Đổi quyền"
                      >
                        <Edit className="w-4 h-4 text-muted-foreground group-hover:text-blue-400" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u.id, u.email)}
                        className="p-2 hover:bg-red-500/15 rounded-lg transition-colors group inline-flex"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4 text-muted-foreground group-hover:text-red-400" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-muted-foreground hover:bg-muted rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Tạo tài khoản mới</h2>
              <p className="text-sm text-muted-foreground font-medium mb-6">
                Điền thông tin để cấp tài khoản truy cập vào hệ thống
              </p>

              {errorMsg && (
                <div className="p-3 mb-4 text-sm text-red-400 bg-red-500/15 border border-red-500/30 rounded-xl font-medium">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleCreateUser} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-foreground/80 mb-1">Họ tên</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-muted/60 border border-border rounded-xl text-foreground focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground/80 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-muted/60 border border-border rounded-xl text-foreground focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground/80 mb-1">Mật khẩu</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-2.5 bg-muted/60 border border-border rounded-xl text-foreground focus:ring-2 focus:ring-ring/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground/80 mb-1">Vai trò</label>
                  <select
                    value={formData.role}
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2.5 bg-muted/60 border border-border rounded-xl text-foreground focus:ring-2 focus:ring-ring/50 font-medium"
                  >
                    <option value="employee">Nhân viên (Employee)</option>
                    <option value="driver">Tài xế (Driver)</option>
                    <option value="admin">Quản trị viên (Admin)</option>
                  </select>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-2.5 bg-muted hover:bg-muted text-foreground/80 font-bold rounded-xl transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center"
                  >
                    {isSubmitting ? <span className="animate-spin mr-2">⟳</span> : null}
                    {isSubmitting ? 'Đang tạo...' : 'Tạo tài khoản'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-muted-foreground hover:bg-muted rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center mb-4">
                <ShieldAlert className="w-6 h-6 text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Xác nhận xóa tài khoản</h2>
              <p className="text-sm text-muted-foreground font-medium mb-6">
                Bạn có chắc chắn muốn xóa tài khoản{' '}
                <span className="font-bold text-foreground/80">{userToDelete?.email}</span>? Hành động
                này không thể hoàn tác và tài khoản này sẽ bị mất quyền truy cập vào hệ thống.
              </p>

              {deleteErrorMsg && (
                <div className="p-3 mb-6 text-sm text-red-400 bg-red-500/15 border border-red-500/30 rounded-xl font-medium">
                  {deleteErrorMsg}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="flex-1 py-2.5 bg-muted hover:bg-muted text-foreground/80 font-bold rounded-xl transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={confirmDeleteUser}
                  disabled={isDeleting}
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center"
                >
                  {isDeleting ? <span className="animate-spin mr-2">⟳</span> : null}
                  {isDeleting ? 'Đang xóa...' : 'Xóa tài khoản'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Role Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-muted-foreground hover:bg-muted rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Đổi quyền truy cập</h2>
              <p className="text-sm text-muted-foreground font-medium mb-6">
                Chỉnh sửa quyền hạn cho{' '}
                <span className="font-bold text-foreground/80">{userToEdit?.email}</span>
              </p>

              {editErrorMsg && (
                <div className="p-3 mb-4 text-sm text-red-400 bg-red-500/15 border border-red-500/30 rounded-xl font-medium">
                  {editErrorMsg}
                </div>
              )}

              <form onSubmit={confirmEditUser} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-foreground/80 mb-1">Vai trò</label>
                  <select
                    value={editRole}
                    onChange={e => setEditRole(e.target.value)}
                    className="w-full px-4 py-2.5 bg-muted/60 border border-border rounded-xl text-foreground focus:ring-2 focus:ring-ring/50 font-medium"
                  >
                    <option value="employee">Nhân viên (Employee)</option>
                    <option value="driver">Tài xế (Driver)</option>
                    <option value="admin">Quản trị viên (Admin)</option>
                  </select>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 py-2.5 bg-muted hover:bg-muted text-foreground/80 font-bold rounded-xl transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isEditing}
                    className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center"
                  >
                    {isEditing ? <span className="animate-spin mr-2">⟳</span> : null}
                    {isEditing ? 'Đang cập nhật...' : 'Cập nhật'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
