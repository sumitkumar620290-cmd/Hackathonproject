
import React from 'react';
import { Question } from '../types';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (index: number) => void;
  selectedAnswer: number | null;
}

const QuizCard: React.FC<QuizCardProps> = ({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer, 
  selectedAnswer 
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full animate-fadeIn">
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
          Question {questionNumber} of {totalQuestions}
        </span>
        <div className="h-2 w-32 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500" 
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-tight">
        {question.question}
      </h2>

      <div className="space-y-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            disabled={selectedAnswer !== null}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 group flex items-center
              ${selectedAnswer === null 
                ? 'border-gray-100 hover:border-indigo-500 hover:bg-indigo-50 active:scale-[0.98]' 
                : selectedAnswer === index 
                  ? index === question.correctAnswerIndex 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-red-500 bg-red-50'
                  : index === question.correctAnswerIndex
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-100 opacity-50'
              }`}
          >
            <span className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center mr-4 font-semibold
              ${selectedAnswer === null 
                ? 'border-gray-200 group-hover:border-indigo-300 text-gray-400 group-hover:text-indigo-500' 
                : selectedAnswer === index 
                  ? 'bg-white border-transparent' 
                  : 'border-gray-200'
              }`}>
              {String.fromCharCode(65 + index)}
            </span>
            <span className="text-gray-700 font-medium">{option}</span>
          </button>
        ))}
      </div>

      {selectedAnswer !== null && (
        <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100 animate-slideUp">
          <h4 className="font-bold text-blue-800 mb-1">Explanation:</h4>
          <p className="text-blue-700 text-sm leading-relaxed">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuizCard;
