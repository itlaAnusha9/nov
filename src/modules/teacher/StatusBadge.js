import React from 'react';

const StatusBadge = ({ status }) => {
  const statusConfig = {
    present: { label: 'PRESENT', className: 'status-present', icon: '✓' },
    absent: { label: 'ABSENT', className: 'status-absent', icon: '✗' },
    late: { label: 'LATE', className: 'status-late', icon: '⌚' }
  };
  
  const config = statusConfig[status] || statusConfig.absent;
  
  return (
    <span className={`status-badge ${config.className}`}>
      <span className="status-icon">{config.icon}</span>
      {config.label}
    </span>
  );
};

export default StatusBadge;