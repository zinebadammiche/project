import React from 'react';
import { X, Brain, AlertTriangle, CheckCircle, Eye, Shield, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface AIInsightsPanelProps {
  scanResult: any;
  onClose: () => void;
  darkMode: boolean;
}

export function AIInsightsPanel({ scanResult, onClose, darkMode }: AIInsightsPanelProps) {
  return (
    <div className={`w-80 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-l min-h-screen p-6`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          <h3 className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>AI Insights</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {scanResult ? (
        <div className="space-y-6">
          {/* Overall Status */}
          <div className={`p-4 rounded-lg ${scanResult.isSafe ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
            <div className="flex items-center space-x-2 mb-2">
              {scanResult.isSafe ? (
                <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
              )}
              <span className={`${scanResult.isSafe ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'}`}>
                {scanResult.isSafe ? 'Clean File' : 'Sensitive Data Found'}
              </span>
            </div>
            <p className={`text-sm ${scanResult.isSafe ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              Analysis complete with {scanResult.confidenceScore}% confidence
            </p>
          </div>

          {/* Confidence Score */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Confidence Score</span>
              <span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{scanResult.confidenceScore}%</span>
            </div>
            <Progress value={scanResult.confidenceScore} className="h-2" />
          </div>

          {/* Detected Items */}
          {scanResult.sensitiveDataFound.length > 0 && (
            <div>
              <h4 className={`text-sm mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Sensitive Elements ({scanResult.sensitiveDataFound.length})
              </h4>
              <div className="space-y-3">
                {scanResult.sensitiveDataFound.map((item: any, index: number) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant="secondary" className="text-xs">
                        {item.type}
                      </Badge>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {Math.round(item.confidence * 100)}%
                      </span>
                    </div>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-mono`}>
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggested Actions */}
          <div>
            <h4 className={`text-sm mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Suggested Actions</h4>
            <div className="space-y-2">
              {!scanResult.isSafe ? (
                <>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Eye className="h-4 w-4 mr-2" />
                    Mask Sensitive Sections
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Shield className="h-4 w-4 mr-2" />
                    Encrypt Before Upload
                  </Button>
                </>
              ) : (
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Zap className="h-4 w-4 mr-2" />
                  Proceed to Cloud Upload
                </Button>
              )}
            </div>
          </div>

          {/* Analysis Details */}
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Analysis Details</h4>
            <div className={`text-xs space-y-1 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              <div className="flex justify-between">
                <span>Model:</span>
                <span>YOLOv8 + Privacy-NLP</span>
              </div>
              <div className="flex justify-between">
                <span>Processing time:</span>
                <span>1.2s</span>
              </div>
              <div className="flex justify-between">
                <span>Scan depth:</span>
                <span>Deep analysis</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Upload a file to see AI insights</p>
        </div>
      )}
    </div>
  );
}