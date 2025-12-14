'use client'

import { useState , useEffect } from 'react';
import QuestionsPaginations from '../../_components/questions-pagination/questions-paginations';
import { Progress } from "@/components/ui/progress";

type Answer = {
  key: string;
  answer: string;
}

type Question = {
  _id: string;
  question: string;
  answers: Answer[];
  exam: {
    duration: number;
  };
}

type QuestionData = {
  data?: {
    questions: Question[];
  };
}

type Props = {
  exID: string;
  slug?: string;
};

type  UserAnswer = {
  questionId: string;
  correct: string; 
}

export default function DisplayQuestions({ exID, slug }: Props) {

  const [data, setData] = useState<QuestionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);


  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError(null);

      const questionsRes = await fetch(`/api/exams/get-questions?id=${exID}`);

      if (!questionsRes.ok) {
        throw new Error(`Failed to fetch: ${questionsRes.status}`);
      }

      const result = await questionsRes.json();
      
      localStorage.setItem('question&answers' , JSON.stringify( result?.data.questions));
      localStorage.setItem('queNumber' , JSON.stringify(result?.data.questions.length));
      
      setData(result);
    } catch (err) {
      console.error('Error fetching questions:', err);
      setError(err instanceof Error ? err.message : 'Failed to load questions');
    } finally {
      setLoading(false);
    }
  };

  // handle user answer
  const handleAnswerSelect = (questionId: string, answerKey: string) => {
  setUserAnswers((prev) => {
    const exists = prev.find((a) => a.questionId === questionId);

    if (exists) {
      return prev.map((a) =>
        a.questionId === questionId
          ? { ...a, correct: answerKey }
          : a
      );
    }

    return [...prev, { questionId, correct: answerKey }];
  });
};


  // 🟢 1) Restore saved question index on component mount
  useEffect(() => {
    const saved = sessionStorage.getItem(`exam_question_${exID}`);
    if (saved !== null) {
      setCurrentIndex(Number(saved));
    }
    setIsHydrated(true);
  }, [exID]);

  // 🟢 2) Fetch questions when exID changes
  useEffect(() => {
    fetchQuestions();
  }, [exID]);

  // 🟢 3) Save current index to sessionStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      sessionStorage.setItem(`exam_question_${exID}`, currentIndex.toString());
    }
  }, [currentIndex, exID, isHydrated]);

  

if (loading) return <div className='text-center text-3xl my-6 text-gray-500 capitalize'>Loading questions</div>;
  if (error) return <p className="text-red-500">{error}</p>;

   const questions = data?.data?.questions || [];
   const currentQuestion = questions[currentIndex];
   const duration = data?.data?.questions[0]?.exam?.duration || 0;
     


  return (
    <div>
        <div className='flex justify-between mb-1'>
            <p className='font-normal text-sm text-gray-500 capitalize'>{slug}</p>
        <p className='text-sm text-gray-500 font-normal capitalize'> question <span className='text-blue-600 font-bold '> {currentIndex} </span> </p>
        </div>
      <Progress value={(currentIndex / (questions.length - 1)) * 100} />

      {currentQuestion ? (
        <div className="px-6 py-4 bg-white">
          <p className="font-semibold text-2xl mb-4 text-blue-600">
            {currentQuestion.question}
          </p>

          <div>
            {currentQuestion.answers.map((ans: Answer , index) => (
              
                <div key={index}
                 className="flex items-center bg-gray-50 mb-2 p-4 hover:bg-gray-100 cursor-pointer">
                <input
                  type="radio"
                  name={`question-${currentQuestion._id}`}
                  value={ans.key}
                  className="cursor-pointer"
                  checked={
                    userAnswers.find(a => a.questionId === currentQuestion._id)?.correct === ans.key
                  }
                  onChange={() =>
                    handleAnswerSelect(currentQuestion._id, ans.key)
                  }
                />
                
                <span className="ml-2 text-gray-800 text-sm">{ans.answer}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p>No questions available.</p>
      )}

      <QuestionsPaginations
        currentIndex={currentIndex}
        total={questions.length}
        userAnswers  = {userAnswers}
        exID={exID}
        duration={duration}
        onNext={() => setCurrentIndex((prev) => prev + 1)}
        onPrevious={() => setCurrentIndex((prev) => prev - 1)}
        
      />
    </div>
  );
}
