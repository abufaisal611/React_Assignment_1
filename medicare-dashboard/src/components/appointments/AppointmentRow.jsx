
import React from 'react';
import Badge from '../ui/Badge.jsx';
import { formatDate, formatTime } from '../../utils/format.js';

const AppointmentRow = ({ appointment, doctor, onStatusChange, onDelete }) => {
  const { id, patientName, phone, date, time, status, note } = appointment;

  return (
    <tr className="border-b border-[#E2E8F0] hover:bg-slate-50/50 transition-colors text-sm">
      <td className="px-4 py-3.5 alignment-top">
        <div className="font-semibold text-[#0F172A]">{patientName}</div>
        <div className="text-xs text-[#64748B] font-mono mt-0.5">{phone}</div>
      </td>
      
      <td className="px-4 py-3.5 alignment-top">
        {doctor ? (
          <>
            <div className="font-medium text-[#0F172A]">{doctor.name}</div>
            <div className="text-xs text-[#64748B]">{doctor.department}</div>
          </>
        ) : (
          <div className="text-xs text-red-500 font-medium">Unallocated Practitioner</div>
        )}
      </td>
      
      <td className="px-4 py-3.5 alignment-top whitespace-nowrap">
        <div className="text-[#0F172A] font-medium">{formatDate(date)}</div>
        <div className="text-xs text-[#64748B] mt-0.5">{formatTime(time)}</div>
      </td>
      
      <td className="px-4 py-3.5 alignment-top">
        <div className="space-y-1.5">
          <Badge variant={status}>{status}</Badge>
          <div className="block">
            <select
              value={status}
              onChange={(e) => onStatusChange(id, e.target.value)}
              className="text-xs text-[#64748B] border border-[#E2E8F0] rounded p-1 bg-white focus:outline-none focus:ring-1 focus:ring-[#0F766E] cursor-pointer"
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </td>
      
      <td className="px-4 py-3.5 alignment-top">
        <button
          onClick={() => onDelete(id)}
          className="text-xs font-semibold text-[#DC2626] hover:text-[#DC2626]/80 transition-colors p-1 rounded hover:bg-red-50 cursor-pointer"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default AppointmentRow;