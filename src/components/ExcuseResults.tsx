import React from 'react';
import { AlertTriangle, TrendingUp, FileText, Copy } from 'lucide-react';
import type { ExcuseResponse } from '../types/index';

interface ExcuseResultsProps {
  excuses: ExcuseResponse[];
  onSelectExcuse: (excuse: ExcuseResponse) => void;
}

export const ExcuseResults: React.FC<ExcuseResultsProps> = ({ excuses, onSelectExcuse }) => {
  const getRiskColor = (risk: number) => {
    if (risk <= 2) return 'text-green-600';
    if (risk <= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRiskLabel = (risk: number) => {
    if (risk <= 2) return '低リスク';
    if (risk <= 3) return '中リスク';
    return '高リスク';
  };

  const getCredibilityColor = (credibility: number) => {
    if (credibility >= 70) return 'bg-green-500';
    if (credibility >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('クリップボードにコピーしました！');
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">生成された言い訳</h3>
      {excuses.map((excuse, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onSelectExcuse(excuse)}
        >
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <p className="text-gray-800 flex-1 pr-4">{excuse.text}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  copyToClipboard(excuse.text);
                }}
                className="text-gray-500 hover:text-gray-700 p-2"
                title="コピー"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <span className="text-gray-600">信憑性:</span>
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getCredibilityColor(excuse.credibility)}`}
                    style={{ width: `${excuse.credibility}%` }}
                  />
                </div>
                <span className="font-medium">{excuse.credibility}%</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <AlertTriangle className={`w-4 h-4 ${getRiskColor(excuse.risk)}`} />
                <span className="text-gray-600">リスク:</span>
                <span className={`font-medium ${getRiskColor(excuse.risk)}`}>
                  {getRiskLabel(excuse.risk)}
                </span>
              </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-start space-x-2">
                <FileText className="w-4 h-4 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-800">フォローアップ</p>
                  <p className="text-sm text-blue-700 mt-1">{excuse.followUp}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};