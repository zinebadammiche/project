import React, { useState } from 'react';
import { Shield, Upload, Files, Users, Flag, CheckCircle, Search, Grid, List, MoreVertical, Download, Share, Trash2, Lock, Moon, Sun, LogOut, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

interface DashboardProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function Dashboard({ user, onNavigate, onLogout, darkMode, toggleDarkMode }: DashboardProps) {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock file data
  const files = [
    {
      id: 1,
      name: 'Financial_Report_Q4.pdf',
      type: 'pdf',
      size: '2.4 MB',
      uploadDate: '2024-01-15',
      status: 'safe',
      encrypted: true,
      thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&h=150&fit=crop'
    },
    {
      id: 2,
      name: 'Employee_Contracts.docx',
      type: 'document',
      size: '1.8 MB',
      uploadDate: '2024-01-14',
      status: 'flagged',
      encrypted: true,
      sensitiveCount: 3
    },
    {
      id: 3,
      name: 'Team_Photos_2024.zip',
      type: 'archive',
      size: '15.6 MB',
      uploadDate: '2024-01-13',
      status: 'safe',
      encrypted: false
    },
    {
      id: 4,
      name: 'Customer_Database.xlsx',
      type: 'spreadsheet',
      size: '4.2 MB',
      uploadDate: '2024-01-12',
      status: 'flagged',
      encrypted: true,
      sensitiveCount: 12
    },
    {
      id: 5,
      name: 'Marketing_Presentation.pptx',
      type: 'presentation',
      size: '8.9 MB',
      uploadDate: '2024-01-11',
      status: 'safe',
      encrypted: false
    },
    {
      id: 6,
      name: 'Invoice_Template.pdf',
      type: 'pdf',
      size: '980 KB',
      uploadDate: '2024-01-10',
      status: 'safe',
      encrypted: true
    }
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return '📄';
      case 'document': return '📝';
      case 'spreadsheet': return '📊';
      case 'presentation': return '📺';
      case 'archive': return '🗂️';
      default: return '📄';
    }
  };

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-6 py-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <h1 className={`text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>SafeDrive AI</h1>
          </div>

          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className={darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <div className="flex items-center space-x-3">
              <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full" />
              <div className="hidden md:block">
                <p className={`text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{user.name}</p>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user.storageUsed} used</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`w-64 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-r min-h-screen p-4`}>
          <nav className="space-y-2">
            <Button
              variant="ghost"
              onClick={() => onNavigate('upload')}
              className={`w-full justify-start ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              <Upload className="h-4 w-4 mr-3" />
              Upload Files
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400`}
            >
              <Files className="h-4 w-4 mr-3" />
              My Files
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              <Users className="h-4 w-4 mr-3" />
              Shared
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              <Flag className="h-4 w-4 mr-3" />
              Flagged
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              <CheckCircle className="h-4 w-4 mr-3" />
              Safe Uploads
            </Button>
          </nav>

          {/* Storage Usage */}
          <div className={`mt-8 p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Storage Usage</h4>
            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mb-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
            </div>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {user.storageUsed} of {user.storageTotal} used
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h2 className={`text-2xl mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>My Files</h2>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Manage your securely uploaded files
            </p>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                <Input
                  placeholder="Search files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`pl-10 w-80 ${darkMode ? 'bg-gray-800 border-gray-600' : 'bg-white'}`}
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Files Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{getFileIcon(file.type)}</span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share className="h-4 w-4 mr-2" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <h3 className={`text-sm mb-2 truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {file.name}
                  </h3>

                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{file.size}</span>
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{file.uploadDate}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-1">
                      {file.encrypted && (
                        <Badge variant="secondary" className="text-xs">
                          <Lock className="h-3 w-3 mr-1" />
                          Encrypted
                        </Badge>
                      )}
                      <Badge
                        variant={file.status === 'safe' ? 'default' : 'destructive'}
                        className="text-xs"
                      >
                        {file.status === 'safe' ? (
                          <>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Safe
                          </>
                        ) : (
                          <>
                            <Flag className="h-3 w-3 mr-1" />
                            {(file as any).sensitiveCount} flags
                          </>
                        )}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl overflow-hidden`}>
              <div className={`grid grid-cols-6 gap-4 p-4 border-b ${darkMode ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'} text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                <div>Name</div>
                <div>Size</div>
                <div>Upload Date</div>
                <div>Status</div>
                <div>Security</div>
                <div>Actions</div>
              </div>
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className={`grid grid-cols-6 gap-4 p-4 border-b last:border-b-0 ${darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'} items-center`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{getFileIcon(file.type)}</span>
                    <span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-900'} truncate`}>{file.name}</span>
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{file.size}</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{file.uploadDate}</div>
                  <div>
                    <Badge
                      variant={file.status === 'safe' ? 'default' : 'destructive'}
                      className="text-xs"
                    >
                      {file.status === 'safe' ? 'Safe' : `${(file as any).sensitiveCount} flags`}
                    </Badge>
                  </div>
                  <div>
                    {file.encrypted && (
                      <Badge variant="secondary" className="text-xs">
                        <Lock className="h-3 w-3 mr-1" />
                        Encrypted
                      </Badge>
                    )}
                  </div>
                  <div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share className="h-4 w-4 mr-2" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}