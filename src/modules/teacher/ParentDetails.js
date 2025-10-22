import React, { useState, useEffect, useRef } from 'react';

// Mock services
const studentService = {
  getAllStudentsWithPerformance: () => [
    {
      id: 1,
      name: 'John Smith',
      status: 'Active',
      performance: {
        marks: [
          { subject: 'Mathematics', marks: 85 },
          { subject: 'Science', marks: 78 },
          { subject: 'English', marks: 92 }
        ],
        overallPercentage: 85,
        performanceStatus: 'Good'
      }
    },
    {
      id: 2,
      name: 'Emma Johnson',
      status: 'Active',
      performance: {
        marks: [
          { subject: 'Mathematics', marks: 72 },
          { subject: 'Science', marks: 68 },
          { subject: 'English', marks: 75 }
        ],
        overallPercentage: 72,
        performanceStatus: 'Average'
      }
    }
  ]
};

const messageService = {
  getMessages: (parentId) => [
    {
      id: 1,
      text: 'Hello! How is my child performing in class?',
      sender: 'parent',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      read: true
    },
    {
      id: 2,
      text: 'Your child is doing well and showing good progress in mathematics.',
      sender: 'teacher',
      timestamp: new Date(Date.now() - 43200000).toISOString(),
      read: true
    }
  ],
  sendMessage: (parentId, message, sender) => [
    {
      id: Date.now(),
      text: message,
      sender: sender,
      timestamp: new Date().toISOString(),
      read: sender === 'teacher'
    }
  ]
};

// Color variables
const colors = {
  primary: '#2D5D7B',
  primaryLight: 'rgba(45, 93, 123, 0.1)',
  secondary: '#79B3D7',
  accent: '#A62D69',
  accentLight: 'rgba(166, 45, 105, 0.1)',
  light: '#F4F8FB',
  dark: '#222831',
  success: '#3CB371',
  warning: '#FFC107',
  danger: '#DC3545',
  info: '#4DD0E1',
  muted: '#B0BEC5',
  white: '#FFFFFF',
  borderColor: 'rgba(0, 0, 0, 0.1)'
};

// Parent Message Interface Component
const ParentMessageInterface = ({ parent, onClose, onSendMessage }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadMessages();
  }, [parent]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = () => {
    setIsLoading(true);
    setTimeout(() => {
      const parentMessages = messageService.getMessages(`parent_${parent.id}`);
      setMessages(parentMessages);
      setIsLoading(false);
    }, 500);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const messageText = newMessage.trim();
    setNewMessage('');
    setIsLoading(true);

    setTimeout(() => {
      const updatedMessages = messageService.sendMessage(`parent_${parent.id}`, messageText, 'teacher');
      setMessages(updatedMessages);
      setIsLoading(false);

      setTimeout(() => {
        const parentReplies = [
          `Thank you for updating me about ${parent.studentName}'s progress. We'll discuss this at home.`,
          `I appreciate you reaching out about ${parent.studentName}'s performance. How can we help improve?`,
          `We've noticed ${parent.studentName} has been struggling with homework lately. Any suggestions?`,
          `Thank you for your support with ${parent.studentName}'s education. The improvement is noticeable!`,
          `We're concerned about ${parent.studentName}'s recent test scores. Can we schedule a meeting?`
        ];
        const randomReply = parentReplies[Math.floor(Math.random() * parentReplies.length)];
        const finalMessages = messageService.sendMessage(`parent_${parent.id}`, randomReply, 'parent');
        setMessages(finalMessages);
        
        if (onSendMessage) {
          onSendMessage(parent.id, randomReply);
        }
      }, 3000);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isSameDay = (date1, date2) => {
    return new Date(date1).toDateString() === new Date(date2).toDateString();
  };

  // Message Interface Styles
  const messageOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px'
  };

  const messageInterfaceStyle = {
    width: '100%',
    maxWidth: '800px',
    height: '80vh',
    backgroundColor: colors.white,
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
  };

  const messageHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 20px',
    borderBottom: `1px solid ${colors.borderColor}`,
    backgroundColor: colors.light,
    borderRadius: '12px 12px 0 0'
  };

  const contactInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  };

  const backButtonStyle = {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '50%',
    transition: 'all 0.2s ease'
  };

  const avatarStyle = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: colors.primary,
    color: colors.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '14px'
  };

  const contactDetailsStyle = {
    display: 'flex',
    flexDirection: 'column'
  };

  const contactNameStyle = {
    margin: 0,
    fontSize: '16px',
    color: colors.dark,
    fontWeight: '600'
  };

  const contactSubtitleStyle = {
    margin: '2px 0 0 0',
    fontSize: '12px',
    color: colors.muted
  };

  const studentInfoStyle = {
    marginTop: '4px',
    padding: '6px 12px',
    backgroundColor: colors.primaryLight,
    borderRadius: '6px',
    fontSize: '11px',
    color: colors.primary,
    fontWeight: '500'
  };

  const messagesContainerStyle = {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    backgroundColor: '#e5ddd5',
    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%239C92AC' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E\")"
  };

  const loadingMessagesStyle = {
    textAlign: 'center',
    padding: '20px',
    color: colors.muted,
    fontSize: '14px'
  };

  const messagesListStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  };

  const dateSeparatorStyle = {
    textAlign: 'center',
    margin: '16px 0',
    color: colors.muted,
    fontSize: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: '4px 12px',
    borderRadius: '12px',
    display: 'inline-block',
    marginLeft: 'auto',
    marginRight: 'auto'
  };

  const messageBubbleBaseStyle = {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '4px',
    maxWidth: '70%'
  };

  const messageContentStyle = {
    padding: '12px 16px',
    borderRadius: '12px',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
    lineHeight: '1.4'
  };

  const messageTimeStyle = {
    fontSize: '10px',
    color: colors.muted,
    float: 'right',
    marginLeft: '8px',
    marginTop: '4px'
  };

  const messageStatusStyle = {
    fontSize: '10px',
    color: colors.muted
  };

  const messageInputContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '16px 20px',
    borderTop: `1px solid ${colors.borderColor}`,
    backgroundColor: colors.light,
    borderRadius: '0 0 12px 12px',
    gap: '8px'
  };

  const messageInputWrapperStyle = {
    flex: 1
  };

  const messageInputStyle = {
    width: '100%',
    border: 'none',
    borderRadius: '20px',
    padding: '12px 16px',
    backgroundColor: colors.white,
    resize: 'none',
    fontFamily: 'inherit',
    fontSize: '14px',
    maxHeight: '100px',
    outline: 'none',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
    lineHeight: '1.4'
  };

  const sendButtonStyle = {
    background: colors.primary,
    border: 'none',
    color: colors.white,
    padding: '8px 16px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 0.2s ease',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  return (
    <div style={messageOverlayStyle}>
      <div style={messageInterfaceStyle}>
        {/* Header */}
        <div style={messageHeaderStyle}>
          <div style={contactInfoStyle}>
            <button 
              style={backButtonStyle}
              onClick={onClose}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = colors.primaryLight;
                e.target.style.color = colors.primary;
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'inherit';
              }}
            >
              ←
            </button>
            <div style={avatarStyle}>
              {parent.parentName.split(' ').map(n => n[0]).join('')}
            </div>
            <div style={contactDetailsStyle}>
              <h3 style={contactNameStyle}>{parent.parentName}</h3>
              <p style={contactSubtitleStyle}>{parent.relationship}</p>
              <div style={studentInfoStyle}>
                Discussing: {parent.studentName} • {parent.studentStatus} • {parent.overallPerformance}% Overall
              </div>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div style={messagesContainerStyle}>
          {isLoading && messages.length === 0 ? (
            <div style={loadingMessagesStyle}>Loading conversation about {parent.studentName}...</div>
          ) : (
            <div style={messagesListStyle}>
              {messages.map((message, index) => {
                const showDate = index === 0 || !isSameDay(message.timestamp, messages[index - 1].timestamp);
                const isSent = message.sender === 'teacher';
                
                return (
                  <React.Fragment key={message.id}>
                    {showDate && (
                      <div style={dateSeparatorStyle}>
                        {formatDate(message.timestamp)}
                      </div>
                    )}
                    <div style={{
                      ...messageBubbleBaseStyle,
                      alignSelf: isSent ? 'flex-end' : 'flex-start',
                      flexDirection: isSent ? 'row-reverse' : 'row'
                    }}>
                      <div style={{
                        ...messageContentStyle,
                        backgroundColor: isSent ? '#dcf8c6' : colors.white,
                        borderBottomRightRadius: isSent ? '4px' : '12px',
                        borderBottomLeftRadius: isSent ? '12px' : '4px'
                      }}>
                        <p style={{ 
                          margin: '0 0 4px 0', 
                          wordWrap: 'break-word',
                          fontSize: '14px'
                        }}>
                          {message.text}
                        </p>
                        <span style={messageTimeStyle}>
                          {formatTime(message.timestamp)}
                        </span>
                      </div>
                      {isSent && (
                        <span style={messageStatusStyle}>
                          {message.read ? '✓✓' : '✓'}
                        </span>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Message Input */}
        <div style={messageInputContainerStyle}>
          <div style={messageInputWrapperStyle}>
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={`Message ${parent.parentName} about ${parent.studentName}...`}
              style={messageInputStyle}
              rows="1"
            />
          </div>
          <button 
            style={{
              ...sendButtonStyle,
              backgroundColor: !newMessage.trim() || isLoading ? colors.muted : colors.primary
            }}
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || isLoading}
            onMouseOver={(e) => {
              if (!e.target.disabled) {
                e.target.style.backgroundColor = '#1a3d52';
                e.target.style.transform = 'scale(1.05)';
              }
            }}
            onMouseOut={(e) => {
              if (!e.target.disabled) {
                e.target.style.backgroundColor = colors.primary;
                e.target.style.transform = 'scale(1)';
              }
            }}
          >
            {isLoading ? '⏳' : '➤'}
          </button>
        </div>
      </div>
    </div>
  );
};

const ParentDetails = () => {
  const [parents, setParents] = useState([]);
  const [filteredParents, setFilteredParents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedParent, setSelectedParent] = useState(null);
  const [showMessages, setShowMessages] = useState(false);

  // Generate parent data connected to students
  const generateParentData = () => {
    const students = studentService.getAllStudentsWithPerformance();
    
    const parentFirstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'David', 'Elizabeth'];
    
    return students.map((student, index) => {
      const studentLastName = student.name.split(' ')[1];
      const parentIndex = index % parentFirstNames.length;
      
      return {
        id: index + 1,
        serialNo: index + 1,
        parentName: `${parentFirstNames[parentIndex]} ${studentLastName}`,
        studentName: student.name,
        studentId: student.id,
        email: `parent${index + 1}@novya.com`,
        phone: `+1 (555) ${String(100 + index).padStart(3, '0')}-${String(1000 + index).padStart(4, '0')}`,
        relationship: index % 2 === 0 ? 'Father' : 'Mother',
        studentStatus: student.status,
        studentMarks: student.performance.marks,
        overallPerformance: student.performance.overallPercentage,
        performanceStatus: student.performance.performanceStatus
      };
    });
  };

  useEffect(() => {
    loadParents();
  }, []);

  useEffect(() => {
    filterParents();
  }, [parents, searchTerm, statusFilter]);

  const loadParents = () => {
    setLoading(true);
    setTimeout(() => {
      try {
        const parentData = generateParentData();
        setParents(parentData);
      } catch (error) {
        console.error('Error loading parents:', error);
        setParents([]);
      }
      setLoading(false);
    }, 500);
  };

  const filterParents = () => {
    let filtered = parents;

    if (searchTerm) {
      filtered = filtered.filter(parent =>
        parent.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        parent.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        parent.relationship.toLowerCase().includes(searchTerm.toLowerCase()) ||
        parent.performanceStatus.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(parent => parent.studentStatus === statusFilter);
    }

    setFilteredParents(filtered);
  };

  const handleMessage = (parent) => {
    setSelectedParent(parent);
    setShowMessages(true);
  };

  const handleCloseMessages = () => {
    setShowMessages(false);
    setSelectedParent(null);
  };

  const handleSendMessage = (parentId, message) => {
    console.log(`Message sent to parent ${parentId} about their child: ${message}`);
  };

  const getPerformanceColor = (performance) => {
    if (performance >= 90) return colors.success;
    if (performance >= 80) return colors.secondary;
    if (performance >= 70) return colors.warning;
    return colors.danger;
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
  };

  // Status Button Styles
  const activeStatusButtonStyle = {
    padding: '6px 16px',
    backgroundColor: colors.success,
    color: colors.white,
    border: 'none',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'default',
    minWidth: '70px',
    textAlign: 'center'
  };

  const inactiveStatusButtonStyle = {
    padding: '6px 16px',
    backgroundColor: colors.danger,
    color: colors.white,
    border: 'none',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'default',
    minWidth: '70px',
    textAlign: 'center'
  };

  // Message Button Style
  const messageButtonStyle = {
    padding: '6px 16px',
    backgroundColor: colors.primary,
    color: colors.white,
    border: 'none',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    minWidth: '70px',
    textAlign: 'center',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px'
  };

  // Main Container Styles
  const containerStyle = {
    padding: '24px',
    backgroundColor: colors.light,
    minHeight: '100vh'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '16px'
  };

  const headerContentStyle = {
    flex: 1
  };

  const titleStyle = {
    margin: '0 0 8px 0',
    color: colors.dark,
    fontSize: '28px',
    fontWeight: '700'
  };

  const subtitleStyle = {
    margin: 0,
    color: colors.muted,
    fontSize: '16px'
  };

  const headerStatsStyle = {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  };

  const statBadgeStyle = {
    padding: '6px 12px',
    backgroundColor: colors.white,
    color: colors.dark,
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
    border: `1px solid ${colors.borderColor}`
  };

  const searchFiltersStyle = {
    display: 'flex',
    gap: '16px',
    marginBottom: '24px',
    flexWrap: 'wrap',
    alignItems: 'center'
  };

  const searchBoxStyle = {
    position: 'relative',
    flex: '1',
    minWidth: '300px',
    maxWidth: '500px'
  };

  const searchInputStyle = {
    width: '100%',
    padding: '12px 40px 12px 16px',
    border: `1px solid ${colors.borderColor}`,
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: colors.white,
    outline: 'none',
    transition: 'border-color 0.2s ease'
  };

  const searchIconStyle = {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: colors.muted
  };

  const filterControlsStyle = {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  };

  const filterSelectStyle = {
    padding: '12px 16px',
    border: `1px solid ${colors.borderColor}`,
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: colors.white,
    color: colors.dark,
    outline: 'none',
    minWidth: '150px'
  };

  const clearFiltersButtonStyle = {
    padding: '12px 16px',
    backgroundColor: 'transparent',
    color: colors.accent,
    border: `1px solid ${colors.accent}`,
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none'
  };

  const resultsInfoStyle = {
    marginBottom: '16px',
    color: colors.muted,
    fontSize: '14px'
  };

  const tableContainerStyle = {
    backgroundColor: colors.white,
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  };

  const tableWrapperStyle = {
    overflowX: 'auto'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse'
  };

  const tableHeaderStyle = {
    backgroundColor: colors.light,
    borderBottom: `1px solid ${colors.borderColor}`
  };

  const tableHeaderCellStyle = {
    padding: '16px',
    textAlign: 'left',
    fontWeight: '600',
    color: colors.dark,
    fontSize: '14px'
  };

  const tableRowStyle = {
    borderBottom: `1px solid ${colors.borderColor}`,
    transition: 'background-color 0.2s ease'
  };

  const tableCellStyle = {
    padding: '16px',
    fontSize: '14px',
    color: colors.dark
  };

  const nameAvatarStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  };

  const smallAvatarStyle = {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: colors.primary,
    color: colors.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    fontSize: '12px',
    flexShrink: 0
  };

  const nameInfoStyle = {
    display: 'flex',
    flexDirection: 'column'
  };

  const nameMainStyle = {
    fontWeight: '600',
    color: colors.dark
  };

  const nameEmailMobileStyle = {
    fontSize: '12px',
    color: colors.muted
  };

  const studentInfoStyle = {
    display: 'flex',
    flexDirection: 'column'
  };

  const studentMainStyle = {
    fontWeight: '600',
    color: colors.dark
  };

  const studentIdStyle = {
    fontSize: '12px',
    color: colors.muted
  };

  const marksContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  };

  const markItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px'
  };

  const subjectStyle = {
    color: colors.muted,
    fontWeight: '500'
  };

  const scoreStyle = {
    color: colors.dark,
    fontWeight: '600'
  };

  const moreMarksStyle = {
    fontSize: '10px',
    color: colors.primary,
    textAlign: 'center',
    marginTop: '2px'
  };

  const noMarksStyle = {
    fontSize: '12px',
    color: colors.muted,
    fontStyle: 'italic'
  };

  const percentageDisplayStyle = {
    width: '100%'
  };

  const performanceBarStyle = {
    padding: '4px 8px',
    borderRadius: '4px',
    color: colors.white,
    fontSize: '11px',
    fontWeight: '600',
    textAlign: 'center',
    minWidth: '40px',
    transition: 'width 0.3s ease'
  };

  const noPerformanceStyle = {
    fontSize: '12px',
    color: colors.muted,
    fontStyle: 'italic'
  };

  const statusTagStyle = {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '600',
    textTransform: 'capitalize'
  };

  const noDataTagStyle = {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '600',
    backgroundColor: colors.muted,
    color: colors.white
  };

  const noParentsStyle = {
    padding: '60px 20px',
    textAlign: 'center',
    color: colors.muted
  };

  const noDataIconStyle = {
    fontSize: '48px',
    marginBottom: '16px'
  };

  const loadingSpinnerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '200px',
    color: colors.muted,
    fontSize: '16px'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={loadingSpinnerStyle}>Loading parent details...</div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {showMessages && selectedParent && (
        <ParentMessageInterface
          parent={selectedParent}
          onClose={handleCloseMessages}
          onSendMessage={handleSendMessage}
        />
      )}
      
      <div style={headerStyle}>
        <div style={headerContentStyle}>
          <h1 style={titleStyle}>Parent Details</h1>
          <p style={subtitleStyle}>Communicate with parents about their child's academic performance</p>
        </div>
        <div style={headerStatsStyle}>
          <div style={statBadgeStyle}>
            Total: <strong>{parents.length}</strong>
          </div>
          <div style={{
            ...statBadgeStyle,
            backgroundColor: colors.success + '20',
            color: colors.success,
            borderColor: colors.success
          }}>
            Active: <strong>{parents.filter(p => p.studentStatus === 'Active').length}</strong>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div style={searchFiltersStyle}>
        <div style={searchBoxStyle}>
          <input
            type="text"
            placeholder="Search by parent name, student name, or performance..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={searchInputStyle}
          />
          <span style={searchIconStyle}>🔍</span>
        </div>
        
        <div style={filterControlsStyle}>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            style={filterSelectStyle}
          >
            <option value="all">All Status</option>
            <option value="Active">Active Students</option>
            <option value="Inactive">Inactive Students</option>
          </select>
          
          {(searchTerm || statusFilter !== 'all') && (
            <button 
              style={clearFiltersButtonStyle}
              onClick={clearFilters}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = colors.accentLight;
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div style={resultsInfoStyle}>
        <p>
          Showing {filteredParents.length} of {parents.length} parents
          {(searchTerm || statusFilter !== 'all') && (
            <span style={{ color: colors.accent }}>
              {' '}(filtered)
            </span>
          )}
        </p>
      </div>

      {/* Parents Table */}
      <div style={tableContainerStyle}>
        <div style={tableWrapperStyle}>
          <table style={tableStyle}>
            <thead style={tableHeaderStyle}>
              <tr>
                <th style={tableHeaderCellStyle}>#</th>
                <th style={tableHeaderCellStyle}>Parent Name</th>
                <th style={{ ...tableHeaderCellStyle, display: window.innerWidth < 768 ? 'none' : 'table-cell' }}>Relationship</th>
                <th style={tableHeaderCellStyle}>Student Name</th>
                <th style={{ ...tableHeaderCellStyle, display: window.innerWidth < 1024 ? 'none' : 'table-cell' }}>Status</th>
                <th style={tableHeaderCellStyle}>Marks</th>
                <th style={tableHeaderCellStyle}>Performance</th>
                <th style={tableHeaderCellStyle}>Grade</th>
                <th style={tableHeaderCellStyle}>Message</th>
              </tr>
            </thead>
            <tbody>
              {filteredParents.map((parent) => (
                <tr 
                  key={parent.id} 
                  style={{
                    ...tableRowStyle,
                    backgroundColor: parent.studentStatus === 'Inactive' ? colors.light : colors.white
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = colors.primaryLight;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = parent.studentStatus === 'Inactive' ? colors.light : colors.white;
                  }}
                >
                  <td style={tableCellStyle}>{parent.serialNo}</td>
                  <td style={tableCellStyle}>
                    <div style={nameAvatarStyle}>
                      <span style={smallAvatarStyle}>
                        {parent.parentName.split(' ').map(n => n[0]).join('')}
                      </span>
                      <div style={nameInfoStyle}>
                        <div style={nameMainStyle}>{parent.parentName}</div>
                        <div style={nameEmailMobileStyle}>{parent.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ ...tableCellStyle, display: window.innerWidth < 768 ? 'none' : 'table-cell' }}>{parent.relationship}</td>
                  <td style={tableCellStyle}>
                    <div style={studentInfoStyle}>
                      <div style={studentMainStyle}>{parent.studentName}</div>
                      <div style={studentIdStyle}>ID: {parent.studentId}</div>
                    </div>
                  </td>
                  <td style={{ ...tableCellStyle, display: window.innerWidth < 1024 ? 'none' : 'table-cell' }}>
                    <button 
                      style={parent.studentStatus === 'Active' ? activeStatusButtonStyle : inactiveStatusButtonStyle}
                    >
                      {parent.studentStatus}
                    </button>
                  </td>
                  <td style={tableCellStyle}>
                    {parent.studentMarks && parent.studentMarks.length > 0 ? (
                      <div style={marksContainerStyle}>
                        {parent.studentMarks.slice(0, 2).map((subject, idx) => (
                          <div key={idx} style={markItemStyle}>
                            <span style={subjectStyle}>{subject.subject.substring(0, 3)}:</span>
                            <span style={scoreStyle}>{subject.marks}%</span>
                          </div>
                        ))}
                        {parent.studentMarks.length > 2 && (
                          <div style={moreMarksStyle}>+{parent.studentMarks.length - 2} more</div>
                        )}
                      </div>
                    ) : (
                      <div style={noMarksStyle}>No marks</div>
                    )}
                  </td>
                  <td style={tableCellStyle}>
                    <div style={percentageDisplayStyle}>
                      {parent.overallPerformance > 0 ? (
                        <div 
                          style={{
                            ...performanceBarStyle,
                            backgroundColor: getPerformanceColor(parent.overallPerformance),
                            width: `${Math.max(20, parent.overallPerformance)}%`
                          }}
                        >
                          {parent.overallPerformance}%
                        </div>
                      ) : (
                        <div style={noPerformanceStyle}>N/A</div>
                      )}
                    </div>
                  </td>
                  <td style={tableCellStyle}>
                    {parent.overallPerformance > 0 ? (
                      <span 
                        style={{
                          ...statusTagStyle,
                          backgroundColor: getPerformanceColor(parent.overallPerformance)
                        }}
                      >
                        {parent.performanceStatus}
                      </span>
                    ) : (
                      <span style={noDataTagStyle}>No Data</span>
                    )}
                  </td>
                  <td style={tableCellStyle}>
                    <button 
                      style={messageButtonStyle}
                      onClick={() => handleMessage(parent)}
                      title={`Discuss ${parent.studentName}'s progress with ${parent.parentName}`}
                      onMouseOver={(e) => {
                        e.target.style.backgroundColor = '#1a3d52';
                        e.target.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = colors.primary;
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      💬 Message
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredParents.length === 0 && (
          <div style={noParentsStyle}>
            <div style={noDataIconStyle}>👨‍👩‍👧‍👦</div>
            <h3 style={{ color: colors.dark, marginBottom: '8px' }}>No Parent Data Found</h3>
            <p style={{ marginBottom: '20px' }}>
              {searchTerm || statusFilter !== 'all' 
                ? 'No parents match your search criteria. Try adjusting your filters.'
                : 'There are no parent records in the system yet.'
              }
            </p>
            {(searchTerm || statusFilter !== 'all') && (
              <button 
                style={{ ...clearFiltersButtonStyle, padding: '12px 24px' }}
                onClick={clearFilters}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = colors.accentLight;
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                Clear All Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentDetails;