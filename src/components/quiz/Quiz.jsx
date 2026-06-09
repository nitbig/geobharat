import React, { useState } from 'react';
import { CheckCircle, XCircle, Award } from 'lucide-react';

const quizQuestions = [
  {
    id: 1,
    question: "Which of the following clay minerals is primarily responsible for the expansive nature of Black Cotton Soil?",
    options: ["Kaolinite", "Montmorillonite", "Illite", "Halloysite"],
    answer: 1,
    explanation: "Montmorillonite has a weakly bonded structural framework that allows water molecules to enter between layers, causing massive swelling."
  },
  {
    id: 2,
    question: "For a highway embankment over highly compressible marine clay, which ground improvement technique is most appropriate to accelerate consolidation?",
    options: ["Dynamic Compaction", "Under-reamed Piles", "Prefabricated Vertical Drains (PVDs)", "Chemical Stabilization"],
    answer: 2,
    explanation: "PVDs shorten the drainage path for pore water, accelerating the consolidation process of soft clays from years to months."
  },
  {
    id: 3,
    question: "In the Standard Proctor Test, what does the peak of the compaction curve represent?",
    options: ["Liquid Limit", "Plastic Limit", "Maximum Dry Density (MDD)", "Specific Gravity"],
    answer: 2,
    explanation: "The peak of the compaction curve gives the Maximum Dry Density (MDD) achieved at the Optimum Moisture Content (OMC)."
  },
  {
    id: 4,
    question: "Which type of foundation is generally NOT suitable for untreated expansive soils?",
    options: ["Raft Foundation", "Shallow Isolated Footing", "Under-reamed Pile", "Drilled Shafts"],
    answer: 1,
    explanation: "Shallow isolated footings are highly susceptible to differential settlement caused by the swelling and shrinkage of expansive soils."
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleOptionSelect = (index) => {
    if (!isSubmitted) {
      setSelectedOption(index);
    }
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    setIsSubmitted(true);
    if (selectedOption === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="glass p-8 rounded-3xl text-center max-w-2xl mx-auto border-t-4 border-t-terracotta-500">
        <Award size={64} className="mx-auto text-terracotta-400 mb-6" />
        <h2 className="text-3xl font-display font-bold text-cream mb-2">Quiz Completed!</h2>
        <p className="text-xl text-slate-300 mb-8">
          You scored <strong className="text-terracotta-500 text-3xl">{score}</strong> out of {quizQuestions.length}
        </p>
        
        <div className="w-full bg-charcoal-900 rounded-full h-4 mb-8 border border-clay-800 overflow-hidden">
          <div 
            className="bg-terracotta-500 h-4 rounded-full transition-all duration-1000"
            style={{ width: `${(score / quizQuestions.length) * 100}%` }}
          ></div>
        </div>

        <button onClick={resetQuiz} className="btn-primary">
          Retake Quiz
        </button>
      </div>
    );
  }

  const q = quizQuestions[currentQuestion];

  return (
    <div className="glass p-8 rounded-3xl max-w-3xl mx-auto border border-clay-800 shadow-elevation-3">
      {/* Progress */}
      <div className="flex justify-between items-center mb-6 text-sm font-semibold text-slate-400">
        <span className="uppercase tracking-widest text-sand-300">Knowledge Check</span>
        <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
      </div>

      <div className="w-full bg-charcoal-900 h-1 mb-8">
        <div 
          className="bg-sand-400 h-1 transition-all duration-300"
          style={{ width: `${((currentQuestion) / quizQuestions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question */}
      <h3 className="text-xl md:text-2xl font-bold text-cream mb-8 leading-relaxed">
        {q.question}
      </h3>

      {/* Options */}
      <div className="space-y-4 mb-8">
        {q.options.map((option, index) => {
          let buttonClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 ";
          
          if (!isSubmitted) {
            buttonClass += selectedOption === index 
              ? "bg-charcoal-800 border-sand-400 text-cream" 
              : "bg-charcoal-900/50 border-clay-800 text-slate-300 hover:bg-charcoal-800";
          } else {
            if (index === q.answer) {
              buttonClass += "bg-olive-500/20 border-olive-500 text-cream"; // Correct Answer
            } else if (index === selectedOption) {
              buttonClass += "bg-terracotta-500/20 border-terracotta-500 text-slate-300"; // Wrong Selected
            } else {
              buttonClass += "bg-charcoal-900/50 border-clay-800 text-slate-500 opacity-50"; // Others
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              disabled={isSubmitted}
              className={buttonClass}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {isSubmitted && index === q.answer && <CheckCircle size={20} className="text-olive-500" />}
                {isSubmitted && index === selectedOption && index !== q.answer && <XCircle size={20} className="text-terracotta-500" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {isSubmitted && (
        <div className="mb-8 p-4 bg-charcoal-900 rounded-xl border-l-4 border-l-river-500 text-sm text-slate-300">
          <strong className="text-cream block mb-1">Explanation:</strong>
          {q.explanation}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end">
        {!isSubmitted ? (
          <button 
            onClick={handleSubmit}
            disabled={selectedOption === null}
            className="px-6 py-3 bg-sand-500 hover:bg-sand-400 text-charcoal-950 font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Submit Answer
          </button>
        ) : (
          <button 
            onClick={handleNext}
            className="px-6 py-3 bg-terracotta-500 hover:bg-terracotta-600 text-cream font-bold rounded-lg transition-colors"
          >
            {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'View Results'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
