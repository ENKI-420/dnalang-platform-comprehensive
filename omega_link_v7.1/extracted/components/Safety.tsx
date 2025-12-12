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
import { Shield, AlertTriangle, CheckCircle, Lock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const SAFETY_DATA = [
  { name: 'Baseline (No Defense)', successRate: 86, fill: '#ef4444' },
  { name: 'Constitutional Classifiers', successRate: 4.4, fill: '#10b981' }
];

const Safety: React.FC = () => {
  return (
    <div className="py-12 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-anthropic-accent font-medium mb-4">
            <Shield size={20} />
            <span className="uppercase tracking-wider text-xs">Responsible Scaling</span>
          </div>
          <h2 className="text-3xl font-serif mb-6 text-anthropic-text">Constitutional Classifiers</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            As models become more capable, standard safeguards aren't enough. We've introduced a new defense layer based on <strong>Constitutional Classifiers</strong>.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Trained on synthetic data generated from a safety constitution, these classifiers defend against "universal jailbreaks"—complex inputs designed to bypass guardrails.
          </p>
          
          <div className="bg-white p-6 rounded-xl border border-anthropic-secondary shadow-sm">
             <h4 className="font-medium text-sm mb-4 flex items-center gap-2">
               <AlertTriangle size={16} className="text-yellow-600" />
               Red Teaming Results (Feb 2025)
             </h4>
             <ul className="space-y-3 text-sm text-gray-600">
               <li className="flex items-start gap-2">
                 <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                 <span>183 active participants spent 3,000+ hours attempting to jailbreak the system.</span>
               </li>
               <li className="flex items-start gap-2">
                 <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                 <span>Zero universal jailbreaks discovered in initial prototype phase.</span>
               </li>
               <li className="flex items-start gap-2">
                 <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                 <span>Minimal impact on helpfulness: only 0.38% increase in refusals for harmless queries.</span>
               </li>
             </ul>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-anthropic-secondary/60">
          <h3 className="text-lg font-medium mb-2 text-center">Jailbreak Success Rate</h3>
          <p className="text-xs text-gray-500 text-center mb-8">Lower is better. Based on 10,000 synthetic attacks.</p>
          
          <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={SAFETY_DATA} margin={{top: 20, right: 30, left: 20, bottom: 5}}>
                 <XAxis dataKey="name" tick={{fontSize: 12}} interval={0} />
                 <YAxis label={{ value: 'Success Rate (%)', angle: -90, position: 'insideLeft' }} />
                 <Tooltip cursor={{fill: 'transparent'}} />
                 <Bar dataKey="successRate" radius={[4, 4, 0, 0]} barSize={60}>
                    {SAFETY_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center gap-4 text-xs">
             <div className="flex items-center gap-1">
               <div className="w-3 h-3 bg-red-500 rounded-full"></div>
               <span>Unprotected</span>
             </div>
             <div className="flex items-center gap-1">
               <div className="w-3 h-3 bg-green-500 rounded-full"></div>
               <span>With Classifiers</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Safety;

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
