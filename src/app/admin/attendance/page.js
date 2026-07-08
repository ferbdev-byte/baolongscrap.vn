'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  Search,
  MapPin,
  Clock,
  Calendar,
  Image as ImageIcon,
  X,
  User,
  Activity,
  Download,
  ClipboardList,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';

export default function AttendanceAdminPage() {
  const [activeTab, setActiveTab] = useState('attendance'); // 'attendance' | 'leaves'
  const [logs, setLogs] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [waypoints, setWaypoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Default: from 1st of current month to today (or end of month)
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  const formatDateString = date => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [startDate, setStartDate] = useState(formatDateString(firstDay));
  const [endDate, setEndDate] = useState(formatDateString(today));
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchLogs();
    fetchLeaves();
    fetchWaypoints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const url = new URL('/api/admin/attendance', window.location.origin);
      if (startDate) url.searchParams.append('startDate', startDate);
      if (endDate) url.searchParams.append('endDate', endDate);

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setLogs(data || []);
      }
    } catch (error) {
      console.error('Failed to fetch attendance logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaves = async () => {
    try {
      const url = new URL('/api/admin/leaves', window.location.origin);
      if (startDate) url.searchParams.append('startDate', startDate);
      if (endDate) url.searchParams.append('endDate', endDate);

      const res = await fetch(url);
      if (res.ok) {
        const result = await res.json();
        setLeaves(result.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch leaves:', error);
    }
  };

  const fetchWaypoints = async () => {
    try {
      const url = new URL('/api/admin/waypoints', window.location.origin);
      if (startDate) url.searchParams.append('startDate', startDate);
      if (endDate) url.searchParams.append('endDate', endDate);

      const res = await fetch(url);
      if (res.ok) {
        const result = await res.json();
        setWaypoints(result || []);
      }
    } catch (error) {
      console.error('Failed to fetch waypoints:', error);
    }
  };

  const handleUpdateLeaveStatus = async (id, status) => {
    if (!confirm(`Bạn có chắc muốn ${status === 'approved' ? 'duyệt' : 'từ chối'} đơn này?`))
      return;
    try {
      const res = await fetch('/api/admin/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        fetchLeaves(); // refetch
      } else {
        alert('Có lỗi xảy ra!');
      }
    } catch (error) {
      alert('Có lỗi xảy ra!');
    }
  };

  const getPublicUrl = path => {
    if (!path) return null;
    if (path.startsWith('http')) return path; // Đã là full URL
    const supabase = createClient();
    const { data } = supabase.storage.from('attendance_proofs').getPublicUrl(path);
    return data.publicUrl;
  };

  const filteredLogs = logs.filter(log => {
    const searchStr = searchQuery.toLowerCase();
    const nameMatch = log.profiles?.full_name?.toLowerCase().includes(searchStr);
    const emailMatch = log.profiles?.email?.toLowerCase().includes(searchStr);
    return nameMatch || emailMatch;
  });

  const filteredLeaves = leaves.filter(leave => {
    const searchStr = searchQuery.toLowerCase();
    const nameMatch = leave.user_name?.toLowerCase().includes(searchStr);
    const emailMatch = leave.user_email?.toLowerCase().includes(searchStr);
    return nameMatch || emailMatch;
  });

  const filteredWaypoints = waypoints.filter(wp => {
    const searchStr = searchQuery.toLowerCase();
    const nameMatch = wp.profiles?.full_name?.toLowerCase().includes(searchStr);
    const emailMatch = wp.profiles?.email?.toLowerCase().includes(searchStr);
    return nameMatch || emailMatch;
  });

  // Gom nhóm dữ liệu theo ngày
  const groupedLogs = filteredLogs.reduce((acc, log) => {
    const dateKey = new Date(log.check_in_time).toLocaleDateString('vi-VN');
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(log);
    return acc;
  }, {});

  const exportToExcel = async () => {
    try {
      if (!startDate || !endDate) {
        alert('Vui lòng chọn khoảng thời gian');
        return;
      }

      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both ends

      if (diffDays > 60) {
        alert(
          'Chỉ hỗ trợ xuất tối đa 60 ngày để tránh quá tải. Vui lòng chọn khoảng thời gian ngắn hơn.'
        );
        return;
      }

      // Dynamic imports for performance
      const ExcelJS = (await import('exceljs')).default || (await import('exceljs'));
      const { saveAs } = (await import('file-saver')).default || (await import('file-saver'));

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Chấm Công');

      // 1. Tạo danh sách các ngày dạng DD/MM
      const dayStrings = [];
      const dateObjects = [];
      for (let i = 0; i < diffDays; i++) {
        const current = new Date(start);
        current.setDate(start.getDate() + i);
        const dd = String(current.getDate()).padStart(2, '0');
        const mm = String(current.getMonth() + 1).padStart(2, '0');
        dayStrings.push(`${dd}/${mm}`);
        dateObjects.push(new Date(current)); // keep object for leave checking
      }

      // 2. Gom nhóm dữ liệu theo từng nhân viên (dựa vào email)
      const employeeMap = {};

      // Chèn nhân viên từ điểm danh
      filteredLogs.forEach(log => {
        const email = log.profiles?.email || 'unknown';
        const name = log.profiles?.full_name || 'Không rõ';
        if (!employeeMap[email]) {
          employeeMap[email] = { 'Tên nhân viên': name, Email: email, 'Tổng công': 0 };
          dayStrings.forEach(ds => (employeeMap[email][ds] = ''));
        }
      });
      // Chèn nhân viên từ đơn xin nghỉ (trường hợp họ nghỉ ko điểm danh)
      filteredLeaves.forEach(leave => {
        const email = leave.user_email || 'unknown';
        const name = leave.user_name || 'Không rõ';
        if (!employeeMap[email]) {
          employeeMap[email] = { 'Tên nhân viên': name, Email: email, 'Tổng công': 0 };
          dayStrings.forEach(ds => (employeeMap[email][ds] = ''));
        }
      });

      // 3. Điền log điểm danh
      filteredLogs.forEach(log => {
        const email = log.profiles?.email || 'unknown';
        const dateObj = new Date(log.check_in_time);
        const dd = String(dateObj.getDate()).padStart(2, '0');
        const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
        const dayStr = `${dd}/${mm}`;

        const checkIn = dateObj.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        const checkOut = log.check_out_time
          ? new Date(log.check_out_time).toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
            })
          : '...';
        const type = log.attendance_type === 'remote' ? '(C.Trình)' : '(V.Phòng)';
        const cellValue = `${checkIn} -> ${checkOut} ${type}`;

        if (employeeMap[email] && employeeMap[email][dayStr] !== undefined) {
          if (employeeMap[email][dayStr] === '') {
            employeeMap[email][dayStr] = cellValue;
            employeeMap[email]['Tổng công'] += 1;
          } else {
            employeeMap[email][dayStr] += `\n${cellValue}`;
          }
        }
      });

      // 4. Điền đơn xin nghỉ phép (những ngày được duyệt)
      filteredLeaves.forEach(leave => {
        if (leave.status === 'approved') {
          const email = leave.user_email || 'unknown';
          const leaveStart = new Date(leave.start_date);
          const leaveEnd = new Date(leave.end_date);

          dateObjects.forEach((dObj, idx) => {
            const dayStr = dayStrings[idx];
            // Normalize times to midnight for safe comparison
            const checkDate = new Date(dObj.getFullYear(), dObj.getMonth(), dObj.getDate());
            const sDate = new Date(
              leaveStart.getFullYear(),
              leaveStart.getMonth(),
              leaveStart.getDate()
            );
            const eDate = new Date(leaveEnd.getFullYear(), leaveEnd.getMonth(), leaveEnd.getDate());

            if (checkDate >= sDate && checkDate <= eDate) {
              if (employeeMap[email] && employeeMap[email][dayStr] === '') {
                employeeMap[email][dayStr] = 'Nghỉ phép';
              }
            }
          });
        }
      });

      const excelData = Object.values(employeeMap);

      if (excelData.length === 0) {
        alert('Không có dữ liệu để xuất trong khoảng thời gian này!');
        return;
      }

      // Add headers
      const headers = ['Tên nhân viên', 'Email', 'Tổng công', ...dayStrings];
      worksheet.addRow(headers);

      // Add rows
      excelData.forEach(row => {
        const rowData = [
          row['Tên nhân viên'],
          row['Email'],
          row['Tổng công'],
          ...dayStrings.map(ds => row[ds]),
        ];
        worksheet.addRow(rowData);
      });

      // Adjust column widths
      worksheet.getColumn(1).width = 25; // Tên
      worksheet.getColumn(2).width = 30; // Email
      worksheet.getColumn(3).width = 10; // Tổng công
      for (let i = 0; i < dayStrings.length; i++) {
        worksheet.getColumn(4 + i).width = 22; // Các cột ngày
      }

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const fileName = `BangChamCong_${startDate}_den_${endDate}.xlsx`;

      saveAs(blob, fileName);
    } catch (error) {
      console.error('Lỗi khi xuất excel:', error);
      alert('Đã có lỗi xảy ra khi xuất Excel');
    }
  };

  const getStatusBadge = status => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
            <CheckCircle className="w-3 h-3" /> Đã duyệt
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
            <XCircle className="w-3 h-3" /> Từ chối
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <AlertCircle className="w-3 h-3" /> Chờ duyệt
          </span>
        );
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-6 h-6 text-eco-600" />
            Nhật ký Chấm công & Nghỉ phép
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Quản lý lịch sử điểm danh, vị trí làm việc và đơn xin nghỉ phép
          </p>
        </div>

        <button
          onClick={exportToExcel}
          disabled={loading || (filteredLogs.length === 0 && filteredLeaves.length === 0)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-eco-600 hover:bg-eco-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-eco-600/20"
        >
          <Download className="w-5 h-5" />
          Xuất file Excel
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100/50 p-1 rounded-xl mb-6 w-full md:w-fit border border-slate-200/60">
        <button
          onClick={() => setActiveTab('attendance')}
          className={`flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
            activeTab === 'attendance'
              ? 'bg-white text-eco-600 shadow-sm ring-1 ring-slate-200/50'
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
          }`}
        >
          <Clock className="w-4 h-4" />
          Lịch sử Chấm công
        </button>
        <button
          onClick={() => setActiveTab('leaves')}
          className={`flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
            activeTab === 'leaves'
              ? 'bg-white text-eco-600 shadow-sm ring-1 ring-slate-200/50'
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          Đơn xin nghỉ phép
          {leaves.filter(l => l.status === 'pending').length > 0 && (
            <span className="ml-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-[10px] font-bold text-rose-600">
              {leaves.filter(l => l.status === 'pending').length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('waypoints')}
          className={`flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
            activeTab === 'waypoints'
              ? 'bg-white text-eco-600 shadow-sm ring-1 ring-slate-200/50'
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Báo cáo điểm dừng
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên hoặc email nhân viên..."
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-eco-500/50"
          />
        </div>
        <div className="flex w-full md:w-auto gap-2">
          <div className="relative flex-1 md:w-40">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-eco-500/50"
              title="Từ ngày"
            />
          </div>
          <div className="flex items-center text-slate-400">-</div>
          <div className="relative flex-1 md:w-40">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-eco-500/50"
              title="Đến ngày"
            />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-10 text-center text-slate-500">Đang tải dữ liệu...</div>
          ) : activeTab === 'attendance' ? (
            filteredLogs.length === 0 ? (
              <div className="p-10 flex flex-col items-center justify-center text-slate-400">
                <Clock className="w-10 h-10 mb-2 opacity-50" />
                <p>Không có lịch sử chấm công nào trong khoảng thời gian này.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                  <tr>
                    <th className="px-6 py-4">Nhân viên</th>
                    <th className="px-6 py-4">Loại hình</th>
                    <th className="px-6 py-4">Check-in</th>
                    <th className="px-6 py-4">Check-out</th>
                    <th className="px-6 py-4">Vị trí GPS</th>
                    <th className="px-6 py-4 text-center">Ảnh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Object.keys(groupedLogs).map(dateKey => (
                    <React.Fragment key={dateKey}>
                      <tr className="bg-slate-50/80 border-t border-slate-200">
                        <td colSpan="6" className="px-6 py-3 font-semibold text-slate-700">
                          Ngày {dateKey}
                        </td>
                      </tr>
                      {groupedLogs[dateKey].map(log => (
                        <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-eco-100 flex items-center justify-center flex-shrink-0">
                                <User className="w-4 h-4 text-eco-600" />
                              </div>
                              <div>
                                <p className="font-semibold text-slate-900">
                                  {log.profiles?.full_name || 'Không rõ'}
                                </p>
                                <p className="text-xs text-slate-500">{log.profiles?.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                                log.attendance_type === 'remote'
                                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                                  : 'bg-green-50 text-green-700 border-green-200'
                              }`}
                            >
                              {log.attendance_type === 'remote' ? 'Công trình' : 'Văn phòng'}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-900">
                            {new Date(log.check_in_time).toLocaleTimeString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </td>
                          <td className="px-6 py-4">
                            {log.check_out_time ? (
                              <span className="font-medium text-slate-900">
                                {new Date(log.check_out_time).toLocaleTimeString('vi-VN', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            ) : (
                              <span className="text-slate-400 text-xs italic">Chưa check-out</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            {log.latitude && log.longitude ? (
                              <a
                                href={`https://www.google.com/maps/search/?api=1&query=${log.latitude},${log.longitude}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 hover:underline font-medium text-sm transition-colors"
                              >
                                <MapPin className="w-4 h-4" />
                                Bản đồ
                              </a>
                            ) : (
                              <span className="text-slate-400 text-sm">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-center">
                            {log.photo_url ? (
                              <button
                                onClick={() => setSelectedImage(getPublicUrl(log.photo_url))}
                                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                                title="Xem ảnh"
                              >
                                <ImageIcon className="w-5 h-5" />
                              </button>
                            ) : (
                              <span className="text-slate-300">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            )
          ) : activeTab === 'waypoints' ? (
            filteredWaypoints.length === 0 ? (
              <div className="p-10 flex flex-col items-center justify-center text-slate-400">
                <MapPin className="w-10 h-10 mb-2 opacity-50" />
                <p>Không có báo cáo điểm dừng nào trong khoảng thời gian này.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                  <tr>
                    <th className="px-6 py-4">Nhân viên</th>
                    <th className="px-6 py-4">Thời gian</th>
                    <th className="px-6 py-4">Ghi chú</th>
                    <th className="px-6 py-4">Vị trí GPS</th>
                    <th className="px-6 py-4 text-center">Ảnh đính kèm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredWaypoints.map(wp => (
                    <tr key={wp.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-eco-100 flex items-center justify-center flex-shrink-0">
                            <User className="w-4 h-4 text-eco-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {wp.profiles?.full_name || 'Không rõ'}
                            </p>
                            <p className="text-xs text-slate-500">{wp.profiles?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {new Date(wp.created_at).toLocaleString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-6 py-4 italic text-slate-600">
                        &quot;{wp.location_note || 'Báo cáo lộ trình'}&quot;
                      </td>
                      <td className="px-6 py-4">
                        {wp.latitude && wp.longitude ? (
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${wp.latitude},${wp.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 hover:underline font-medium text-sm transition-colors"
                          >
                            <MapPin className="w-4 h-4" />
                            Bản đồ
                          </a>
                        ) : (
                          <span className="text-slate-400 text-sm">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {wp.photo_url ? (
                          <button
                            onClick={() => setSelectedImage(getPublicUrl(wp.photo_url))}
                            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                            title="Xem ảnh"
                          >
                            <ImageIcon className="w-5 h-5" />
                          </button>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : filteredLeaves.length === 0 ? (
            <div className="p-10 flex flex-col items-center justify-center text-slate-400">
              <ClipboardList className="w-10 h-10 mb-2 opacity-50" />
              <p>Không có đơn xin nghỉ nào trong khoảng thời gian này.</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                <tr>
                  <th className="px-6 py-4">Nhân viên</th>
                  <th className="px-6 py-4">Ngày gửi đơn</th>
                  <th className="px-6 py-4">Thời gian nghỉ</th>
                  <th className="px-6 py-4 w-1/3">Lý do</th>
                  <th className="px-6 py-4">Trạng thái</th>
                  <th className="px-6 py-4 text-center">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeaves.map(leave => (
                  <tr key={leave.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-eco-100 flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-eco-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{leave.user_name}</p>
                          <p className="text-xs text-slate-500">{leave.user_email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {new Date(leave.created_at).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">
                        {new Date(leave.start_date).toLocaleDateString('vi-VN')}
                        {leave.start_date !== leave.end_date &&
                          ` - ${new Date(leave.end_date).toLocaleDateString('vi-VN')}`}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="italic text-slate-600">&quot;{leave.reason}&quot;</span>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(leave.status)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {leave.status === 'pending' ? (
                          <>
                            <button
                              onClick={() => handleUpdateLeaveStatus(leave.id, 'approved')}
                              className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                              title="Duyệt đơn"
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleUpdateLeaveStatus(leave.id, 'rejected')}
                              className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                              title="Từ chối"
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                          </>
                        ) : (
                          <span className="text-slate-300 text-xs">Đã xử lý</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] bg-transparent flex items-center justify-center"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
            >
              <X className="w-6 h-6" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedImage}
              alt="Minh chứng chấm công"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
