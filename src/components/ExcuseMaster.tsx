import React, { useState } from 'react';
import { MessageSquare, AlertCircle } from 'lucide-react';
import { ExcuseForm } from './ExcuseForm';
import { ExcuseResults } from './ExcuseResults';
import { ApologyImageGenerator } from './ApologyImageGenerator';
import type { ExcuseRequest, ExcuseResponse, ImageTemplate } from '../types/index';
import { generateExcuses } from '../services/claudeApi';

export const ExcuseMaster: React.FC = () => {
  const [excuses, setExcuses] = useState<ExcuseResponse[]>([]);
  const [selectedExcuse, setSelectedExcuse] = useState<ExcuseResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imageTemplate] = useState<ImageTemplate>('dogeza');

  const handleGenerateExcuses = async (request: ExcuseRequest) => {
    setIsLoading(true);
    try {
      const generatedExcuses = await generateExcuses(request);
      setExcuses(generatedExcuses);
      setSelectedExcuse(null);
    } catch (error) {
      console.error('Error generating excuses:', error);
      alert('言い訳の生成中にエラーが発生しました。もう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <MessageSquare className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">言い訳マスター</h1>
          </div>
          <p className="text-gray-600">どんな失敗も、適切な言い訳で乗り切ろう！</p>
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg max-w-2xl mx-auto">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <p className="text-sm text-yellow-800">
                このアプリは娯楽目的です。誠実なコミュニケーションを心がけましょう。
              </p>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              状況を入力してください
            </h2>
            <ExcuseForm onSubmit={handleGenerateExcuses} isLoading={isLoading} />
          </div>

          <div className="space-y-8">
            {excuses.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <ExcuseResults
                  excuses={excuses}
                  onSelectExcuse={setSelectedExcuse}
                />
              </div>
            )}

            {selectedExcuse && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <ApologyImageGenerator
                  template={imageTemplate}
                  text={selectedExcuse.text}
                />
              </div>
            )}
          </div>
        </div>

        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>© 2025 言い訳マスター | 誠実さを忘れずに</p>
        </footer>
      </div>
    </div>
  );
};