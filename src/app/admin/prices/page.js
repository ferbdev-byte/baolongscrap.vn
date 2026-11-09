'use client';

import { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Save,
  X,
  RefreshCw,
  AlertTriangle,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function InternalPricesPage() {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [isAdding, setIsAdding] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/prices');
      if (res.ok) {
        const data = await res.json();
        setPrices(data);
      }
    } catch (error) {
      console.error('Error fetching prices:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = price => {
    setIsEditing(price.id);
    setEditForm(price);
  };

  const handleCancelEdit = () => {
    setIsEditing(null);
    setEditForm({});
    setIsAdding(false);
  };

  const handleSave = async e => {
    e.preventDefault();
    try {
      const method = isAdding ? 'POST' : 'PUT';
      const res = await fetch('/api/admin/prices', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });

      if (res.ok) {
        toast.success(isAdding ? 'Thêm mới thành công!' : 'Cập nhật thành công!');
        await fetchPrices();
        handleCancelEdit();
      } else {
        const errData = await res.json();
        toast.error(`Lỗi: ${errData.error || 'Có lỗi xảy ra khi lưu dữ liệu!'}`);
      }
    } catch (error) {
      console.error('Error saving:', error);
      toast.error('Lỗi kết nối. Vui lòng thử lại!');
    }
  };

  const handleDelete = async id => {
    try {
      const res = await fetch(`/api/admin/prices?id=${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        toast.success('Đã xóa thành công!');
        await fetchPrices();
      } else {
        toast.error('Có lỗi xảy ra khi xóa!');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      toast.error('Lỗi kết nối. Vui lòng thử lại!');
    } finally {
      setDeleteConfirmId(null);
    }
  };

  const renderTrendIcon = trend => {
    switch (trend) {
      case 'up':
        return (
          <span className="flex items-center text-primary bg-primary-soft px-2 py-1 rounded text-xs font-bold">
            <ArrowUpRight className="w-3 h-3 mr-1" /> Tăng
          </span>
        );
      case 'down':
        return (
          <span className="flex items-center text-red-400 bg-red-500/15 px-2 py-1 rounded text-xs font-bold">
            <ArrowDownRight className="w-3 h-3 mr-1" /> Giảm
          </span>
        );
      default:
        return (
          <span className="flex items-center text-muted-foreground bg-muted px-2 py-1 rounded text-xs font-bold">
            <Minus className="w-3 h-3 mr-1" /> Ổn định
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">
            Bảng Giá Nội Bộ
          </h1>
          <p className="text-muted-foreground font-medium">
            Bảng giá tham khảo dành riêng cho Sale chốt khách. (Không hiển thị ra ngoài website)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchPrices}
            className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted text-foreground/80 font-bold rounded-xl transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Làm mới
          </button>
          <button
            onClick={() => {
              setIsAdding(true);
              setEditForm({
                category: 'Đồng',
                material: '',
                price_min: 0,
                price_max: 0,
                unit: 'vnđ/kg',
                trend: 'stable',
                is_active: true,
              });
              setIsEditing('new');
            }}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-xl transition-colors"
          >
            <Plus className="w-5 h-5" /> Thêm Loại Mới
          </button>
        </div>
      </div>

      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/60 border-b border-border">
                <th className="p-4 font-bold text-muted-foreground text-sm">Phân loại</th>
                <th className="p-4 font-bold text-muted-foreground text-sm">Chi tiết</th>
                <th className="p-4 font-bold text-muted-foreground text-sm">Giá Sàn (Min)</th>
                <th className="p-4 font-bold text-muted-foreground text-sm">Giá Trần (Max)</th>
                <th className="p-4 font-bold text-muted-foreground text-sm">Đơn vị</th>
                <th className="p-4 font-bold text-muted-foreground text-sm">Xu hướng (Public)</th>
                <th className="p-4 font-bold text-muted-foreground text-sm text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isAdding && (
                <tr className="bg-blue-500/15">
                  <td className="p-4">
                    <input
                      type="text"
                      className="w-full p-2 border rounded"
                      placeholder="Nhóm (Đồng, Sắt...)"
                      value={editForm.category}
                      onChange={e => setEditForm({ ...editForm, category: e.target.value })}
                    />
                  </td>
                  <td className="p-4">
                    <input
                      type="text"
                      className="w-full p-2 border rounded"
                      placeholder="Tên chi tiết"
                      value={editForm.material}
                      onChange={e => setEditForm({ ...editForm, material: e.target.value })}
                    />
                  </td>
                  <td className="p-4">
                    <input
                      type="number"
                      className="w-24 p-2 border rounded"
                      value={editForm.price_min}
                      onChange={e => setEditForm({ ...editForm, price_min: e.target.value })}
                    />
                  </td>
                  <td className="p-4">
                    <input
                      type="number"
                      className="w-24 p-2 border rounded"
                      value={editForm.price_max}
                      onChange={e => setEditForm({ ...editForm, price_max: e.target.value })}
                    />
                  </td>
                  <td className="p-4">
                    <input
                      type="text"
                      className="w-20 p-2 border rounded"
                      value={editForm.unit}
                      onChange={e => setEditForm({ ...editForm, unit: e.target.value })}
                    />
                  </td>
                  <td className="p-4">
                    <select
                      className="p-2 border rounded"
                      value={editForm.trend}
                      onChange={e => setEditForm({ ...editForm, trend: e.target.value })}
                    >
                      <option value="up">Tăng 📈</option>
                      <option value="stable">Ổn định ➖</option>
                      <option value="down">Giảm 📉</option>
                    </select>
                  </td>
                  <td className="p-4 text-right flex justify-end gap-2">
                    <button
                      onClick={handleSave}
                      className="p-2 bg-primary-soft text-primary rounded hover:bg-green-500/25"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="p-2 bg-muted text-foreground/80 rounded hover:bg-muted"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )}

              {loading && !isAdding ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-muted-foreground">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : (
                prices.map(price =>
                  isEditing === price.id ? (
                    <tr key={price.id} className="bg-blue-500/15">
                      <td className="p-4">
                        <input
                          type="text"
                          className="w-full p-2 border rounded"
                          value={editForm.category}
                          onChange={e => setEditForm({ ...editForm, category: e.target.value })}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="text"
                          className="w-full p-2 border rounded"
                          value={editForm.material}
                          onChange={e => setEditForm({ ...editForm, material: e.target.value })}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          className="w-24 p-2 border rounded"
                          value={editForm.price_min}
                          onChange={e => setEditForm({ ...editForm, price_min: e.target.value })}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          className="w-24 p-2 border rounded"
                          value={editForm.price_max}
                          onChange={e => setEditForm({ ...editForm, price_max: e.target.value })}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="text"
                          className="w-20 p-2 border rounded"
                          value={editForm.unit}
                          onChange={e => setEditForm({ ...editForm, unit: e.target.value })}
                        />
                      </td>
                      <td className="p-4">
                        <select
                          className="p-2 border rounded"
                          value={editForm.trend}
                          onChange={e => setEditForm({ ...editForm, trend: e.target.value })}
                        >
                          <option value="up">Tăng 📈</option>
                          <option value="stable">Ổn định ➖</option>
                          <option value="down">Giảm 📉</option>
                        </select>
                      </td>
                      <td className="p-4 text-right flex justify-end gap-2">
                        <button
                          onClick={handleSave}
                          className="p-2 bg-primary-soft text-primary rounded hover:bg-green-500/25"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="p-2 bg-muted text-foreground/80 rounded hover:bg-muted"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ) : (
                    <tr key={price.id} className="hover:bg-muted/60 transition-colors">
                      <td className="p-4 font-bold text-foreground">{price.category}</td>
                      <td className="p-4 text-foreground/80">{price.material}</td>
                      <td className="p-4 font-bold text-muted-foreground">
                        {Number(price.price_min).toLocaleString('vi-VN')}
                      </td>
                      <td className="p-4 font-bold text-primary">
                        {Number(price.price_max).toLocaleString('vi-VN')}
                      </td>
                      <td className="p-4 text-muted-foreground text-sm">{price.unit}</td>
                      <td className="p-4">{renderTrendIcon(price.trend)}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEdit(price)}
                            className="p-2 text-blue-400 hover:bg-blue-500/15 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(price.id)}
                            className="p-2 text-red-400 hover:bg-red-500/15 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )
              )}
            </tbody>
          </table>
          {!loading && prices.length === 0 && !isAdding && (
            <div className="text-center py-10">
              <p className="text-muted-foreground">Chưa có dữ liệu bảng giá. Vui lòng thêm dữ liệu mới.</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-card rounded-2xl shadow-xl border border-border w-full max-w-sm overflow-hidden transform transition-all">
            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Xác nhận xóa</h3>
              <p className="text-muted-foreground font-medium">
                Bạn có chắc chắn muốn xóa loại phế liệu này? Hành động này không thể hoàn tác.
              </p>
            </div>
            <div className="p-4 bg-muted/60 border-t border-border flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 font-bold text-muted-foreground hover:bg-muted bg-muted rounded-xl transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-colors"
              >
                Xác nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
