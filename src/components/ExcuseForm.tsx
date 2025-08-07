import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ExcuseRequest, TargetPerson, ToneType } from '../types/index';
import { SITUATIONS, TONE_DESCRIPTIONS } from '../utils/constants';

interface ExcuseFormProps {
  onSubmit: (request: ExcuseRequest) => void;
  isLoading: boolean;
}

export const ExcuseForm: React.FC<ExcuseFormProps> = ({ onSubmit, isLoading }) => {
  const [category, setCategory] = useState<string>('');
  const [subcategory, setSubcategory] = useState<string>('');
  const [target, setTarget] = useState<TargetPerson | ''>('');
  const [severity, setSeverity] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [tone, setTone] = useState<ToneType | ''>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!category || !subcategory || !target || !tone) {
      alert('すべての項目を選択してください');
      return;
    }

    const situation = `${category}: ${subcategory}`;
    onSubmit({ situation, target, severity, tone });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          状況カテゴリー
        </label>
        <div className="relative">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSubcategory('');
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">選択してください</option>
            {Object.keys(SITUATIONS).map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {category && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            詳細状況
          </label>
          <div className="relative">
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">選択してください</option>
              {SITUATIONS[category as keyof typeof SITUATIONS].map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          相手
        </label>
        <div className="relative">
          <select
            value={target}
            onChange={(e) => setTarget(e.target.value as TargetPerson)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">選択してください</option>
            <option value="上司">上司</option>
            <option value="先輩/同僚">先輩/同僚</option>
            <option value="恋人/配偶者">恋人/配偶者</option>
            <option value="友人/家族">友人/家族</option>
            <option value="先生/クライアント">先生/クライアント</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          深刻度: <span className="font-bold text-lg">{severity}</span>
        </label>
        <input
          type="range"
          min="1"
          max="5"
          value={severity}
          onChange={(e) => setSeverity(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>軽微</span>
          <span>深刻</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          トーン
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(TONE_DESCRIPTIONS) as ToneType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={`px-4 py-3 border rounded-lg text-sm transition-all ${
                tone === t
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="font-medium">{t}</div>
              <div className="text-xs text-gray-500 mt-1">
                {TONE_DESCRIPTIONS[t]}
              </div>
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || !category || !subcategory || !target || !tone}
        className={`w-full py-4 rounded-lg font-medium transition-all ${
          isLoading || !category || !subcategory || !target || !tone
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
        }`}
      >
        {isLoading ? '生成中...' : '言い訳を生成'}
      </button>
    </form>
  );
};