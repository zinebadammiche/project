import React, { useState, useCallback } from 'react';
import { Upload, FileText, Image, AlertTriangle, CheckCircle, Shield, Eye, Settings, Home, Files, Users, Flag, Moon, Sun, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { AIInsightsPanel } from './AIInsightsPanel';
import { ScanResultModal } from './ScanResultModal';

interface UploadPageProps {
  user: any;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function UploadPage({ user, onNavigate, onLogout, darkMode, toggleDarkMode }: UploadPageProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [showScanModal, setShowScanModal] = useState(false);
  const [showAIPanel, setShowAIPanel] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setIsScanning(true);
    setScanProgress(0);

    // Simulate AI scanning process
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          
          // Simulate scan results
          const mockResult = {
            isSafe: Math.random() > 0.4, // 60% chance of finding sensitive data
            sensitiveDataFound: Math.random() > 0.4 ? [
              { type: 'Email Address', content: 'user@example.com', confidence: 0.95 },
              { type: 'Phone Number', content: '+1 (555) 123-4567', confidence: 0.88 },
              { type: 'Credit Card', content: '**** **** **** 1234', confidence: 0.92 }
            ] : [],
            confidenceScore: Math.floor(Math.random() * 30) + 70
          };
          
          setScanResult(mockResult);
          setShowScanModal(true);
          setShowAIPanel(true);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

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
              onClick={() => setShowAIPanel(!showAIPanel)}
              className={`${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <Eye className="h-4 w-4 mr-2" />
              AI Insights
            </Button>
            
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
              className={`w-full justify-start ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              <Upload className="h-4 w-4 mr-3" />
              Upload Files
            </Button>
            <Button
              variant="ghost"
              onClick={() => onNavigate('dashboard')}
              className={`w-full justify-start ${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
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
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h2 className={`text-2xl mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Upload & Scan Files</h2>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Drag and drop files to scan for sensitive data before cloud upload
              </p>
            </div>

            {/* Upload Zone */}
            <div
              className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 ${
                dragActive
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : `${darkMode ? 'border-gray-600 bg-gray-800' : 'border-gray-300 bg-gray-50'} hover:${darkMode ? 'border-gray-500' : 'border-gray-400'}`
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
              />
              
              <div className="space-y-4">
                <div className={`mx-auto w-16 h-16 ${dragActive ? 'bg-blue-100 dark:bg-blue-900' : darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-full flex items-center justify-center`}>
                  <Upload className={`h-8 w-8 ${dragActive ? 'text-blue-600 dark:text-blue-400' : darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                </div>
                <div>
                  <p className={`text-lg ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                    {dragActive ? 'Drop files here' : 'Drag and drop files to upload'}
                  </p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Supports PDF, DOC, TXT, PNG, JPG (Max 10MB)
                  </p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Choose Files
                </Button>
              </div>
            </div>

            {/* Upload Progress */}
            {uploadedFile && (
              <div className={`mt-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`p-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg`}>
                    {uploadedFile.type.startsWith('image/') ? (
                      <Image className="h-5 w-5 text-blue-600" />
                    ) : (
                      <FileText className="h-5 w-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`${darkMode ? 'text-white' : 'text-gray-900'} mb-1`}>{uploadedFile.name}</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  {scanResult && (
                    <Badge variant={scanResult.isSafe ? "default" : "destructive"} className="ml-4">
                      {scanResult.isSafe ? (
                        <>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Safe
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Sensitive Data Found
                        </>
                      )}
                    </Badge>
                  )}
                </div>

                {isScanning && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Scanning for sensitive data...</span>
                      <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{Math.round(scanProgress)}%</span>
                    </div>
                    <Progress value={scanProgress} className="h-2" />
                  </div>
                )}

                {scanResult && !isScanning && (
                  <div className="space-y-4">
                    <div className={`p-4 rounded-lg ${scanResult.isSafe ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                      <div className="flex items-center space-x-2 mb-2">
                        {scanResult.isSafe ? (
                          <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                        )}
                        <p className={`${scanResult.isSafe ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'}`}>
                          {scanResult.isSafe ? 'File is safe to upload' : `${scanResult.sensitiveDataFound.length} sensitive elements detected`}
                        </p>
                      </div>
                      <p className={`text-sm ${scanResult.isSafe ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                        Confidence: {scanResult.confidenceScore}%
                      </p>
                    </div>

                    <div className="flex space-x-3">
                      {!scanResult.isSafe && (
                        <Button 
                          variant="outline" 
                          onClick={() => setShowScanModal(true)}
                          className="border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900/20"
                        >
                          Review Flagged Areas
                        </Button>
                      )}
                      <Button 
                        className={`${scanResult.isSafe ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
                      >
                        {scanResult.isSafe ? 'Upload to Cloud' : 'Encrypt & Upload'}
                      </Button>
                      <Button variant="outline">
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        {/* AI Insights Panel */}
        {showAIPanel && (
          <AIInsightsPanel 
            scanResult={scanResult}
            onClose={() => setShowAIPanel(false)}
            darkMode={darkMode}
          />
        )}
      </div>

      {/* Scan Result Modal */}
      {showScanModal && scanResult && (
        <ScanResultModal
          scanResult={scanResult}
          fileName={uploadedFile?.name}
          onClose={() => setShowScanModal(false)}
          darkMode={darkMode}
        />
      )}
    </div>
  );
}