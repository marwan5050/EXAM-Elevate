'use client';

import { Button } from '@/components/ui/button';
import {RotateCcw} from 'lucide-react';
import {FolderSearch} from 'lucide-react';
import { redirect, useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  
} from 'recharts';

export default function DisplayResults() {
  const [examResult, setExamResult] = useState<any>(null);

   const route =  useRouter();

  const handleRestartBut = ()=>{
     
    sessionStorage.clear();
    localStorage.clear();
    route.back();
  }

  const handleExploreBut = ()=>{
     sessionStorage.clear();
    localStorage.clear();
    route.push('/dashboard/exams');
  }

  useEffect(() => {
    const exID = localStorage.getItem("current_exam_id");
    if (!exID) return;

    const stored = localStorage.getItem(`exam_result_${exID}`);
    if (stored) setExamResult(JSON.parse(stored));
  }, []);

  if (!examResult) return <p>Loading results...</p>;

  console.log("Exam result:", examResult);

  // 👇 البيانات للـ chart
  const data = [
    { name: "Correct", value: examResult.correct },
    { name: "Wrong", value: examResult.wrong },
  ];

  const COLORS = ["#22c55e", "#ef4444"];     

  return (
  <>
    <h2 className="text-2xl font-bold text-blue-600 my-4">Results :</h2>

    <div className="p-6 grid grid-cols-[22.625rem_1fr] gap-4">
      {/* الجزء الخاص بالنتائج */}
      <div className="progress   ">
        
        
    
        {/* 👇 الـ Donut Chart */}
        <div className="w-full h-64 mt-6">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                cx="27%"
                cy="50%"
                innerRadius={50} 
                outerRadius={100}
                paddingAngle={0}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
                
                {/* part of corect and wrong answers squars */}
          <div className="flex items-center ml-12  gap-2  mb-2">
            <div className="w-4 h-4 bg-emerald-500 rounded-none"></div>
            <span className='text-sm font-medium'>Correct: {examResult.correct}</span>
          </div>

          <div className="flex items-center ml-12  gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-none"></div>
            <span className='text-sm font-medium'>Incorrect: {examResult.wrong}</span>
          </div>

        </div>
      </div>

      {/* الجزء الخاص بالأسئلة */}
      <div className="reslut overflow-y-scroll bg-slate-400 p-4 border border-b-gray-100 rounded">
        <h3 className="mt-4 font-semibold">Wrong Questions:</h3>
        <ul className="list-disc ml-6">
          {examResult.WrongQuestions?.map((q: any, idx: number) => (
            <li key={idx}>
              {q.Question} — Your answer: {q.inCorrectAnswer}, Correct: {q.correctAnswer}
            </li>
          ))}
        </ul>

        <h3 className="mt-4 font-semibold">Correct Questions:</h3>
        <ul className="list-disc ml-6">
          {examResult.correctQuestions?.map((q: any, idx: number) => (
            <li key={idx}>
              {q.Question} — Correct: {q.correctAnswer}
            </li>
          ))}
        </ul>
      </div>

      
    </div>
    <div className='butons flex   gap-4 pt-6 mx-6 mb-6 ' >
        {/* this should start the exam  done*/}
        <Button onClick={()=> handleRestartBut()} className='w-full bg-gray-200 font-medium text-sm text-gray-800 hover:bg-gray-300' >
            <RotateCcw size={18}/>
             restart </Button>
             {/* should naviagte to exams page */}
        <Button onClick={()=> handleExploreBut()} className='w-full' variant='default'>
            <FolderSearch size={18} />
             explore </Button>
      </div>

  </>
  );
}
