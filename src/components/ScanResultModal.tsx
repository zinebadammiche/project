import React from 'react';
import { X, AlertTriangle, Eye, EyeOff, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface ScanResultModalProps {
  scanResult: any;
  fileName?: string;
  onClose: () => void;
  darkMode: boolean;
}

export function ScanResultModal({ scanResult, fileName, onClose, darkMode }: ScanResultModalProps) {
  const [maskedItems, setMaskedItems] = React.useState(new Set<number>());

  const toggleMask = (index: number) => {
    const newMaskedItems = new Set(maskedItems);
    if (newMaskedItems.has(index)) {
      newMaskedItems.delete(index);
    } else {
      newMaskedItems.add(index);
    }
    setMaskedItems(newMaskedItems);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className={`max-w-2xl ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
        <DialogHeader>
          <DialogTitle className={`flex items-center space-x-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
            <span>Sensitive Data Detected</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-2`}>
              File: <span className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>{fileName}</span>
            </p>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Found {scanResult.sensitiveDataFound.length} sensitive elements that may need attention before uploading to the cloud.
            </p>
          </div>

          <div className="space-y-4 max-h-60 overflow-y-auto">
            {scanResult.sensitiveDataFound.map((item: any, index: number) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-red-50 border-red-200'}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Badge variant="destructive" className="text-xs">
                      {item.type}
                    </Badge>
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Confidence: {Math.round(item.confidence * 100)}%
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleMask(index)}
                    className="text-xs"
                  >
                    {maskedItems.has(index) ? (
                      <>
                        <Eye className="h-3 w-3 mr-1" />
                        Show
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3 w-3 mr-1" />
                        Mask
                      </>
                    )}
                  </Button>
                </div>
                
                <div className={`p-3 rounded font-mono text-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  {maskedItems.has(index) ? (
                    <span className="text-gray-400">████████████</span>
                  ) : (
                    <span className={`${darkMode ? 'text-red-400' : 'text-red-700'} bg-red-100 dark:bg-red-900/30 px-1 rounded`}>
                      {item.content}
                    </span>
                  )}
                </div>

                <div className={`mt-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <p><strong>Risk:</strong> This {item.type.toLowerCase()} could be used to identify individuals</p>
                  <p><strong>Recommendation:</strong> {
                    item.type === 'Email Address' ? 'Consider using a generic contact email' :
                    item.type === 'Phone Number' ? 'Replace with a public contact number' :
                    item.type === 'Credit Card' ? 'Remove or fully redact payment information' :
                    'Review and redact if necessary'
                  }</p>
                </div>
              </div>
            ))}
          </div>

          <div className={`p-4 rounded-lg ${darkMode ? 'bg-blue-900/20 border-blue-600' : 'bg-blue-50 border-blue-200'} border`}>
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
              <div>
                <h4 className={`text-sm mb-1 ${darkMode ? 'text-blue-300' : 'text-blue-800'}`}>Encryption Options</h4>
                <p className={`text-sm ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  You can still upload this file with end-to-end encryption enabled. Sensitive data will be encrypted before leaving your device.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel Upload
            </Button>
            <Button 
              variant="outline"
              className="border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900/20"
            >
              Mask & Upload
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Encrypt & Upload
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}