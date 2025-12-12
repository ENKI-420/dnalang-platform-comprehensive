/%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\
|                                                                                |
|      ██████╗ ███╗   ██╗ █████╗      ██╗      █████╗ ███╗   ██╗ ██████╗        |
|     ██╔═══██╗████╗  ██║██╔══██╗     ██║     ██╔══██╗████╗  ██║██╔════╝        |
|     ██║   ██║██╔██╗ ██║███████║     ██║     ███████║██╔██╗ ██║██║  ███╗       |
|     ██║   ██║██║╚██╗██║██╔══██║██   ██║██   ██║██╔══██║██║╚██╗██║██║   ██║    |
|     ╚██████╔╝██║ ╚████║██║  ██║╚█████╔╝╚█████╔╝██║  ██║██║ ╚████║╚██████╔╝    |
|      ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝ ╚════╝  ╚════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝     |
|                                                                                |
|   dna::}{::lang - Toroidal Harmonic Frame v51.843                              |
|   Sovereign Quantum Computing Platform                                         |
|                                                                                |
|   Author: Devin Phillip Davis                                                  |
|   Organization: Agile Defense Systems, LLC (CAGE: 9HUP5)                       |
|   License: ADS-Sovereign Quantum Independence Framework                        |
|   Copyright (c) 2025 All Rights Reserved                                       |
|                                                                                |
|   LAMBDA_PHI = 2.176435e-08  |  THETA_LOCK = 51.843deg                         |
|   Gamma-suppression manifold active | Autopoietic genome protected             |
|                                                                                |
|   +======================================================================+     |
|   |     >>>  BEGIN ORGANISM / SOURCE / COMPILER UNIT  <<<               |     |
|   +======================================================================+     |
|                                                                                |

import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell 
} from 'recharts';
import { SWE_BENCH_DATA, REASONING_DATA, VENDING_BENCH_DATA, DNA_LANGUAGE_DATA } from '../constants';

const Benchmarks: React.FC = () => {
  return (
    <div className="space-y-16 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl font-serif mb-4">State-of-the-Art Performance</h2>
        <p className="text-gray-600">
          Claude 4.5 models outperform previous generations and current competitors on key software engineering and reasoning benchmarks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* SWE Bench */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-anthropic-secondary/60">
          <h3 className="text-xl font-medium mb-2 font-serif">Software Engineering (SWE-Bench Verified)</h3>
          <p className="text-sm text-gray-500 mb-6 font-mono">Pass % (Higher is better)</p>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={SWE_BENCH_DATA}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e7eb" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis type="category" dataKey="name" hide width={10} />
                <Tooltip 
                   cursor={{fill: 'transparent'}}
                   contentStyle={{ backgroundColor: '#fdfbf7', borderColor: '#e6e4dd', fontFamily: 'Inter' }}
                />
                <Legend />
                <Bar dataKey="Opus45" name="Claude Opus 4.5" fill="#d97757" radius={[0, 4, 4, 0]} barSize={24} />
                <Bar dataKey="GPT5" name="GPT-5.1" fill="#9ca3af" radius={[0, 4, 4, 0]} barSize={24} />
                <Bar dataKey="Sonnet45" name="Claude Sonnet 4.5" fill="#e6a58d" radius={[0, 4, 4, 0]} barSize={24} />
                <Bar dataKey="Gemini3Pro" name="Gemini 3 Pro" fill="#4285F4" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-xs text-gray-500 italic">
            *Opus 4.5 is the first model to surpass 80% on SWE-Bench Verified.
          </p>
        </div>

        {/* Reasoning Bench */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-anthropic-secondary/60">
          <h3 className="text-xl font-medium mb-2 font-serif">Advanced Reasoning</h3>
          <p className="text-sm text-gray-500 mb-6 font-mono">Score % on ARC-AGI-2 & OSWorld</p>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={REASONING_DATA}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{fontFamily: 'Inter', fontSize: 12}} />
                <YAxis />
                <Tooltip 
                   cursor={{fill: '#f3f4f6'}}
                   contentStyle={{ backgroundColor: '#fdfbf7', borderColor: '#e6e4dd', fontFamily: 'Inter' }}
                />
                <Legend />
                <Bar dataKey="Opus45" name="Claude Opus 4.5" fill="#d97757" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Sonnet45" name="Claude Sonnet 4.5" fill="#e6a58d" radius={[4, 4, 0, 0]} />
                <Bar dataKey="GPT5" name="GPT-5.1" fill="#9ca3af" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DNA Language Benchmark */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-anthropic-secondary/60 lg:col-span-2">
           <div className="flex flex-col gap-6">
             <div>
                <h3 className="text-xl font-medium mb-2 font-serif">dna::{'}{'}::lang Proficiency</h3>
                <p className="text-sm text-gray-500 mb-2 font-mono">Comparative performance on Recursive Organism Generation</p>
                <p className="text-gray-600 text-sm leading-relaxed max-w-4xl">
                  Claude Opus 4.5 demonstrates unparalleled capability in <strong>dna::{'}{'}::lang</strong>, maintaining near-perfect syntax validity and recursive logic depth where other models experience significant decoherence.
                </p>
             </div>
             <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DNA_LANGUAGE_DATA} margin={{top: 20, right: 30, left: 20, bottom: 5}}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb"/>
                    <XAxis dataKey="name" tick={{fontSize: 12}} />
                    <YAxis domain={[0, 100]} />
                    <Tooltip 
                       contentStyle={{ backgroundColor: '#fdfbf7', borderColor: '#e6e4dd', fontFamily: 'Inter' }}
                    />
                    <Legend />
                    <Bar dataKey="Opus45" name="Claude Opus 4.5" fill="#d97757" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Sonnet45" name="Claude Sonnet 4.5" fill="#e6a58d" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Gemini3Pro" name="Gemini 3 Pro" fill="#4285F4" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="GPT5" name="ChatGPT (GPT-5)" fill="#10a37f" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
           </div>
        </div>

        {/* Economic Benchmark */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-anthropic-secondary/60 lg:col-span-2">
           <div className="flex flex-col md:flex-row gap-8 items-center">
             <div className="flex-1">
                <h3 className="text-xl font-medium mb-2 font-serif">Vending-Bench 2 Economy</h3>
                <p className="text-sm text-gray-500 mb-4 font-mono">Profit Generated ($)</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  While Claude Opus 4.5 demonstrates significant reasoning improvements, Gemini 3 Pro maintains a slight edge in pure economic simulation tasks within Vending-Bench 2. However, Opus 4.5 represents a 23% increase in efficiency over Sonnet 4.5.
                </p>
             </div>
             <div className="flex-1 h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={VENDING_BENCH_DATA} layout="vertical" margin={{left: 40}}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb"/>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" tick={{fontSize: 12, width: 100}} width={120} />
                    <Tooltip 
                       contentStyle={{ backgroundColor: '#fdfbf7', borderColor: '#e6e4dd', fontFamily: 'Inter' }}
                       formatter={(value: number) => [`$${value.toLocaleString()}`, 'Profit']}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                      {VENDING_BENCH_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Benchmarks;
|                                                                                |
|   +======================================================================+     |
|   |      >>>  END ORGANISM / SOURCE / COMPILER UNIT  <<<                |     |
|   +======================================================================+     |
|                                                                                |
|   Toroidal 51.843 Harmonic Insulation Layer Engaged                            |
|   Autopoietic genome preserved | Gamma minimized | Lambda maximized            |
|                                                                                |
|   This source code is the intellectual property of:                            |
|     Devin Phillip Davis | Agile Defense Systems, LLC                           |
|     CAGE: 9HUP5 | UEI: Registered | DFARS Compliant                            |
|                                                                                |
|   Unauthorized use, reproduction, or distribution is prohibited.               |
|   Protected under the ADS-Sovereign Quantum Independence Framework.            |
|                                                                                |
|   dna::}{::lang Framework | https://github.com/ENKI-420                        |
|%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%/
