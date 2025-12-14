'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RotateCcw, FolderSearch } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from 'recharts';

//typs

type Exam = {title: string; };
type AnswerOption = { answer: string; key: string };
type QuestionItem = { _id: string; question: string; answers: AnswerOption[]; correct?: string ; exam? : Exam};
type ExamResult = {
  message: string;
  correct: number;
  wrong: number;
  total: string;
  WrongQuestions: { QID: string; Question: string; inCorrectAnswer: string; correctAnswer: string }[];
  correctQuestions: { QID: string; Question: string; correctAnswer: string }[];
};

type QuestionsIndex = Record<string, QuestionItem>;



export default function DisplayResults() {

  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [questionsIndex, setQuestionsIndex] = useState<QuestionsIndex>({});
  const [questionNum, setQuestionNum] = useState<number>(0);
  const [queizTitle, setQueizTitle] = useState<string>('');
  const route = useRouter();

  const handleRestartBut = () => {
    sessionStorage.clear();
    localStorage.clear();
    route.back();
  };

  const handleExploreBut = () => {
    sessionStorage.clear();
    localStorage.clear();
    route.push('/dashboard/exams');
  };

  // function to handle displaying answers
  function buildQuestionsIndex(questions: QuestionItem[]): QuestionsIndex {
  return questions.reduce((acc, q) => {
    acc[q._id] = q;
    return acc;
  }, {} as QuestionsIndex);
}

function getAnswerTextForKey(q: QuestionItem | undefined, key: string | undefined): string {
  if (!q || !key) return '';
  const found = q.answers?.find(a => a.key === key);
  return found?.answer ?? '';
}

  useEffect(() => {
    const exID = localStorage.getItem('current_exam_id');
    if (!exID) return;

    //      
    const rawQuestions = localStorage.getItem('question&answers');

    if (rawQuestions) {
      try {
        const parsed: QuestionItem[] = JSON.parse(rawQuestions);
        
        setQueizTitle(parsed[0].exam?.title ?? '');
        setQuestionsIndex(buildQuestionsIndex(parsed));
      } catch {
        setQuestionsIndex({});
      }
    }

    // get number of questions  
    const rawCount = localStorage.getItem('queNumber');
    setQuestionNum(rawCount ? Number(rawCount) : 0);

    //  get exam result by id
    const stored = localStorage.getItem(`exam_result_${exID}`);
    if (stored) {
      try {
        setExamResult(JSON.parse(stored));
      } catch {
        setExamResult(null);
      }
    }
  }, []);

  if (!examResult) return <div className="text-center text-gray-500 capitalize my-6 text-3xl">loading results...</div>
;

// chart data
  const chartData = [
    { name: 'Correct', value: examResult.correct },
    { name: 'Wrong', value: examResult.wrong },
  ];

  const COLORS = ['#22c55e', '#ef4444'];

  return (
    <>
    <div className='p-6'>
      <div className='flex justify-between mb-1'>
        <p className='text-gray-500 text-sm font-normal'>{queizTitle}</p>
        <p className='text-gray-500 text-sm font-normal capitalize'> questions <span className='text-blue-600 font-bold'> {questionNum} </span>  of {questionNum}</p>
      </div>
      <Progress value={100}  />
      <h2 className="text-2xl font-bold text-blue-600 mt-10 mb-4">Results :</h2>

      <div className="p-6 grid grid-cols-[22.625rem_1fr] h-[32rem] gap-4">
        {/* chart section */}
        <div className="progress">
          <div className="w-full h-64 mt-6">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="27%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={100}
                  paddingAngle={1}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            {/* Square */}
            <div className="flex items-center ml-12 gap-2 mb-2">
              <div className="w-4 h-4 bg-emerald-500 rounded-none"></div>
              <span className="text-sm font-medium">Correct: {examResult.correct}</span>
            </div>

            <div className="flex items-center ml-12 gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-none"></div>
              <span className="text-sm font-medium">Incorrect: {examResult.wrong}</span>
            </div>
          </div>
        </div>

         {/* displaying results  */}
        <div className="reslut overflow-y-scroll bg-gray-100 p-1 border border-b-gray-100 ">
          
          <div className="  p-2">
            {examResult.WrongQuestions?.map((q, idx) => {
              const full = questionsIndex[q.QID]; // السؤال الكامل من التخزين
              const wrongText = getAnswerTextForKey(full, q.inCorrectAnswer);
              const correctText = getAnswerTextForKey(full, q.correctAnswer);

              return (
                // wrong and correct 
                <div key={idx}>
                  <p className="text-blue-600 font-semibold text-xl my-3">{q.Question}</p>

                  <div className='flex items-center gap-2 bg-red-50 p-4 mb-2'>
                  
                  <div className="w-4 h-4  rounded-full gap-2 border-2 border-red-600  flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  </div>
                  <p className='text-gray-800 text-sm capitalize font-normal'>   {wrongText || q.inCorrectAnswer}</p>
                  </div>

                  <div className='flex items-center gap-2 bg-emerald-50 p-4'>
                  
                  <div className="w-4 h-4  rounded-full gap-2 border-2 border-emerald-600  flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-transparent"></div>
                  </div>
                     <p className='text-gray-800 text-sm capitalize font-normal '> {correctText || q.correctAnswer}</p>
                  </div> 
                </div>
              );
            })}
          </div>


          {/* correct questions */}
          <div className="p-2 ">
            
            {examResult.correctQuestions?.map((q, idx) => {
              const full = questionsIndex[q.QID];
              const correctText = getAnswerTextForKey(full, q.correctAnswer);

              return (
                <>
                
                <div key={idx}>
                  <p className="text-blue-600 font-semibold text-xl my-3">{q.Question}</p>

                  <div className='flex items-center gap-2 bg-emerald-50 p-4'>
                  {/* radio shape */}
                  <div className="w-4 h-4  rounded-full  border-2 border-emerald-600  flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-transparent"></div>
                  </div>

                    <div>
                     <p className='text-gray-800 text-sm capitalize font-normal '> {correctText || q.correctAnswer}</p>
                     </div>

                  </div>
                </div>
                </>
              );
            })}
          </div>
        </div>
      </div>
            {/* buttons */}
      <div className="butons flex gap-4 pt-6 mx-6 mb-6">
        <Button
          onClick={handleRestartBut}
          className="w-full bg-gray-200 font-medium text-sm text-gray-800 hover:bg-gray-300"
        >
          <RotateCcw size={18} /> restart
        </Button>

        <Button onClick={handleExploreBut} className="w-full" variant="default">
          <FolderSearch size={18} /> explore
        </Button>
      </div>

    </div>

    </>
  );
}